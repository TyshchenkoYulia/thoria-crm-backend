import { Request, Response, NextFunction } from 'express'
import UserProjectService from '../services/userProject.service'

export default class UserProjectController {
  constructor(private userProjectService: UserProjectService) {}

  addUserToProject = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { user_id, project_id } = req.body
      const result = await this.userProjectService.addUserToProject(
        Number(user_id),
        Number(project_id)
      )
      res.status(201).json({
        message: 'Користувача успішно додано до проєкту',
        data: result
      })
    } catch (error) {
      next(error)
    }
  }

  getUsersByProject = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { project_id } = req.params
      const users = await this.userProjectService.getUsersByProject(
        Number(project_id)
      )
      res.json(users)
    } catch (error) {
      next(error)
    }
  }

  getUserProject = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { user_id, project_id } = req.params
      const user = await this.userProjectService.getUserProject(
        Number(user_id),
        Number(project_id)
      )
      res.json(user)
    } catch (error) {
      next(error)
    }
  }

  deleteUserFromProject = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { user_id, project_id } = req.params
      const result = await this.userProjectService.deleteUserFromProject(
        Number(user_id),
        Number(project_id)
      )
      res.json(result)
    } catch (error) {
      next(error)
    }
  }
}
