export interface ProjectPositionDto {
  id: number
  name: string
  category: Category
  countPosition: {
    current: number
    total: number
  }
  skills: Skill[]
}

export interface Skill {
  id: number
  name: string
}
export interface Category {
  id: number
  name: string
}

export interface Position {
  id: number
  name: string
  category: Category
}

export interface PositionWithSkillsResponseDto {
  projectId: number
  positionId: number
  positionCurrent: number
  positionTotal: number
  skills?: Skill[]
}

export interface ProjectPositionDataResponseDto {
  projectId: number
  positionId: number
  positionTotal: number
  positionCurrent: number
  position: Position
  skills: Skill[]
}

export interface CreatedProjectPositionResponseDto {
  success: boolean
  message: string
  data: ProjectPositionDataResponseDto
}

export interface UpdatedProjectPositionDto {
  projectId: number
  positionId: number
  positionTotal: number
  positionCurrent: number
  position: Position
  skills: Skill[]
}

export interface UpdateProjectPositionResponseDto {
  success: boolean
  message: string
  data: UpdatedProjectPositionDto
}

export interface DeletedProjectPositionDto {
  projectId: number
  positionId: number
  positionTotal: number
  positionCurrent: number
  position?: Position
  skills?: Skill[]
}

export interface DeleteProjectPositionResponseDto {
  success: boolean
  message: string
  data?: DeletedProjectPositionDto | null
}

export interface DeleteAllPositionsResponseDto {
  success: boolean
  message: string
  count: number
}
