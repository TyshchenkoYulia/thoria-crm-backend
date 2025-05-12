import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import config from '../config/config'
import prisma from '../config/prismaClient'
import { redis } from '../config/redisClient'
import {
  RoleRegisterToUser,
  Skills,
  Project,
  Stakeholder
} from '../types/dto/UserDto'
import { sendPasswordResetEmail } from '../utils/sendEmail'

class UserService {
  async requestPasswordReset(email: string) {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      const error: any = new Error('Користувач не зареєстрований.')
      error.status = 404
      throw error
    }

    const token = jwt.sign({ email }, config.JWT_SECRET, { expiresIn: '10m' })

    const resetLink = `${config.CLIENT_DOMAIN}/login/new-password?token=${token}`

    await redis.set(token, email, 'EX', 600)

    await sendPasswordResetEmail(user.firstName, email, resetLink)

    return 'Лист для відновлення паролю відправлено на пошту.'
  }

  async passwordReset(password: string, token: string) {
    let decoded
    try {
      decoded = jwt.verify(token, config.JWT_SECRET) as { email: string }
    } catch (err) {
      throw new Error('Недійсний або протермінований токен.')
    }

    const redisEmail = await redis.get(token)
    if (!redisEmail || redisEmail !== decoded.email) {
      throw new Error('Токен недійсний або вже використаний')
    }
    await redis.del(token)

    const user = await prisma.user.findUnique({
      where: { email: decoded.email }
    })

    if (!user) {
      throw new Error('Користувач не зареєстрований.')
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword }
    })

    return 'Пароль успішно змінено.'
  }

  async deleteByEmail(email: string) {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      throw new Error('Користувач не зареєстрований.')
    }
    await prisma.user.delete({ where: { email: email } })
    return `Користувач ${email} успішно  видалений`
  }

  async deleteAll() {
    await prisma.user.deleteMany({})
    return 'Всі користувачі успішно видалені'
  }
  async getAllUsers() {
    return prisma.user.findMany()
  }
  async getUserById(id: number) {
    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        roles: {
          select: { name: true }
        },
        skills: {
          select: { skill_name: true }
        },
        projects: {
          include: {
            sector: {
              select: { sector_name: true }
            },
            projectStatus: {
              select: {
                staffed: true,
                unstaffed: true,
                blocked: true,
                frozen: true,
                completed: true
              }
            },
            stakeholders: {
              select: {
                firstName: true,
                lastName: true,
                email: true
              }
            }
          }
        },
        timeZone: {
          select: {
            label: true
          }
        },
        reviews: {
          select: {
            id: true,
            nameFrom: true,
            message: true,
            date: true
          }
        }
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
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      userPhoto: user.userPhoto,
      linkedin: user.linkedin,
      timeZone: user.timeZone?.label,
      slack: user.slack,
      telegram: user.telegram,
      scheduleStart: user.scheduleStart,
      scheduleEnd: user.scheduleEnd,
      userStartDate: user.userStartDate,
      isVerified: user.isVerified,
      growthPlan: user.growthPlan,
      experience: user.experience,
      target: user.target,
      roles: user.roles.map((role: RoleRegisterToUser) => role.name),
      skills: user.skills.map((skill: Skills) => skill.skill_name),
      projects: user.projects.map((project: Project) => ({
        name: project.name,
        photo: project.photo,
        shortDescription: project.shortDescription,
        description: project.description,
        goals: project.goals,
        projectStartDate: project.projectStartDate,
        deadline: project.deadline,
        projectStatus: project.projectStatus,
        sector: project.sector,
        stakeholders: project.stakeholders.map((stakeholder: Stakeholder) => ({
          firstName: stakeholder.firstName,
          lastName: stakeholder.lastName,
          email: stakeholder.email
        }))
      })),
      reviews: user.reviews
    }
  }
}

export default UserService
