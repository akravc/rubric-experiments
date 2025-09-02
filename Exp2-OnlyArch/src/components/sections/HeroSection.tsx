import { ChevronDown, MapPin, GraduationCap } from 'lucide-react'
import { motion } from 'framer-motion'
import { useProfileStore } from '../../stores/profile-store'
import { Button } from '../ui'

export const HeroSection = () => {
  const { profile, isLoading } = useProfileStore()

  if (isLoading || !profile) {
    return (
      <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-white">
        <div className="animate-pulse text-center">
          <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-48 mx-auto"></div>
        </div>
      </section>
    )
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <img
              src={profile.profileImage}
              alt={`${profile.firstName} ${profile.lastName}`}
              className="w-32 h-32 rounded-full mx-auto mb-8 shadow-lg object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl mb-6">
              {profile.firstName}{' '}
              <span className="text-gradient">{profile.lastName}</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-4">
              {profile.title}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-500 mb-8">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                <span>{profile.affiliation}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span>{profile.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-2xl mx-auto mb-12"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              {profile.bio}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Button onClick={() => document.getElementById('research')?.scrollIntoView({ behavior: 'smooth' })}>
              View Research
            </Button>
            <Button 
              variant="outline"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get in Touch
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex justify-center"
          >
            <button
              onClick={() => document.getElementById('research')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Scroll to research section"
            >
              <ChevronDown className="h-8 w-8 animate-bounce" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
