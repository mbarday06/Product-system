import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Create a new user
export const createUser = async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ error: 'email and password required' })

    const hash = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({
      data: { email, passwordHash: hash }
    })
    res.status(201).json(user)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
}

// List all users
export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { id: 'desc' },
      select: { id: true, email: true, createdAt: true }
    })
    res.json(users)
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
}

// Update user password
export const updateUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const { password } = req.body
    if (!password) return res.status(400).json({ error: 'password required' })

    const hash = await bcrypt.hash(password, 10)
    const user = await prisma.user.update({
      where: { id },
      data: { passwordHash: hash }
    })
    res.json({ id: user.id, email: user.email })
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
}

// Delete user
export const deleteUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    await prisma.user.delete({ where: { id } })
    res.json({ ok: true })
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
}
