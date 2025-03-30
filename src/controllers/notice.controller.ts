import { Response, Request, NextFunction } from 'express'
import { NoticeService } from '../services/notice.service'

export class NoticeController {
  static skills = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const skillsResult = await NoticeService.skills()

      res.json(skillsResult)
    } catch (error) {
      next(error)
    }
  }

  static rolesRegister = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const rolesRegisterResult = await NoticeService.rolesRegister()

      res.json(rolesRegisterResult)
    } catch (error) {
      next(error)
    }
  }

  static position = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const positionrResult = await NoticeService.position()

      res.json(positionrResult)
    } catch (error) {
      next(error)
    }
  }

  static sector = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sectorResult = await NoticeService.sector()

      res.json(sectorResult)
    } catch (error) {
      next(error)
    }
  }
}

//skills Получаем массив объектов
// {
//         "id": 3,
//         "name": "JavaScript"
//     },
// rolesRegister Получаем массив объектов
// {
//         "id": 3,
//         "name": "Back-end Developer"
//     },
// position Получаем массив объектов
//  {
//         "id": 20,
//         "name": "Project Manager",
//         "category": "MANAGEMENT"
//     },
// sector Получаем массив объектов
// {
//         "id": 3,
//         "name": "HealthTech"
//     },
