import express, { NextFunction, Request, Response } from 'express'
import session from 'express-session'
import authRoutes from '../routes/auth.routes'
import noticesRoutes from '../routes/notices.routes'
import prisma from './prismaClient'
import { setupSwagger } from '../docs/swagger'

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(
  session({
    secret: 'crm-system',
    resave: true,
    saveUninitialized: false,
    cookie: { secure: false, httpOnly: true, maxAge: 1000 * 60 * 10 }
  })
)

app.get('/', (req, res) => {
  res.send('CRM API is running...')
})

app.use('/auth', authRoutes)
app.use('/notices', noticesRoutes)
setupSwagger(app) //підключення документації swagger до сервера
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Content-Type', 'application/json')

  const status = err.status || 500
  const message = err.message || 'Internal Server Error'

  res.status(status).json({
    message: message,
    status: status
  })
})

prisma
  .$connect()
  .then(() => console.log('Connected to PostgreSQL via Prisma'))
  .catch((err: any) => {
    console.error('Database connection error:', err)
    process.exit(1)
  })

process.on('SIGINT', async () => {
  await prisma.$disconnect()
  console.log('Disconnected from database')
  process.exit(0)
})

export default app
