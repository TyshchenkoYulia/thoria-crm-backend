import express from 'express'
import authRoutes from './auth.routes'
import noticesRoutes from './notices.routes'

const router = express.Router()

router.use('/auth', authRoutes)
router.use('/notices', noticesRoutes)

export default router
