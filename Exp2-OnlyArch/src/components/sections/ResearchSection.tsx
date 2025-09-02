import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useProfileStore } from '../../stores/profile-store'
import { useResearchStore } from '../../stores/research-store'
import { Card, Badge, Button, LoadingSpinner } from '../ui'
import { ExternalLink, Github } from 'lucide-react'

export const ResearchSection = () => {
  const { profile } = useProfileStore()
  const { projects, loadFeaturedProjects, isLoading } = useResearchStore()

  useEffect(() => {
    loadFeaturedProjects()
  }, [loadFeaturedProjects])

  if (isLoading) {
    return (
      <section id="research" className="section-padding bg-gray-50">
        <div className="container-max">
          <LoadingSpinner size="lg" />
        </div>
      </section>
    )
  }

  return (
    <section id="research" className="section-padding bg-gray-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Research Interests</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            My research focuses on developing robust and interpretable AI systems for real-world applications.
          </p>
          
          {profile && (
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {profile.researchInterests.map((interest, index) => (
                <motion.div
                  key={interest}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Badge variant="primary" size="md">
                    {interest}
                  </Badge>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Featured Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card hover className="h-full flex flex-col">
                  {project.imageUrl && (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-xl font-semibold text-gray-900 flex-1">
                        {project.title}
                      </h4>
                      <Badge 
                        variant={project.status === 'active' ? 'success' : 'default'}
                        className="ml-2"
                      >
                        {project.status}
                      </Badge>
                    </div>
                    
                    <p className="text-gray-600 mb-4 flex-1">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.slice(0, 3).map(tech => (
                        <Badge key={tech} size="sm">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge size="sm" variant="default">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex gap-2 mt-auto">
                      {project.repositoryUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(project.repositoryUrl, '_blank')}
                        >
                          <Github className="h-4 w-4 mr-1" />
                          Code
                        </Button>
                      )}
                      {project.demoUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(project.demoUrl, '_blank')}
                        >
                          <ExternalLink className="h-4 w-4 mr-1" />
                          Demo
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button 
            onClick={() => document.getElementById('publications')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View All Publications
          </Button>
        </div>
      </div>
    </section>
  )
}
