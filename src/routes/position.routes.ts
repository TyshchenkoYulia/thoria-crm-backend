import express from 'express'
import PositionController from '../controllers/position.controller'
import PositionService from '../services/position.service'

const router = express.Router({ mergeParams: true })
const controller = new PositionController(new PositionService())

router.get('/', controller.getAllPositions)
router.get('/:positionId', controller.getPositionById)
router.post('/', controller.createdPosition)
router.patch('/:positionId', controller.updatePosition)
router.delete('/:positionId', controller.deletePosition)
router.delete('/', controller.deletePositions)

export default router
