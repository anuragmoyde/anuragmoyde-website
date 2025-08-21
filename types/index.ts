export type Experience = {
  org: string
  role: string
  practice?: string
  start: string // ISO (YYYY-MM)
  end: string // ISO or "Present"
  location?: string
  highlights: string[]
  tags: string[]
  metrics?: { label: string; value: string }[]
}

export type Project = {
  name: string
  role?: string
  start: string
  end: string
  summary: string
  highlights: string[]
  tags: string[]
  links?: { label: string; href: string }[]
  status?: 'Active' | 'Completed' | 'Paused'
}

export type Leadership = {
  title: string
  org?: string
  year?: string
  highlights: string
  order?: number
}

export type Award = {
  title: string
  org?: string
  year?: string
  highlights?: string
  order?: number
}

export type Education = {
  program: string
  institution: string
  period: string
  details?: string
  order?: number
}

export type SearchItem = {
  type: 'Experience' | 'Project' | 'Leadership' | 'Award'
  title: string
  subtitle?: string
  href: string
  tags?: string[]
} 