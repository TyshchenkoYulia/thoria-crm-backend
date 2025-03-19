import { NextFunction, Request, Response } from 'express'
import { loginSchema, registerSchema } from '../validations/validationSchema'

export const validateLoginBody = (
  req: Request,
  res: Response,
  next: NextFunction
): void | any => {
  const { error } = loginSchema.validate(req.body, { abortEarly: false })
  if (error) {
    const errorMessage = error.details
      .map((detail) => detail.message.replace(/"/g, ''))
      .join(', ')

    return res.status(400).json({
      message: `Validation error: ${errorMessage}`,
      status: 400
    })
  }

  next()
}

export const validateRegisterBody = (
  req: Request,
  res: Response,
  next: NextFunction
): void | any => {
  const { error } = registerSchema.validate(req.body, { abortEarly: false })
  if (error) {
    const errorMessage = error.details
      .map((detail) => detail.message.replace(/"/g, ''))
      .join(', ')

    return res.status(400).json({
      message: `Validation error: ${errorMessage}`,
      status: 400
    })
  }

  next()
}
