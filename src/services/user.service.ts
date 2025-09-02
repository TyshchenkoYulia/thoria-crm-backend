import { ProjectStatus } from './../prismaSeed/data'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import config from '../config/config'
import prisma from '../config/prismaClient'
import { redis } from '../config/redisClient'
import {
  sendPasswordChangedConfirmationEmail,
  sendPasswordResetEmail
} from '../utils/sendEmail'
import {
  AllUsersResponseDto,
  CurrentUserResponseDto,
  DeleteAllUsersResponseDto,
  PasswordResetResponseDto,
  UpdatedUserResponseDto,
  UserDeleteResponseDto,
  UserIdResponseDto
} from '../types/dto/response/UserResponseDto'
import { UpdateUserDto } from '../types/dto/request/UserRequestDto'

class UserService {
  async requestPasswordReset(email: string): Promise<PasswordResetResponseDto> {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      const error: any = new Error('Користувач не зареєстрований.')
      error.status = 404
      throw error
    }

    const token = jwt.sign({ email }, config.JWT_SECRET, { expiresIn: '10m' })
    const resetLink = `${config.CLIENT_DOMAIN}/login/new-password?token=${token}`

    await redis.set(token, email, 'EX', 600)
    await sendPasswordResetEmail(
      user.firstName,
      user.lastName,
      email,
      resetLink
    )

    return { message: 'Лист для відновлення паролю відправлено на пошту.' }
  }

  async passwordReset(
    password: string,
    token: string
  ): Promise<PasswordResetResponseDto> {
    let decoded
    try {
      decoded = jwt.verify(token, config.JWT_SECRET) as { email: string }
    } catch (err) {
      const error: any = new Error('Недійсний або протермінований токен.')
      error.status = 401
      throw error
    }

    const redisEmail = await redis.get(token)
    if (!redisEmail || redisEmail !== decoded.email) {
      const error: any = new Error('Токен недійсний або вже використаний')
      error.status = 400
      throw error
    }

    await redis.del(token)

    const user = await prisma.user.findUnique({
      where: { email: decoded.email }
    })
    if (!user) {
      const error: any = new Error('Користувач не зареєстрований.')
      error.status = 404
      throw error
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword }
    })

    const resetPasswordLink = `${config.CLIENT_DOMAIN}/login/new-password?token=${token}`

    await sendPasswordChangedConfirmationEmail(
      user.firstName,
      user.lastName,
      user.email,
      resetPasswordLink
    )
    return { message: 'Пароль успішно змінено.' }
  }

  async deleteByEmail(email: string): Promise<UserDeleteResponseDto> {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      const error: any = new Error('Користувач не зареєстрований.')
      error.status = 404
      throw error
    }

    await prisma.user.delete({ where: { email: email } })
    return { message: `Користувач ${email} успішно видалений` }
  }

  async getAllUsers(): Promise<AllUsersResponseDto[]> {
    try {
      const users = await prisma.user.findMany({
        where: { isAdmin: false },
        select: {
          id: true,
          userPhoto: true,
          firstName: true,
          lastName: true,
          email: true,
          userStartDate: true,
          roles: {
            select: {
              role: { select: { name: true } }
            }
          },
          projects: {
            select: {
              project: {
                select: {
                  name: true,
                  projectStatus: true
                }
              },
              position: { select: { name: true } }
            }
          }
        }
      })

      const result: AllUsersResponseDto[] = users.map((user) => {
        const projects = user.projects.map((p) => ({
          name: p.project.name,
          projectStatus: p.project.projectStatus,
          position: p.position.name
        }))

        return {
          id: user.id,
          userPhoto: user.userPhoto,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          userStartDate: user.userStartDate,
          roles: user.roles.map((r) => r.role.name),
          projects
        }
      })

      return result
    } catch (error) {
      console.error('Помилка при отриманні користувачів:', error)
      throw new Error('Не вдалося отримати список користувачів')
    }
  }

  async getUserById(id: number): Promise<UserIdResponseDto> {
    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        timeZone: true,
        roles: { include: { role: true } },
        skills: {
          include: {
            skill: {
              select: {
                id: true,
                name: true
              }
            }
          }
        },
        projects: { include: { project: true } }
      }
    })

    if (!user) {
      const error: any = new Error('Користувача не знайдено.')
      error.status = 404
      throw error
    }

    return {
      id: user.id,
      email: user.email,
      target: user.target,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      userPhoto: user.userPhoto || '',
      linkedin: user.linkedin || '',
      timeZone: user.timeZone?.timeZone,
      slack: user.slack || '',
      telegram: user.telegram || '',
      scheduleStart: user.scheduleStart,
      scheduleEnd: user.scheduleEnd,
      userStartDate: user.userStartDate,
      growthPlan: user.growthPlan || '',
      experience: user.experience || '',
      roles: user.roles.map((r: any) => r.role.name),
      skills: user.skills.map((s: any) => s.skill.name),
      projects: user.projects.map((p: any) => p.project.name)
    }
  }

  async getCurrentUser(token: string): Promise<CurrentUserResponseDto> {
    try {
      if (!token || typeof token !== 'string') {
        throw Object.assign(
          new Error('Токен не передано або має неправильний формат.'),
          { status: 400 }
        )
      }

      const decoded = jwt.verify(token, config.JWT_SECRET) as {
        userId?: number | string
        id?: number | string
      }

      const userIdRaw = decoded.userId ?? decoded.id
      const userId = Number(userIdRaw)

      if (!Number.isInteger(userId) || isNaN(userId)) {
        throw Object.assign(new Error('ID користувача має бути числом.'), {
          status: 400
        })
      }

      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          userPhoto: true,
          isAdmin: true
        }
      })

      if (!user) {
        throw Object.assign(new Error('Користувача не знайдено.'), {
          status: 404
        })
      }

      return {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        userPhoto: user.userPhoto || '',
        isAdmin: user.isAdmin
      }
    } catch (error: any) {
      if (error.name === 'TokenExpiredError') {
        throw Object.assign(new Error('Токен прострочений.'), { status: 401 })
      }

      if (error.name === 'JsonWebTokenError') {
        throw Object.assign(new Error('Недійсний токен.'), { status: 401 })
      }

      throw Object.assign(new Error('Помилка обробки токена.'), { status: 401 })
    }
  }

  async deleteAll(): Promise<DeleteAllUsersResponseDto> {
    await prisma.user.deleteMany({})
    return { message: 'Всі користувачі успішно видалені' }
  }

  async updateUserById(
    id: number,
    data: UpdateUserDto
  ): Promise<UpdatedUserResponseDto> {
    const {
      email,
      firstName,
      lastName,
      phone,
      slack,
      telegram,
      linkedin,
      scheduleStart,
      scheduleEnd,
      userPhoto,
      timeZone,
      growthPlan,
      experience,
      roles,
      skills
    } = data

    // Знаходимо timeZoneId (або null)
    const timeZoneRecord = timeZone
      ? await prisma.timeZone.findUnique({ where: { timeZone } })
      : null

    // Видаляємо старі ролі й скіли
    await prisma.roleRegisterToUser.deleteMany({ where: { userId: id } })
    await prisma.skillToUser.deleteMany({ where: { userId: id } })

    // Знаходимо ролі та скіли
    const roleRecords = await prisma.roleRegister.findMany({
      where: { name: { in: roles } }
    })

    const skillRecords = await prisma.skill.findMany({
      where: { name: { in: skills } }
    })

    // Оновлюємо користувача
    const updated = await prisma.user.update({
      where: { id },
      data: {
        email,
        firstName,
        lastName,
        phone,
        userPhoto,
        slack,
        linkedin,
        telegram,
        scheduleStart,
        scheduleEnd,
        growthPlan,
        experience,
        timeZone: timeZoneRecord
          ? { connect: { id: timeZoneRecord.id } }
          : undefined,
        roles: {
          create: roleRecords.map((role) => ({
            role: { connect: { id: role.id } }
          }))
        },
        skills: {
          create: skillRecords.map((skill) => ({
            skill: { connect: { id: skill.id } }
          }))
        }
      },
      include: {
        roles: { include: { role: true } },
        skills: { include: { skill: true } },
        timeZone: true
      }
    })

    return {
      id: updated.id,
      email: updated.email,
      firstName: updated.firstName,
      lastName: updated.lastName,
      phone: updated.phone,
      slack: updated.slack,
      telegram: updated.telegram,
      linkedin: updated.linkedin,
      scheduleStart: updated.scheduleStart,
      scheduleEnd: updated.scheduleEnd,
      userPhoto: updated.userPhoto,
      timeZone: updated.timeZone?.timeZone || null,
      growthPlan: updated.growthPlan,
      experience: updated.experience,
      roles: updated.roles.map((r: any) => r.role.name),
      skills: updated.skills.map((s: any) => s.skill.name)
    }
  }
}

export default UserService
