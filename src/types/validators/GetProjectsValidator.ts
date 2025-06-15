import Joi from 'joi'

export const getProjectsSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  per_page: Joi.number().integer().min(1).default(6),
  sort_date: Joi.string().valid('asc', 'desc').optional(),
  q: Joi.string().allow('', null).optional(),

  filter_status: Joi.array()
    .items(
      Joi.string().valid(
        'unstaffed',
        'staffed',
        'blocked',
        'frozen',
        'completed',
        'any'
      )
    )
    .single() // Дозволяє передати або рядок, або масив
    .default(['any']),

  filter_role: Joi.array().items(Joi.string()).single().default(['any'])
})
