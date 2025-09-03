import cookieParser from 'cookie-parser'
import cors from 'cors'
import express, { NextFunction, Request, Response } from 'express'
import rateLimit from 'express-rate-limit'
import session from 'express-session'
import helmet from 'helmet'
import morgan from 'morgan'
import { setupSwagger } from '../docs/swagger'
import router from '../routes/global.routes'
import config from './config'
import prisma from './prismaClient'
import { redis } from './redisClient'
import { errorHandler } from '../middlewares/errorHandler'
import path from 'path'

const app = express()
app.set('trust proxy', '172.20.0.5')

app.use(helmet()) // Увімкнення базового захисту

// Обмеження кількості запитів (100 запитів на 15 хвилин)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Забагато запитів з вашого IP, спробуйте пізніше.'
})
app.use('/api', limiter) // Застосування обмеження на всі /api запити

// Налаштування сесій
app.use(
  session({
    secret: 'crm-system', // Секрет для підпису сесій (краще винести в .env)
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // Увімкнути true для HTTPS у продакшені
      httpOnly: true, // Забороняє доступ до cookie з JavaScript
      maxAge: 1000 * 60 * 10 // Час життя сесії: 10 хвилин
    }
  })
)

app.use(morgan('combined')) // Логування запитів у детальному форматі

// Дозвіл запитів з фронтенду
app.use(
  cors({
    origin: config.CORS_DOMAINS.split(';'), // Дозволене джерело (фронтенд)
    credentials: true, // Дозвіл на відправлення cookie
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Дозволені методи
    preflightContinue: false,
    optionsSuccessStatus: 204
  })
)

app.use(express.json()) // Парсинг JSON-тіла запитів
app.use(express.urlencoded({ extended: true })) // Парсинг form-urlencoded даних
app.use(cookieParser()) // Парсинг cookie з запитів

app.use('/images', express.static(path.join(__dirname, '../../public/images')))

// Головні маршрути, що починаються з /api
app.use('/api', router)

setupSwagger(app)

// Глобальний обробник помилок
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Content-Type', 'application/json')
  const status = err.status || 500
  const message = err.message || 'Internal Server Error'

  res.status(status).json({
    message: message,
    status: status
  })
})

// Підключення до бази даних через Prisma
prisma
  .$connect()
  .then(() => console.log('Connected to PostgreSQL(Azure) via Prisma'))
  .catch((err: any) => {
    console.error('Database connection error:', err)
    process.exit(1)
  })

// Закриття підключення до бази даних при зупиненні процесу
process.on('SIGINT', async () => {
  await prisma.$disconnect()
  console.log('Disconnected from database')
  process.exit(0)
})

// Підключення до бази даних Redis
redis.on('connect', () => {
  console.log('Connected to Redis(Azure)')
})

// Закриття підключення до бази даних
redis.on('error', (err: any) => {
  console.error('Redis error:', err)
})

app.use(errorHandler)

export default app
