export interface addUserToProjectDto {
  user_id: number
  project_id: number
  position_id: number
}

export interface GetUsersByProjectDto {
  projectId: number
}
