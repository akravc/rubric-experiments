export interface PersonalInfo {
  id: string
  firstName: string
  lastName: string
  title: string
  affiliation: string
  department: string
  email: string
  phone?: string
  website?: string
  profileImage?: string
  bio: string
  researchInterests: string[]
  location: string
  currentYear: number
  expectedGraduation: string
  advisor: string
}

export interface SocialLinks {
  github?: string
  linkedin?: string
  twitter?: string
  googleScholar?: string
  orcid?: string
  researchGate?: string
}
