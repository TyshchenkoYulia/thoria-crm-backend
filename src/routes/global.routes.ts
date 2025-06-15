import express from 'express'
import auth from './auth.routes'
import notices from './notices.routes'
import users from './user.routes'
import projects from './project.routes'
import userProject from './userProject.routes'

const router = express.Router()

router.use('/auth', auth)
router.use('/notices', notices)
router.use('/users', users)
router.use('/projects', projects)
router.use('/user-project', userProject)

export default router
