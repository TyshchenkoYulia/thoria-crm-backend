export interface UserProjectResponseDto {
  id: number
  firstName: string
  lastName: string
  position: string | null
  userPhoto: string | null
}

export interface DeleteUserFromProjectResponseDto {
  message: string
}
