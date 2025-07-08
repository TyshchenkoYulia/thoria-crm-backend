import { ProjectStatus, LinkName } from '@prisma/client'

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

export interface Skill {
  id: number
  name: string
}
export interface Category {
  id: number
  name: string
}

export interface Position {
  id: number
  category: Category
  name: string
}

export interface ProjectPositionDTO {
  id: number
  name: string
  category: Category
  countPosition: {
    current: number
    total: number
  }
  skills: Skill[]
}

export interface Link {
  id: number
  name: LinkName
  url: string
  isMain: boolean
  comment?: string
}

export interface LinkData {
  mainLink: Link | null
  otherLinks: Link[]
}

export interface Demo {
  id: number
  demoDate: Date
  demoTime: string
  meetingLink: string
}
export interface User {
  id: number
  firstName: string
  lastName: string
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
  projectStatus: ProjectStatus
  sector: Sector
  stakeholders: StakeholderShort[]
  users: User[]
  positions: ProjectPositionDTO[]
  //demos: Demo[]
  links: Link[]
  skills: Skill[]
}
