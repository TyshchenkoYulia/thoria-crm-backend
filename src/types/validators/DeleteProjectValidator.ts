import Joi from 'joi'

export const deleteProjectSchema = Joi.object({
  id: Joi.number().integer().positive().required()
})
