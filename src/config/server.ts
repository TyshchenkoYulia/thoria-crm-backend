// Налаштування сервера Express
import cors from 'cors'
import express from 'express'
import authRoutes from '../routes/auth.routes'
import prisma from './prismaClient'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('CRM API is running...')
})

app.use('/auth', authRoutes)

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
