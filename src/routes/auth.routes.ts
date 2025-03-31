import express from 'express'
import { AuthController } from '../controllers/auth.controller'
import {
  validateCheckEmailBody,
  validateLoginBody,
  validateRegisterBody
} from '../middlewares/validateBody'
import AuthService from '../services/auth.service'

const authController = new AuthController(new AuthService())
const router = express.Router()

router.post(
  '/check-email',
  validateCheckEmailBody,
  authController.checkExistUser
)
router.post('/register', validateRegisterBody, authController.register)
router.post('/login', validateLoginBody, authController.login)
router.get('/verify-email', authController.verifyEmail)
router.post('/verify', authController.verify)

export default router
