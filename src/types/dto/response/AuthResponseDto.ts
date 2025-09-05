export interface RegisterResponseDto {
  message: string
}

export interface VerifyEmailResponseDto {
  message: string
  token: string
}

export interface LoginResponseDto {
  message: string
  token: string
}

export interface CheckUserResponseDto {
  exists: boolean
}
