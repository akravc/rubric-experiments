import React, { useState, useCallback } from 'react';
import { UserInfo } from '../types/blog';

interface HeaderProps {
  userInfo: { name: string; avatar?: string };
  onMenuToggle?: () => void;
  className?: string;
}

export const Header: React.FC<HeaderProps> = React.memo(({ 
  userInfo, 
  onMenuToggle, 
  className = '' 
}) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const handleUserMenuToggle = useCallback(() => {
    setIsUserMenuOpen(prev => !prev);
  }, []);

  const handleMenuToggle = useCallback(() => {
    onMenuToggle?.();
  }, [onMenuToggle]);

  return (
    <header className={`header ${className}`} role="banner">
      <div className="header-content">
        <button
          className="menu-toggle"
          onClick={handleMenuToggle}
          aria-expanded="false"
          aria-controls="sidebar"
          aria-label="Toggle navigation menu"
          type="button"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <h1 className="dashboard-title">Blog Dashboard</h1>

        <div className="user-info">
          <div className="user-avatar" aria-label="User avatar">
            {userInfo.avatar ? (
              <img 
                src={userInfo.avatar} 
                alt={userInfo.name}
                width="40"
                height="40"
              />
            ) : (
              <div className="avatar-placeholder" aria-hidden="true">
                {userInfo.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="user-details">
            <span className="user-name">{userInfo.name}</span>
            <button
              className="user-menu-toggle"
              onClick={handleUserMenuToggle}
              aria-expanded={isUserMenuOpen}
              aria-label="User menu"
              type="button"
            >
              ▼
            </button>
          </div>
        </div>
      </div>
    </header>
  );
});

Header.displayName = 'Header';
