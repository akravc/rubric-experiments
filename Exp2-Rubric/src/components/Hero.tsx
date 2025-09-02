import React, { useState, useEffect } from 'react';
import { Mail, Download, ArrowDown } from 'lucide-react';
import '../styles/Hero.css';

interface HeroProps {
  name: string;
  title: string;
  university: string;
  researchArea: string;
  profileImage?: string;
  onContactClick: () => void;
  onCVDownload: () => void;
  className?: string;
}

const Hero = React.memo<HeroProps>(({
  name,
  title,
  university,
  researchArea,
  profileImage,
  onContactClick,
  onCVDownload,
  className = ''
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageLoaded(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent, action: () => void) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action();
    }
  };

  const defaultProfileImage = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=300&background=3b82f6&color=ffffff&format=svg`;

  return (
    <section className={`hero ${className}`} id="home">
      <div className="hero-background-decoration" aria-hidden="true" />
      
      <div className={`hero-container ${isVisible ? 'visible' : ''}`}>
        {profileImage && (
          <img
            src={profileImage}
            alt={`${name} - Profile photo`}
            className={`hero-avatar ${imageLoaded ? 'loaded' : ''}`}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="eager"
          />
        )}
        
        {!profileImage && (
          <img
            src={defaultProfileImage}
            alt={`${name} - Profile avatar`}
            className="hero-avatar loaded"
            loading="eager"
          />
        )}

        <h1 className="hero-name">{name}</h1>
        <p className="hero-title">{title}</p>
        <p className="hero-subtitle">{university}</p>
        <p className="hero-research-area">{researchArea}</p>

        <div className="hero-actions">
          <button
            className="hero-button hero-button-primary"
            onClick={onContactClick}
            onKeyDown={(e) => handleKeyDown(e, onContactClick)}
            aria-label="Get in touch via email"
            data-testid="contact-button"
          >
            <Mail size={20} aria-hidden="true" />
            Get in Touch
          </button>

          <button
            className="hero-button hero-button-secondary"
            onClick={onCVDownload}
            onKeyDown={(e) => handleKeyDown(e, onCVDownload)}
            aria-label="Download CV as PDF"
            data-testid="cv-download-button"
          >
            <Download size={20} aria-hidden="true" />
            Download CV
          </button>
        </div>

        <div className="hero-scroll-indicator" aria-hidden="true">
          <ArrowDown size={24} />
        </div>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;
