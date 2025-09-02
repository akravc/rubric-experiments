import { create } from 'zustand'
import type { PersonalInfo, SocialLinks, LoadingState } from '../types'
import { ProfileService } from '../services/profile-service'

interface ProfileState extends LoadingState {
  profile: PersonalInfo | null
  socialLinks: SocialLinks | null
  loadProfile: () => Promise<void>
  loadSocialLinks: () => Promise<void>
  clearError: () => void
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  profile: null,
  socialLinks: null,
  isLoading: false,
  error: null,

  loadProfile: async () => {
    const { profile } = get()
    if (profile) return

    set({ isLoading: true, error: null })
    
    try {
      const profileService = ProfileService.getInstance()
      const response = await profileService.getProfile()
      
      if (response.success) {
        set({ profile: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load profile', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load profile', 
        isLoading: false 
      })
    }
  },

  loadSocialLinks: async () => {
    const { socialLinks } = get()
    if (socialLinks) return

    set({ isLoading: true, error: null })
    
    try {
      const profileService = ProfileService.getInstance()
      const response = await profileService.getSocialLinks()
      
      if (response.success) {
        set({ socialLinks: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load social links', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load social links', 
        isLoading: false 
      })
    }
  },

  clearError: () => set({ error: null })
}))
