import { Response } from 'express'
import { NoticeService } from '../services/notice.service'
// import { LoginUserDto } from '../types/dto/LoginUserDto'
// import { RegisterUserDto } from '../types/dto/RegisterUserDto'

export class NoticeController {
  static skills = async (res: Response): Promise<any> => {
    try {
      const skillsResult = await NoticeService.skills()

      return res.json(skillsResult)
    } catch (error: any) {
      return res.status(400).json({ message: error.message })
    }
  }
}
export const skillsAll = async (res: Response): Promise<any> => {
  try {
    const skillsResult = await NoticeService.skills()

    res.json(skillsResult)
  } catch (error: any) {
    res.json({ message: error.message })
  }
}
