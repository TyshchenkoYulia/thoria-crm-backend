import express from 'express'
import UserProjectService from '../services/userProject.service'
import UserProjectController from '../controllers/userProject.controller'

const router = express.Router()
const userProjectService = new UserProjectService()
const userProjectController = new UserProjectController(userProjectService)

router.post('/', userProjectController.addUserToProject)

router.get('/project/:project_id', userProjectController.getUsersByProject)

router.get('/:user_id/:project_id', userProjectController.getUserProject)

router.delete(
  '/:user_id/:project_id',
  userProjectController.deleteUserFromProject
)

export default router
