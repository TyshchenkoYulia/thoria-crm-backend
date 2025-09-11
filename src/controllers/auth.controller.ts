import { NextFunction, Request, Response } from 'express'
import AuthService from '../services/auth.service'
import {
  LoginUserDto,
  VerifyEmailDto
} from '../types/dto/request/AuthRequestDto'

export class AuthController {
  constructor(private authService: AuthService) {}

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userData = req.body
      const message = await this.authService.register(userData)
      res.status(200).json(message)
    } catch (error) {
      next(error)
    }
  }

  // login = async (req: Request, res: Response, next: NextFunction) => {
  //   try {
  //     const credentials: LoginUserDto = req.body
  //     const token = await this.authService.login(credentials)
  //     res.status(200).json(token)
  //   } catch (error) {
  //     next(error)
  //   }
  // }

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body

      if (!email || !password) {
        res.status(400).json({ message: 'Email та пароль обовʼязкові.' })
        return
      }

      const result = await this.authService.login(email, password)
      res.status(200).json(result)
    } catch (error) {
      next(error)
    }
  }

  // verifyEmail = async (
  //   req: Request,
  //   res: Response,
  //   next: NextFunction
  // ): Promise<void> => {
  //   try {
  //     // const token = req.query.token as string
  //     const { token } = req.query

  //     if (!token) {
  //       res.status(400).json({ message: 'Токен відсутній.' })
  //       return
  //     }

  //     const data: VerifyEmailDto = {
  //       token: token as string,
  //       session: req.session
  //     }

  //     const result = await this.authService.verifyEmail(data)

  //     res.status(201).json(result)
  //   } catch (error) {
  //     next(error)
  //   }
  // }

  verifyEmail = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { token } = req.query

      if (!token) {
        res.status(400).json({ message: 'Токен відсутній.' })
        return
      }

      // Тепер передаємо тільки токен
      const result = await this.authService.verifyEmail(token as string)

      res.status(201).json(result) // result = { message, token }
    } catch (error) {
      next(error)
    }
  }

  checkExistUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email } = req.body
      const isCreated = await this.authService.checkExistUser({ email })
      res.status(200).json({
        message: isCreated
          ? 'Користувач зареєстрований'
          : 'Користувача не знайдено',
        isCreated: isCreated ? true : false
      })
    } catch (error) {
      next(error)
    }
  }
}

export default AuthController
