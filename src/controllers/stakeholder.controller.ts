import { NextFunction, Request, Response } from 'express'
import StakeholderService from '../services/stakeholder.service'

class StakeholderController {
  constructor(private stakeholderService: StakeholderService) {}
  getStakeholders = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const projectId = parseInt(req.params.id)

      const stakeholders =
        await this.stakeholderService.getStakeholders(projectId)
      res.json(stakeholders)
    } catch (error) {
      next(error)
    }
  }

  getStakeholderById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id, 10)

      const stakeholder = await this.stakeholderService.getStakeholderById(id)
      res.json(stakeholder)
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === 'Стейкхолдер не знайдений.'
      ) {
        res.status(404).json({ message: 'Стейкхолдер не знайдений' })
        return
      }
      next(error)
    }
  }
}
export default StakeholderController
