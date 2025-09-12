import { CreateLinkDto } from './ProjectLinkRequestDto'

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

export interface UpdateProjectDto {
  id: number
  name?: string
  photo?: string
  shortDescription?: string
  description?: string
  goals?: string[]
  projectStartDate?: string
  deadline?: string
  projectStatus?: string
  sectorId?: number
  stakeholderIds?: number[]
  links?: CreateLinkDto[]
}

export interface GetProjectsParamsDto {
  filters: {
    status: string[]
    role: string[]
  }
  // skip: number
  q?: string
  page: number
  per_page: number
  sortDate: 'asc' | 'desc'
}

export interface ProjectId {
  id: number
  name: string
  photo: string | null
  shortDescription: string | null
  description: string | null
  goals: string[]
  projectStartDate: Date
  deadline: Date | null
  projectStatus: ProjectStatusType
  sector: Sector
  stakeholders: StakeholderShort[]
  users: User[]
  positions: ProjectPositionDto[]
  //demos: Demo[]
  links: CreateProjectLinkDto[]
  skills: Skill[]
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

export interface Sector {
  id: number
  name: string
}

export interface StakeholderShort {
  id: number
  firstName: string
  lastName: string
}

export interface Stakeholders extends StakeholderShort {
  email: string
  phone: string
}

export interface User {
  id: number
  firstName: string
  lastName: string
}

export interface ProjectPositionDto {
  id: number
  name: string
  category: Category
  countPosition: {
    current: number
    total: number
  }
  skills: Skill[]
}

export interface Skill {
  id: number
  name: string
}
export interface Category {
  id: number
  name: string
}

export interface Demo {
  id: number
  demoDate: Date
  demoTime: string
  meetingLink: string
}

export interface Link {
  id: number
  name: LinkNameType
  url: string
  isMain: boolean
  comment?: string
}

export interface LinkData {
  mainLink: Link | null
  otherLinks: Link[]
}
