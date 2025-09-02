import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useResearchStore } from '../../stores/research-store'
import { Card, Badge, LoadingSpinner } from '../ui'
import { GraduationCap, Briefcase, Award, Calendar } from 'lucide-react'
import { formatDateRange, formatCurrency } from '../../utils/format'

export const CVSection = () => {
  const { 
    education, 
    experience, 
    awards, 
    loadEducation, 
    loadExperience, 
    loadAwards, 
    isLoading 
  } = useResearchStore()

  useEffect(() => {
    loadEducation()
    loadExperience()
    loadAwards()
  }, [loadEducation, loadExperience, loadAwards])

  if (isLoading) {
    return (
      <section id="cv" className="section-padding bg-gray-50">
        <div className="container-max">
          <LoadingSpinner size="lg" />
        </div>
      </section>
    )
  }

  const getExperienceIcon = (type: string) => {
    switch (type) {
      case 'research':
        return <GraduationCap className="h-5 w-5" />
      case 'teaching':
        return <GraduationCap className="h-5 w-5" />
      default:
        return <Briefcase className="h-5 w-5" />
    }
  }

  const getAwardIcon = (type: string) => {
    switch (type) {
      case 'fellowship':
        return <Award className="h-5 w-5 text-yellow-500" />
      case 'award':
        return <Award className="h-5 w-5 text-blue-500" />
      default:
        return <Award className="h-5 w-5 text-gray-500" />
    }
  }

  return (
    <section id="cv" className="section-padding bg-gray-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Curriculum Vitae</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            My academic and professional journey in computer science and research.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <GraduationCap className="h-6 w-6" />
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card padding="md">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">
                          {edu.degree}
                        </h4>
                        <p className="text-primary-600 font-medium">
                          {edu.institution}
                        </p>
                        <p className="text-gray-600 text-sm">
                          {edu.department}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Calendar className="h-4 w-4" />
                          <span>
                            {edu.startYear} - {edu.endYear || 'Present'}
                          </span>
                        </div>
                        {edu.gpa && (
                          <p className="text-sm text-gray-600 mt-1">
                            GPA: {edu.gpa}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    {edu.thesis && (
                      <p className="text-gray-700 mb-3">
                        <strong>Thesis:</strong> {edu.thesis}
                      </p>
                    )}
                    
                    {edu.advisor && (
                      <p className="text-gray-700 mb-3">
                        <strong>Advisor:</strong> {edu.advisor}
                      </p>
                    )}
                    
                    {edu.coursework.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-900 mb-2">
                          Relevant Coursework:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {edu.coursework.slice(0, 4).map(course => (
                            <Badge key={course} size="sm">
                              {course}
                            </Badge>
                          ))}
                          {edu.coursework.length > 4 && (
                            <Badge size="sm" variant="default">
                              +{edu.coursework.length - 4}
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <Briefcase className="h-6 w-6" />
              Experience
            </h3>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card padding="md">
                    <div className="flex items-start gap-3 mb-3">
                      {getExperienceIcon(exp.type)}
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-900">
                          {exp.title}
                        </h4>
                        <p className="text-primary-600 font-medium">
                          {exp.organization}
                        </p>
                        <p className="text-sm text-gray-500">
                          {formatDateRange(exp.startDate, exp.endDate)}
                        </p>
                      </div>
                      <Badge variant="default" size="sm">
                        {exp.type}
                      </Badge>
                    </div>
                    
                    <p className="text-gray-700 mb-3">
                      {exp.description}
                    </p>
                    
                    {exp.responsibilities.length > 0 && (
                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-900 mb-2">
                          Key Responsibilities:
                        </p>
                        <ul className="text-sm text-gray-700 space-y-1">
                          {exp.responsibilities.slice(0, 3).map((resp, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-primary-600 mt-1">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {exp.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {exp.technologies.slice(0, 4).map(tech => (
                          <Badge key={tech} size="sm">
                            {tech}
                          </Badge>
                        ))}
                        {exp.technologies.length > 4 && (
                          <Badge size="sm" variant="default">
                            +{exp.technologies.length - 4}
                          </Badge>
                        )}
                      </div>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Awards & Honors */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center gap-3">
            <Award className="h-6 w-6" />
            Awards & Honors
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {awards.map((award, index) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card padding="md" hover>
                  <div className="flex items-start gap-3">
                    {getAwardIcon(award.type)}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-lg font-semibold text-gray-900">
                          {award.title}
                        </h4>
                        <span className="text-sm text-gray-500">
                          {award.year}
                        </span>
                      </div>
                      <p className="text-primary-600 font-medium mb-2">
                        {award.organization}
                      </p>
                      <p className="text-gray-700 mb-2">
                        {award.description}
                      </p>
                      {award.amount && (
                        <p className="text-sm font-medium text-green-600">
                          {formatCurrency(award.amount)}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
