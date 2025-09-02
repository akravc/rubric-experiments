import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useResearchStore } from '../../stores/research-store'
import { Card, Badge, Button, LoadingSpinner } from '../ui'
import { ExternalLink, FileText, Award } from 'lucide-react'
import { capitalizeFirst } from '../../utils/format'

export const PublicationsSection = () => {
  const { publications, loadPublications, isLoading } = useResearchStore()

  useEffect(() => {
    loadPublications()
  }, [loadPublications])

  if (isLoading) {
    return (
      <section id="publications" className="section-padding">
        <div className="container-max">
          <LoadingSpinner size="lg" />
        </div>
      </section>
    )
  }

  const getPublicationIcon = (type: string) => {
    switch (type) {
      case 'journal':
        return <FileText className="h-5 w-5" />
      case 'conference':
        return <Award className="h-5 w-5" />
      default:
        return <FileText className="h-5 w-5" />
    }
  }

  const getPublicationColor = (type: string) => {
    switch (type) {
      case 'journal':
        return 'primary'
      case 'conference':
        return 'success'
      case 'workshop':
        return 'warning'
      default:
        return 'default'
    }
  }

  return (
    <section id="publications" className="section-padding">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Publications</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            My research contributions to the field of computer science and artificial intelligence.
          </p>
        </div>

        <div className="space-y-6">
          {publications.map((publication, index) => (
            <motion.div
              key={publication.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card hover padding="lg">
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3 mb-2">
                        {getPublicationIcon(publication.type)}
                        <Badge 
                          variant={getPublicationColor(publication.type) as any}
                          size="md"
                        >
                          {capitalizeFirst(publication.type)}
                        </Badge>
                        <span className="text-sm text-gray-500">{publication.year}</span>
                        {publication.featured && (
                          <Badge variant="warning" size="sm">
                            Featured
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {publication.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-2">
                      {publication.authors.join(', ')}
                    </p>
                    
                    <p className="text-primary-600 font-medium mb-4">
                      {publication.venue}
                    </p>
                    
                    <p className="text-gray-700 mb-4">
                      {publication.abstract}
                    </p>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {publication.tags.map(tag => (
                        <Badge key={tag} size="sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2 lg:min-w-[140px]">
                    {publication.url && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(publication.url, '_blank')}
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    )}
                    {publication.pdfUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(publication.pdfUrl, '_blank')}
                      >
                        <FileText className="h-4 w-4 mr-1" />
                        PDF
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {publications.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No publications found.</p>
          </div>
        )}
      </div>
    </section>
  )
}
