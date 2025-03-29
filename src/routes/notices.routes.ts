import express from 'express'
import { NoticeController } from '../controllers/notice.controller'

const router = express.Router()

router.get('/skills', NoticeController.skills)
// router.post('/login', validateLoginBody, AuthController.login)

export default router
