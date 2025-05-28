// type ProjectStatus =
//   | 'unstaffed'
//   | 'staffed'
//   | 'blocked'
//   | 'frozen'
//   | 'completed'

import { ProjectStatus } from '@prisma/client'

export interface GetProjectsParams {
  filters: {
    // status: string[]
    status: ProjectStatus[] | ['any']
    role: string[]
  }
  // skip: number
  q?: string
  page: number
  per_page: number
  sortDate: 'asc' | 'desc'
}
