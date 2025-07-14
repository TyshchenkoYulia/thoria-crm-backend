import { NextFunction, Request, Response } from 'express'
import { Schema } from 'joi'

type ValidationSource = 'body' | 'query' | 'params'

export const validateRequest =
  (schema: Schema, source: ValidationSource = 'body') =>
  (req: Request, res: Response, next: NextFunction): void | any => {
    const data = req[source]
    const { error } = schema.validate(data, { abortEarly: false })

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
  registerSchema,
  validateTokenSchema
} from '../validations/validationSchema'
import {
  createLinkSchema,
  updateLinkSchema
} from '../validations/validationLink'
import { validationSchemaUpdateUser } from '../validations/validationSchemaUpdateUser'

export const validateLoginBody = validateRequest(loginSchema)
export const validateRegisterBody = validateRequest(registerSchema)
export const validateCheckEmailBody = validateRequest(checkEmailSchema)
export const validatePasswordResetBody = validateRequest(passwordResetSchema)
export const validateTokenBody = validateRequest(validateTokenSchema, 'query')
export const validateCreateLinkBody = validateRequest(createLinkSchema)
export const validateUpdateLinkBody = validateRequest(updateLinkSchema)
export const validateUpdateUserBody = validateRequest(
  validationSchemaUpdateUser
)
