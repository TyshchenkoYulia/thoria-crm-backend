import Joi from 'joi'

export const createProjectSchema = Joi.object({
  name: Joi.string().max(100).required(),
  photo: Joi.string().max(100).optional().allow('', null),
  shortDescription: Joi.string().max(100).optional().allow('', null),
  description: Joi.string().optional().allow('', null),
  goals: Joi.array().items(Joi.string()).required(),
  projectStartDate: Joi.date().optional(),
  deadline: Joi.date().optional().allow(null),
  projectStatus: Joi.string()
    .valid(
      'staffed',
      'unstaffed',
      'completed',
      'incomplete',
      'frozen',
      'blocked'
    )
    .required(),
  sectorId: Joi.number().required(),
  stakeholderIds: Joi.array()
    .items(Joi.number().integer().positive())
    .optional()
    .allow(null)
    .default([])
})
