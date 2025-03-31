import { NextFunction, Request, Response } from 'express'
import AuthService from '../services/auth.service'
import { LoginUserDto } from '../types/dto/LoginUserDto'

export class AuthController {
  constructor(private authService: AuthService) {}

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userData = req.body
      const message = await this.authService.register(userData, req.session)
      res.status(200).json({ message })
    } catch (error) {
      next(error)
    }
  }

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const credentials: LoginUserDto = req.body
      const token = await this.authService.login(credentials)
      res.status(200).json({ token })
    } catch (error) {
      next(error)
    }
  }

  verifyEmail = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { token } = req.query

      if (!token) {
        res.status(400).send('Токен відсутній.')
      }

      console.log(token)

      res.send(`
        <html>
          <body>
            <form id="verifyForm" method="POST" action="/auth/verify">
              <input type="hidden" name="token" value="${token}" />
            </form>
            <script>
              document.getElementById("verifyForm").submit();
            </script>
          </body>
        </html>
      `)
    } catch (error) {
      next(error)
    }
  }

  verify = async (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log('Req.body:', req.body)
      console.log('Req.query:', req.query)
      const { token } = req.body
      const response = await this.authService.verifyToken(
        token as string,
        req.session
      )
      res.status(200).json(response)
    } catch (error) {
      next(error)
    }
  }

  checkExistUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email } = req.body
      const isCreated = await this.authService.checkExistUser(email)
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
