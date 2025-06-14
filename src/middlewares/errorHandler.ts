import { Request, Response, NextFunction } from 'express'
import { ValidationError } from '../utils/ValidationError'
import ApiError from '../utils/ApiError'

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  //   console.error(err)

  if (err instanceof ValidationError) {
    res.status(err.status).json({
      message: err.message,
      details: err.details
    })
    return
  }

  if (err instanceof ApiError) {
    res.status(err.status).json({
      message: err.message,
      details: err.details
    })
    return
  }

  res.status(500).json({
    message: 'Internal Server Error'
  })
}
