import Joi from 'joi'

export const updateProjectSchema = Joi.object({
  name: Joi.string().max(100).optional(),
  photo: Joi.string().max(100).optional().allow('', null),
  shortDescription: Joi.string().max(100).optional().allow('', null),
  description: Joi.string().optional().allow('', null, ''),
  goals: Joi.array().items(Joi.string()).optional(),
  projectStartDate: Joi.date().optional().allow(null, ''),
  deadline: Joi.date().optional().allow(null, ''),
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
  sectorId: Joi.alternatives([
    Joi.number(),
    Joi.string().pattern(/^\d+$/)
  ]).optional(),
  stakeholderIds: Joi.array()
    .items(Joi.number().integer().positive())
    .optional(),
  links: Joi.array()
    .items(
      Joi.object({
        url: Joi.string().uri().required(),
        name: Joi.string()
          .valid(
            'Slack',
            'Telegram',
            'MicrosoftTeams',
            'Discord',
            'Notion',
            'Confluence',
            'GoogleDocs',
            'Markdown',
            'GitHub',
            'GitLab',
            'Bitbucket',
            'AzureDevOpsRepos',
            'Figma',
            'AdobeXD',
            'Zeplin',
            'InVision',
            'Sketch',
            'Jira',
            'Trello',
            'ClickUp',
            'Asana',
            'TestRail',
            'Selenium',
            'Postman',
            'JMeter'
          )
          .required(),
        isMain: Joi.boolean().optional(),
        comment: Joi.string().allow(null, '').optional()
      })
    )
    .optional()
})
