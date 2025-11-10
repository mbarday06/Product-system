import express from 'express'
import { prisma } from '../prismaClient.js'

const router = express.Router()

// Get dashboard summary
router.get('/', async (req, res) => {
  try {
    const [categoryCount, productCount, categories, products] = await Promise.all([
      prisma.category.count(),
      prisma.product.count(),
      prisma.category.findMany(),
      prisma.product.findMany({ include: { category: true }, orderBy: { id: 'desc' }, take: 10 })
    ])

    res.json({ categoryCount, productCount, categories, products })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

export default router
