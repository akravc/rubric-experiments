import { create } from 'zustand'
import type { 
  Publication, 
  Project, 
  Award, 
  Education, 
  Experience, 
  LoadingState, 
  FilterOptions 
} from '../types'
import { ResearchService } from '../services/research-service'

interface ResearchState extends LoadingState {
  publications: Publication[]
  projects: Project[]
  awards: Award[]
  education: Education[]
  experience: Experience[]
  
  publicationFilters: FilterOptions
  projectFilters: FilterOptions
  
  loadPublications: () => Promise<void>
  loadProjects: () => Promise<void>
  loadAwards: () => Promise<void>
  loadEducation: () => Promise<void>
  loadExperience: () => Promise<void>
  loadFeaturedPublications: () => Promise<void>
  loadFeaturedProjects: () => Promise<void>
  
  setPublicationFilters: (filters: FilterOptions) => void
  setProjectFilters: (filters: FilterOptions) => void
  searchPublications: (query: string) => Promise<void>
  searchProjects: (query: string) => Promise<void>
  
  clearError: () => void
}

export const useResearchStore = create<ResearchState>((set, get) => ({
  publications: [],
  projects: [],
  awards: [],
  education: [],
  experience: [],
  publicationFilters: {},
  projectFilters: {},
  isLoading: false,
  error: null,

  loadPublications: async () => {
    const { publications } = get()
    if (publications.length > 0) return

    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getPublications()
      
      if (response.success) {
        set({ publications: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load publications', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load publications', 
        isLoading: false 
      })
    }
  },

  loadProjects: async () => {
    const { projects } = get()
    if (projects.length > 0) return

    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getProjects()
      
      if (response.success) {
        set({ projects: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load projects', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load projects', 
        isLoading: false 
      })
    }
  },

  loadAwards: async () => {
    const { awards } = get()
    if (awards.length > 0) return

    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getAwards()
      
      if (response.success) {
        set({ awards: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load awards', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load awards', 
        isLoading: false 
      })
    }
  },

  loadEducation: async () => {
    const { education } = get()
    if (education.length > 0) return

    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getEducation()
      
      if (response.success) {
        set({ education: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load education', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load education', 
        isLoading: false 
      })
    }
  },

  loadExperience: async () => {
    const { experience } = get()
    if (experience.length > 0) return

    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getExperience()
      
      if (response.success) {
        set({ experience: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load experience', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load experience', 
        isLoading: false 
      })
    }
  },

  loadFeaturedPublications: async () => {
    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getFeaturedPublications()
      
      if (response.success) {
        set({ publications: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load featured publications', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load featured publications', 
        isLoading: false 
      })
    }
  },

  loadFeaturedProjects: async () => {
    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getFeaturedProjects()
      
      if (response.success) {
        set({ projects: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load featured projects', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load featured projects', 
        isLoading: false 
      })
    }
  },

  setPublicationFilters: (filters: FilterOptions) => {
    set({ publicationFilters: filters })
  },

  setProjectFilters: (filters: FilterOptions) => {
    set({ projectFilters: filters })
  },

  searchPublications: async (query: string) => {
    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.searchPublications(query)
      
      if (response.success) {
        set({ publications: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to search publications', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to search publications', 
        isLoading: false 
      })
    }
  },

  searchProjects: async (query: string) => {
    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.searchProjects(query)
      
      if (response.success) {
        set({ projects: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to search projects', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to search projects', 
        isLoading: false 
      })
    }
  },

  clearError: () => set({ error: null })
}))
