import dotenv from 'dotenv'
import Joi from 'joi'

dotenv.config()

const envSchema = Joi.object({
  DATABASE_URL: Joi.string().required(),
  REDIS_HOST: Joi.string().required(),
  REDIS_PORT: Joi.number().required(),
  REDIS_PASSWORD: Joi.string().required(),
  PORT: Joi.number().required(),
  JWT_SECRET: Joi.string().required(),
  SMTP_FROM: Joi.string().email().required(),
  SMTP_HOST: Joi.string().required(),
  SMTP_PORT: Joi.number().required(),
  SMTP_USER: Joi.string().required(),
  SMTP_PASSWORD: Joi.string().required(),
  APP_DOMAIN: Joi.string().uri().required(),
  CLIENT_DOMAIN: Joi.string().uri().required(),
  CORS_DOMAINS: Joi.array().items(Joi.string().required()),
}).unknown(true)

const { error, value: envVars } = envSchema.validate(process.env, {
  abortEarly: false
  // allowUnknown: true, // Дозволяє інші змінні середовища, якщо потрібно
})

if (error) {
  console.error('Invalid environment variables:', error.details)
  process.exit(1)
}

const config = {
  databaseUrl: envVars.DATABASE_URL,
  PORT: envVars.PORT,
  REDIS_HOST: envVars.REDIS_HOST,
  REDIS_PORT: envVars.REDIS_PORT,
  REDIS_PASSWORD: envVars.REDIS_PASSWORD,
  JWT_SECRET: envVars.JWT_SECRET,
  SMTP_FROM: envVars.SMTP_FROM,
  SMTP_HOST: envVars.SMTP_HOST,
  SMTP_PORT: envVars.SMTP_PORT,
  SMTP_USER: envVars.SMTP_USER,
  SMTP_PASSWORD: envVars.SMTP_PASSWORD,
  APP_DOMAIN: envVars.APP_DOMAIN,
  CLIENT_DOMAIN: envVars.CLIENT_DOMAIN,
  CORS_DOMAINS: envVars.CORS_DOMAINS,
}

export default config
