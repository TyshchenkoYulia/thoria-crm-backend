import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import config from '../config/config'
import prisma from '../config/prismaClient'
import { redis } from '../config/redisClient'
import {
  CheckUserDto,
  LoginUserDto,
  RegisterUserDto,
  VerifyEmailDto
} from '../types/dto/request/AuthRequestDto'
import { sendAuthenticationEmail } from '../utils/sendEmail'
import {
  CheckUserResponseDto,
  LoginResponseDto,
  RegisterResponseDto,
  VerifyEmailResponseDto
} from '../types/dto/response/AuthResponseDto'

class AuthService {
  async register(data: RegisterUserDto): Promise<RegisterResponseDto> {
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

    // console.log(verificationLink)
    await sendAuthenticationEmail(
      data.firstName,
      data.lastName,
      email,
      verificationLink
    )

    return { message: 'Лист підтвердження відправлено на пошту.' }
  }

  // async verifyEmail(data: VerifyEmailDto): Promise<VerifyEmailResponseDto> {
  //   const { token, session } = data

  //   try {
  //     console.log('TOKEN REDIS:', token)
  //     const redisData = await redis.get(token)

  //     console.log('redis data:', redisData)

  //     if (!redisData) {
  //       throw new Error('Сесія закінчилась або токен недійсний.')
  //     }

  //     const sessionData = JSON.parse(redisData)

  //     await redis.del(token)

  //     const newUser = await prisma.user.create({
  //       data: {
  //         email: sessionData.email,
  //         password: sessionData.password, // уже хешований пароль
  //         firstName: sessionData.firstName,
  //         lastName: sessionData.lastName,
  //         phone: sessionData.phone,
  //         target: sessionData.target,
  //         linkedin: sessionData.linkedin,
  //         scheduleStart: sessionData.scheduleStart,
  //         scheduleEnd: sessionData.scheduleEnd,
  //         isVerified: true,

  //         roles: {
  //           create: sessionData.roles.map((roleName: string) => ({
  //             role: {
  //               connectOrCreate: {
  //                 where: { name: roleName },
  //                 create: { name: roleName }
  //               }
  //             }
  //           }))
  //         },
  //         skills: {
  //           create: sessionData.skills.map((skillName: string) => ({
  //             skill: {
  //               connectOrCreate: {
  //                 where: { name: skillName },
  //                 create: { name: skillName }
  //               }
  //             }
  //           }))
  //         },
  //         timeZone: {
  //           connectOrCreate: {
  //             where: { timeZone: sessionData.timeZone },
  //             create: { timeZone: sessionData.timeZone }
  //           }
  //         }
  //       }
  //     })

  //     session.destroy((err: any) => {
  //       if (err) console.error('Помилка сесії:', err)
  //     })

  //     // Створення нового JWT токена
  //     const accessToken = jwt.sign(
  //       { userId: newUser.id, email: newUser.email },
  //       config.JWT_SECRET,
  //       { expiresIn: '30d' }
  //     )

  //     // Повертаємо токен, щоб фронтенд міг його зберегти
  //     return {
  //       message: 'Користувач успішно зареєстрований',
  //       token: accessToken
  //     }
  //   } catch (error) {
  //     console.error('Помилка при створені користувача:', error)
  //     throw new Error('Помилка при створені користувача.')
  //   }
  // }

  async verifyEmail(token: string): Promise<VerifyEmailResponseDto> {
    const redisData = await redis.get(token)
    if (!redisData) throw new Error('Сесія закінчилась або токен недійсний.')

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

    const accessToken = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      config.JWT_SECRET,
      { expiresIn: '30d' }
    )

    return { message: 'Користувач успішно зареєстрований', token: accessToken }
  }

  // async login(data: LoginUserDto): Promise<LoginResponseDto> {
  //   const { email, password } = data
  //   const existingUser = await prisma.user.findUnique({
  //     where: { email }
  //   })

  //   if (!existingUser) {
  //     const error: any = new Error('Користувача не існує.')
  //     error.status = 404
  //     throw error
  //   }
  //   const isPasswordCorrect = await bcrypt.compare(
  //     password,
  //     existingUser.password
  //   )
  //   if (!isPasswordCorrect) {
  //     const error: any = new Error('Неправильний пароль.')
  //     error.status = 401
  //     throw error
  //   }

  //   const accessToken = await jwt.sign(
  //     { userId: existingUser.id, email: existingUser.email },
  //     config.JWT_SECRET,
  //     { expiresIn: '30d' }
  //   )

  //   return {
  //     message: 'Успішний вхід',
  //     token: accessToken
  //   }
  // }

  async login(email: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      const error: any = new Error('Користувача з таким email не існує.')
      error.status = 404
      throw error
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      const error: any = new Error('Невірний пароль.')
      error.status = 401
      throw error
    }

    // Генеруємо токен з мінімальними даними
    const token = jwt.sign(
      { userId: user.id, email: user.email, isAdmin: user.isAdmin },
      config.JWT_SECRET,
      { expiresIn: '30d' }
    )

    return {
      message: 'Успішний вхід',
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        userPhoto: user.userPhoto || '',
        isAdmin: user.isAdmin
      }
    }
  }

  async checkExistUser(data: CheckUserDto): Promise<CheckUserResponseDto> {
    const { email } = data
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    return { exists: !!existingUser }
  }
}

export default AuthService
