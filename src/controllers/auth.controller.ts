import { Request, Response } from 'express'
import { registerUser } from '../services/auth.service'

// Тестовий приклад
export const register = async (req: Request, res: Response): Promise<any> => {
  const { email, password } = req.body

  try {
    const newUser = await registerUser(email, password)

    return res.status(201).json({
      message: 'User successfully registered',
      user: {
        id: newUser.id,
        email: newUser.email
      }
    })
  } catch (error: any) {
    return res.status(400).json({ message: error.message })
  }
}
