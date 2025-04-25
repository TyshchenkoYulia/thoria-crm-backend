import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import config from '../config/config'
import prisma from '../config/prismaClient'
import { redis } from '../config/redisClient'
import { LoginUserDto } from '../types/dto/LoginUserDto'
import { RegisterUserDto } from '../types/dto/RegisterUserDto'
import { sendAuthenticationEmail } from '../utils/sendEmail'

class AuthService {
  async register(data: RegisterUserDto) {
    const email = data.email
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      throw new Error('Користувач вже зареєстрований.')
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

    await sendAuthenticationEmail(data.firstName, email, verificationLink)

    return 'Лист підтвердження відправлено на пошту.'
  }

  async verifyEmail(token: string, session: any) {
    try {
      const redisData = await redis.get(token)

      console.log('REDIS RAW DATA:', redisData) // ✅ Додано

      if (!redisData) {
        throw new Error('Сесія закінчилась або токен недійсний.')
      }

      const sessionData = JSON.parse(redisData)

      console.log('SESSION DATA:', sessionData) // ✅ Додано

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

      return {
        message: 'Користувач успішно зареєстрований',
        user: newUser.email
      }
    } catch (error) {
      console.error('Помилка при створенні користувача:', error)
      throw new Error('Помилка при створені користувача.')
    }
  }

  async login(data: LoginUserDto) {
    const { email, password } = data
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (!existingUser) {
      throw new Error('Користувача не існує.')
    }
    const isPasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password
    )
    if (!isPasswordCorrect) {
      throw new Error('Неправильний пароль.')
    }

    const accessToken = await jwt.sign(
      { userId: existingUser.id, email: existingUser.email },
      config.JWT_SECRET,
      { expiresIn: '1h' }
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
