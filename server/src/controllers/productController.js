import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// ✅ Create product
export const createProduct = async (req, res) => {
  try {
    const { name, image, price } = req.body
    const categoryid = req.body.categoryid || req.body.categoryId

    if (!name || !price || !categoryid) {
      return res.status(400).json({ error: 'name, price, categoryid required' })
    }

    const product = await prisma.product.create({
      data: { name, image, price: Number(price), categoryid: Number(categoryid) },
    })
    res.status(201).json(product)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
}

// ✅ Get single product by ID
export const getProductById = async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true },
    })
    if (!product) return res.status(404).json({ error: 'Product not found' })
    res.json(product)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
}

// ✅ Update product
export const updateProduct = async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const { name, image, price, categoryid } = req.body

    const updated = await prisma.product.update({
      where: { id },
      data: {
        name,
        image,
        price: price ? Number(price) : undefined,
        categoryid: categoryid ? Number(categoryid) : undefined,
      },
    })
    res.json(updated)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
}

// ✅ Delete product
export const deleteProduct = async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    await prisma.product.delete({ where: { id } })
    res.json({ ok: true })
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
}

// ✅ Get all products with pagination, sorting, search
export const getProducts = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1)
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100)
    const offset = (page - 1) * limit

    const sort = (req.query.sort || '').toString()
    let orderBy = { id: 'desc' }
    if (sort === 'price:asc') orderBy = { price: 'asc' }
    if (sort === 'price:desc') orderBy = { price: 'desc' }

    const search = (req.query.search || '').toString().trim()
    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { category: { name: { contains: search, mode: 'insensitive' } } },
          ],
        }
      : {}

    const [total, rows] = await Promise.all([
      prisma.product.count({ where }),
      prisma.product.findMany({
        where,
        orderBy : [{ price: orderBy.price || undefined }, { id: 'desc' }],
        skip: offset,
        take: limit,
        include: { category: true },
      }),
    ])

    res.json({
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
      rows,
    })
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
}
