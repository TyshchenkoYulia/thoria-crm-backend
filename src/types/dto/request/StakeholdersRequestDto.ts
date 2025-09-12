export interface CreateStakeholderDto {
  email: string
  firstName: string
  lastName: string
  phone: string
}

export interface GetProjectParamsDto {
  projectId: number
}

export interface GetStakeholderParamsDto {
  stakeholderId: number
}

export interface DeleteStakeholderParamsDto {
  stakeholderId: number
  projectId: number
}
