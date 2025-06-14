import Joi from 'joi'

export const createLinkSchema = Joi.object({
  url: Joi.string().uri().required(),
  name: Joi.string().required(),
  isMain: Joi.boolean().optional(),
  comment: Joi.string().allow('').optional()
})

export const updateLinkSchema = Joi.object({
  url: Joi.string().uri().optional(),
  name: Joi.string().optional(),
  isMain: Joi.boolean().optional(),
  comment: Joi.string().allow('').optional()
})
