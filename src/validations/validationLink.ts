import Joi from 'joi'
import { LinkName } from '@prisma/client'

export const createLinkSchema = Joi.object({
  url: Joi.string().uri().required(),
  name: Joi.string()
    .valid(...Object.values(LinkName))
    .required(),
  isMain: Joi.boolean().optional(),
  comment: Joi.string().allow('').optional()
})

export const updateLinkSchema = Joi.object({
  url: Joi.string().uri().optional(),
  name: Joi.string()
    .valid(...Object.values(LinkName))
    .optional(),
  isMain: Joi.boolean().optional(),
  comment: Joi.string().allow('').optional()
})
