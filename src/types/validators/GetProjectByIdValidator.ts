import Joi from 'joi'

export const getProjectByIdSchema = Joi.object({
  id: Joi.number().integer().positive().required()
})
