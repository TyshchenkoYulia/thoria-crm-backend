import Joi from 'joi'

export const getProjectsSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  per_page: Joi.number().integer().min(1).max(100).default(12),
  sort_date: Joi.string().valid('asc', 'desc').default('desc'),
  q: Joi.string().allow('').optional(),
  filter_status: Joi.alternatives(
    Joi.string(),
    Joi.array().items(Joi.string())
  ).optional(),
  filter_role: Joi.alternatives(
    Joi.string(),
    Joi.array().items(Joi.string())
  ).optional()
})
