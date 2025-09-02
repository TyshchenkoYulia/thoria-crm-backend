export interface PasswordResetResponseDto {
  message: string
}

export interface UserDeleteResponseDto {
  message: string
}

export interface AllUsersResponseDto {
  id: number
  userPhoto: string | null
  firstName: string
  lastName: string
  email: string
  userStartDate: Date
  roles: string[]
  projects: {
    name: string
    projectStatus: string
    position: string
  }[]
}

export interface UserIdResponseDto {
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

export interface CurrentUserResponseDto {
  id: number
  firstName: string
  lastName: string
  userPhoto: string
  isAdmin: boolean
}

export interface DeleteAllUsersResponseDto {
  message: string
}

export interface UpdatedUserResponseDto {
  id: number
  email: string
  firstName: string
  lastName: string
  phone: string
  userPhoto?: string | null
  linkedin?: string | null
  timeZone?: string | null
  slack?: string | null
  telegram?: string | null
  scheduleStart: string
  scheduleEnd: string
  growthPlan?: string | null
  experience?: string | null
  roles: string[]
  skills: string[]
}
