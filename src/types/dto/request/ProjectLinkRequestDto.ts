import { LinkNameType } from './ProjectRequestDto'

export interface GetProjectParamsDto {
  projectId: number
}

export interface CreateLinkDto {
  url: string
  name: LinkNameType
  isMain: boolean
  comment?: string
}

export interface UpdateProjectLinkDto {
  projectId: number
  linkId: number
  url?: string
  name?: LinkNameType
  isMain?: boolean
  comment?: string
}

export interface GetProjectLinkParamsDto {
  projectId: number
  linkId: number
}
