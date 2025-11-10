import express from 'express'
import {
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct,
  getProducts,
} from '../controllers/productController.js'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()

// CRUD routes
router.post('/', authenticateToken,createProduct)
router.get('/', authenticateToken, getProducts)
router.get('/:id', authenticateToken, getProductById)
router.put('/:id', authenticateToken,updateProduct)
router.delete('/:id', authenticateToken,deleteProduct)

// Bulk upload and report
// router.post('/bulk-upload', uploadMiddleware, bulkUpload)
// router.get('/report', generateReport)

export default router
