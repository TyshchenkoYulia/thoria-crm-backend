// Маршрути для роботи з проектами
import express from 'express'
import ProjectController from '../controllers/project.controller'
import ProjectService from '../services/project.service'

const projectController = new ProjectController(new ProjectService())
const router = express.Router()

router.get('/', projectController.getProjects)

router.delete('/:id', projectController.deleteProject)

export default router
