import { Request, Response, NextFunction } from 'express'
import PositionService from '../services/position.service'

class PositionController {
  constructor(private positionService: PositionService) {}

  getAllPositions = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const positions = await this.positionService.getAllPositions()
      res.status(200).json({ success: true, positions })
    } catch (error) {
      next(error)
    }
  }

  getPositionById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id)
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: 'Неправильний формат ідентифікатора'
        })
        return
      }

      const position = await this.positionService.getPositionById(id)

      if (!position) {
        res.status(404).json({ success: false, message: 'Позиція не знайдена' })
        return
      }

      res.status(200).json({ success: true, position })
    } catch (error) {
      next(error)
    }
  }

  createPosition = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, positionTotal, positionCurrent, categoryId, skills } =
        req.body

      if (
        !name ||
        positionTotal === undefined ||
        positionCurrent === undefined
      ) {
        res
          .status(400)
          .json({ success: false, message: `Відсутні обов'язкові поля` })
        return
      }

      if (
        skills &&
        (!Array.isArray(skills) ||
          !skills.every((id) => typeof id === 'number'))
      ) {
        res.status(400).json({
          success: false,
          message: 'Навички мають бути масивом чисел'
        })
        return
      }

      const position = await this.positionService.createPositionWithSkills({
        name,
        positionTotal,
        positionCurrent,
        categoryId,
        skills
      })

      res.status(201).json({ success: true, position })
    } catch (error: any) {
      if (
        error.code === 'P2002' &&
        error.meta?.target?.includes('position_name')
      ) {
        res.status(409).json({
          success: false,
          message: `Роль вже існує в базі данних!`
        })
      } else {
        next(error)
      }
    }
  }

  updatePosition = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id)
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: 'Неправильний формат ідентифікатора'
        })
        return
      }

      const { name, positionTotal, positionCurrent, categoryId, skills } =
        req.body

      if (
        !name ||
        positionTotal === undefined ||
        positionCurrent === undefined
      ) {
        res
          .status(400)
          .json({ success: false, message: `Відсутні обов'язкові поля` })
        return
      }

      if (skills && !Array.isArray(skills)) {
        res.status(400).json({
          success: false,
          message: 'Скілли мають бути масивом ID!'
        })
        return
      }

      const updatedPosition = await this.positionService.updatePosition(id, {
        name,
        positionTotal,
        positionCurrent,
        categoryId,
        skills
      })

      if (!updatedPosition) {
        res
          .status(404)
          .json({ success: false, message: 'Позиція не знайдена!' })
        return
      }

      res.status(200).json({ success: true, updatedPosition })
    } catch (error: any) {
      if (
        error.code === 'P2002' &&
        error.meta?.target?.includes('position_name')
      ) {
        res.status(409).json({
          success: false,
          message: `Роль вже існує в базі данних!`
        })
      } else {
        next(error)
      }
    }
  }

  deletePosition = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id)
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: 'Неправильний формат ідентифікатора!'
        })
        return
      }

      await this.positionService.deletePosition(id)
      res
        .status(200)
        .json({ success: true, message: 'Позиція видалена успішно!' })
    } catch (error) {
      next(error)
    }
  }

  deletePositions = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { ids } = req.body

      if (!Array.isArray(ids) || ids.length === 0) {
        res.status(400).json({
          success: false,
          message: `Масив ідентифікаторів обов'язковий і не може бути порожнім!`
        })
        return
      }

      const result = await this.positionService.deletePositions(ids)

      if (result.count === 0) {
        res.status(404).json({
          success: false,
          message: 'Позицій для видалення не знайдено!'
        })
        return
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

export default PositionController
