// Маршрути для роботи з проектами
import express from 'express'
import ProjectController from '../controllers/project.controller'
import ProjectService from '../services/project.service'

const router = express.Router()
const projectService = new ProjectService()
const projectController = new ProjectController(projectService)

router.get(
  '/',
  projectController.getProjectsValidation,
  projectController.getProjects
)

router.delete(
  '/:id',
  projectController.deleteProjectValidation,
  projectController.deleteProject
)

export default router
