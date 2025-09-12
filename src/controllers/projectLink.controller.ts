import { Request, Response, NextFunction } from 'express'
import ProjectLinkService from '../services/projectLink.service'

export default class ProjectLinkController {
  constructor(private projectLinkService: ProjectLinkService) {}

  getLinks = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const projectId = parseInt(req.params.projectId, 10)

      if (isNaN(projectId)) {
        res.status(400).json({ message: 'Некоректний projectId' })
        return
      }

      const links = await this.projectLinkService.getLinks({ projectId })
      res.status(200).json({ links })
    } catch (error) {
      next(error)
    }
  }

  createLink = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const projectId = parseInt(req.params.projectId, 10)

      if (isNaN(projectId)) {
        res.status(400).json({ message: 'Некоректний projectId' })
        return
      }

      const projectData = { projectId }
      const linkData = req.body

      const newLink = await this.projectLinkService.createLink(
        projectData,
        linkData
      )

      res
        .status(201)
        .json({ message: 'Посилання успішно створено', link: newLink })
    } catch (error) {
      next(error)
    }
  }

  updateLink = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = {
        projectId: parseInt(req.params.projectId, 10),
        linkId: parseInt(req.params.linkId, 10),
        ...req.body
      }

      if (isNaN(data.projectId) || isNaN(data.linkId)) {
        res.status(400).json({ message: 'Некоректні параметри' })
        return
      }

      const updatedLink = await this.projectLinkService.updateLink(data)

      res.status(200).json({ message: 'Посилання оновлено', link: updatedLink })
    } catch (error) {
      next(error)
    }
  }

  getLinkUrl = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const params = {
        projectId: parseInt(req.params.projectId, 10),
        linkId: parseInt(req.params.linkId, 10)
      }

      if (isNaN(params.projectId) || isNaN(params.linkId)) {
        res.status(400).json({ message: 'Некоректні параметри' })
        return
      }

      const url = await this.projectLinkService.getLinkUrl(params)

      res.status(200).json(url)
    } catch (error) {
      next(error)
    }
  }

  copyLink = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const params = {
        projectId: parseInt(req.params.projectId, 10),
        linkId: parseInt(req.params.linkId, 10)
      }

      if (isNaN(params.projectId) || isNaN(params.linkId)) {
        res.status(400).json({ message: 'Некоректні параметри' })
        return
      }

      const copiedLink = await this.projectLinkService.copyLink(params)

      res
        .status(201)
        .json({ message: 'Посилання скопійовано', link: copiedLink })
    } catch (error) {
      next(error)
    }
  }

  deleteLink = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const params = {
        projectId: parseInt(req.params.projectId, 10),
        linkId: parseInt(req.params.linkId, 10)
      }

      if (isNaN(params.projectId) || isNaN(params.linkId)) {
        res.status(400).json({ message: 'Некоректні параметри' })
        return
      }

      const deletedLink = await this.projectLinkService.deleteLink(params)

      res.status(200).json({ message: 'Посилання видалено', link: deletedLink })
    } catch (error) {
      next(error)
    }
  }
}
