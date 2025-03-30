import express from 'express'
import { NoticeController } from '../controllers/notice.controller'

const router = express.Router()

router.get('/skills', NoticeController.skills)
router.get('/rolesRegister', NoticeController.rolesRegister)
router.get('/positions', NoticeController.position)
router.get('/sectors', NoticeController.sector)

export default router
