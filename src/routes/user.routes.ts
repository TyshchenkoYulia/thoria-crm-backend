import express from 'express'
import UserController from '../controllers/user.controller'
import UserService from '../services/user.service'

const router = express.Router()
const userController = new UserController(new UserService())

export default router
