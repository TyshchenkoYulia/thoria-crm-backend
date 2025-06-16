import { NextFunction, Request, Response } from 'express'
import UserService from '../services/user.service'

class UserController {
  constructor(private userService: UserService) {}

  requestPasswordReset = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { email } = req.body
      const message = await this.userService.requestPasswordReset(email)
      res.status(200).json({ message })
    } catch (error) {
      next(error)
    }
  }

  passwordReset = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { token, password } = req.body
      const message = await this.userService.passwordReset(password, token)
      res.status(200).json({ message })
    } catch (error) {
      next(error)
    }
  }

  deleteByEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email } = req.body
      const result = await this.userService.deleteByEmail(email)
      res.status(200).json({ result })
    } catch (error) {
      next(error)
    }
  }

  getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const users = await this.userService.getAllUsers()
      res.status(200).json({ users })
    } catch (error) {
      next(error)
    }
  }

  getUserById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id)
      const user = await this.userService.getUserById(id)
      res.status(200).json({ user })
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
      const authHeader = req.headers['authorization'] as string
      const tokenFromHeader = authHeader?.split(' ')[1]
      const tokenFromQuery = req.query.token as string
      const token = tokenFromHeader || tokenFromQuery

      if (!token || typeof token !== 'string') {
        res.status(400).json({ message: 'Токен обовʼязковий.' })
        return
      }

      const user = await this.userService.getCurrentUser(token)
      res.status(200).json({ user })
    } catch (error) {
      next(error)
    }
  }

  deleteAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.userService.deleteAll()
      res.status(200).json({ result })
    } catch (error) {
      next(error)
    }
  }
}

export default UserController
