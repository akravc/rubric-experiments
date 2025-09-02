export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  description?: string;
}

export interface CurrentResearch {
  title: string;
  description: string;
  advisor: string;
  startDate: string;
  expectedCompletion?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status: 'ongoing' | 'completed' | 'planned';
  technologies: string[];
  collaborators?: string[];
  link?: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: string;
  type: 'journal' | 'conference' | 'workshop' | 'preprint';
  status: 'published' | 'accepted' | 'under_review' | 'in_preparation';
  doi?: string;
  arxivId?: string;
  pdfUrl?: string;
  abstract?: string;
  bibtex?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  username: string;
}

export interface StudentData {
  name: string;
  title: string;
  university: string;
  researchArea: string;
  email: string;
  office?: string;
  phone?: string;
  officeHours?: string;
  biography: string;
  education: EducationItem[];
  skills: string[];
  interests: string[];
  currentResearch: CurrentResearch;
  projects: Project[];
  researchInterests: string[];
  publications: Publication[];
  socialLinks: SocialLink[];
}

export const getStudentData = (): StudentData => ({
  name: 'Dr. Sarah Chen',
  title: 'PhD Candidate in Computer Science',
  university: 'Stanford University',
  researchArea: 'Machine Learning & Human-Computer Interaction',
  email: 'sarah.chen@stanford.edu',
  office: 'Gates Building, Room 392',
  phone: '+1 (650) 555-0123',
  officeHours: 'Tuesdays and Thursdays, 2:00 PM - 4:00 PM',
  biography: 'I am a PhD candidate in Computer Science at Stanford University, working at the intersection of machine learning and human-computer interaction. My research focuses on developing AI systems that can better understand and collaborate with humans in complex decision-making scenarios.',
  education: [
    {
      degree: 'PhD in Computer Science',
      institution: 'Stanford University',
      year: '2021 - Present',
      description: 'Focusing on machine learning, human-computer interaction, and AI ethics. Advised by Prof. Michael Johnson.'
    },
    {
      degree: 'MS in Computer Science',
      institution: 'MIT',
      year: '2019 - 2021',
      description: 'Specialized in artificial intelligence and machine learning algorithms.'
    },
    {
      degree: 'BS in Computer Science',
      institution: 'UC Berkeley',
      year: '2015 - 2019',
      description: 'Graduated Summa Cum Laude with honors in computer science and mathematics.'
    }
  ],
  skills: [
    'Machine Learning', 'Deep Learning', 'Python', 'TensorFlow', 'PyTorch',
    'Human-Computer Interaction', 'User Experience Design', 'Data Visualization',
    'Statistical Analysis', 'Research Methods', 'Academic Writing'
  ],
  interests: [
    'AI Ethics', 'Explainable AI', 'Human-AI Collaboration', 'Accessibility',
    'Technology for Social Good', 'Photography', 'Hiking', 'Science Communication'
  ],
  currentResearch: {
    title: 'Interpretable Machine Learning for Human-AI Decision Making',
    description: 'Developing novel approaches to make machine learning models more interpretable and trustworthy for human decision-makers in critical domains such as healthcare and finance.',
    advisor: 'Prof. Michael Johnson',
    startDate: 'September 2021',
    expectedCompletion: 'June 2025'
  },
  projects: [
    {
      id: 'explainable-ai',
      title: 'Explainable AI Dashboard',
      description: 'Interactive visualization tool for understanding machine learning model predictions and decision boundaries.',
      status: 'ongoing',
      technologies: ['React', 'D3.js', 'Python', 'Flask', 'Scikit-learn'],
      collaborators: ['Prof. Michael Johnson', 'Dr. Lisa Wang'],
      link: 'https://github.com/sarahchen/explainable-ai-dashboard'
    },
    {
      id: 'healthcare-ml',
      title: 'ML for Medical Diagnosis',
      description: 'Machine learning system for assisting radiologists in medical image analysis with uncertainty quantification.',
      status: 'completed',
      technologies: ['PyTorch', 'Medical Imaging', 'Uncertainty Quantification'],
      collaborators: ['Stanford Medical School', 'Dr. Robert Kim']
    },
    {
      id: 'bias-detection',
      title: 'Algorithmic Bias Detection',
      description: 'Framework for detecting and mitigating bias in machine learning models across different demographic groups.',
      status: 'planned',
      technologies: ['Python', 'Fairness Metrics', 'Statistical Testing'],
      collaborators: ['Ethics in AI Lab']
    }
  ],
  researchInterests: [
    'Interpretable Machine Learning',
    'Human-AI Interaction',
    'Algorithmic Fairness',
    'AI Ethics',
    'Medical AI',
    'Explainable AI'
  ],
  publications: [
    {
      id: 'interpretable-ml-2023',
      title: 'Towards More Interpretable Machine Learning: A Human-Centered Approach',
      authors: ['Sarah Chen', 'Michael Johnson', 'Lisa Wang'],
      venue: 'Conference on Human Factors in Computing Systems (CHI)',
      year: '2023',
      type: 'conference',
      status: 'published',
      doi: '10.1145/3544548.3580123',
      abstract: 'We present a novel framework for developing interpretable machine learning models that prioritize human understanding and decision-making processes.',
      bibtex: `@inproceedings{chen2023interpretable,
  title={Towards More Interpretable Machine Learning: A Human-Centered Approach},
  author={Chen, Sarah and Johnson, Michael and Wang, Lisa},
  booktitle={Proceedings of the 2023 CHI Conference on Human Factors in Computing Systems},
  pages={1--14},
  year={2023}
}`
    },
    {
      id: 'medical-ai-2022',
      title: 'Uncertainty-Aware Deep Learning for Medical Image Analysis',
      authors: ['Sarah Chen', 'Robert Kim', 'Michael Johnson'],
      venue: 'Medical Image Computing and Computer Assisted Intervention (MICCAI)',
      year: '2022',
      type: 'conference',
      status: 'published',
      doi: '10.1007/978-3-031-16443-9_12',
      pdfUrl: 'https://example.com/chen2022medical.pdf'
    },
    {
      id: 'fairness-ml-2024',
      title: 'Algorithmic Fairness in Healthcare AI: Challenges and Solutions',
      authors: ['Sarah Chen', 'David Lee', 'Michael Johnson'],
      venue: 'Journal of Medical Internet Research',
      year: '2024',
      type: 'journal',
      status: 'under_review',
      arxivId: '2401.12345'
    }
  ],
  socialLinks: [
    { platform: 'GitHub', url: 'https://github.com/sarahchen', username: 'sarahchen' },
    { platform: 'Twitter', url: 'https://twitter.com/sarahchen_ai', username: 'sarahchen_ai' },
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/sarahchen-ai', username: 'sarahchen-ai' },
    { platform: 'Scholar', url: 'https://scholar.google.com/citations?user=abc123', username: 'Sarah Chen' }
  ]
});
