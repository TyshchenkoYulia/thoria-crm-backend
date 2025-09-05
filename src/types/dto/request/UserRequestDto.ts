// export interface UserDto {
//   id: number
//   email: string
//   target: 'TRAINEE' | 'MENTOR' | 'PARTNER'
//   firstName: string
//   lastName: string
//   phone: string
//   userPhoto?: string
//   linkedin?: string
//   timeZoneId?: number
//   timeZone?: string
//   slack?: string
//   telegram?: string
//   scheduleStart: string
//   scheduleEnd: string
//   userStartDate: Date
//   growthPlan?: string
//   experience?: string
//   roles: string[]
//   skills: string[]
//   projects: string[]
// }

export interface UpdateUserDto {
  email?: string
  firstName?: string
  lastName?: string
  phone?: string
  slack?: string
  telegram?: string
  linkedin?: string
  scheduleStart?: string
  scheduleEnd?: string
  userPhoto?: string
  timeZone?: string
  growthPlan?: string
  experience?: string
  roles?: string[]
  skills?: string[]
}
