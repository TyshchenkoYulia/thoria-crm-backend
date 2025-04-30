import express, { Request, Response, NextFunction } from 'express'
import request from 'supertest'
import authRouter from '../../src/routes/auth.routes'
import prisma from '../../src/config/prismaClient'
import { redis } from '../../src/config/redisClient'
import { sendAuthenticationEmail } from '../../src/utils/sendEmail'
import config from '../../src/config/config'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

jest.mock('bcryptjs', () => ({
  hash: jest.fn(),
  compare: jest.fn()
}))

jest.mock('jsonwebtoken', () => ({
  sign: jest.fn(),
  verify: jest.fn()
}))

jest.mock('../../src/config/config', () => ({
  __esModule: true,
  default: {
    JWT_SECRET: 'testsecret',
    CLIENT_DOMAIN: 'http://localhost:5173'
  }
}))

jest.mock('../../src/config/prismaClient', () => {
  return {
    __esModule: true,
    default: {
      user: {
        findUnique: jest.fn(),
        create: jest.fn()
      }
    }
  }
})

jest.mock('../../src/config/redisClient', () => ({
  redis: {
    get: jest.fn(),
    del: jest.fn(),
    set: jest.fn()
  }
}))

jest.mock('../../src/utils/sendEmail', () => ({
  sendAuthenticationEmail: jest.fn()
}))

console.log('Initial prisma mock:', prisma.user)
console.log('Initial redis mock:', redis)
console.log('Initial bcrypt mock:', bcrypt)
console.log('Initial jwt mock:', jwt)

const app = express()
app.use(express.json())
app.use('/', authRouter)

// Обробка помилок
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Content-Type', 'application/json')
  const status = err.status || 500
  const message = err.message || 'Internal Server Error'
  res.status(status).json({ message, status })
})

describe('Auth Routes', () => {
  const userData = {
    email: 'test@example.com',
    password: '1qazxsw2',
    firstName: 'Existing',
    lastName: 'LastName',
    phone: '+380501234567',
    scheduleStart: '09:00',
    scheduleEnd: '18:00',
    linkedin: 'https://linkedin.com/in/existinguser',
    timeZone: 'Europe/Kyiv',
    skills: ['JavaScript'],
    roles: ['Admin']
  }

  afterEach(jest.clearAllMocks)

  describe('POST /check-email', () => {
    it('should return user found', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: 1,
        email: 'test@example.com'
      })

      const res = await request(app)
        .post('/check-email')
        .send({ email: 'test@example.com' })

      expect(res.status).toBe(200)
      expect(res.body).toEqual({
        message: 'Користувач зареєстрований',
        isCreated: true
      })
    })

    it('should return user not found', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)

      const res = await request(app)
        .post('/check-email')
        .send({ email: 'test@example.com' })

      expect(res.status).toBe(200)
      expect(res.body).toEqual({
        message: 'Користувача не знайдено',
        isCreated: false
      })
    })
  })

  describe('POST /register', () => {
    it('should register and send confirmation email', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)
      ;(bcrypt.hash as jest.Mock).mockResolvedValue('hashedpassword')
      ;(jwt.sign as jest.Mock).mockReturnValue('mockedtoken')
      ;(redis.set as jest.Mock).mockResolvedValue(null)

      const res = await request(app).post('/register').send(userData)

      expect(res.status).toBe(200)
      expect(res.body.message).toBe('Лист підтвердження відправлено на пошту.')
      expect(sendAuthenticationEmail).toHaveBeenCalledWith(
        'Existing',
        'test@example.com',
        expect.stringContaining('/register/verify-email?token=mockedtoken')
      )
    })

    it('should return 409 if user already exists', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ id: 1 })

      const res = await request(app).post('/register').send(userData)

      console.log('Response /register conflict:', res.body)

      expect(res.status).toBe(409)
    })
  })

  describe('POST /login', () => {
    it('should login and return token', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: 1,
        email: 'test@example.com',
        password: 'hashedPassword',
        emailVerified: true
      })
      ;(bcrypt.compare as jest.Mock).mockResolvedValue(true)
      ;(jwt.sign as jest.Mock).mockReturnValue('mockedaccesstoken')

      const res = await request(app)
        .post('/login')
        .send({ email: 'test@example.com', password: '1qazxsw2' })

      expect(res.status).toBe(200)
      expect(res.body).toHaveProperty('token', 'mockedaccesstoken')
    })

    it('should fail login if user not found', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)

      const res = await request(app)
        .post('/login')
        .send({ email: 'gtest@example.com', password: '1qazxsw2' })

      expect(res.status).toBe(409)
    })

    it('should fail login if password is wrong', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: 1,
        email: 'test@example.com',
        password: 'hashedpassword'
      })
      ;(bcrypt.compare as jest.Mock).mockResolvedValue(false)

      const res = await request(app).post('/login').send({
        email: 'test@example.com',
        password: 'wrongpassword'
      })

      expect(res.status).toBe(401)
    })
  })

  describe('GET /verify-email', () => {
    it('should verify user from token', async () => {
      ;(jwt.verify as jest.Mock).mockReturnValue({
        email: 'test@example.com'
      })
      ;(redis.get as jest.Mock).mockResolvedValue(
        JSON.stringify({
          email: 'test@example.com',
          password: '1qazxsw2',
          firstName: 'Existing',
          lastName: 'LastName',
          phone: '+380501234567',
          scheduleStart: '09:00',
          scheduleEnd: '18:00',
          linkedin: 'https://linkedin.com/in/existinguser',
          timeZone: 'Europe/Kyiv',
          skills: ['JavaScript'],
          roles: ['Admin']
        })
      )
      ;(prisma.user.create as jest.Mock).mockResolvedValue({
        email: 'test@example.com'
      })
      ;(redis.del as jest.Mock).mockResolvedValue(1)

      const res = await request(app)
        .get('/verify-email')
        .query({ token: 'mockedtoken' })

      expect(res.status).toBe(201)
      expect(res.body).toEqual({
        message: 'Користувач успішно зареєстрований',
        user: 'test@example.com'
      })
    })

    it('should return 400 if token is missing', async () => {
      const res = await request(app).get('/verify-email')

      expect(res.status).toBe(400)
      expect(res.text).toBe('Токен відсутній.')
    })

    it('should fail if redis has no session', async () => {
      ;(redis.get as jest.Mock).mockResolvedValue(null)

      const res = await request(app)
        .get('/verify-email')
        .query({ token: 'invalidtoken' })

      expect(res.status).toBe(500)
    })
  })
})
