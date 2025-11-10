import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const prisma = new PrismaClient()
const JWT_SECRET = process.env.JWT_SECRET || 'supersecret'

export const register = async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) 
      return res.status(400).json({ error: 'email and password required' })
    
    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) 
      return res.status(400).json({ error: 'user already exists' })
    const hash = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({ data: { email, password: hash } })
    res.json({ id: user.id, email: user.email })
  
  } catch (e) { res.status(400).json({ error: e.message }) }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) 
      return res.status(401).json({ error: 'Invalid email or password' })
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) 
      return res.status(401).json({ error: 'Invalid email or password' })
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })
    res.json({ token, user: { id: user.id, email: user.email } })
  
  } catch (e) { res.status(400).json({ error: e.message }) }
}
