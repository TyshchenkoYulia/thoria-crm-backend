import express from 'express'

import PositionController from '../controllers/position.controller'
import RoleService from '../services/position.service'

const router = express.Router()
const controller = new PositionController(new RoleService())

router.get('/:id', controller.getPositionById)
router.get('/', controller.getAllPositions)
router.post('/', controller.createPosition)
router.delete('/:id', controller.deletePosition)
router.patch('/:id', controller.updatePosition)
router.delete('/', controller.deletePositions)

export default router
