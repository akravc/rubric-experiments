import React, { useState } from 'react';
import { Calendar, User, Clock, ExternalLink, Filter } from 'lucide-react';
import '../styles/Research.css';

interface CurrentResearch {
  title: string;
  description: string;
  advisor: string;
  startDate: string;
  expectedCompletion?: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  status: 'ongoing' | 'completed' | 'planned';
  technologies: string[];
  collaborators?: string[];
  link?: string;
}

interface ResearchProps {
  currentResearch: CurrentResearch;
  projects: Project[];
  researchInterests: string[];
  className?: string;
}

const Research = React.memo<ResearchProps>(({
  currentResearch,
  projects,
  researchInterests,
  className = ''
}) => {
  const [filterStatus, setFilterStatus] = useState<'all' | 'ongoing' | 'completed'>('all');

  const filteredProjects = projects.filter(project => 
    filterStatus === 'all' || project.status === filterStatus
  );

  const getStatusColor = (status: Project['status']) => {
    const statusMap = {
      ongoing: 'ongoing',
      completed: 'completed',
      planned: 'planned'
    };
    return statusMap[status] || 'ongoing';
  };

  return (
    <section className={`research ${className}`} id="research">
      <div className="research-container">
        <h2 className="research-title">Research</h2>

        <div className="research-current">
          <h3 className="research-current-title">{currentResearch.title}</h3>
          <p className="research-current-description">{currentResearch.description}</p>
          
          <div className="research-current-meta">
            <div className="research-current-meta-item">
              <User size={16} />
              <span>Advisor: {currentResearch.advisor}</span>
            </div>
            <div className="research-current-meta-item">
              <Calendar size={16} />
              <span>Started: {currentResearch.startDate}</span>
            </div>
            {currentResearch.expectedCompletion && (
              <div className="research-current-meta-item">
                <Clock size={16} />
                <span>Expected: {currentResearch.expectedCompletion}</span>
              </div>
            )}
          </div>
        </div>

        <div className="research-projects-header">
          <h3 className="research-projects-title">Projects</h3>
          
          <div className="research-filter">
            {['all', 'ongoing', 'completed'].map(status => (
              <button
                key={status}
                className={`research-filter-button ${filterStatus === status ? 'active' : ''}`}
                onClick={() => setFilterStatus(status as any)}
              >
                <Filter size={16} />
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="research-projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="research-project-card">
              <div className="research-project-header">
                <h4 className="research-project-title">{project.title}</h4>
                <span className={`research-project-status ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
              </div>

              <p className="research-project-description">{project.description}</p>

              <div className="research-project-technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="research-project-tech">{tech}</span>
                ))}
              </div>

              {project.collaborators && (
                <div className="research-project-collaborators">
                  <strong>With:</strong> {project.collaborators.join(', ')}
                </div>
              )}

              {project.link && (
                <a
                  href={project.link}
                  className="research-project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={16} />
                  View
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="research-interests">
          <h3 className="research-interests-title">Research Interests</h3>
          <ul className="research-interests-list">
            {researchInterests.map((interest, index) => (
              <li key={index} className="research-interest-item">{interest}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
});

Research.displayName = 'Research';

export default Research;