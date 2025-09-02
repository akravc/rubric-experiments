import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'
import { useProfileStore } from '../../stores/profile-store'

export const Footer = () => {
  const { profile, socialLinks } = useProfileStore()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
        <div className="flex justify-center space-x-6 md:order-2">
          {socialLinks?.github && (
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-gray-300"
            >
              <Github className="h-6 w-6" />
            </a>
          )}
          {socialLinks?.linkedin && (
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-gray-300"
            >
              <Linkedin className="h-6 w-6" />
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              className="text-gray-400 hover:text-gray-300"
            >
              <Mail className="h-6 w-6" />
            </a>
          )}
          {socialLinks?.googleScholar && (
            <a
              href={socialLinks.googleScholar}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-gray-300"
              title="Google Scholar"
            >
              <ExternalLink className="h-6 w-6" />
            </a>
          )}
        </div>
        <div className="mt-8 md:order-1 md:mt-0">
          <p className="text-center text-xs leading-5 text-gray-400">
            &copy; {currentYear} {profile ? `${profile.firstName} ${profile.lastName}` : 'Loading...'}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
