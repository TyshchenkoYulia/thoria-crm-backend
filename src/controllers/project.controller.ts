// Створення, перегляд, оновлення проектів
import { NextFunction, Request, Response } from 'express'
import ProjectService from '../services/project.service'

class ProjectController {
  constructor(private projectService: ProjectService) {}

  getProjects = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const page = Number(req.query.page) || 1
      const perPage = Number(req.query.per_page) || 12
      const sortDate = req.query.sort_date === 'asc' ? 'asc' : 'desc'
      const q = typeof req.query.q === 'string' ? req.query.q : undefined // Пошуковий запит (q)

      // Фільтрація статусів: використовуємо 'any', якщо нічого не передано
      const filterStatus = Array.isArray(req.query.filter_status)
        ? req.query.filter_status
        : req.query.filter_status
          ? [req.query.filter_status]
          : ['any']

      // Фільтрація ролей: підтримуємо кілька ролей або 'any'
      const filterRole = Array.isArray(req.query.filter_role)
        ? req.query.filter_role
        : req.query.filter_role
          ? [req.query.filter_role]
          : ['any']

      const filters = {
        status: filterStatus as string[],
        role: filterRole as string[]
      }

      const projects = await this.projectService.getProjects({
        filters,
        q,
        page,
        per_page: perPage,
        sortDate
      })

      res.status(200).json({ projects })
    } catch (error) {
      console.error(error)
      next(error)
    }
  }
  getProjectById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id)
      const project = await this.projectService.getProjectById(id)
      res.status(200).json({ project })
    } catch (error) {
      next(error)
    }
  }

  deleteProject = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params
      const project = await this.projectService.deleteProjectById(+id)
      res.status(200).json({ message: 'Проєкт успішно видалено', project })
    } catch (error) {
      console.error(error)
      next(error)
    }
  }
}

export default ProjectController
