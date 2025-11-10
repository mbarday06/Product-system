import express from 'express'
import { generateReport } from '../controllers/reportController.js'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()

router.get('/', authenticateToken,generateReport)

export default router
