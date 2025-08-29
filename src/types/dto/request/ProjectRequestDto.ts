export interface CreateProjectDto {
  name: string
  photo?: string | null
  shortDescription?: string
  description?: string
  goals: string[]
  projectStartDate: Date
  deadline?: Date | null
  projectStatus: ProjectStatusType
  sectorId: number
  stakeholderIds?: number[]
  links?: CreateProjectLinkDto[]
}

export interface CreateProjectLinkDto {
  url: string
  name: LinkNameType
  isMain?: boolean
  comment?: string | null
}

export type ProjectStatusType =
  | 'staffed'
  | 'unstaffed'
  | 'completed'
  | 'incomplete'
  | 'frozen'
  | 'blocked'

export type LinkNameType =
  | 'Slack'
  | 'Telegram'
  | 'MicrosoftTeams'
  | 'Discord'
  | 'Notion'
  | 'Confluence'
  | 'GoogleDocs'
  | 'Markdown'
  | 'GitHub'
  | 'GitLab'
  | 'Bitbucket'
  | 'AzureDevOpsRepos'
  | 'Figma'
  | 'AdobeXD'
  | 'Zeplin'
  | 'InVision'
  | 'Sketch'
  | 'Jira'
  | 'Trello'
  | 'ClickUp'
  | 'Asana'
  | 'TestRail'
  | 'Selenium'
  | 'Postman'
  | 'JMeter'
