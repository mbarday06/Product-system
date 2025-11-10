import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import productRoutes from './routes/products.js'
import reportRoutes from './routes/reports.js'
import bulkUploadRoutes from './routes/bulkUpload.js'
import categoryRoutes from './routes/categories.js'
import authRoutes from './routes/authRoutes.js'

dotenv.config()
const app = express()


app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

app.get('/health', (_, res) => res.json({ ok: true }))

app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/reports', reportRoutes)
app.use('/api/bulk-upload', bulkUploadRoutes)
app.use('/api/categories', categoryRoutes)

// 404 handler
app.use((_, res) => res.status(404).json({ error: 'Not found' }))

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
