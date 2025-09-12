import { LinkNameType } from '../request/ProjectRequestDto'

export interface LinkResponseDto {
  id: number
  url: string
  name: LinkNameType
  isMain: boolean
  comment?: string
}

export interface GetLinkUrlResponseDto {
  url: string
}
