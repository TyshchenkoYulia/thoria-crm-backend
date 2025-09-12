// Маршрути для роботи з проектами
import express from 'express'
import ProjectController from '../controllers/project.controller'
import ProjectService from '../services/project.service'
import projectLinkRoutes from './projectLink.routes'
import stakeholderRoutes from './stakeholder.routes'
import positionsRoutes from './position.routes'
import userProject from './userProject.routes'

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
router.use('/:projectId/user-project', userProject)
router.use('/:projectId/links', projectLinkRoutes)
router.use('/:projectId/stakeholders', stakeholderRoutes)
router.use('/:projectId/positions', positionsRoutes)
router.delete(
  '/:id',
  projectController.deleteProjectValidation,
  projectController.deleteProject
)

export default router
