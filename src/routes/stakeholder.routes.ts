import { Router } from 'express'
import StakeholderController from '../controllers/stakeholder.controller'
import StakeholderService from '../services/stakeholder.service'

const router = Router({ mergeParams: true })
const stakeholderController = new StakeholderController(
  new StakeholderService()
)
router.get('/', stakeholderController.getStakeholders)
router.get('/:id', stakeholderController.getStakeholderById)

export default router
