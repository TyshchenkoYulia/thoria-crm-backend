// tests/controllers/user.controller.test.ts
import { Request, Response, NextFunction } from 'express'
import UserController from '../../src/controllers/user.controller'

const mockUserService = {
  requestPasswordReset: jest.fn(),
  passwordReset: jest.fn(),
  deleteByEmail: jest.fn(),
  deleteAll: jest.fn()
}

const mockReq = (body = {}) => ({ body }) as Request
const mockRes = () => {
  const res = {} as Response
  res.status = jest.fn().mockReturnValue(res)
  res.json = jest.fn().mockReturnValue(res)
  return res
}
const mockNext: NextFunction = jest.fn()

describe('UserController', () => {
  let controller: UserController

  beforeEach(() => {
    controller = new UserController(mockUserService as any)
    jest.clearAllMocks()
  })

  describe('requestPasswordReset', () => {
    it('повертає успішне повідомлення', async () => {
      mockUserService.requestPasswordReset.mockResolvedValue('ok')

      const req = mockReq({ email: 'test@example.com' })
      const res = mockRes()

      await controller.requestPasswordReset(req, res, mockNext)

      expect(mockUserService.requestPasswordReset).toHaveBeenCalledWith(
        'test@example.com'
      )
      expect(res.status).toHaveBeenCalledWith(200)
      expect(res.json).toHaveBeenCalledWith({ message: 'ok' })
    })

    it('прокидує помилку в next', async () => {
      const error = new Error('Error')
      mockUserService.requestPasswordReset.mockRejectedValue(error)

      const req = mockReq({ email: 'test@example.com' })
      const res = mockRes()

      await controller.requestPasswordReset(req, res, mockNext)

      expect(mockNext).toHaveBeenCalledWith(error)
    })
  })

  describe('passwordReset', () => {
    it('повертає успішне повідомлення', async () => {
      mockUserService.passwordReset.mockResolvedValue('Пароль змінено')

      const req = mockReq({ password: 'newpass', token: 'token123' })
      const res = mockRes()

      await controller.passwordReset(req, res, mockNext)

      expect(mockUserService.passwordReset).toHaveBeenCalledWith(
        'newpass',
        'token123'
      )
      expect(res.status).toHaveBeenCalledWith(200)
      expect(res.json).toHaveBeenCalledWith({ message: 'Пароль змінено' })
    })

    it('прокидує помилку в next', async () => {
      const error = new Error('Error')
      mockUserService.passwordReset.mockRejectedValue(error)

      const req = mockReq({ password: 'newpass', token: 'token123' })
      const res = mockRes()

      await controller.passwordReset(req, res, mockNext)

      expect(mockNext).toHaveBeenCalledWith(error)
    })
  })

  describe('deleteByEmail', () => {
    it('повертає результат видалення', async () => {
      mockUserService.deleteByEmail.mockResolvedValue('Користувач видалений')

      const req = mockReq({ email: 'test@example.com' })
      const res = mockRes()

      await controller.deleteByEmail(req, res, mockNext)

      expect(mockUserService.deleteByEmail).toHaveBeenCalledWith(
        'test@example.com'
      )
      expect(res.status).toHaveBeenCalledWith(200)
      expect(res.json).toHaveBeenCalledWith({ result: 'Користувач видалений' })
    })

    it('прокидує помилку в next', async () => {
      const error = new Error('Error')
      mockUserService.deleteByEmail.mockRejectedValue(error)

      const req = mockReq({ email: 'test@example.com' })
      const res = mockRes()

      await controller.deleteByEmail(req, res, mockNext)

      expect(mockNext).toHaveBeenCalledWith(error)
    })
  })

  describe('deleteAll', () => {
    it('видаляє всіх користувачів', async () => {
      mockUserService.deleteAll.mockResolvedValue('Всі користувачі видалені')

      const req = mockReq()
      const res = mockRes()

      await controller.deleteAll(req, res, mockNext)

      expect(mockUserService.deleteAll).toHaveBeenCalled()
      expect(res.status).toHaveBeenCalledWith(200)
      expect(res.json).toHaveBeenCalledWith({
        result: 'Всі користувачі видалені'
      })
    })

    it('прокидує помилку в next', async () => {
      const error = new Error('Error')
      mockUserService.deleteAll.mockRejectedValue(error)

      const req = mockReq()
      const res = mockRes()

      await controller.deleteAll(req, res, mockNext)

      expect(mockNext).toHaveBeenCalledWith(error)
    })
  })
})
