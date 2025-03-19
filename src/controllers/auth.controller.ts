import { Request, Response } from 'express'
import { AuthService } from '../services/auth.service'
import { LoginUserDto } from '../types/dto/LoginUserDto'
import { RegisterUserDto } from '../types/dto/RegisterUserDto'

export class AuthController {
  static register = async (req: Request, res: Response): Promise<any> => {
    try {
      const userData: RegisterUserDto = req.body
      const newUser = await AuthService.register(userData)

      return res.status(201).json({
        message: 'User successfully registered',
        user: {
          id: newUser.id,
          email: newUser.email,
          firstName: newUser.firstName,
          lastName: newUser.lastName
        }
      })
    } catch (error: any) {
      return res.status(400).json({ message: error.message })
    }
  }

  static login = async (req: Request, res: Response): Promise<any> => {
    try {
      const userData: LoginUserDto = req.body
      const { accessToken } = await AuthService.login(userData)
      return res.status(200).json({ accessToken })
    } catch (error: any) {
      return res.status(400).json({ message: error.message })
    }
  }
}
