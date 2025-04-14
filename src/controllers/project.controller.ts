// Створення, перегляд, оновлення проектів
import { NextFunction, Request, Response } from 'express'
import ProjectService from '../services/project.service'

class ProjectController {
  constructor(private projectService: ProjectService) {}

  async getProjects(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1
      const limit = Number(req.query.per_page) || 12
      const skip = (page - 1) * limit

      const sortDate = req.query.sort_date === 'asc' ? 'asc' : 'desc'

      const filterStatus = Array.isArray(req.query.filter_status)
        ? req.query.filter_status
        : req.query.filter_status
          ? [req.query.filter_status]
          : []

      const filterRole =
        typeof req.query.filter_role === 'string' ? req.query.filter_role : null

      const filters = {
        status: filterStatus as string[],
        role: filterRole
      }

      const projects = await this.projectService.getProjects({
        filters,
        skip,
        limit,
        sortDate
      })

      res.status(200).json({ projects })
    } catch (error) {
      next(error)
    }
  }

  async deleteProject(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params
      const project = await this.projectService.deleteProjectById(+id)
      res.status(200).json({ message: 'Проєкт успішно видалено', project })
    } catch (error) {
      next(error)
    }
  }
}

export default ProjectController
