export interface GetProjectsParams {
  filters: {
    status: string[]
    role: string[]
  }
  // skip: number
  q?: string
  page: number
  per_page: number
  sortDate: 'asc' | 'desc'
}
