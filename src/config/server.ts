// Налаштування сервера Express
import express, { NextFunction, Request, Response } from 'express'
import authRoutes from '../routes/auth.routes'
import noticesRoutes from '../routes/notices.routes'
import prisma from './prismaClient'

const app = express()

app.use(express.json())

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Content-Type', 'application/json')
  const status = err.status || 400
  const message = err.message || 'Internal Server Error'

  res.status(status).json({ error: message })
})

app.get('/', (req, res) => {
  res.send('CRM API is running...')
})

app.use('/auth', authRoutes)
app.use('/notices', noticesRoutes)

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
