import { Router } from 'express'
import StakeholderController from '../controllers/stakeholder.controller'
import StakeholderService from '../services/stakeholder.service'

const router = Router({ mergeParams: true })
const stakeholderController = new StakeholderController(
  new StakeholderService()
)
router.post('/', stakeholderController.createStakeholder)
router.get('/', stakeholderController.getStakeholdersByProjectId)
router.get('/:stakeholderId', stakeholderController.getStakeholderById)
router.delete('/:stakeholderId', stakeholderController.deleteStakeholder)

export default router
