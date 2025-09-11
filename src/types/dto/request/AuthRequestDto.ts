export interface RegisterUserDto {
  email: string
  password: string
  firstName: string
  lastName: string
  target: 'TRAINEE' | 'MENTOR' | 'PARTNER'
  phone: string
  linkedin: string
  timeZone: string
  scheduleStart: string
  scheduleEnd: string
  roles: string[]
  skills: string[]
}

export interface VerifyEmailDto {
  token: string
  // session: any
}

export interface LoginUserDto {
  email: string
  password: string
}

export interface CheckUserDto {
  email: string
}
