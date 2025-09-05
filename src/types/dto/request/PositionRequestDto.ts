export interface GetPositionsDto {
  projectId: number
}

export interface GetPositionByIdDto {
  projectId: number
  positionId: number
}

export interface CreateProjectPositionDto {
  projectId: number
  positionId: number
  positionTotal: number
  positionCurrent: number
  skills?: number[]
}

export interface UpdateProjectPositionDto {
  projectId: number
  positionId: number
  positionTotal?: number
  positionCurrent?: number
  skills?: number[]
}

export interface DeleteProjectPositionDto {
  projectId: number
  positionId: number
}

export interface DeleteAllPositionsDto {
  projectId: number
  positionIds: number[]
}
