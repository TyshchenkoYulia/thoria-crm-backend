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
