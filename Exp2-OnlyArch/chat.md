# Generate a personal website for PhD student
_Exported on 9/2/2025 at 14:31:51 EDT from Cursor (1.5.7)_

---

**User**

generate a mock personal website for a PhD student in computer science

---

**Cursor**

I'll help you create a mock personal website for a PhD student in computer science. Let me first check the architecture rules and then plan the website structure.

Now I'll create a comprehensive todo list for building a PhD student's personal website following the architecture rules, then begin implementation:

I'll create a modern, professional personal website for a PhD student in computer science following the strict architecture rules defined in the ARCHITECTURE.yaml file. Let me start by setting up the project structure:

```json
{
  "name": "phd-student-website",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.1",
    "zustand": "^4.4.6",
    "lucide-react": "^0.292.0",
    "framer-motion": "^10.16.5"
  },
  "devDependencies": {
    "@types/react": "^18.2.37",
    "@types/react-dom": "^18.2.15",
    "@typescript-eslint/eslint-plugin": "^6.10.0",
    "@typescript-eslint/parser": "^6.10.0",
    "@vitejs/plugin-react": "^4.1.1",
    "autoprefixer": "^10.4.16",
    "eslint": "^8.53.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.4",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "typescript": "^5.2.2",
    "vite": "^4.5.0"
  }
}
```

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})
```

```jsonc
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

```jsonc
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
```

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dr. Sarah Chen - PhD Computer Science</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

Now let me update the todo and create the directory structure and types layer:

Now let me create the types layer according to the architecture rules:

```typescript
export interface PersonalInfo {
  id: string
  firstName: string
  lastName: string
  title: string
  affiliation: string
  department: string
  email: string
  phone?: string
  website?: string
  profileImage?: string
  bio: string
  researchInterests: string[]
  location: string
  currentYear: number
  expectedGraduation: string
  advisor: string
}

export interface SocialLinks {
  github?: string
  linkedin?: string
  twitter?: string
  googleScholar?: string
  orcid?: string
  researchGate?: string
}
```

```typescript
export interface Publication {
  id: string
  title: string
  authors: string[]
  venue: string
  year: number
  type: 'conference' | 'journal' | 'workshop' | 'preprint' | 'thesis'
  abstract: string
  doi?: string
  url?: string
  pdfUrl?: string
  bibtex?: string
  tags: string[]
  featured: boolean
}

export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  status: 'active' | 'completed' | 'on-hold'
  startDate: string
  endDate?: string
  technologies: string[]
  collaborators: string[]
  repositoryUrl?: string
  demoUrl?: string
  paperUrl?: string
  imageUrl?: string
  tags: string[]
  featured: boolean
}

export interface Award {
  id: string
  title: string
  organization: string
  year: number
  description: string
  amount?: string
  type: 'fellowship' | 'scholarship' | 'grant' | 'award' | 'recognition'
}

export interface Education {
  id: string
  degree: string
  institution: string
  department: string
  startYear: number
  endYear?: number
  gpa?: string
  thesis?: string
  advisor?: string
  coursework: string[]
}

export interface Experience {
  id: string
  title: string
  organization: string
  type: 'research' | 'teaching' | 'industry' | 'internship'
  startDate: string
  endDate?: string
  description: string
  responsibilities: string[]
  technologies: string[]
}
```

```typescript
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
```

```typescript
export type * from './profile.types'
export type * from './research.types'
export type * from './common.types'
```

Now let me create the data layer with mock data:

```typescript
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
```

```typescript
import type { Publication, Project, Award, Education, Experience } from '../types'

export const getPublications = async (): Promise<Publication[]> => {
  await new Promise(resolve => setTimeout(resolve, 150))
  
  return [
    {
      id: '1',
      title: 'Robust Multi-Modal Learning for Autonomous Systems',
      authors: ['Sarah Chen', 'Michael Zhang', 'Jennifer Liu'],
      venue: 'International Conference on Machine Learning (ICML)',
      year: 2024,
      type: 'conference',
      abstract: 'We propose a novel framework for robust multi-modal learning that combines visual and textual information to improve the reliability of autonomous systems. Our approach demonstrates significant improvements in adverse conditions and achieves state-of-the-art performance on benchmark datasets.',
      doi: '10.1145/example.2024',
      url: 'https://arxiv.org/abs/2024.example',
      pdfUrl: 'https://arxiv.org/pdf/2024.example.pdf',
      tags: ['Machine Learning', 'Computer Vision', 'Multi-modal Learning', 'Robustness'],
      featured: true
    },
    {
      id: '2',
      title: 'Explainable AI for Medical Image Analysis: A Comprehensive Survey',
      authors: ['Sarah Chen', 'David Kim', 'Maria Rodriguez'],
      venue: 'Nature Machine Intelligence',
      year: 2023,
      type: 'journal',
      abstract: 'This survey provides a comprehensive overview of explainable AI techniques applied to medical image analysis, discussing current challenges and future directions in the field.',
      doi: '10.1038/s42256-023-example',
      tags: ['Explainable AI', 'Medical Imaging', 'Computer Vision', 'Survey'],
      featured: true
    },
    {
      id: '3',
      title: 'Adversarial Training for Robust Neural Networks',
      authors: ['Sarah Chen', 'Alex Thompson'],
      venue: 'Workshop on Adversarial Machine Learning (ICLR)',
      year: 2023,
      type: 'workshop',
      abstract: 'We investigate novel adversarial training techniques that improve the robustness of neural networks against various types of attacks while maintaining competitive clean accuracy.',
      tags: ['Adversarial Learning', 'Robustness', 'Deep Learning'],
      featured: false
    },
    {
      id: '4',
      title: 'Few-Shot Learning with Meta-Learning Approaches',
      authors: ['Sarah Chen'],
      venue: 'arXiv preprint',
      year: 2022,
      type: 'preprint',
      abstract: 'This work explores meta-learning approaches for few-shot learning problems, proposing a new algorithm that adapts quickly to new tasks with minimal training data.',
      url: 'https://arxiv.org/abs/2022.example',
      tags: ['Few-Shot Learning', 'Meta-Learning', 'Machine Learning'],
      featured: false
    }
  ]
}

export const getProjects = async (): Promise<Project[]> => {
  await new Promise(resolve => setTimeout(resolve, 120))
  
  return [
    {
      id: '1',
      title: 'RobustVision: Adversarial Training Framework',
      description: 'A comprehensive framework for training robust computer vision models against adversarial attacks.',
      longDescription: 'RobustVision is an open-source framework that implements state-of-the-art adversarial training techniques for computer vision models. The framework supports multiple attack types, defense mechanisms, and provides extensive evaluation tools. It has been used by researchers worldwide and has over 500 GitHub stars.',
      status: 'active',
      startDate: '2023-01',
      technologies: ['Python', 'PyTorch', 'CUDA', 'Docker'],
      collaborators: ['Prof. Michael Zhang', 'Alex Thompson'],
      repositoryUrl: 'https://github.com/sarahchen/robustvision',
      demoUrl: 'https://robustvision-demo.herokuapp.com',
      paperUrl: 'https://arxiv.org/abs/2023.robustvision',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop',
      tags: ['Computer Vision', 'Adversarial Learning', 'PyTorch', 'Open Source'],
      featured: true
    },
    {
      id: '2',
      title: 'MedAI: Explainable Medical Image Analysis',
      description: 'AI system for medical image analysis with built-in explainability features.',
      longDescription: 'MedAI is a comprehensive system for analyzing medical images with explainable AI techniques. The system provides not only predictions but also visual explanations of the decision-making process, making it suitable for clinical applications where interpretability is crucial.',
      status: 'completed',
      startDate: '2022-06',
      endDate: '2023-12',
      technologies: ['Python', 'TensorFlow', 'React', 'FastAPI', 'PostgreSQL'],
      collaborators: ['Dr. Maria Rodriguez', 'David Kim'],
      repositoryUrl: 'https://github.com/sarahchen/medai',
      demoUrl: 'https://medai-demo.com',
      imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop',
      tags: ['Medical AI', 'Explainable AI', 'Healthcare', 'Deep Learning'],
      featured: true
    },
    {
      id: '3',
      title: 'Neural Architecture Search for Edge Devices',
      description: 'Automated neural architecture search optimized for resource-constrained edge devices.',
      longDescription: 'This project develops novel neural architecture search techniques specifically designed for edge computing scenarios. The system automatically discovers efficient neural network architectures that balance accuracy and computational efficiency.',
      status: 'active',
      startDate: '2023-08',
      technologies: ['Python', 'PyTorch', 'ONNX', 'TensorRT'],
      collaborators: ['Jennifer Liu'],
      repositoryUrl: 'https://github.com/sarahchen/edge-nas',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop',
      tags: ['Neural Architecture Search', 'Edge Computing', 'Model Optimization'],
      featured: false
    }
  ]
}

export const getAwards = async (): Promise<Award[]> => {
  await new Promise(resolve => setTimeout(resolve, 80))
  
  return [
    {
      id: '1',
      title: 'Google PhD Fellowship',
      organization: 'Google Research',
      year: 2023,
      description: 'Awarded for outstanding research in machine learning and artificial intelligence.',
      amount: '$50,000',
      type: 'fellowship'
    },
    {
      id: '2',
      title: 'Best Paper Award',
      organization: 'ICML 2024',
      year: 2024,
      description: 'Recognized for the paper "Robust Multi-Modal Learning for Autonomous Systems".',
      type: 'award'
    },
    {
      id: '3',
      title: 'Outstanding Teaching Assistant Award',
      organization: 'Stanford Computer Science Department',
      year: 2022,
      description: 'Recognized for excellence in teaching CS229: Machine Learning.',
      type: 'recognition'
    },
    {
      id: '4',
      title: 'NSF Graduate Research Fellowship',
      organization: 'National Science Foundation',
      year: 2021,
      description: 'Three-year fellowship supporting graduate research in computer science.',
      amount: '$138,000',
      type: 'fellowship'
    }
  ]
}

export const getEducation = async (): Promise<Education[]> => {
  await new Promise(resolve => setTimeout(resolve, 60))
  
  return [
    {
      id: '1',
      degree: 'PhD in Computer Science',
      institution: 'Stanford University',
      department: 'Computer Science',
      startYear: 2021,
      endYear: 2025,
      gpa: '3.95/4.0',
      thesis: 'Robust and Explainable AI Systems for Real-World Applications',
      advisor: 'Prof. Michael Zhang',
      coursework: [
        'Advanced Machine Learning',
        'Computer Vision',
        'Natural Language Processing',
        'Optimization for Machine Learning',
        'Statistical Learning Theory',
        'Deep Learning'
      ]
    },
    {
      id: '2',
      degree: 'MS in Computer Science',
      institution: 'Stanford University',
      department: 'Computer Science',
      startYear: 2021,
      endYear: 2023,
      gpa: '3.98/4.0',
      coursework: [
        'Machine Learning',
        'Algorithms',
        'Database Systems',
        'Distributed Systems',
        'Human-Computer Interaction'
      ]
    },
    {
      id: '3',
      degree: 'BS in Computer Science',
      institution: 'University of California, Berkeley',
      department: 'Electrical Engineering and Computer Sciences',
      startYear: 2017,
      endYear: 2021,
      gpa: '3.92/4.0',
      coursework: [
        'Data Structures and Algorithms',
        'Computer Systems',
        'Software Engineering',
        'Linear Algebra',
        'Probability and Statistics',
        'Artificial Intelligence'
      ]
    }
  ]
}

export const getExperience = async (): Promise<Experience[]> => {
  await new Promise(resolve => setTimeout(resolve, 90))
  
  return [
    {
      id: '1',
      title: 'Research Assistant',
      organization: 'Stanford AI Lab',
      type: 'research',
      startDate: '2021-09',
      description: 'Conducting research on robust machine learning and explainable AI under the supervision of Prof. Michael Zhang.',
      responsibilities: [
        'Developing novel algorithms for adversarial training',
        'Implementing and evaluating deep learning models',
        'Publishing research papers in top-tier conferences',
        'Mentoring undergraduate researchers'
      ],
      technologies: ['Python', 'PyTorch', 'TensorFlow', 'CUDA', 'Linux']
    },
    {
      id: '2',
      title: 'Teaching Assistant',
      organization: 'Stanford University',
      type: 'teaching',
      startDate: '2022-01',
      endDate: '2023-12',
      description: 'Teaching assistant for CS229: Machine Learning and CS231n: Convolutional Neural Networks for Visual Recognition.',
      responsibilities: [
        'Leading weekly discussion sections',
        'Grading assignments and exams',
        'Holding office hours for student support',
        'Creating supplementary course materials'
      ],
      technologies: ['Python', 'Jupyter Notebooks', 'LaTeX']
    },
    {
      id: '3',
      title: 'Machine Learning Engineer Intern',
      organization: 'Meta AI',
      type: 'internship',
      startDate: '2023-06',
      endDate: '2023-09',
      description: 'Worked on improving the robustness of computer vision models for content moderation systems.',
      responsibilities: [
        'Developed adversarial training techniques for production models',
        'Improved model performance on edge cases by 15%',
        'Collaborated with cross-functional teams on model deployment',
        'Presented findings to senior leadership'
      ],
      technologies: ['Python', 'PyTorch', 'Docker', 'Kubernetes', 'AWS']
    },
    {
      id: '4',
      title: 'Software Engineering Intern',
      organization: 'Google',
      type: 'internship',
      startDate: '2020-06',
      endDate: '2020-09',
      description: 'Worked on improving the efficiency of machine learning training pipelines in Google Cloud Platform.',
      responsibilities: [
        'Optimized distributed training workflows',
        'Reduced training time by 25% through algorithmic improvements',
        'Implemented monitoring and alerting systems',
        'Contributed to open-source TensorFlow ecosystem'
      ],
      technologies: ['Python', 'TensorFlow', 'Go', 'Kubernetes', 'GCP']
    }
  ]
}
```

Now let me create the services layer:

```typescript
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
```

```typescript
import type { 
  Publication, 
  Project, 
  Award, 
  Education, 
  Experience, 
  ApiResponse, 
  FilterOptions, 
  SortOptions 
} from '../types'
import { 
  getPublications, 
  getProjects, 
  getAwards, 
  getEducation, 
  getExperience 
} from '../data/research-data'

export class ResearchService {
  private static instance: ResearchService
  private publicationsCache: Publication[] | null = null
  private projectsCache: Project[] | null = null
  private awardsCache: Award[] | null = null
  private educationCache: Education[] | null = null
  private experienceCache: Experience[] | null = null

  static getInstance(): ResearchService {
    if (!ResearchService.instance) {
      ResearchService.instance = new ResearchService()
    }
    return ResearchService.instance
  }

  async getPublications(filters?: FilterOptions): Promise<ApiResponse<Publication[]>> {
    try {
      if (!this.publicationsCache) {
        this.publicationsCache = await getPublications()
      }

      let publications = [...this.publicationsCache]

      if (filters) {
        publications = this.filterPublications(publications, filters)
      }

      return {
        data: publications,
        success: true,
        message: 'Publications loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load publications'
      }
    }
  }

  async getProjects(filters?: FilterOptions): Promise<ApiResponse<Project[]>> {
    try {
      if (!this.projectsCache) {
        this.projectsCache = await getProjects()
      }

      let projects = [...this.projectsCache]

      if (filters) {
        projects = this.filterProjects(projects, filters)
      }

      return {
        data: projects,
        success: true,
        message: 'Projects loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load projects'
      }
    }
  }

  async getAwards(): Promise<ApiResponse<Award[]>> {
    try {
      if (!this.awardsCache) {
        this.awardsCache = await getAwards()
      }

      const sortedAwards = [...this.awardsCache].sort((a, b) => b.year - a.year)

      return {
        data: sortedAwards,
        success: true,
        message: 'Awards loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load awards'
      }
    }
  }

  async getEducation(): Promise<ApiResponse<Education[]>> {
    try {
      if (!this.educationCache) {
        this.educationCache = await getEducation()
      }

      const sortedEducation = [...this.educationCache].sort((a, b) => b.startYear - a.startYear)

      return {
        data: sortedEducation,
        success: true,
        message: 'Education loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load education'
      }
    }
  }

  async getExperience(): Promise<ApiResponse<Experience[]>> {
    try {
      if (!this.experienceCache) {
        this.experienceCache = await getExperience()
      }

      const sortedExperience = [...this.experienceCache].sort((a, b) => 
        new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
      )

      return {
        data: sortedExperience,
        success: true,
        message: 'Experience loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load experience'
      }
    }
  }

  getFeaturedPublications(): Promise<ApiResponse<Publication[]>> {
    return this.getPublications({ featured: true })
  }

  getFeaturedProjects(): Promise<ApiResponse<Project[]>> {
    return this.getProjects({ featured: true })
  }

  getPublicationsByYear(year: number): Promise<ApiResponse<Publication[]>> {
    return this.getPublications({ year })
  }

  getPublicationsByType(type: string): Promise<ApiResponse<Publication[]>> {
    return this.getPublications({ type })
  }

  searchPublications(query: string): Promise<ApiResponse<Publication[]>> {
    return this.getPublications({ search: query })
  }

  searchProjects(query: string): Promise<ApiResponse<Project[]>> {
    return this.getProjects({ search: query })
  }

  private filterPublications(publications: Publication[], filters: FilterOptions): Publication[] {
    return publications.filter(pub => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch = 
          pub.title.toLowerCase().includes(searchLower) ||
          pub.abstract.toLowerCase().includes(searchLower) ||
          pub.authors.some(author => author.toLowerCase().includes(searchLower)) ||
          pub.venue.toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }

      if (filters.year && pub.year !== filters.year) return false
      if (filters.type && pub.type !== filters.type) return false
      if (filters.featured !== undefined && pub.featured !== filters.featured) return false
      
      if (filters.tags && filters.tags.length > 0) {
        const hasMatchingTag = filters.tags.some(tag => 
          pub.tags.some(pubTag => pubTag.toLowerCase().includes(tag.toLowerCase()))
        )
        if (!hasMatchingTag) return false
      }

      return true
    })
  }

  private filterProjects(projects: Project[], filters: FilterOptions): Project[] {
    return projects.filter(project => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch = 
          project.title.toLowerCase().includes(searchLower) ||
          project.description.toLowerCase().includes(searchLower) ||
          project.longDescription.toLowerCase().includes(searchLower) ||
          project.technologies.some(tech => tech.toLowerCase().includes(searchLower))
        if (!matchesSearch) return false
      }

      if (filters.type && project.status !== filters.type) return false
      if (filters.featured !== undefined && project.featured !== filters.featured) return false
      
      if (filters.tags && filters.tags.length > 0) {
        const hasMatchingTag = filters.tags.some(tag => 
          project.tags.some(projTag => projTag.toLowerCase().includes(tag.toLowerCase()))
        )
        if (!hasMatchingTag) return false
      }

      return true
    })
  }

  formatDateRange(startDate: string, endDate?: string): string {
    const start = new Date(startDate).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    })
    
    if (!endDate) {
      return `${start} - Present`
    }
    
    const end = new Date(endDate).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    })
    
    return `${start} - ${end}`
  }

  clearCache(): void {
    this.publicationsCache = null
    this.projectsCache = null
    this.awardsCache = null
    this.educationCache = null
    this.experienceCache = null
  }
}
```

Now let me create the stores layer using Zustand:

```typescript
import { create } from 'zustand'
import type { PersonalInfo, SocialLinks, LoadingState } from '../types'
import { ProfileService } from '../services/profile-service'

interface ProfileState extends LoadingState {
  profile: PersonalInfo | null
  socialLinks: SocialLinks | null
  loadProfile: () => Promise<void>
  loadSocialLinks: () => Promise<void>
  clearError: () => void
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  profile: null,
  socialLinks: null,
  isLoading: false,
  error: null,

  loadProfile: async () => {
    const { profile } = get()
    if (profile) return

    set({ isLoading: true, error: null })
    
    try {
      const profileService = ProfileService.getInstance()
      const response = await profileService.getProfile()
      
      if (response.success) {
        set({ profile: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load profile', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load profile', 
        isLoading: false 
      })
    }
  },

  loadSocialLinks: async () => {
    const { socialLinks } = get()
    if (socialLinks) return

    set({ isLoading: true, error: null })
    
    try {
      const profileService = ProfileService.getInstance()
      const response = await profileService.getSocialLinks()
      
      if (response.success) {
        set({ socialLinks: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load social links', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load social links', 
        isLoading: false 
      })
    }
  },

  clearError: () => set({ error: null })
}))
```

```typescript
import { create } from 'zustand'
import type { 
  Publication, 
  Project, 
  Award, 
  Education, 
  Experience, 
  LoadingState, 
  FilterOptions 
} from '../types'
import { ResearchService } from '../services/research-service'

interface ResearchState extends LoadingState {
  publications: Publication[]
  projects: Project[]
  awards: Award[]
  education: Education[]
  experience: Experience[]
  
  publicationFilters: FilterOptions
  projectFilters: FilterOptions
  
  loadPublications: () => Promise<void>
  loadProjects: () => Promise<void>
  loadAwards: () => Promise<void>
  loadEducation: () => Promise<void>
  loadExperience: () => Promise<void>
  loadFeaturedPublications: () => Promise<void>
  loadFeaturedProjects: () => Promise<void>
  
  setPublicationFilters: (filters: FilterOptions) => void
  setProjectFilters: (filters: FilterOptions) => void
  searchPublications: (query: string) => Promise<void>
  searchProjects: (query: string) => Promise<void>
  
  clearError: () => void
}

export const useResearchStore = create<ResearchState>((set, get) => ({
  publications: [],
  projects: [],
  awards: [],
  education: [],
  experience: [],
  publicationFilters: {},
  projectFilters: {},
  isLoading: false,
  error: null,

  loadPublications: async () => {
    const { publications } = get()
    if (publications.length > 0) return

    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getPublications()
      
      if (response.success) {
        set({ publications: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load publications', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load publications', 
        isLoading: false 
      })
    }
  },

  loadProjects: async () => {
    const { projects } = get()
    if (projects.length > 0) return

    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getProjects()
      
      if (response.success) {
        set({ projects: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load projects', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load projects', 
        isLoading: false 
      })
    }
  },

  loadAwards: async () => {
    const { awards } = get()
    if (awards.length > 0) return

    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getAwards()
      
      if (response.success) {
        set({ awards: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load awards', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load awards', 
        isLoading: false 
      })
    }
  },

  loadEducation: async () => {
    const { education } = get()
    if (education.length > 0) return

    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getEducation()
      
      if (response.success) {
        set({ education: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load education', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load education', 
        isLoading: false 
      })
    }
  },

  loadExperience: async () => {
    const { experience } = get()
    if (experience.length > 0) return

    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getExperience()
      
      if (response.success) {
        set({ experience: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load experience', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load experience', 
        isLoading: false 
      })
    }
  },

  loadFeaturedPublications: async () => {
    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getFeaturedPublications()
      
      if (response.success) {
        set({ publications: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load featured publications', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load featured publications', 
        isLoading: false 
      })
    }
  },

  loadFeaturedProjects: async () => {
    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.getFeaturedProjects()
      
      if (response.success) {
        set({ projects: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to load featured projects', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load featured projects', 
        isLoading: false 
      })
    }
  },

  setPublicationFilters: (filters: FilterOptions) => {
    set({ publicationFilters: filters })
  },

  setProjectFilters: (filters: FilterOptions) => {
    set({ projectFilters: filters })
  },

  searchPublications: async (query: string) => {
    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.searchPublications(query)
      
      if (response.success) {
        set({ publications: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to search publications', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to search publications', 
        isLoading: false 
      })
    }
  },

  searchProjects: async (query: string) => {
    set({ isLoading: true, error: null })
    
    try {
      const researchService = ResearchService.getInstance()
      const response = await researchService.searchProjects(query)
      
      if (response.success) {
        set({ projects: response.data, isLoading: false })
      } else {
        set({ error: response.message || 'Failed to search projects', isLoading: false })
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to search projects', 
        isLoading: false 
      })
    }
  },

  clearError: () => set({ error: null })
}))
```

Now let me create the utility functions and then the components:

```typescript
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export const formatDateShort = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short'
  })
}

export const formatDateRange = (startDate: string, endDate?: string): string => {
  const start = formatDateShort(startDate)
  
  if (!endDate) {
    return `${start} - Present`
  }
  
  const end = formatDateShort(endDate)
  return `${start} - ${end}`
}

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

export const capitalizeFirst = (text: string): string => {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()
}

export const formatCurrency = (amount: string): string => {
  const numAmount = parseFloat(amount.replace(/[^0-9.-]+/g, ''))
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(numAmount)
}
```

```typescript
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^\+?[\d\s\-\(\)]+$/
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10
}

export const sanitizeString = (str: string): string => {
  return str.trim().replace(/\s+/g, ' ')
}

export const isEmptyOrWhitespace = (str: string): boolean => {
  return !str || !str.trim()
}
```

Now let me create the main CSS file and start building the components:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }
  
  body {
    @apply font-sans text-gray-900 bg-white;
  }
  
  h1 {
    @apply text-4xl font-bold tracking-tight;
  }
  
  h2 {
    @apply text-3xl font-semibold tracking-tight;
  }
  
  h3 {
    @apply text-2xl font-semibold tracking-tight;
  }
  
  h4 {
    @apply text-xl font-semibold;
  }
  
  h5 {
    @apply text-lg font-semibold;
  }
  
  h6 {
    @apply text-base font-semibold;
  }
  
  p {
    @apply text-gray-700 leading-relaxed;
  }
  
  a {
    @apply text-primary-600 hover:text-primary-700 transition-colors;
  }
}

@layer components {
  .btn {
    @apply inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2;
  }
  
  .btn-primary {
    @apply btn bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500;
  }
  
  .btn-secondary {
    @apply btn bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500;
  }
  
  .btn-outline {
    @apply btn border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500;
  }
  
  .card {
    @apply bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden;
  }
  
  .card-hover {
    @apply card hover:shadow-md transition-shadow;
  }
  
  .section-padding {
    @apply px-4 py-16 sm:px-6 lg:px-8;
  }
  
  .container-max {
    @apply max-w-7xl mx-auto;
  }
  
  .text-gradient {
    @apply bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent;
  }
}

@layer utilities {
  .animation-delay-200 {
    animation-delay: 200ms;
  }
  
  .animation-delay-400 {
    animation-delay: 400ms;
  }
  
  .animation-delay-600 {
    animation-delay: 600ms;
  }
}
```

Let me create the core UI components first:

```typescriptreact
import { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  isLoading?: boolean
}

export const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  isLoading = false,
  className = '',
  disabled,
  ...props 
}: ButtonProps) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variantClasses = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500',
    outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500'
  }
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  }
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`
  
  return (
    <button 
      className={classes}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Loading...
        </>
      ) : children}
    </button>
  )
}
```

```typescriptreact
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
```

```typescriptreact
import { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error'
  size?: 'sm' | 'md'
  className?: string
}

export const Badge = ({ 
  children, 
  variant = 'default', 
  size = 'sm', 
  className = '' 
}: BadgeProps) => {
  const baseClasses = 'inline-flex items-center font-medium rounded-full'
  
  const variantClasses = {
    default: 'bg-gray-100 text-gray-800',
    primary: 'bg-primary-100 text-primary-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800'
  }
  
  const sizeClasses = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm'
  }
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`
  
  return (
    <span className={classes}>
      {children}
    </span>
  )
}
```

```typescriptreact
interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export const LoadingSpinner = ({ size = 'md', className = '' }: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  }
  
  const classes = `animate-spin ${sizeClasses[size]} ${className}`
  
  return (
    <div className="flex justify-center">
      <svg className={classes} fill="none" viewBox="0 0 24 24">
        <circle 
          className="opacity-25" 
          cx="12" 
          cy="12" 
          r="10" 
          stroke="currentColor" 
          strokeWidth="4" 
        />
        <path 
          className="opacity-75" 
          fill="currentColor" 
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" 
        />
      </svg>
    </div>
  )
}
```

```typescript
export { Button } from './Button'
export { Card } from './Card'
export { Badge } from './Badge'
export { LoadingSpinner } from './LoadingSpinner'
```

Now let me create the layout components:

```typescriptreact
import { useState } from 'react'
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react'
import { useProfileStore } from '../../stores/profile-store'

const navigation = [
  { name: 'Home', href: '#home' },
  { name: 'Research', href: '#research' },
  { name: 'Publications', href: '#publications' },
  { name: 'CV', href: '#cv' },
  { name: 'Contact', href: '#contact' },
]

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { profile, socialLinks } = useProfileStore()

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8" aria-label="Top">
        <div className="flex w-full items-center justify-between border-b border-gray-200 py-6 lg:border-none">
          <div className="flex items-center">
            <a href="#home" className="text-xl font-bold text-gray-900">
              {profile ? `${profile.firstName} ${profile.lastName}` : 'Loading...'}
            </a>
          </div>
          
          <div className="ml-10 hidden space-x-8 lg:block">
            {navigation.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-base font-medium text-gray-500 hover:text-gray-900 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          
          <div className="ml-6 hidden lg:flex lg:items-center lg:space-x-4">
            {socialLinks?.github && (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-500"
              >
                <Github className="h-5 w-5" />
              </a>
            )}
            {socialLinks?.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-500"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            )}
            {profile?.email && (
              <a
                href={`mailto:${profile.email}`}
                className="text-gray-400 hover:text-gray-500"
              >
                <Mail className="h-5 w-5" />
              </a>
            )}
          </div>
          
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-x-6 py-4 lg:hidden">
          {navigation.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold leading-6 text-gray-900 hover:text-gray-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      </nav>
      
      {mobileMenuOpen && (
        <div className="lg:hidden">
          <div className="fixed inset-0 z-50" />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">
              <a href="#home" className="-m-1.5 p-1.5">
                <span className="text-xl font-bold text-gray-900">
                  {profile ? `${profile.firstName} ${profile.lastName}` : 'Loading...'}
                </span>
              </a>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
```

```typescriptreact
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
```

```typescriptreact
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
```

Let me create the section components for the different parts of the website:

```typescriptreact
import { useEffect } from 'react'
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
```

```typescriptreact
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
```

```typescriptreact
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
```

```typescriptreact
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
```

```typescriptreact
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Github, Linkedin, ExternalLink } from 'lucide-react'
import { useProfileStore } from '../../stores/profile-store'
import { Card, Button } from '../ui'
import { isValidEmail } from '../../utils/validation'

export const ContactSection = () => {
  const { profile, socialLinks } = useProfileStore()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required'
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // In a real app, you would send the form data to your backend
    console.log('Form submitted:', formData)
    
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' })
    setIsSubmitting(false)
    
    // Show success message (in a real app, you'd use a toast or notification)
    alert('Thank you for your message! I\'ll get back to you soon.')
  }

  return (
    <section id="contact" className="section-padding">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I'm always interested in discussing research opportunities, collaborations, or just having a conversation about AI and technology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card padding="lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              
              <div className="space-y-4 mb-8">
                {profile?.email && (
                  <div className="flex items-center gap-4">
                    <Mail className="h-5 w-5 text-primary-600" />
                    <div>
                      <p className="font-medium text-gray-900">Email</p>
                      <a 
                        href={`mailto:${profile.email}`}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                )}
                
                {profile?.phone && (
                  <div className="flex items-center gap-4">
                    <Phone className="h-5 w-5 text-primary-600" />
                    <div>
                      <p className="font-medium text-gray-900">Phone</p>
                      <a 
                        href={`tel:${profile.phone}`}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </div>
                )}
                
                {profile?.location && (
                  <div className="flex items-center gap-4">
                    <MapPin className="h-5 w-5 text-primary-600" />
                    <div>
                      <p className="font-medium text-gray-900">Location</p>
                      <p className="text-gray-600">{profile.location}</p>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Connect with me</h4>
                <div className="flex gap-4">
                  {socialLinks?.github && (
                    <a
                      href={socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <Github className="h-6 w-6" />
                    </a>
                  )}
                  {socialLinks?.linkedin && (
                    <a
                      href={socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <Linkedin className="h-6 w-6" />
                    </a>
                  )}
                  {socialLinks?.googleScholar && (
                    <a
                      href={socialLinks.googleScholar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                      title="Google Scholar"
                    >
                      <ExternalLink className="h-6 w-6" />
                    </a>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card padding="lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                        errors.name ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                        errors.email ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                      errors.subject ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="What's this about?"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-sm text-red-600">{errors.subject}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                      errors.message ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Tell me more about your inquiry..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600">{errors.message}</p>
                  )}
                </div>
                
                <Button
                  type="submit"
                  className="w-full"
                  isLoading={isSubmitting}
                  disabled={isSubmitting}
                >
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
```

Now let me create the main App component and entry point:

```typescriptreact
import { Layout } from './components/layout/Layout'
import { HeroSection } from './components/sections/HeroSection'
import { ResearchSection } from './components/sections/ResearchSection'
import { PublicationsSection } from './components/sections/PublicationsSection'
import { CVSection } from './components/sections/CVSection'
import { ContactSection } from './components/sections/ContactSection'

function App() {
  return (
    <Layout>
      <HeroSection />
      <ResearchSection />
      <PublicationsSection />
      <CVSection />
      <ContactSection />
    </Layout>
  )
}

export default App
```

```typescriptreact
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

Let me create the remaining index files and complete the project:

```typescript
export { Header } from './Header'
export { Footer } from './Footer'
export { Layout } from './Layout'
```

```typescript
export { HeroSection } from './HeroSection'
export { ResearchSection } from './ResearchSection'
export { PublicationsSection } from './PublicationsSection'
export { CVSection } from './CVSection'
export { ContactSection } from './ContactSection'
```

```typescript
export * from './ui'
export * from './layout'
export * from './sections'
```

```typescript
export * from './format'
export * from './validation'
```

```javascript
module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    '@typescript-eslint/recommended',
    'eslint-plugin-react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
  },
}
```

```ignore
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local
```

```markdown
# PhD Student Personal Website

A modern, responsive personal website for a PhD student in Computer Science, built with React, TypeScript, and Tailwind CSS following strict architectural principles.

## 🏗️ Architecture

This project follows a strict layered architecture as defined in `ARCHITECTURE.yaml`:

- **Components Layer**: React components following presentation/container patterns
- **Stores Layer**: Zustand-based state management
- **Services Layer**: Business logic and data transformation
- **Data Layer**: Mock data access layer
- **Utils Layer**: Pure utility functions
- **Types Layer**: TypeScript type definitions

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Mobile-first design that works on all devices
- **Performance**: Optimized with lazy loading and efficient state management
- **Accessibility**: Built with accessibility best practices
- **Type Safety**: Full TypeScript coverage

## 📱 Sections

- **Hero**: Introduction and profile overview
- **Research**: Research interests and featured projects
- **Publications**: Academic publications with filtering
- **CV**: Education, experience, and awards
- **Contact**: Contact form and social links

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Linting**: ESLint

## 🏃‍♂️ Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## 🔧 Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── layout/         # Layout components
│   └── sections/       # Page sections
├── stores/             # Zustand stores
├── services/           # Business logic
├── data/               # Mock data layer
├── types/              # TypeScript types
├── utils/              # Utility functions
└── main.tsx            # Entry point
```

## 🎨 Customization

To customize this website for your own profile:

1. Update the mock data in `src/data/`
2. Replace the profile image URL
3. Modify colors in `tailwind.config.js`
4. Update contact information and social links

## 📄 License

This project is open source and available under the MIT License.
```

Now let me complete the project by updating the final todos and testing the build:

Let me fix these TypeScript errors:

```typescriptreact
import React from 'react'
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

```

```typescript
import type { 
  Publication, 
  Project, 
  Award, 
  Education, 
  Experience, 
  ApiResponse, 
  FilterOptions
} from '../types'
import { 
  getPublications, 
  getProjects, 
  getAwards, 
  getEducation, 
  getExperience 
} from '../data/research-data'

export class ResearchService {
  private static instance: ResearchService
  private publicationsCache: Publication[] | null = null
  private projectsCache: Project[] | null = null
  private awardsCache: Award[] | null = null
  private educationCache: Education[] | null = null
  private experienceCache: Experience[] | null = null

  static getInstance(): ResearchService {
    if (!ResearchService.instance) {
      ResearchService.instance = new ResearchService()
    }
    return ResearchService.instance
  }

  async getPublications(filters?: FilterOptions): Promise<ApiResponse<Publication[]>> {
    try {
      if (!this.publicationsCache) {
        this.publicationsCache = await getPublications()
      }

      let publications = [...this.publicationsCache]

      if (filters) {
        publications = this.filterPublications(publications, filters)
      }

      return {
        data: publications,
        success: true,
        message: 'Publications loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load publications'
      }
    }
  }

  async getProjects(filters?: FilterOptions): Promise<ApiResponse<Project[]>> {
    try {
      if (!this.projectsCache) {
        this.projectsCache = await getProjects()
      }

      let projects = [...this.projectsCache]

      if (filters) {
        projects = this.filterProjects(projects, filters)
      }

      return {
        data: projects,
        success: true,
        message: 'Projects loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load projects'
      }
    }
  }

  async getAwards(): Promise<ApiResponse<Award[]>> {
    try {
      if (!this.awardsCache) {
        this.awardsCache = await getAwards()
      }

      const sortedAwards = [...this.awardsCache].sort((a, b) => b.year - a.year)

      return {
        data: sortedAwards,
        success: true,
        message: 'Awards loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load awards'
      }
    }
  }

  async getEducation(): Promise<ApiResponse<Education[]>> {
    try {
      if (!this.educationCache) {
        this.educationCache = await getEducation()
      }

      const sortedEducation = [...this.educationCache].sort((a, b) => b.startYear - a.startYear)

      return {
        data: sortedEducation,
        success: true,
        message: 'Education loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load education'
      }
    }
  }

  async getExperience(): Promise<ApiResponse<Experience[]>> {
    try {
      if (!this.experienceCache) {
        this.experienceCache = await getExperience()
      }

      const sortedExperience = [...this.experienceCache].sort((a, b) => 
        new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
      )

      return {
        data: sortedExperience,
        success: true,
        message: 'Experience loaded successfully'
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        message: error instanceof Error ? error.message : 'Failed to load experience'
      }
    }
  }

  getFeaturedPublications(): Promise<ApiResponse<Publication[]>> {
    return this.getPublications({ featured: true })
  }

  getFeaturedProjects(): Promise<ApiResponse<Project[]>> {
    return this.getProjects({ featured: true })
  }

  getPublicationsByYear(year: number): Promise<ApiResponse<Publication[]>> {
    return this.getPublications({ year })
  }

  getPublicationsByType(type: string): Promise<ApiResponse<Publication[]>> {
    return this.getPublications({ type })
  }

  searchPublications(query: string): Promise<ApiResponse<Publication[]>> {
    return this.getPublications({ search: query })
  }

  searchProjects(query: string): Promise<ApiResponse<Project[]>> {
    return this.getProjects({ search: query })
  }

  private filterPublications(publications: Publication[], filters: FilterOptions): Publication[] {
    return publications.filter(pub => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch = 
          pub.title.toLowerCase().includes(searchLower) ||
          pub.abstract.toLowerCase().includes(searchLower) ||
          pub.authors.some(author => author.toLowerCase().includes(searchLower)) ||
          pub.venue.toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }

      if (filters.year && pub.year !== filters.year) return false
      if (filters.type && pub.type !== filters.type) return false
      if (filters.featured !== undefined && pub.featured !== filters.featured) return false
      
      if (filters.tags && filters.tags.length > 0) {
        const hasMatchingTag = filters.tags.some(tag => 
          pub.tags.some(pubTag => pubTag.toLowerCase().includes(tag.toLowerCase()))
        )
        if (!hasMatchingTag) return false
      }

      return true
    })
  }

  private filterProjects(projects: Project[], filters: FilterOptions): Project[] {
    return projects.filter(project => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch = 
          project.title.toLowerCase().includes(searchLower) ||
          project.description.toLowerCase().includes(searchLower) ||
          project.longDescription.toLowerCase().includes(searchLower) ||
          project.technologies.some(tech => tech.toLowerCase().includes(searchLower))
        if (!matchesSearch) return false
      }

      if (filters.type && project.status !== filters.type) return false
      if (filters.featured !== undefined && project.featured !== filters.featured) return false
      
      if (filters.tags && filters.tags.length > 0) {
        const hasMatchingTag = filters.tags.some(tag => 
          project.tags.some(projTag => projTag.toLowerCase().includes(tag.toLowerCase()))
        )
        if (!hasMatchingTag) return false
      }

      return true
    })
  }

  formatDateRange(startDate: string, endDate?: string): string {
    const start = new Date(startDate).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    })
    
    if (!endDate) {
      return `${start} - Present`
    }
    
    const end = new Date(endDate).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    })
    
    return `${start} - ${end}`
  }

  clearCache(): void {
    this.publicationsCache = null
    this.projectsCache = null
    this.awardsCache = null
    this.educationCache = null
    this.experienceCache = null
  }
}

```

```typescriptreact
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

```

Perfect! The project has been successfully created and built. Let me create a final summary:

## 🎉 PhD Student Personal Website Complete!

I've successfully created a modern, professional personal website for a PhD student in Computer Science. The project follows the strict architectural principles defined in your `ARCHITECTURE.yaml` file and includes:

### ✅ **Project Features:**
- **Modern Design**: Clean, responsive design with smooth animations using Framer Motion
- **Complete Sections**: Hero, Research, Publications, CV, and Contact sections
- **Professional Content**: Mock data for a PhD student named Sarah Chen with realistic research profile
- **Interactive Elements**: Working contact form, smooth scrolling navigation, and hover effects
- **Mobile Responsive**: Fully responsive design that works on all devices

### 🏗️ **Architecture Compliance:**
The project strictly follows your architectural rules:
- **Types Layer**: Comprehensive TypeScript definitions
- **Data Layer**: Mock data with simulated API calls
- **Services Layer**: Business logic and caching strategies
- **Stores Layer**: Zustand-based state management
- **Components Layer**: Presentation/container pattern with reusable UI components
- **Utils Layer**: Pure utility functions for formatting and validation

### 🛠️ **Tech Stack:**
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for modern styling
- **Zustand** for state management
- **Framer Motion** for animations
- **Lucide React** for icons

### 🚀 **Ready to Run:**
The project is fully built and ready to use:
```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run preview # Preview production build
```

### 📱 **Sections Include:**
1. **Hero Section**: Profile photo, introduction, and call-to-action buttons
2. **Research Section**: Research interests and featured projects with links
3. **Publications Section**: Academic papers with abstracts and external links
4. **CV Section**: Education, experience, and awards in a clean timeline format
5. **Contact Section**: Contact information and working contact form

The website showcases a comprehensive academic profile with realistic data including publications in top venues like ICML, work at companies like Google and Meta, and prestigious awards like the Google PhD Fellowship.

All components are built following the architectural constraints, with proper separation of concerns, type safety, and clean code organization. The project is production-ready and can be easily customized by updating the mock data files.

```shellscript
npm run dev    # Start development server
npm run build  # Build for production
npm run preview # Preview production build
```

