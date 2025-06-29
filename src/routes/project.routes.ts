// Маршрути для роботи з проектами
import express from 'express'
import ProjectController from '../controllers/project.controller'
import ProjectService from '../services/project.service'
import projectLinkRoutes from './projectLink.routes'
import stakeholderRoutes from './stakeholder.routes'

const router = express.Router()
const projectService = new ProjectService()
const projectController = new ProjectController(projectService)

router.post(
  '/',
  projectController.createProjectValidation,
  projectController.createProject
)
router.put(
  '/:id',
  projectController.updateProjectValidation,
  projectController.updateProject
)
router.get(
  '/',
  projectController.getProjectsValidation,
  projectController.getProjects
)
router.get(
  '/:id',
  projectController.getProjectByIdValidation,
  projectController.getProjectById
)
router.use('/:id/links', projectLinkRoutes)
router.use('/:id/stakeholders', stakeholderRoutes)
router.delete(
  '/:id',
  projectController.deleteProjectValidation,
  projectController.deleteProject
)

export default router
