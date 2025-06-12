import { Request, Response, NextFunction, RequestHandler } from 'express'
import { Schema } from 'joi'
import { ValidationError } from '../utils/ValidationError'

export const validateRequestProjects = (
  schema: Schema,
  source: 'body' | 'query' | 'params' = 'body'
): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const data = req[source]

    const { error, value } = schema.validate(data, { abortEarly: false })

    if (error) {
      const messages = error.details.map((d) => d.message)
      return next(new ValidationError(messages))
    }

    // Перезаписуємо дані з приведеними типами
    req[source] = value

    next()
  }
}
