import Joi from 'joi'

export const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required().messages({
    'string.pattern.base': 'Пароль повинен містити мінімум 6 символів.'
  }),
  firstName: Joi.string().max(20).required(),
  lastName: Joi.string().max(20).required(),
  target: Joi.string().valid('TRAINEE', 'MENTOR', 'PARTNER'),
  phone: Joi.string().max(20).required(),
  scheduleStart: Joi.string().required(),
  scheduleEnd: Joi.string().required(),
  userStartDate: Joi.date().default(() => new Date()),
  timeZone: Joi.string().required(),
  linkedin: Joi.string().allow('').optional(),
  // isVerified: Joi.boolean().default(false),
  // isAdmin: Joi.boolean().default(false),
  roles: Joi.array().items(Joi.string()).min(1).required(),
  skills: Joi.array().items(Joi.string()).min(1).required()
})

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
})

export const checkEmailSchema = Joi.object({
  email: Joi.string().email().required()
})

export const passwordResetSchema = Joi.object({
  token: Joi.string().required(),
  password: Joi.string().min(6).required().messages({
    'string.pattern.base': 'Пароль повинен містити мінімум 6 символів.'
  })
})

export const validateTokenSchema = Joi.object({
  token: Joi.string().required().messages({
    'string.base': 'Токен повинен бути рядком.',
    'string.empty': 'Токен не може бути порожнім.',
    'any.required': 'Токен обовʼязковий.'
  })
})
