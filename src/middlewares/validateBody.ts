import { NextFunction, Request, Response } from 'express'
import { Schema } from 'joi'

const validateRequest =
  (schema: Schema) =>
  (req: Request, res: Response, next: NextFunction): void | any => {
    const { error } = schema.validate(req.body, { abortEarly: false })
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

import {
  checkEmailSchema,
  loginSchema,
  passwordResetSchema,
  registerSchema
} from '../validations/validationSchema'

export const validateLoginBody = validateRequest(loginSchema)
export const validateRegisterBody = validateRequest(registerSchema)
export const validateCheckEmailBody = validateRequest(checkEmailSchema)
export const validatePasswordResetBody = validateRequest(passwordResetSchema)
