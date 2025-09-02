import React, { useState, useEffect } from 'react';
import { Brain, Heart } from 'lucide-react';
import EducationSection from './EducationSection';
import '../styles/About.css';

interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  description?: string;
}

interface AboutProps {
  biography: string;
  education: EducationItem[];
  skills: string[];
  interests: string[];
  className?: string;
}

const About = React.memo<AboutProps>(({
  biography,
  education,
  skills,
  interests,
  className = ''
}) => {
  const [visibleSkills, setVisibleSkills] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleSkills(true);
        }
      },
      { threshold: 0.3 }
    );

    const skillsSection = document.querySelector('.about-skills-list');
    if (skillsSection) {
      observer.observe(skillsSection);
    }

    return () => observer.disconnect();
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent, action: () => void) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action();
    }
  };

  return (
    <section className={`about ${className}`} id="about">
      <div className="about-container">
        <h2 className="about-title">About Me</h2>
        
        <div className="about-content">
          <p className="about-biography">{biography}</p>

          <div className="about-sections">
            <EducationSection education={education} />

            <div className="about-section">
              <h3 className="about-section-title">
                <Brain size={24} aria-hidden="true" />
                Skills & Expertise
              </h3>
              
              <ul 
                className={`about-skills-list ${visibleSkills ? 'about-skills-animation' : ''}`}
                role="list"
              >
                {skills.map((skill, index) => (
                  <li key={index} className="about-skill-item" role="listitem">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-section">
              <h3 className="about-section-title">
                <Heart size={24} aria-hidden="true" />
                Interests
              </h3>
              
              <ul className="about-interests-list" role="list">
                {interests.map((interest, index) => (
                  <li key={index} className="about-interest-item" role="listitem">
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

About.displayName = 'About';

export default About;
