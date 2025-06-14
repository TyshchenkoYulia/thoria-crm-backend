// Маршрути для роботи з проектами
import express from 'express'
import ProjectController from '../controllers/project.controller'
import ProjectService from '../services/project.service'
import projectLinkRoutes from './projectLink.routes'
import stakeholderRoutes from './stakeholder.routes'

const projectController = new ProjectController(new ProjectService())
const router = express.Router()

router.get('/', projectController.getProjects)
router.get('/:id', projectController.getProjectById)
router.use('/:id/links', projectLinkRoutes)
router.use('/:id/stakeholders', stakeholderRoutes)
router.delete('/:id', projectController.deleteProject)

export default router
