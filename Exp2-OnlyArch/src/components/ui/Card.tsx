import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export const Card = ({ 
  children, 
  className = '', 
  hover = false, 
  padding = 'md' 
}: CardProps) => {
  const baseClasses = 'bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden'
  const hoverClasses = hover ? 'hover:shadow-md transition-shadow' : ''
  
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  }
  
  const classes = `${baseClasses} ${hoverClasses} ${paddingClasses[padding]} ${className}`
  
  return (
    <div className={classes}>
      {children}
    </div>
  )
}
