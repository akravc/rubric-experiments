import type { PersonalInfo, SocialLinks, ApiResponse } from '../types'
import { getPersonalInfo, getSocialLinks } from '../data/profile-data'

export class ProfileService {
  private static instance: ProfileService
  private profileCache: PersonalInfo | null = null
  private socialLinksCache: SocialLinks | null = null

  static getInstance(): ProfileService {
    if (!ProfileService.instance) {
      ProfileService.instance = new ProfileService()
    }
    return ProfileService.instance
  }

  async getProfile(): Promise<ApiResponse<PersonalInfo>> {
    try {
      if (this.profileCache) {
        return {
          data: this.profileCache,
          success: true,
          message: 'Profile loaded from cache'
        }
      }

      const profile = await getPersonalInfo()
      this.profileCache = profile
      
      return {
        data: profile,
        success: true,
        message: 'Profile loaded successfully'
      }
    } catch (error) {
      return {
        data: {} as PersonalInfo,
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load profile'
      }
    }
  }

  async getSocialLinks(): Promise<ApiResponse<SocialLinks>> {
    try {
      if (this.socialLinksCache) {
        return {
          data: this.socialLinksCache,
          success: true,
          message: 'Social links loaded from cache'
        }
      }

      const socialLinks = await getSocialLinks()
      this.socialLinksCache = socialLinks
      
      return {
        data: socialLinks,
        success: true,
        message: 'Social links loaded successfully'
      }
    } catch (error) {
      return {
        data: {},
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load social links'
      }
    }
  }

  getFullName(profile: PersonalInfo): string {
    return `${profile.firstName} ${profile.lastName}`
  }

  getYearsInProgram(profile: PersonalInfo): number {
    return profile.currentYear
  }

  formatAffiliation(profile: PersonalInfo): string {
    return `${profile.department}, ${profile.affiliation}`
  }

  clearCache(): void {
    this.profileCache = null
    this.socialLinksCache = null
  }
}
