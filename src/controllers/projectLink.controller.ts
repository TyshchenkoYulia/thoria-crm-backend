import { Request, Response, NextFunction } from 'express'
import ProjectLinkService from '../services/projectLink.service'

export default class ProjectLinkController {
  constructor(private projectLinkService: ProjectLinkService) {}

  getLinks = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const projectId = parseInt(req.params.id)
      const links = await this.projectLinkService.getLinks(projectId)
      res.status(200).json({ links })
    } catch (error) {
      next(error)
    }
  }

  createLink = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const projectId = parseInt(req.params.id)
      const linkData = req.body
      const newLink = await this.projectLinkService.createLink(
        projectId,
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
      const projectId = parseInt(req.params.id)
      const linkId = parseInt(req.params.linkId)
      const updatedData = req.body
      const updatedLink = await this.projectLinkService.updateLink(
        projectId,
        linkId,
        updatedData
      )
      res.status(200).json({ message: 'Посилання оновлено', link: updatedLink })
    } catch (error) {
      next(error)
    }
  }

  copyLink = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const projectId = parseInt(req.params.id)
      const linkId = parseInt(req.params.linkId)
      const copiedLink = await this.projectLinkService.copyLink(
        projectId,
        linkId
      )
      res
        .status(201)
        .json({ message: 'Посилання скопійовано', link: copiedLink })
    } catch (error) {
      next(error)
    }
  }

  getLinkUrl = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const projectId = parseInt(req.params.id)
      const linkId = parseInt(req.params.linkId)
      const url = await this.projectLinkService.getLinkUrl(projectId, linkId)
      res.status(200).json({ url })
    } catch (error) {
      next(error)
    }
  }

  deleteLink = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const projectId = parseInt(req.params.id)
      const linkId = parseInt(req.params.linkId)
      const deletedLink = await this.projectLinkService.deleteLink(
        projectId,
        linkId
      )
      res.status(200).json({ message: 'Посилання видалено', link: deletedLink })
    } catch (error) {
      next(error)
    }
  }
}
