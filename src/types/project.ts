export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  status: 'Live' | 'In Progress' | 'Design' | 'In Pilot'
  owner: string
  tags: string[]
  updated: string
  features: string[]
  prd: string
  demoUrl?: string
  category: string
}

export type ViewMode = 'grid' | 'dashboard' | 'list'
export type SortOption = 'name-asc' | 'name-desc' | 'status' | 'updated'
export type DensityMode = 'comfortable' | 'compact'