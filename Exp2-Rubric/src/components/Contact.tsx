import React, { useState } from 'react';
import { Mail, MapPin, Phone, Clock, Copy, Check, Github, Twitter, Linkedin, ExternalLink } from 'lucide-react';
import { useClipboard } from '../hooks/useClipboard';
import '../styles/Contact.css';

interface SocialLink {
  platform: string;
  url: string;
  username: string;
}

interface ContactProps {
  email: string;
  office?: string;
  phone?: string;
  socialLinks: SocialLink[];
  officeHours?: string;
  onEmailClick: (email: string) => void;
  className?: string;
}

const Contact = React.memo<ContactProps>(({
  email,
  office,
  phone,
  socialLinks,
  officeHours,
  onEmailClick,
  className = ''
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { copyToClipboard } = useClipboard();

  const copyEmailToClipboard = () => {
    copyToClipboard(
      email,
      () => {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      },
      () => onEmailClick(email)
    );
  };

  const getSocialIcon = (platform: string) => {
    const icons = {
      github: Github,
      twitter: Twitter,
      linkedin: Linkedin
    };
    const Icon = icons[platform.toLowerCase() as keyof typeof icons] || ExternalLink;
    return <Icon size={20} aria-hidden="true" />;
  };

  return (
    <section className={`contact ${className}`} id="contact">
      <div className="contact-container">
        <h2 className="contact-title">Get in Touch</h2>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-section">
              <h3 className="contact-section-title">
                <Mail size={24} aria-hidden="true" />
                Email
              </h3>
              
              <div className="contact-email" onClick={() => onEmailClick(email)} role="button" tabIndex={0}>
                <a href={`mailto:${email}`} className="contact-email-address">{email}</a>
                <button
                  className="contact-copy-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    copyEmailToClipboard();
                  }}
                >
                  {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
              
              <div className={`contact-copy-feedback ${copiedEmail ? 'visible' : ''}`}>
                Email copied!
              </div>
            </div>

            <div className="contact-section">
              <h3 className="contact-section-title">
                <MapPin size={24} aria-hidden="true" />
                Details
              </h3>
              
              <div className="contact-details">
                {office && (
                  <div className="contact-detail">
                    <MapPin size={16} aria-hidden="true" />
                    <span>{office}</span>
                  </div>
                )}
                
                {phone && (
                  <div className="contact-detail">
                    <Phone size={16} aria-hidden="true" />
                    <a href={`tel:${phone}`}>{phone}</a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {officeHours && (
            <div className="contact-office-hours">
              <h4 className="contact-office-hours-title">
                <Clock size={20} aria-hidden="true" />
                Office Hours
              </h4>
              <div className="contact-office-hours-time">{officeHours}</div>
            </div>
          )}

          <div className="contact-social">
            <h3 className="contact-social-title">Connect Online</h3>
            
            <div className="contact-social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className={`contact-social-link ${social.platform.toLowerCase()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {getSocialIcon(social.platform)}
                  <span className="contact-social-platform">{social.platform}</span>
                  <span className="contact-social-username">@{social.username}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

Contact.displayName = 'Contact';

export default Contact;