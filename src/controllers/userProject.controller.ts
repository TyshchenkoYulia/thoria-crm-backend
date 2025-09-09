import { Request, Response, NextFunction } from 'express'
import UserProjectService from '../services/userProject.service'
import ApiError from '../utils/ApiError'
import {
  addUserToProjectDto,
  GetUsersByProjectDto
} from '../types/dto/request/UserProjectRequestDto'

export default class UserProjectController {
  constructor(private userProjectService: UserProjectService) {}

  addUserToProject = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { user_id, project_id, position_id } =
        req.body as addUserToProjectDto

      if (!user_id || !project_id || !position_id) {
        res.status(400).json({ message: 'Невірні дані запиту' })
      }

      const userProject = await this.userProjectService.addUserToProject({
        user_id,
        project_id,
        position_id
      })

      res.status(201).json(userProject)
    } catch (error) {
      next(error)
    }
  }

  getUsersByProject = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const projectId = parseInt(req.params.projectId, 10)

      if (isNaN(projectId)) {
        throw new ApiError(400, 'Некоректний projectId')
      }

      const users = await this.userProjectService.getUsersByProject({
        projectId
      })
      res.json(users)
    } catch (error) {
      next(error)
    }
  }

  getUserProject = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user_id = parseInt(req.params.user_id, 10)
      const project_id = parseInt(req.params.projectId, 10)
      const position_id = parseInt(req.params.position_id, 10)

      if ([user_id, project_id, position_id].some(isNaN)) {
        throw new ApiError(400, 'Некоректні параметри')
      }

      const user = await this.userProjectService.getUserProject({
        user_id,
        project_id,
        position_id
      })

      res.json(user)
    } catch (error) {
      next(error)
    }
  }

  deleteUserFromProject = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user_id = parseInt(req.params.user_id, 10)
      const project_id = parseInt(req.params.project_id, 10)
      const position_id = parseInt(req.params.position_id, 10)

      if (!user_id || !project_id || !position_id) {
        res.status(400).json({ message: 'Невірні дані запиту' })
      }

      const result = await this.userProjectService.deleteUserFromProject({
        user_id,
        project_id,
        position_id
      })

      res.status(200).json(result)
    } catch (error) {
      next(error)
    }
  }
}
