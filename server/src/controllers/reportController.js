import { PrismaClient } from '@prisma/client'
import { format } from '@fast-csv/format'
import ExcelJS from 'exceljs'

const prisma = new PrismaClient()

export const generateReport = async (req, res) => {
  try {
    const fmt = (req.query.format || 'csv').toString().toLowerCase()
    const search = (req.query.search || '').toString().trim()

    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { category: { name: { contains: search, mode: 'insensitive' } } },
          ],
        }
      : {}

    const rows = await prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: { id: 'asc' },
    })

    if (fmt === 'xlsx') {
      res.setHeader('Content-Disposition', 'attachment; filename="products.xlsx"')
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')

      const wb = new ExcelJS.Workbook()
      const ws = wb.addWorksheet('Products')
      ws.addRow(['Name', 'Category', 'Price', 'Image', 'Created At'])

      rows.forEach((r) =>
        ws.addRow([r.name, r.category?.name || '', r.price?.toString(), r.image || '', r.createdat])
      )

      await wb.xlsx.write(res)
      res.end()
    } else {
      res.setHeader('Content-Disposition', 'attachment; filename="products.csv"')
      res.setHeader('Content-Type', 'text/csv')

      const csv = format({ headers: true })
      csv.pipe(res)
      for (const r of rows) {
        csv.write({
          Name: r.name,
          Category: r.category?.name || '',
          Price: r.price?.toString(),
          Image: r.image || '',
          CreatedAt: r.createdat,
        })
      }
      csv.end()
    }
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
}
