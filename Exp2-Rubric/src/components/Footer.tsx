import React from 'react';
import { ExternalLink } from 'lucide-react';
import '../styles/Footer.css';

interface FooterLink {
  text: string;
  url: string;
  external?: boolean;
}

interface FooterProps {
  name: string;
  year?: number;
  additionalLinks?: FooterLink[];
  className?: string;
}

const Footer = React.memo<FooterProps>(({
  name,
  year = new Date().getFullYear(),
  additionalLinks = [],
  className = ''
}) => {
  return (
    <footer className={`footer ${className}`} role="contentinfo">
      <div className="footer-container">
        <div className="footer-content">
          {additionalLinks.length > 0 && (
            <>
              <nav className="footer-links" role="navigation" aria-label="Footer links">
                {additionalLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    className={`footer-link ${link.external ? 'external' : ''}`}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    aria-label={link.external ? `${link.text} (opens in new tab)` : link.text}
                    data-testid={`footer-link-${index}`}
                  >
                    {link.text}
                    {link.external && <ExternalLink size={14} aria-hidden="true" />}
                  </a>
                ))}
              </nav>
              <div className="footer-divider" aria-hidden="true" />
            </>
          )}

          <div className="footer-copyright">
            © <span className="footer-year">{year}</span> {name}. All rights reserved.
          </div>

          <div className="footer-built-with">
            Built with modern web technologies for accessibility and performance
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
