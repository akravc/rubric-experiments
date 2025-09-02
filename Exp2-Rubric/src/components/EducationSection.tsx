import React, { useState } from 'react';
import { GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';

interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  description?: string;
}

interface EducationSectionProps {
  education: EducationItem[];
  className?: string;
}

const EducationSection = React.memo<EducationSectionProps>(({
  education,
  className = ''
}) => {
  const [expandedEducation, setExpandedEducation] = useState<string | null>(null);

  const toggleEducationDescription = (degree: string) => {
    setExpandedEducation(expandedEducation === degree ? null : degree);
  };

  const handleKeyDown = (event: React.KeyboardEvent, action: () => void) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action();
    }
  };

  return (
    <div className={`about-section ${className}`}>
      <h3 className="about-section-title">
        <GraduationCap size={24} aria-hidden="true" />
        Education
      </h3>
      
      {education.map((edu, index) => (
        <div key={index} className="about-education-item">
          <div className="about-education-degree">{edu.degree}</div>
          <div className="about-education-institution">{edu.institution}</div>
          <div className="about-education-year">{edu.year}</div>
          
          {edu.description && (
            <>
              <button
                className="about-education-toggle"
                onClick={() => toggleEducationDescription(edu.degree)}
                onKeyDown={(e) => handleKeyDown(e, () => toggleEducationDescription(edu.degree))}
                aria-expanded={expandedEducation === edu.degree}
                aria-label={`${expandedEducation === edu.degree ? 'Hide' : 'Show'} details for ${edu.degree}`}
                data-testid={`education-toggle-${index}`}
              >
                {expandedEducation === edu.degree ? (
                  <>
                    <ChevronUp size={16} aria-hidden="true" />
                    Hide details
                  </>
                ) : (
                  <>
                    <ChevronDown size={16} aria-hidden="true" />
                    Show details
                  </>
                )}
              </button>
              
              {expandedEducation === edu.degree && (
                <div className="about-education-description">
                  {edu.description}
                </div>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
});

EducationSection.displayName = 'EducationSection';

export default EducationSection;
