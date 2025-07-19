import express from 'express'
import UserController from '../controllers/user.controller'
import {
  validateCheckEmailBody,
  validatePasswordResetBody,
  validateUpdateUserBody
} from '../middlewares/validateBody'
import UserService from '../services/user.service'

const router = express.Router({ mergeParams: true })
const userController = new UserController(new UserService())

router.post(
  '/request-password-reset',
  validateCheckEmailBody,
  userController.requestPasswordReset
)
router.post(
  '/reset-password',
  validatePasswordResetBody,
  userController.passwordReset
)

router.post(
  '/delete-by-email',
  validateCheckEmailBody,
  userController.deleteByEmail
)

router.get('/current', userController.currentUser)
router.get('/:id', userController.getUserById)
router.get('/', userController.getAllUsers)
router.put('/:id', validateUpdateUserBody, userController.updateUserById)

export default router
