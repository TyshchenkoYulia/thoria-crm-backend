type TimeZone = {
  id: number
  name: string
}

export type Target = {
  TRAINEE: 'TRAINEE'
  MENTOR: 'MENTOR'
  PARTNER: 'PARTNER'
}

export interface Stakeholder {
  id: number
  email: string
  firstName: string
  lastName: string
  phone: string
  photo?: string
}

export type ProjectStatus = {
  unstaffed: 'unstaffed'
  staffed: 'staffed'
  blocked: 'blocked'
  frozen: 'frozen'
  completed: 'completed'
}
export interface RoleRegisterToUser {
  id: number
  name: string
}
export interface Sectors {
  id: number
  sector_name: string
}
export type SectorEnum = {
  EdTech: 'EdTech'
  FinTech: 'FinTech'
  HealthTech: 'HealthTech'
  'E-commerce': 'E-commerce'
  TravelTech: 'TravelTech'
  'HR Tech': 'HR Tech'
  Gaming: 'Gaming'
}

export interface Skills {
  id: number
  skill_name: string
}

export interface Project {
  id: number
  name: string
  photo?: string
  shortDescription?: string
  description?: string
  goals: string
  projectStartDate: Date
  deadline?: Date
  projectStatusId: number
  projectStatus: ProjectStatus
  sectorId: number
  sector: Sectors
  stakeholders: Stakeholder[]
}
export interface User {
  id: number
  email: string
  target: 'TRAINEE' | 'MENTOR' | 'PARTNER'
  firstName: string
  lastName: string
  phone: string
  userPhoto?: string 
  linkedin?: string
  timeZoneId?: number
  timeZone?: string
  slack?: string
  telegram?: string
  scheduleStart: string
  scheduleEnd: string
  userStartDate: Date
  growthPlan?: string
  experience?: string
  roles: string[]
  skills: string[]
  projects: string[]
}
export interface UserType {
  id: number
  email: string
  firstName: string
  lastName: string
  phone: string
  userPhoto?: string
  linkedin?: string
  timeZone?: string
  slack?: string
  telegram?: string
  scheduleStart: string
  scheduleEnd: string
  userStartDate: Date
  isVerified: boolean
  growthPlan?: string
  experience?: string
  target: Target
  roles: string[]
  skills: string[]
  projects: {
    name: string
    photo: string
    shortDescription: string
    description: string
    goals: string
    projectStartDate: Date
    deadline: Date
    projectStatus: string
    sector?: string
    stakeholders: {
      firstName: string
      lastName: string
      email: string
    }[]
    reviews: {
      id: number
      nameFrom: string
      message: string
      date: Date
    }[]
  }[]
}
