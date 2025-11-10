import { PrismaClient } from '@prisma/client'
import multer from 'multer'
import { parse } from 'csv-parse'
import fs from 'fs'

const prisma = new PrismaClient()
const upload = multer({ dest: 'uploads/' })

export const uploadMiddleware = upload.single('file')

export const bulkUpload = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'CSV file required under field "file"' })

    const filePath = req.file.path
    let processed = 0
    const categoriesCache = new Map()

    const parser = fs.createReadStream(filePath).pipe(parse({ columns: true, skip_empty_lines: true }))

    for await (const record of parser) {
      const name = String(record.name || '').trim()
      const price = Number(record.price || 0)
      const categoryName = String(record.category || '').trim()
      const image = record.image ? String(record.image) : null
      if (!name || !categoryName || isNaN(price)) continue

      let cat = categoriesCache.get(categoryName)
      if (!cat) {
        cat = await prisma.category.upsert({
          where: { name: categoryName },
          update: {},
          create: { name: categoryName },
        })
        categoriesCache.set(categoryName, cat)
      }

      await prisma.product.create({
        data: { name, price, image, categoryid: cat.id },
      })
      processed++
    }

    fs.unlink(filePath, () => {})

    // ✅ Send detailed response
    res.json({
      ok: true,
      summary: {
        processed,
        timestamp: new Date().toISOString(),
        message: `✅ ${processed} products uploaded successfully.`,
        note: 'Products have been imported and categorized correctly.',
      },
    })
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
}
