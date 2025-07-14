import Joi from 'joi'

export const validationSchemaUpdateUser = Joi.object({
  email: Joi.string().email().required(),
  firstName: Joi.string().max(100).required(),
  lastName: Joi.string().max(100).required(),
  phone: Joi.string().max(20).required(),
  slack: Joi.string().allow('', null),
  telegram: Joi.string().allow('', null),
  linkedin: Joi.string().uri().allow('', null),
  scheduleStart: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .required(),
  scheduleEnd: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .required(),
  userPhoto: Joi.string().allow('', null),
  timeZone: Joi.string().allow('', null),
  growthPlan: Joi.string().allow('', null),
  experience: Joi.string().allow('', null),
  roles: Joi.array().items(Joi.string()).required(),
  skills: Joi.array().items(Joi.string()).required()
})
