import React, { useState, useEffect } from 'react';
import { formatNumber } from '../utils/format';
import { DashboardStats } from '../types/blog';

interface StatsProps {
  stats: {
    totalPosts: number;
    totalViews: number;
    totalComments: number;
    publishedToday: number;
  };
  className?: string;
  loading?: boolean;
}

interface StatCardConfig {
  title: string;
  value: number;
  icon: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
}

export const Stats: React.FC<StatsProps> = React.memo(({ 
  stats, 
  className = '',
  loading = false 
}) => {
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationComplete(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className={`stats-grid loading ${className}`} aria-live="polite">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="stat-card loading">
            <div className="loading-spinner" aria-label="Loading statistics"></div>
          </div>
        ))}
      </div>
    );
  }

  const statsConfig: StatCardConfig[] = [
    {
      title: 'Total Posts',
      value: stats.totalPosts,
      icon: '📝',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Total Views',
      value: stats.totalViews,
      icon: '👁️',
      change: '+23%',
      changeType: 'positive'
    },
    {
      title: 'Comments',
      value: stats.totalComments,
      icon: '💬',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'Published Today',
      value: stats.publishedToday,
      icon: '🚀',
      change: 'Today',
      changeType: 'neutral'
    }
  ];

  return (
    <div className={`stats-grid ${className}`} role="region" aria-label="Dashboard statistics">
      {statsConfig.map((stat, index) => (
        <div
          key={stat.title}
          className={`stat-card ${animationComplete ? 'fade-in' : ''}`}
          role="region"
          aria-labelledby={`stat-title-${index}`}
          data-testid={`stat-card-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          <div className="stat-header">
            <h3 
              className="stat-title" 
              id={`stat-title-${index}`}
            >
              {stat.title}
            </h3>
            <span className="stat-icon" aria-hidden="true">
              {stat.icon}
            </span>
          </div>
          
          <div className="stat-value" aria-live="polite">
            {formatNumber(stat.value)}
          </div>
          
          <div className={`stat-change ${stat.changeType}`}>
            {stat.change}
          </div>
        </div>
      ))}
    </div>
  );
});

Stats.displayName = 'Stats';
