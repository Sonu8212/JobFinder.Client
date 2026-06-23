import api from './client'

export interface JobListing {
  title: string
  companyName: string
  location: string | null
  isRemote: boolean
  employmentType: string | null
  description: string | null
  applyUrl: string | null
  postedAt: string | null
  source: string | null
}

export interface JobSearchResponse {
  results: JobListing[]
  remainingSearchPoints: number
}

export const searchJobs = (keyword: string, location?: string, page = 1) =>
  api
    .get<JobSearchResponse>('/jobs/search', { params: { keyword, location, page } })
    .then((r) => r.data)
