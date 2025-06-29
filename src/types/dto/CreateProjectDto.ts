export interface CreateProjectDto {
  name: string
  photo?: string | null
  shortDescription?: string
  description?: string
  goals: string[]
  projectStartDate: Date
  deadline?: Date | null
  projectStatus: string
  sectorId: number
  stakeholderIds?: number[]
}
