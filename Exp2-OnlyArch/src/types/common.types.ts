export interface LoadingState {
  isLoading: boolean
  error: string | null
}

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}

export interface FilterOptions {
  search?: string
  tags?: string[]
  year?: number
  type?: string
  featured?: boolean
}

export interface SortOptions {
  field: string
  direction: 'asc' | 'desc'
}

export type Theme = 'light' | 'dark' | 'system'

export interface NavigationItem {
  id: string
  label: string
  href: string
  external?: boolean
}
