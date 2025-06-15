import { ProjectStatus, LinkName, CategoryPosition } from '@prisma/client'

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
  category: CategoryPosition
}
type CountPosition = {
  current: number // скільки вже зайнято
  total: number // загальна кількість ролей
}
export interface Position {
  id: number
  category: CategoryPosition
  name: string
  countRole: CountPosition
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
  user: User[]
  positions: Position[]
  //demos: Demo[]
  links: Link[]
  //skills: Skill[]
}
