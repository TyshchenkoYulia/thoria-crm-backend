import express from 'express'
import { AuthController } from '../controllers/auth.controller'
import {
  validateLoginBody,
  validateRegisterBody
} from '../middlewares/validateBody'

const router = express.Router()

router.post('/register', validateRegisterBody, AuthController.register)
router.post('/login', validateLoginBody, AuthController.login)

export default router
