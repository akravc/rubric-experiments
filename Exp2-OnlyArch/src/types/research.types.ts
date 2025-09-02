export interface Publication {
  id: string
  title: string
  authors: string[]
  venue: string
  year: number
  type: 'conference' | 'journal' | 'workshop' | 'preprint' | 'thesis'
  abstract: string
  doi?: string
  url?: string
  pdfUrl?: string
  bibtex?: string
  tags: string[]
  featured: boolean
}

export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  status: 'active' | 'completed' | 'on-hold'
  startDate: string
  endDate?: string
  technologies: string[]
  collaborators: string[]
  repositoryUrl?: string
  demoUrl?: string
  paperUrl?: string
  imageUrl?: string
  tags: string[]
  featured: boolean
}

export interface Award {
  id: string
  title: string
  organization: string
  year: number
  description: string
  amount?: string
  type: 'fellowship' | 'scholarship' | 'grant' | 'award' | 'recognition'
}

export interface Education {
  id: string
  degree: string
  institution: string
  department: string
  startYear: number
  endYear?: number
  gpa?: string
  thesis?: string
  advisor?: string
  coursework: string[]
}

export interface Experience {
  id: string
  title: string
  organization: string
  type: 'research' | 'teaching' | 'industry' | 'internship'
  startDate: string
  endDate?: string
  description: string
  responsibilities: string[]
  technologies: string[]
}
