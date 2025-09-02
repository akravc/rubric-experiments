import React, { useState, useEffect, useCallback } from 'react';
import { useTheme } from '../hooks/useTheme';
import { getStudentData } from '../utils/mockData';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Research from './Research';
import Publications from './Publications';
import Contact from './Contact';
import Footer from './Footer';
import '../styles/tokens.css';
import '../styles/App.css';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('App Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="app-error" role="alert">
          <h2>Something went wrong</h2>
          <p>We apologize for the inconvenience. Please refresh the page to try again.</p>
          <button 
            onClick={() => this.setState({ hasError: false })}
            className="hero-button hero-button-primary"
            style={{ marginTop: 'var(--space-4)' }}
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { isDarkMode, toggleTheme } = useTheme();
  
  const studentData = getStudentData();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'research', 'publications', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSectionChange = useCallback((section: string) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleThemeToggle = useCallback(() => {
    toggleTheme();
  }, [toggleTheme]);

  const handleMobileMenuToggle = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev);
  }, []);

  const handleContactClick = useCallback(() => {
    handleSectionChange('contact');
  }, [handleSectionChange]);

  const handleCVDownload = useCallback(() => {
    const link = document.createElement('a');
    link.href = '/cv.pdf';
    link.download = `${studentData.name.replace(' ', '_')}_CV.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  const handleEmailClick = useCallback((email: string) => {
    window.location.href = `mailto:${email}`;
  }, []);

  const handlePublicationFilterChange = useCallback((filter: { year?: string; type?: string }) => {
    // In a real app, this would update the publications filter state
    console.log('Filter changed:', filter);
  }, []);

  if (isLoading) {
    return (
      <div className="app-loading" role="status" aria-live="polite">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="app" data-testid="app">
        <Header
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
          isDarkMode={isDarkMode}
          onThemeToggle={handleThemeToggle}
          isMobileMenuOpen={isMobileMenuOpen}
          onMobileMenuToggle={handleMobileMenuToggle}
        />

        <main className="app-main" role="main">
          <Hero
            name={studentData.name}
            title={studentData.title}
            university={studentData.university}
            researchArea={studentData.researchArea}
            onContactClick={handleContactClick}
            onCVDownload={handleCVDownload}
          />

          <section className="app-section">
            <About
              biography={studentData.biography}
              education={studentData.education}
              skills={studentData.skills}
              interests={studentData.interests}
            />
          </section>

          <section className="app-section">
            <Research
              currentResearch={studentData.currentResearch}
              projects={studentData.projects}
              researchInterests={studentData.researchInterests}
            />
          </section>

          <section className="app-section">
            <Publications
              publications={studentData.publications}
              onFilterChange={handlePublicationFilterChange}
            />
          </section>

          <section className="app-section">
            <Contact
              email={studentData.email}
              office={studentData.office}
              phone={studentData.phone}
              socialLinks={studentData.socialLinks}
              officeHours={studentData.officeHours}
              onEmailClick={handleEmailClick}
            />
          </section>
        </main>

        <Footer
          name={studentData.name}
          additionalLinks={[
            { text: 'Privacy Policy', url: '/privacy', external: false },
            { text: 'Accessibility', url: '/accessibility', external: false },
            { text: 'Stanford CS', url: 'https://cs.stanford.edu', external: true }
          ]}
        />
      </div>
    </ErrorBoundary>
  );
};

export default App;
