import request from 'supertest'
import express from 'express'
import { AuthController } from '../../src/controllers/auth.controller'
import AuthService from '../../src/services/auth.service'

const mockService = {
  register: jest.fn().mockResolvedValue('Ok'),
  login: jest.fn().mockResolvedValue('token123'),
  verifyEmail: jest
    .fn()
    .mockResolvedValue({ message: 'Verified', user: 'user123' }),
  checkExistUser: jest.fn().mockResolvedValue({ email: 'yes' })
}

jest.mock('../../src/config/redisClient', () => ({
  redis: {
    set: jest.fn(),
    get: jest.fn(),
    del: jest.fn(),
    on: jest.fn(),
    quit: jest.fn().mockResolvedValue(undefined)
  }
}))

const mockPrisma = {
  $disconnect: jest.fn(),
  user: {
    deleteMany: jest.fn()
  }
}

const controller = new AuthController(mockService)
const app = express()
app.use(express.json())

app.post('/register', controller.register)
app.post('/login', controller.login)
app.get('/verify-email', controller.verifyEmail)
app.post('/check-email', controller.checkExistUser)

describe('AuthController', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  const userPayload = { email: 'test@test.com', password: '1234' }

  it('register returns 200 and message', async () => {
    mockService.register.mockResolvedValue('Ok')

    const res = await request(app).post('/register').send(userPayload)

    expect(res.status).toBe(200)
    expect(res.body).toEqual({ message: 'Ok' })
  })

  it('login returns 200 and token', async () => {
    mockService.login.mockResolvedValue('token123')

    const res = await request(app).post('/login').send(userPayload)

    expect(res.status).toBe(200)
    expect(res.body).toEqual({ token: 'token123' })
  })

  it('verify-email returns 201 with message', async () => {
    const response = {
      message: 'Користувач успішно зареєстрований',
      user: 'test@example.com'
    }
    mockService.verifyEmail.mockResolvedValue(response)

    const res = await request(app).get('/verify-email?token=testtoken')

    expect(res.status).toBe(201)
    expect(res.body).toEqual(response)
  })

  it('checkExistUser returns user status', async () => {
    mockService.checkExistUser.mockResolvedValue({ email: 'yes' })

    const res = await request(app).post('/check-email').send({ email: 'yes' })

    expect(res.status).toBe(200)
    expect(res.body).toEqual({
      message: 'Користувач зареєстрований',
      isCreated: true
    })
  })

  afterAll(() => {
    mockPrisma.$disconnect()
  })
})
