import Joi from 'joi'

export const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string()
    .length(6)
    .pattern(/^\d{6}$/)
    .required()
    .messages({
      'string.pattern.base': 'Пароль повинен містити рівно 6 цифр.'
    }),
  firstName: Joi.string().max(10).required(),
  lastName: Joi.string().max(10).required(),
  target: Joi.string().valid('TRAINEE', 'MENTOR', 'PARTNER').required(),
  phone: Joi.string().max(20).required(),
  scheduleStart: Joi.string().required(),
  scheduleEnd: Joi.string().required(),
  userStartDate: Joi.date().default(() => new Date()),
  isVerified: Joi.boolean().default(false),
  isAdmin: Joi.boolean().default(false)
})

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
})
