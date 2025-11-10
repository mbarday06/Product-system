import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// ✅ Create a new category
export const createCategory = async (req, res) => {
  try {
    const { name } = req.body
    if (!name) {
      return res.status(400).json({ error: 'Category name is required' })
    }

    const existing = await prisma.category.findUnique({ where: { name } })
    if (existing) {
      return res.status(400).json({ error: 'Category already exists' })
    }

    const category = await prisma.category.create({
      data: { name },
    })
    res.status(201).json(category)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// ✅ Get all categories (sorted alphabetically)
export const getCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: 'asc' },
    })
    res.json(categories)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// ✅ Update category
export const updateCategory = async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const { name } = req.body

    if (!name) {
      return res.status(400).json({ error: 'Category name is required' })
    }

    const updated = await prisma.category.update({
      where: { id },
      data: { name },
    })
    res.json(updated)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

// ✅ Delete category (and related products)
export const deleteCategory = async (req, res) => {
  try {
    const id = parseInt(req.params.id)

    // Delete all related products first
    await prisma.product.deleteMany({
      where: { categoryid: id },
    })

    // Delete the category itself
    await prisma.category.delete({
      where: { id },
    })

    res.json({ ok: true })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}
