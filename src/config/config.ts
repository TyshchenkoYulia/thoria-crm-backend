import dotenv from 'dotenv'
import Joi from 'joi'

dotenv.config()

const envSchema = Joi.object({
  DATABASE_URL: Joi.string().required(),
  PORT: Joi.number().required(),
  JWT_SECRET: Joi.string().required()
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
  JWT_SECRET: envVars.JWT_SECRET
}

export default config
