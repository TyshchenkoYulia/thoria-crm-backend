import express from 'express'
import { skillsAll } from '../controllers/notice.controller'

const router = express.Router()

router.get('/skills', skillsAll)
// router.post('/login', validateLoginBody, AuthController.login)

export default router
