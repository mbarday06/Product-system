import express from 'express'
import { uploadMiddleware, bulkUpload } from '../controllers/bulkUploadController.js'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()

router.post('/', authenticateToken, uploadMiddleware, bulkUpload)

export default router
