import express from 'express'
import UserController from '../controllers/user.controller'
import {
  validateCheckEmailBody,
  validatePasswordResetBody
} from '../middlewares/validateBody'
import UserService from '../services/user.service'

const router = express.Router()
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
router.get('/users', userController.getAllUsers)
router.get('/users/:id', userController.getUserById)
// router.post('/delete', userController.deleteAll)
//GET /api/users 
//GET /api/users/{id} 
//PUT /api/users/{id} 
//DELETE /api/users/{id} 
//GET /api/users/{id}/reviews 

export default router
