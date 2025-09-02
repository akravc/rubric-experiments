import type { PersonalInfo, SocialLinks } from '../types'

export const getPersonalInfo = async (): Promise<PersonalInfo> => {
  await new Promise(resolve => setTimeout(resolve, 100))
  
  return {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Chen',
    title: 'PhD Candidate in Computer Science',
    affiliation: 'Stanford University',
    department: 'Computer Science Department',
    email: 'sarah.chen@stanford.edu',
    phone: '+1 (650) 123-4567',
    website: 'https://sarahchen.dev',
    profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
    bio: 'I am a PhD candidate in Computer Science at Stanford University, specializing in machine learning and artificial intelligence. My research focuses on developing robust and interpretable AI systems for real-world applications, with particular emphasis on computer vision and natural language processing. I am passionate about bridging the gap between theoretical advances and practical implementations that can benefit society.',
    researchInterests: [
      'Machine Learning',
      'Computer Vision',
      'Natural Language Processing',
      'Explainable AI',
      'Robustness in Deep Learning',
      'Multi-modal Learning'
    ],
    location: 'Stanford, CA',
    currentYear: 4,
    expectedGraduation: 'Spring 2025',
    advisor: 'Prof. Michael Zhang'
  }
}

export const getSocialLinks = async (): Promise<SocialLinks> => {
  await new Promise(resolve => setTimeout(resolve, 50))
  
  return {
    github: 'https://github.com/sarahchen',
    linkedin: 'https://linkedin.com/in/sarahchen-cs',
    twitter: 'https://twitter.com/sarahchen_ai',
    googleScholar: 'https://scholar.google.com/citations?user=abc123',
    orcid: 'https://orcid.org/0000-0000-0000-0000',
    researchGate: 'https://www.researchgate.net/profile/Sarah-Chen'
  }
}
