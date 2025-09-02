import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import config from '../config/config'
import prisma from '../config/prismaClient'
import { redis } from '../config/redisClient'
import { LoginUserDto } from '../types/dto/request/UserRequestDto'
import { RegisterUserDto } from '../types/dto/request/UserRequestDto'
import { sendAuthenticationEmail } from '../utils/sendEmail'

class AuthService {
  async register(data: RegisterUserDto) {
    const email = data.email
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      const error: any = new Error('Користувач вже зареєстрований.')
      error.status = 409
      throw error
    }

    const hashedPassword = await bcrypt.hash(data.password, 10)

    const token = jwt.sign({ email }, config.JWT_SECRET, { expiresIn: '10m' })

    const userData = {
      ...data,
      password: hashedPassword,
      isVerified: true
    }

    await redis.set(token, JSON.stringify(userData), 'EX', 600)

    const verificationLink = `${config.CLIENT_DOMAIN}/register/verify-email?token=${token}`

    await sendAuthenticationEmail(
      data.firstName,
      data.lastName,
      email,
      verificationLink
    )

    return 'Лист підтвердження відправлено на пошту.'
  }

  async verifyEmail(token: string, session: any) {
    try {
      const redisData = await redis.get(token)

      if (!redisData) {
        throw new Error('Сесія закінчилась або токен недійсний.')
      }

      const sessionData = JSON.parse(redisData)

      await redis.del(token)

      const newUser = await prisma.user.create({
        data: {
          ...sessionData,
          roles: {
            create: sessionData.roles.map((roleName: string) => ({
              role: {
                connectOrCreate: {
                  where: { name: roleName },
                  create: { name: roleName }
                }
              }
            }))
          },
          skills: {
            create: sessionData.skills.map((skillName: string) => ({
              skill: {
                connectOrCreate: {
                  where: { name: skillName },
                  create: { name: skillName }
                }
              }
            }))
          },
          timeZone: {
            connectOrCreate: {
              where: { timeZone: sessionData.timeZone },
              create: { timeZone: sessionData.timeZone }
            }
          }
        }
      })

      session.destroy((err: any) => {
        if (err) console.error('Помилка сесії:', err)
      })

      // Створення нового JWT токена
      const accessToken = jwt.sign(
        { userId: newUser.id, email: newUser.email },
        config.JWT_SECRET,
        { expiresIn: '30d' }
      )

      // Повертаємо токен, щоб фронтенд міг його зберегти
      return {
        message: 'Користувач успішно зареєстрований',
        token: accessToken
      }
    } catch (error) {
      console.error('Помилка при створені користувача:', error)
      throw new Error('Помилка при створені користувача.')
    }
  }

  async login(data: LoginUserDto) {
    const { email, password } = data
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (!existingUser) {
      const error: any = new Error('Користувача не існує.')
      error.status = 404
      throw error
    }
    const isPasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password
    )
    if (!isPasswordCorrect) {
      const error: any = new Error('Неправильний пароль.')
      error.status = 401
      throw error
    }

    const accessToken = await jwt.sign(
      { userId: existingUser.id, email: existingUser.email },
      config.JWT_SECRET,
      { expiresIn: '30d' }
    )

    return accessToken
  }

  async checkExistUser(email: string) {
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    return existingUser
  }
}

export default AuthService
