import { NextFunction, Request, Response } from 'express'
import StakeholderService from '../services/stakeholder.service'

class StakeholderController {
  constructor(private stakeholderService: StakeholderService) {}

  createStakeholder = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const projectId = parseInt(req.params.projectId, 10)
      if (isNaN(projectId)) {
        res.status(400).json({ message: 'Некоректний projectId' })
        return
      }

      const { email, firstName, lastName, phone } = req.body

      const stakeholder = await this.stakeholderService.createStakeholder(
        { email, firstName, lastName, phone },
        projectId
      )

      res.status(201).json(stakeholder)
    } catch (error) {
      next(error)
    }
  }

  getStakeholders = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const projectId = parseInt(req.params.projectId, 10)
      if (isNaN(projectId)) {
        res.status(400).json({ message: 'Некоректний projectId' })
        return
      }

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
      const id = parseInt(req.params.stakeholderId, 10)
      if (isNaN(id)) {
        res.status(400).json({ message: 'Некоректний id стейкхолдера' })
        return
      }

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

  deleteStakeholder = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const stakeholderId = parseInt(req.params.stakeholderId, 10)
      const projectId = parseInt(req.params.projectId, 10)
      if (isNaN(stakeholderId) || isNaN(projectId)) {
        res.status(400).json({ message: 'Некоректні параметри' })
        return
      }

      await this.stakeholderService.deleteStakeholder(stakeholderId, projectId)

      res.status(204).send()
    } catch (error) {
      next(error)
    }
  }
}

export default StakeholderController
