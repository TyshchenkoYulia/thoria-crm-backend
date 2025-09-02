import { NextFunction, Request, Response } from 'express'
import UserService from '../services/user.service'
import { AllUsersResponseDto } from '../types/dto/response/UserResponseDto'

class UserController {
  constructor(private readonly userService: UserService) {
    this.getAllUsers = this.getAllUsers.bind(this)
    this.getUserById = this.getUserById.bind(this)
  }

  requestPasswordReset = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { email } = req.body
      const result = await this.userService.requestPasswordReset(email)
      res.status(200).json(result)
    } catch (error) {
      next(error)
    }
  }

  passwordReset = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { token, password } = req.body
      const result = await this.userService.passwordReset(password, token)

      res.status(200).json(result)
    } catch (error) {
      next(error)
    }
  }

  deleteByEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email } = req.body
      const result = await this.userService.deleteByEmail(email)
      res.status(200).json(result)
    } catch (error) {
      next(error)
    }
  }

  getAllUsers = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const users = await this.userService.getAllUsers()
      res.status(200).json(users)
    } catch (error) {
      console.error('Помилка в контролері getAllUsers:', error)
      res
        .status(500)
        .json({ message: 'Не вдалося отримати список користувачів' })
      next(error)
    }
  }

  getUserById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id)
      const user = await this.userService.getUserById(id)
      res.status(200).json(user)
    } catch (error) {
      next(error)
    }
  }

  currentUser = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const authHeader = req.headers['authorization']

      const tokenFromHeader =
        typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
          ? authHeader.split(' ')[1]
          : undefined

      const tokenFromQuery = req.query.token as string | undefined

      const token = tokenFromHeader || tokenFromQuery

      if (!token) {
        res.status(400).json({ message: 'Токен обовʼязковий.' })
        return
      }

      const result = await this.userService.getCurrentUser(token)
      res.status(200).json(result)
    } catch (error) {
      next(error)
    }
  }

  deleteAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.userService.deleteAll()
      res.status(200).json(result)
    } catch (error) {
      next(error)
    }
  }

  updateUserById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id)
      const data = req.body
      const updatedUser = await this.userService.updateUserById(id, data)
      res.status(200).json({ user: updatedUser })
    } catch (error) {
      next(error)
    }
  }
}

export default UserController
