import { Request, Response, NextFunction } from 'express'
import PositionService from '../services/position.service'

export default class PositionController {
  constructor(private positionService: PositionService) {}

  getAllPositions = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const projectId = Number(req.params.projectId)
      if (isNaN(projectId)) {
        res.status(400).json({ success: false, message: 'Невірний projectId' })
      }

      const positions = await this.positionService.getAllPositions(projectId)
      res.status(200).json({ success: true, positions })
    } catch (error) {
      next(error)
    }
  }

  getPositionById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const projectId = Number(req.params.projectId)
      const positionId = Number(req.params.positionId)

      if (isNaN(projectId) || isNaN(positionId)) {
        res
          .status(400)
          .json({ success: false, message: 'Невірний формат ідентифікаторів' })
      }

      const position = await this.positionService.getPositionById(
        projectId,
        positionId
      )
      res.status(200).json({ success: true, position })
    } catch (error) {
      next(error)
    }
  }

  createdPosition = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const projectId = Number(req.params.projectId)
      const { positionId, positionTotal, positionCurrent, skills } = req.body

      if (
        isNaN(projectId) ||
        isNaN(positionId) ||
        isNaN(positionTotal) ||
        isNaN(positionCurrent)
      ) {
        res.status(400).json({
          success: false,
          message: 'Невірні або відсутні параметри'
        })
      }

      const data = await this.positionService.createProjectPositionWithSkills({
        projectId,
        positionId,
        positionTotal,
        positionCurrent,
        skills
      })

      res.status(200).json({
        success: true,
        message: 'Позиція успішно створена',
        data
      })
    } catch (error: any) {
      // Перевірка на повідомлення про перевищення ліміту
      if (error.message?.includes('максимальної кількості позицій')) {
        res.status(400).json({
          success: false,
          message: error.message
        })
      }

      next(error)
    }
  }

  updatePosition = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const projectId = Number(req.params.projectId)
      const positionId = Number(req.params.positionId)

      if (isNaN(projectId) || isNaN(positionId)) {
        res.status(400).json({
          success: false,
          message: 'Невірний формат ідентифікаторів'
        })
      }

      const { positionTotal, positionCurrent, skills } = req.body

      if (
        typeof positionTotal !== 'number' ||
        typeof positionCurrent !== 'number'
      ) {
        res.status(400).json({
          success: false,
          message: 'Відсутні або некоректні обовʼязкові поля'
        })
      }

      const position = await this.positionService.updatePosition({
        projectId,
        positionId,
        positionTotal,
        positionCurrent,
        skills
      })

      res.status(200).json({ success: true, position })
    } catch (error) {
      next(error)
    }
  }

  deletePosition = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const projectId = Number(req.params.projectId)
      const positionId = Number(req.params.positionId)

      if (isNaN(projectId) || isNaN(positionId)) {
        res.status(400).json({
          success: false,
          message: 'Невірний формат ідентифікаторів'
        })
      }

      const data = await this.positionService.deletePosition(
        projectId,
        positionId
      )

      res.status(200).json({
        success: true,
        message: 'Позиція успішно видалена!',
        data
      })
    } catch (error) {
      next(error)
    }
  }

  deletePositions = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { projectId, positionIds } = req.body

      if (
        typeof projectId !== 'number' ||
        !Array.isArray(positionIds) ||
        positionIds.length === 0
      ) {
        res.status(400).json({
          success: false,
          message:
            'Обовʼязкові projectId (number) та масив positionIds (number[])'
        })
      }

      const result = await this.positionService.deletePositions(
        projectId,
        positionIds
      )

      if (result.count === 0) {
        res.status(404).json({
          success: false,
          message: 'Позицій для видалення не знайдено!'
        })
      }

      res.status(200).json({
        success: true,
        message: `${result.count} позицій успішно видалено!`
      })
    } catch (error) {
      next(error)
    }
  }
}
