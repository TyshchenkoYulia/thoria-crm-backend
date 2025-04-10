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
}

export default UserController
