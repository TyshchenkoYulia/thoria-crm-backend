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
