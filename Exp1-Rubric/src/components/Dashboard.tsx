import React, { useState, useCallback } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { BlogList } from './BlogList';
import { Stats } from './Stats';
import { formatters } from '../utils/format';
import { UserInfo, BlogPost, DashboardStats } from '../types/blog';

interface DashboardState {
  selectedPost: string | null;
  sidebarOpen: boolean;
  viewMode: 'list' | 'grid';
}

const Dashboard: React.FC = React.memo(() => {
  const [state, setState] = useState<DashboardState>({
    selectedPost: null,
    sidebarOpen: false,
    viewMode: 'list'
  });

  const handleMenuToggle = useCallback(() => {
    setState(prev => ({
      ...prev,
      sidebarOpen: !prev.sidebarOpen
    }));
  }, []);

  const handleViewModeChange = useCallback((viewMode: 'list' | 'grid') => {
    setState(prev => ({
      ...prev,
      viewMode
    }));
  }, []);

  const handlePostSelect = useCallback((postId: string) => {
    setState(prev => ({
      ...prev,
      selectedPost: postId
    }));
  }, []);

  const handleNavigation = useCallback((path: string) => {
    console.log('Navigating to:', path);
  }, []);

  // Mock data - in real app would come from stores
  const mockUserInfo: UserInfo = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'admin'
  };

  const mockStats: DashboardStats = {
    totalPosts: 156,
    totalViews: 45230,
    totalComments: 892,
    publishedToday: 3
  };

  const mockPosts: BlogPost[] = [
    {
      id: '1',
      title: 'Getting Started with Modern Web Development',
      excerpt: 'Learn the fundamentals of modern web development.',
      content: 'Full content here...',
      author: 'John Doe',
      publishedDate: new Date('2024-01-15'),
      status: 'published',
      tags: ['web-dev', 'javascript'],
      viewCount: 1250,
      commentCount: 23,
      featured: true
    }
  ];

  return (
    <div className="dashboard-container" role="main" aria-label="Blog dashboard">
      <Header 
        userInfo={mockUserInfo}
        onMenuToggle={handleMenuToggle}
      />
      
      <Sidebar 
        isOpen={state.sidebarOpen}
        onNavigate={handleNavigation}
        currentPath="dashboard"
      />
      
      <main className="main-content">
        <section aria-labelledby="stats-heading">
          <h2 id="stats-heading" className="section-title">Dashboard Statistics</h2>
          <Stats stats={mockStats} />
        </section>
        
        <section aria-labelledby="posts-heading">
          <h2 id="posts-heading" className="section-title">Recent Posts</h2>
          <BlogList 
            posts={mockPosts}
            viewMode={state.viewMode}
            onPostSelect={handlePostSelect}
          />
        </section>
      </main>
    </div>
  );
});

Dashboard.displayName = 'Dashboard';

export default Dashboard;
