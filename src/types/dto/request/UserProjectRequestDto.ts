export interface addUserToProjectDto {
  user_id: number
  project_id: number
  position_id: number
}

export interface GetUsersByProjectDto {
  projectId: number
}

export interface GetUserProjectDto {
  user_id: number
  project_id: number
  position_id: number
}

export interface DeleteUserFromProjectDto {
  user_id: number
  project_id: number
  position_id: number
}
