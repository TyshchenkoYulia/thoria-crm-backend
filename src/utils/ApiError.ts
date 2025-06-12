export default class ApiError extends Error {
  status: number
  isOperational: boolean
  details?: any

  constructor(
    status: number,
    message: string,
    details?: any,
    isOperational = true,
    stack = ''
  ) {
    super(message)

    this.status = status
    this.isOperational = isOperational
    this.details = details

    if (stack) {
      this.stack = stack
    } else {
      Error.captureStackTrace(this, this.constructor)
    }
  }
}
