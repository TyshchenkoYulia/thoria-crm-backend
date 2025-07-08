import express from 'express'
import UserProjectService from '../services/userProject.service'
import UserProjectController from '../controllers/userProject.controller'

const router = express.Router({ mergeParams: true })
const userProjectService = new UserProjectService()
const userProjectController = new UserProjectController(userProjectService)

router.post('/', userProjectController.addUserToProject)

router.get('/', userProjectController.getUsersByProject)

router.get('/:user_id', userProjectController.getUserProject)

router.delete('/:user_id', userProjectController.deleteUserFromProject)

export default router
