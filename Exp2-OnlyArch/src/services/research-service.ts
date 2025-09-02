import type { 
  Publication, 
  Project, 
  Award, 
  Education, 
  Experience, 
  ApiResponse, 
  FilterOptions
} from '../types'
import { 
  getPublications, 
  getProjects, 
  getAwards, 
  getEducation, 
  getExperience 
} from '../data/research-data'

export class ResearchService {
  private static instance: ResearchService
  private publicationsCache: Publication[] | null = null
  private projectsCache: Project[] | null = null
  private awardsCache: Award[] | null = null
  private educationCache: Education[] | null = null
  private experienceCache: Experience[] | null = null

  static getInstance(): ResearchService {
    if (!ResearchService.instance) {
      ResearchService.instance = new ResearchService()
    }
    return ResearchService.instance
  }

  async getPublications(filters?: FilterOptions): Promise<ApiResponse<Publication[]>> {
    try {
      if (!this.publicationsCache) {
        this.publicationsCache = await getPublications()
      }

      let publications = [...this.publicationsCache]

      if (filters) {
        publications = this.filterPublications(publications, filters)
      }

      return {
        data: publications,
        success: true,
        message: 'Publications loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load publications'
      }
    }
  }

  async getProjects(filters?: FilterOptions): Promise<ApiResponse<Project[]>> {
    try {
      if (!this.projectsCache) {
        this.projectsCache = await getProjects()
      }

      let projects = [...this.projectsCache]

      if (filters) {
        projects = this.filterProjects(projects, filters)
      }

      return {
        data: projects,
        success: true,
        message: 'Projects loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load projects'
      }
    }
  }

  async getAwards(): Promise<ApiResponse<Award[]>> {
    try {
      if (!this.awardsCache) {
        this.awardsCache = await getAwards()
      }

      const sortedAwards = [...this.awardsCache].sort((a, b) => b.year - a.year)

      return {
        data: sortedAwards,
        success: true,
        message: 'Awards loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load awards'
      }
    }
  }

  async getEducation(): Promise<ApiResponse<Education[]>> {
    try {
      if (!this.educationCache) {
        this.educationCache = await getEducation()
      }

      const sortedEducation = [...this.educationCache].sort((a, b) => b.startYear - a.startYear)

      return {
        data: sortedEducation,
        success: true,
        message: 'Education loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load education'
      }
    }
  }

  async getExperience(): Promise<ApiResponse<Experience[]>> {
    try {
      if (!this.experienceCache) {
        this.experienceCache = await getExperience()
      }

      const sortedExperience = [...this.experienceCache].sort((a, b) => 
        new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
      )

      return {
        data: sortedExperience,
        success: true,
        message: 'Experience loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load experience'
      }
    }
  }

  getFeaturedPublications(): Promise<ApiResponse<Publication[]>> {
    return this.getPublications({ featured: true })
  }

  getFeaturedProjects(): Promise<ApiResponse<Project[]>> {
    return this.getProjects({ featured: true })
  }

  getPublicationsByYear(year: number): Promise<ApiResponse<Publication[]>> {
    return this.getPublications({ year })
  }

  getPublicationsByType(type: string): Promise<ApiResponse<Publication[]>> {
    return this.getPublications({ type })
  }

  searchPublications(query: string): Promise<ApiResponse<Publication[]>> {
    return this.getPublications({ search: query })
  }

  searchProjects(query: string): Promise<ApiResponse<Project[]>> {
    return this.getProjects({ search: query })
  }

  private filterPublications(publications: Publication[], filters: FilterOptions): Publication[] {
    return publications.filter(pub => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch = 
          pub.title.toLowerCase().includes(searchLower) ||
          pub.abstract.toLowerCase().includes(searchLower) ||
          pub.authors.some(author => author.toLowerCase().includes(searchLower)) ||
          pub.venue.toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }

      if (filters.year && pub.year !== filters.year) return false
      if (filters.type && pub.type !== filters.type) return false
      if (filters.featured !== undefined && pub.featured !== filters.featured) return false
      
      if (filters.tags && filters.tags.length > 0) {
        const hasMatchingTag = filters.tags.some(tag => 
          pub.tags.some(pubTag => pubTag.toLowerCase().includes(tag.toLowerCase()))
        )
        if (!hasMatchingTag) return false
      }

      return true
    })
  }

  private filterProjects(projects: Project[], filters: FilterOptions): Project[] {
    return projects.filter(project => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch = 
          project.title.toLowerCase().includes(searchLower) ||
          project.description.toLowerCase().includes(searchLower) ||
          project.longDescription.toLowerCase().includes(searchLower) ||
          project.technologies.some(tech => tech.toLowerCase().includes(searchLower))
        if (!matchesSearch) return false
      }

      if (filters.type && project.status !== filters.type) return false
      if (filters.featured !== undefined && project.featured !== filters.featured) return false
      
      if (filters.tags && filters.tags.length > 0) {
        const hasMatchingTag = filters.tags.some(tag => 
          project.tags.some(projTag => projTag.toLowerCase().includes(tag.toLowerCase()))
        )
        if (!hasMatchingTag) return false
      }

      return true
    })
  }

  formatDateRange(startDate: string, endDate?: string): string {
    const start = new Date(startDate).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    })
    
    if (!endDate) {
      return `${start} - Present`
    }
    
    const end = new Date(endDate).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    })
    
    return `${start} - ${end}`
  }

  clearCache(): void {
    this.publicationsCache = null
    this.projectsCache = null
    this.awardsCache = null
    this.educationCache = null
    this.experienceCache = null
  }
}
