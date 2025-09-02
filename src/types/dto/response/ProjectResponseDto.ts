import {
  CreateProjectLinkDto,
  ProjectPositionDto,
  ProjectStatusType,
  Sector,
  StakeholderShort,
  User
} from '../request/ProjectRequestDto'

export interface UserShortDto {
  userId: number
  userPhoto: string | null
  userFirstName: string
  userLastName: string
}

export interface StakeholderDto {
  id: number
  firstName: string
  lastName: string
}

export interface ProjectLinkDto {
  id: number
  url: string
  name: string
}

export interface ProjectResponseDto {
  id: number
  name: string
  photo: string
  shortDescription: string
  projectStatus: string
  dateStart: string
  dateEnd: string
  sector: string
  contactLink: string
  participants: UserShortDto[]
  stakeholders: StakeholderDto[]
  links: ProjectLinkDto[]
}

export interface ProjectsListResponseDto {
  page: string
  pageNumbers: string
  projects: ProjectResponseDto[]
}

export interface ProjectIdResponseDto {
  id: number
  name: string
  photo: string | null
  description: string | null
  goals: string[]
  projectStartDate: Date
  deadline: Date | null
  projectStatus: ProjectStatusType
  sector: Sector
  stakeholders: StakeholderShort[]
  users: User[]
  positions: ProjectPositionDto[]
  links: CreateProjectLinkDto[]
}

export interface DeleteProjectResponseDto {
  id: number
  message: string
}
