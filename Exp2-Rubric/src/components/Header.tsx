import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import '../styles/Header.css';

interface HeaderProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  isDarkMode: boolean;
  onThemeToggle: () => void;
  isMobileMenuOpen: boolean;
  onMobileMenuToggle: () => void;
  className?: string;
}

const Header = React.memo<HeaderProps>(({
  activeSection,
  onSectionChange,
  isDarkMode,
  onThemeToggle,
  isMobileMenuOpen,
  onMobileMenuToggle,
  className = ''
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'research', label: 'Research' },
    { id: 'publications', label: 'Publications' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (sectionId: string) => {
    onSectionChange(sectionId);
    if (isMobileMenuOpen) {
      onMobileMenuToggle();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent, action: () => void) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action();
    }
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''} ${className}`}>
      <div className="header-container">
        <nav className="header-nav" role="navigation" aria-label="Main navigation">
          {navigationItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`header-nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              onKeyDown={(e) => handleKeyDown(e, () => handleNavClick(item.id))}
              aria-current={activeSection === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="header-theme-toggle"
            onClick={onThemeToggle}
            onKeyDown={(e) => handleKeyDown(e, onThemeToggle)}
            aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            data-testid="theme-toggle"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button
            className="header-mobile-toggle"
            onClick={onMobileMenuToggle}
            onKeyDown={(e) => handleKeyDown(e, onMobileMenuToggle)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            data-testid="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <nav 
          className={`header-mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}
          role="navigation" 
          aria-label="Mobile navigation"
          aria-hidden={!isMobileMenuOpen}
        >
          {navigationItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`header-mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              onKeyDown={(e) => handleKeyDown(e, () => handleNavClick(item.id))}
              aria-current={activeSection === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
});

Header.displayName = 'Header';

export default Header;
