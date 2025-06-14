import { Router } from 'express'
import ProjectLinkController from '../controllers/projectLink.controller'
import ProjectLinkService from '../services/projectLink.service'
import {
  validateCreateLinkBody,
  validateUpdateLinkBody
} from '../middlewares/validateBody'

const router = Router({ mergeParams: true })
const projectLinkController = new ProjectLinkController(
  new ProjectLinkService()
)
router.get('/', projectLinkController.getLinks)
router.post('/', validateCreateLinkBody, projectLinkController.createLink)
router.put('/:linkId', validateUpdateLinkBody, projectLinkController.updateLink)
router.post('/:linkId/copy', projectLinkController.copyLink)
router.get('/:linkId/url', projectLinkController.getLinkUrl)
router.delete('/:linkId', projectLinkController.deleteLink)

export default router
