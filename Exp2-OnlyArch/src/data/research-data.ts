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
