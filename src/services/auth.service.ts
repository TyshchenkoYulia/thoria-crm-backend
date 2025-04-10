import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import config from '../config/config'
import prisma from '../config/prismaClient'
import { LoginUserDto } from '../types/dto/LoginUserDto'
import { RegisterUserDto } from '../types/dto/RegisterUserDto'
import { sendAuthenticationEmail } from '../utils/sendEmail'

class AuthService {
  async register(data: RegisterUserDto, session: any) {
    const email = data.email
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      throw new Error('Користувач вже зареєстрований.')
    }

    const hashedPassword = await bcrypt.hash(data.password, 10)

    session.user = { ...data, password: hashedPassword, isVerified: true }

    const token = jwt.sign({ email }, config.JWT_SECRET, { expiresIn: '10m' })

    const verificationLink = `${config.CLIENT_DOMAIN}/register/verify-email?token=${token}`

    await sendAuthenticationEmail(data.firstName, email, verificationLink)

    return 'Лист підтвердження відправлено на пошту.'
  }

  async verifyEmail(token: string, session: any) {
    try {
      const decoded = jwt.verify(token, config.JWT_SECRET) as { email: string }
      const sessionData = session.user

      console.log('Decoded:', decoded)
      console.log('SessionData:', sessionData)

      if (!sessionData || sessionData.email !== decoded.email) {
        throw new Error('Неправильний токен або закінчився час сесії.')
      }

      const newUser = await prisma.user.create({
        data: {
          ...sessionData,
          roles: {
            connectOrCreate: sessionData.roles.map((role: string) => ({
              where: { name: role },
              create: { name: role }
            }))
          },
          skills: {
            connectOrCreate: sessionData.skills.map((skill: string) => ({
              where: { name: skill },
              create: { name: skill }
            }))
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
