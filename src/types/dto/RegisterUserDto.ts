export interface RegisterUserDto {
  email: string
  password: string
  firstName: string
  lastName: string
  target: 'TRAINEE' | 'MENTOR' | 'PARTNER'
  phone: string
  scheduleStart: string
  scheduleEnd: string
  roles: string[]
  skills: string[]
}
