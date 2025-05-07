import AuthService from '../../src/services/auth.service'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { redis } from '../../src/config/redisClient'
import prisma from '../../src/config/prismaClient'
import { sendAuthenticationEmail } from '../../src/utils/sendEmail'

jest.mock('bcryptjs')
jest.mock('jsonwebtoken')
jest.mock('../../src/config/redisClient', () => ({
  redis: {
    set: jest.fn(),
    get: jest.fn(),
    del: jest.fn()
  }
}))
jest.mock('../../src//config/prismaClient', () => ({
  user: {
    findUnique: jest.fn(),
    create: jest.fn()
  }
}))
jest.mock('../../src/utils/sendEmail', () => ({
  sendAuthenticationEmail: jest.fn()
}))

const authService = new AuthService()

describe('AuthService', () => {
  describe('AuthService', () => {
    type RegisterDto = {
      email: string
      password: string
      firstName: string
      lastName: string
      phone: string
      linkedin: string
      target: 'TRAINEE' | 'MENTOR' | 'PARTNER'
      roles: string[]
      skills: string[]
      timeZone: string
      scheduleStart: string
      scheduleEnd: string
    }

    const registerDto: RegisterDto = {
      email: 'test@example.com',
      password: 'password123',
      firstName: 'John',
      lastName: 'Doe',
      phone: '1234567890',
      linkedin: 'https://linkedin.com/in/johndoe',
      target: 'TRAINEE',
      roles: ['user'],
      skills: ['JavaScript', 'Node.js'],
      timeZone: 'UTC+2',
      scheduleStart: '09:00',
      scheduleEnd: '17:00'
    }

    const mockSession: any = {
      destroy: jest.fn((cb) => cb(null))
    }

    afterEach(() => {
      jest.clearAllMocks()
    })

    describe('register', () => {
      it('should throw error if user already exists', async () => {
        ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
          email: 'test@example.com'
        })

        await expect(authService.register(registerDto)).rejects.toThrow(
          'Користувач вже зареєстрований.'
        )
      })

      it('should hash password, set redis, send email and return message', async () => {
        ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)
        ;(bcrypt.hash as jest.Mock).mockResolvedValue('hashed_password')
        ;(jwt.sign as jest.Mock).mockReturnValue('test_token')
        ;(redis.set as jest.Mock).mockResolvedValue(null)
        ;(sendAuthenticationEmail as jest.Mock).mockResolvedValue(null)

        const result = await authService.register(registerDto)

        expect(bcrypt.hash).toHaveBeenCalledWith(registerDto.password, 10)
        expect(redis.set).toHaveBeenCalledWith(
          'test_token',
          expect.any(String),
          'EX',
          600
        )
        expect(sendAuthenticationEmail).toHaveBeenCalled()
        expect(result).toBe('Лист підтвердження відправлено на пошту.')
      })
    })

    describe('register', () => {
      it('має викидати помилку, якщо користувач вже існує', async () => {
        ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
          email: 'test@example.com'
        })

        await expect(authService.register(registerDto)).rejects.toThrow(
          'Користувач вже зареєстрований.'
        )
      })

      it('має хешувати пароль, зберігати в redis, надсилати email і повертати повідомлення', async () => {
        ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)
        ;(bcrypt.hash as jest.Mock).mockResolvedValue('hashed_password')
        ;(jwt.sign as jest.Mock).mockReturnValue('test_token')
        ;(redis.set as jest.Mock).mockResolvedValue(null)
        ;(sendAuthenticationEmail as jest.Mock).mockResolvedValue(null)

        const result = await authService.register(registerDto)

        expect(bcrypt.hash).toHaveBeenCalledWith(registerDto.password, 10)
        expect(redis.set).toHaveBeenCalledWith(
          'test_token',
          expect.any(String),
          'EX',
          600
        )
        expect(sendAuthenticationEmail).toHaveBeenCalled()
        expect(result).toBe('Лист підтвердження відправлено на пошту.')
      })
    })

    describe('verifyEmail', () => {
      it('має викидати помилку, якщо redis повертає null', async () => {
        ;(redis.get as jest.Mock).mockResolvedValue(null)

        await expect(
          authService.verifyEmail('invalid_token', mockSession)
        ).rejects.toThrow('Помилка при створені користувача.')
      })

      it('має створити користувача і повернути повідомлення', async () => {
        const redisData = JSON.stringify({
          email: 'test@example.com',
          password: 'hashed_password',
          roles: ['User'],
          skills: ['JS'],
          timeZone: 'UTC',
          isVerified: true
        })
        ;(redis.get as jest.Mock).mockResolvedValue(redisData)
        ;(prisma.user.create as jest.Mock).mockResolvedValue({
          email: 'test@example.com'
        })

        const result = await authService.verifyEmail('valid_token', mockSession)

        expect(redis.del).toHaveBeenCalledWith('valid_token')
        expect(prisma.user.create).toHaveBeenCalled()
        expect(result).toEqual({
          message: 'Користувач успішно зареєстрований',
          user: 'test@example.com'
        })
      })
    })

    describe('login', () => {
      const loginDto = {
        email: 'test@example.com',
        password: 'password123'
      }

      it('має викидати помилку, якщо користувача не знайдено', async () => {
        ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)

        await expect(authService.login(loginDto)).rejects.toThrow(
          'Користувача не існує.'
        )
      })

      it('має викидати помилку, якщо пароль неправильний', async () => {
        ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
          email: 'test@example.com',
          password: 'hashed_password'
        })
        ;(bcrypt.compare as jest.Mock).mockResolvedValue(false)

        await expect(authService.login(loginDto)).rejects.toThrow(
          'Неправильний пароль.'
        )
      })

      it('має повертати токен доступу, якщо вхід успішний', async () => {
        ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
          id: 'user-id',
          email: 'test@example.com',
          password: 'hashed_password'
        })
        ;(bcrypt.compare as jest.Mock).mockResolvedValue(true)
        ;(jwt.sign as jest.Mock).mockReturnValue('access_token')

        const token = await authService.login(loginDto)

        expect(token).toBe('access_token')
      })
    })

    describe('checkExistUser', () => {
      it('має повертати користувача, якщо існує', async () => {
        ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
          email: 'test@example.com'
        })

        const result = await authService.checkExistUser('test@example.com')

        expect(result).toEqual({ email: 'test@example.com' })
      })

      it('має повертати null, якщо користувача не знайдено', async () => {
        ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)

        const result = await authService.checkExistUser('nonexist@example.com')

        expect(result).toBeNull()
      })
    })
  })
})
