import Joi from 'joi'

export const updateProjectSchema = Joi.object({
  name: Joi.string().max(100).optional(),
  photo: Joi.string().max(100).optional().allow('', null),
  shortDescription: Joi.string().max(100).optional().allow('', null),
  description: Joi.string().optional().allow('', null),
  goals: Joi.array().items(Joi.string()).optional(),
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
    .optional(),
  sectorId: Joi.number().optional(),
  stakeholderIds: Joi.array()
    .items(Joi.number().integer().positive())
    .optional()
    .default([])
})
