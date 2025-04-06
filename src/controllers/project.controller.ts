// Створення, перегляд, оновлення проектів
import { NextFunction, Request, Response } from 'express'
import ProjectService from '../services/project.service'

class ProjectController {
  constructor(private projectService: ProjectService) {}

  getAllProjects = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page = 1, limit = 12 } = req.query

      // пагінація
      const skip = (Number(page) - 1) * Number(limit)

      const projects = await this.projectService.getAllProjects(
        skip,
        Number(limit)
      )

      res.status(200).json({ projects })
    } catch (error) {
      next(error)
    }
  }

  filterProjects = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page = 1, limit = 12, filters = {} } = req.body

      //  пагінація
      const skip = (Number(page) - 1) * Number(limit)

      const projects = await this.projectService.filterProjects(
        filters,
        skip,
        Number(limit)
      )

      res.json({ projects })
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
