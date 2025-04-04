import express from 'express'
import auth from './auth.routes'
import notices from './notices.routes'
import users from './user.routes'

const router = express.Router()

router.use('/auth', auth)
router.use('/notices', notices)
router.use('/users', users)

export default router
