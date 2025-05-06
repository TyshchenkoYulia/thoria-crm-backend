export interface GetProjectsParams {
  filters: {
    status: string[]
    role: string | null
  }
  skip: number
  limit: number
  sortDate: 'asc' | 'desc'
}
