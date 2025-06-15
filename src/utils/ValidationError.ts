export class ValidationError extends Error {
  public status: number
  public details: string[]

  constructor(details: string[], message = 'Validation error&&&&') {
    super(message)
    this.name = 'ValidationError'
    this.status = 400
    this.details = details
  }
}
