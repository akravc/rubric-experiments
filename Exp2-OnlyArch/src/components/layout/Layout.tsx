import { ReactNode, useEffect } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { useProfileStore } from '../../stores/profile-store'

interface LayoutProps {
  children: ReactNode
}

export const Layout = ({ children }: LayoutProps) => {
  const { loadProfile, loadSocialLinks } = useProfileStore()

  useEffect(() => {
    loadProfile()
    loadSocialLinks()
  }, [loadProfile, loadSocialLinks])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
