import React, { useState, useCallback } from 'react';

interface SidebarProps {
  isOpen: boolean;
  onNavigate?: (path: string) => void;
  currentPath?: string;
  className?: string;
}

const navigationItems = [
  { path: 'dashboard', label: 'Dashboard', icon: '📊' },
  { path: 'posts', label: 'Posts', icon: '📝' },
  { path: 'comments', label: 'Comments', icon: '💬' },
  { path: 'analytics', label: 'Analytics', icon: '📈' },
  { path: 'settings', label: 'Settings', icon: '⚙️' }
];

export const Sidebar: React.FC<SidebarProps> = React.memo(({ 
  isOpen, 
  onNavigate, 
  currentPath = 'dashboard',
  className = '' 
}) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const handleNavigation = useCallback((path: string) => {
    onNavigate?.(path);
  }, [onNavigate]);

  const handleItemHover = useCallback((path: string | null) => {
    setHoveredItem(path);
  }, []);

  const handleKeyDown = useCallback((event: React.KeyboardEvent, path: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleNavigation(path);
    }
  }, [handleNavigation]);

  return (
    <nav 
      className={`sidebar ${isOpen ? 'open' : ''} ${className}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <ul className="nav-list">
        {navigationItems.map((item) => {
          const isActive = currentPath === item.path;
          const isHovered = hoveredItem === item.path;

          return (
            <li key={item.path} className="nav-item">
              <button
                className={`nav-link ${isActive ? 'active' : ''}`}
                onClick={() => handleNavigation(item.path)}
                onMouseEnter={() => handleItemHover(item.path)}
                onMouseLeave={() => handleItemHover(null)}
                onKeyDown={(e) => handleKeyDown(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                type="button"
              >
                <span className="nav-icon" aria-hidden="true">
                  {item.icon}
                </span>
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
});

Sidebar.displayName = 'Sidebar';
