// Створення, перегляд, оновлення проектів
import { NextFunction, Request, Response } from 'express'
import ProjectService from '../services/project.service'
import { getProjectsSchema } from '../types/validators/GetProjectsValidator'
import { validateRequestProjects } from '../middlewares/validateRequest'
import { deleteProjectSchema } from '../types/validators/DeleteProjectValidator'
import ApiError from '../utils/ApiError'
import { createProjectSchema } from '../types/validators/CreateProjectValidator'
import { updateProjectSchema } from '../types/validators/UpdateProjectValidator'
import { getProjectByIdSchema } from '../types/validators/getProjectByIdValidation'

class ProjectController {
  constructor(private projectService: ProjectService) {}

  getProjectsValidation = validateRequestProjects(getProjectsSchema, 'query')
  deleteProjectValidation = validateRequestProjects(
    deleteProjectSchema,
    'params'
  )
  getProjectByIdValidation = validateRequestProjects(
    getProjectByIdSchema,
    'params'
  )
  createProjectValidation = validateRequestProjects(createProjectSchema, 'body')
  updateProjectValidation = validateRequestProjects(updateProjectSchema, 'body')

  createProject = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const newProject = await this.projectService.createProject(req.body)
      res
        .status(201)
        .json({ message: 'Проєкт успішно створено', project: newProject })
    } catch (error) {
      console.error(error)
      next(error)
    }
  }

  updateProject = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id)
      const updateData = req.body
      const updatedProject = await this.projectService.updateProject(
        id,
        updateData
      )
      res
        .status(200)
        .json({ message: 'Проєкт успішно оновлено', project: updatedProject })
    } catch (error) {
      console.error(error)
      next(error)
    }
  }

  getProjects = async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Обгортка для маршруту — додамо валідацію
      const { page, per_page, sort_date, q, filter_status, filter_role } =
        req.query as any

      // const filters = {
      //   status: Array.isArray(filter_status)
      //     ? filter_status
      //     : filter_status
      //       ? [filter_status]
      //       : ['any'],
      //   role: Array.isArray(filter_role)
      //     ? filter_role
      //     : filter_role
      //       ? [filter_role]
      //       : ['any']
      // }

      const filters = {
        status: filter_status || ['any'],
        role: filter_role || ['any']
      }

      const projects = await this.projectService.getProjects({
        filters,
        q,
        page: Number(page),
        per_page: Number(per_page),
        sortDate: sort_date
      })

      // Немає проектів за фільтрами
      if (!projects.projects.length) {
        return next(
          new ApiError(404, 'Проєкти за заданими критеріями не знайдено')
        )
      }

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
      console.error(error)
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
