// Format utilities (following format.ts constraints)
const formatUtils = {
  formatDate(date) {
    if (!date) return '';
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    if (isNaN(dateObj.getTime())) return 'Invalid date';
    
    return dateObj.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  },

  formatRelativeTime(date) {
    if (!date) return '';
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    if (isNaN(dateObj.getTime())) return 'Invalid date';
    
    const now = new Date();
    const diffMs = now - dateObj;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  },

  truncateText(text, maxLength) {
    if (!text || typeof text !== 'string') return '';
    if (maxLength <= 0) return '';
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trim() + '...';
  },

  formatNumber(num) {
    if (typeof num !== 'number' || isNaN(num)) return '0';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  }
};

// Mock data
const mockData = {
  userInfo: {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: null,
    role: 'admin'
  },

  stats: {
    totalPosts: 156,
    totalViews: 45230,
    totalComments: 892,
    publishedToday: 3
  },

  blogPosts: [
    {
      id: '1',
      title: 'Getting Started with Modern Web Development',
      excerpt: 'Learn the fundamentals of modern web development including HTML5, CSS3, and JavaScript ES6+. This comprehensive guide covers everything you need to know.',
      content: 'Full content here...',
      author: 'John Doe',
      publishedDate: new Date('2024-01-15'),
      updatedDate: new Date('2024-01-16'),
      status: 'published',
      tags: ['web-dev', 'javascript', 'tutorial'],
      viewCount: 1250,
      commentCount: 23,
      featured: true
    },
    {
      id: '2',
      title: 'Understanding CSS Grid Layout',
      excerpt: 'CSS Grid is a powerful layout system that allows you to create complex layouts with ease. Discover how to use Grid effectively.',
      content: 'Full content here...',
      author: 'Jane Smith',
      publishedDate: new Date('2024-01-10'),
      status: 'published',
      tags: ['css', 'layout', 'grid'],
      viewCount: 890,
      commentCount: 15,
      featured: false
    },
    {
      id: '3',
      title: 'JavaScript Async/Await Best Practices',
      excerpt: 'Master asynchronous JavaScript with async/await. Learn common patterns, error handling, and performance optimization techniques.',
      content: 'Full content here...',
      author: 'Mike Johnson',
      publishedDate: new Date('2024-01-08'),
      status: 'published',
      tags: ['javascript', 'async', 'best-practices'],
      viewCount: 2100,
      commentCount: 45,
      featured: true
    },
    {
      id: '4',
      title: 'Building Responsive Websites',
      excerpt: 'Create websites that work perfectly on all devices. Learn responsive design principles and mobile-first development.',
      content: 'Full content here...',
      author: 'Sarah Wilson',
      publishedDate: new Date('2024-01-05'),
      status: 'published',
      tags: ['responsive', 'mobile', 'design'],
      viewCount: 1560,
      commentCount: 28,
      featured: false
    },
    {
      id: '5',
      title: 'Introduction to React Hooks',
      excerpt: 'Discover the power of React Hooks and how they simplify component logic. Learn useState, useEffect, and custom hooks.',
      content: 'Full content here...',
      author: 'David Brown',
      publishedDate: new Date('2024-01-02'),
      status: 'draft',
      tags: ['react', 'hooks', 'components'],
      viewCount: 0,
      commentCount: 0,
      featured: false
    }
  ]
};

// Application state
let appState = {
  currentView: 'list',
  selectedPost: null,
  sidebarOpen: false,
  loading: true,
  error: null
};

// Error boundary implementation
function handleError(error, context = 'Unknown') {
  console.error(`Error in ${context}:`, error);
  
  const errorBoundary = document.getElementById('errorBoundary');
  const errorMessage = document.getElementById('errorMessage');
  const dashboardMain = document.getElementById('dashboardMain');
  
  if (errorBoundary && errorMessage && dashboardMain) {
    errorMessage.textContent = `An error occurred in ${context}: ${error.message || 'Unknown error'}`;
    errorBoundary.classList.remove('hidden');
    dashboardMain.style.display = 'none';
  }
  
  appState.error = error;
}

// Stats component (following Stats.rux constraints)
function renderStats(stats, loading = false) {
  const statsGrid = document.getElementById('statsGrid');
  if (!statsGrid) return;

  if (loading) {
    statsGrid.innerHTML = `
      <div class="stat-card">
        <div class="loading-spinner"></div>
      </div>
    `.repeat(4);
    return;
  }

  const statsConfig = [
    {
      title: 'Total Posts',
      value: stats.totalPosts,
      icon: '📝',
      change: '+12%'
    },
    {
      title: 'Total Views',
      value: stats.totalViews,
      icon: '👁️',
      change: '+23%'
    },
    {
      title: 'Comments',
      value: stats.totalComments,
      icon: '💬',
      change: '+8%'
    },
    {
      title: 'Published Today',
      value: stats.publishedToday,
      icon: '🚀',
      change: 'Today'
    }
  ];

  statsGrid.innerHTML = statsConfig.map(stat => `
    <div class="stat-card fade-in" role="region" aria-labelledby="stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}">
      <div class="stat-header">
        <h3 class="stat-title" id="stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}">${stat.title}</h3>
        <span class="stat-icon" aria-hidden="true">${stat.icon}</span>
      </div>
      <div class="stat-value" aria-live="polite">${formatUtils.formatNumber(stat.value)}</div>
      <div class="stat-change positive">${stat.change}</div>
    </div>
  `).join('');
}

// BlogCard component (following BlogCard.rux constraints)
function createBlogCard(post, variant = 'full') {
  if (!post || typeof post !== 'object') {
    console.warn('Invalid post data provided to createBlogCard');
    return '';
  }

  const truncatedExcerpt = formatUtils.truncateText(post.excerpt, 150);
  const formattedDate = formatUtils.formatDate(post.publishedDate);
  const relativeTime = formatUtils.formatRelativeTime(post.publishedDate);

  return `
    <article 
      class="blog-card fade-in" 
      role="article"
      tabindex="0"
      data-post-id="${post.id}"
      aria-labelledby="post-title-${post.id}"
      onkeydown="handleCardKeydown(event, '${post.id}')"
    >
      <header class="blog-card-header">
        <h3 class="blog-card-title" id="post-title-${post.id}">${post.title}</h3>
        <div class="blog-card-meta">
          <span>By ${post.author}</span>
          <span aria-label="Published ${formattedDate}">${relativeTime}</span>
          <span class="status-badge status-${post.status}" aria-label="Status: ${post.status}">${post.status}</span>
        </div>
      </header>
      
      <div class="blog-card-content">
        <p class="blog-card-excerpt">${truncatedExcerpt}</p>
        
        <div class="blog-card-tags" role="list" aria-label="Tags">
          ${post.tags.map(tag => `
            <span class="blog-tag" role="listitem">${tag}</span>
          `).join('')}
        </div>
        
        <div class="blog-card-stats" aria-label="Post statistics">
          <span>👁️ ${formatUtils.formatNumber(post.viewCount)} views</span>
          <span>💬 ${formatUtils.formatNumber(post.commentCount)} comments</span>
        </div>
      </div>
      
      <footer class="blog-card-actions">
        <button 
          class="btn-secondary" 
          onclick="handleEditPost('${post.id}')"
          aria-label="Edit ${post.title}"
        >
          Edit
        </button>
        <button 
          class="btn-primary" 
          onclick="handleViewPost('${post.id}')"
          aria-label="View ${post.title}"
        >
          View
        </button>
      </footer>
    </article>
  `;
}

// BlogList component (following BlogList.rux constraints)
function renderBlogList(posts, viewMode = 'list', loading = false) {
  const postsContainer = document.getElementById('postsContainer');
  const emptyState = document.getElementById('emptyState');
  
  if (!postsContainer || !emptyState) return;

  // Handle loading state
  if (loading) {
    postsContainer.innerHTML = `
      <div class="loading-spinner"></div>
      <p>Loading posts...</p>
    `;
    emptyState.classList.add('hidden');
    return;
  }

  // Handle empty state
  if (!posts || posts.length === 0) {
    postsContainer.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  // Hide empty state and render posts
  emptyState.classList.add('hidden');
  postsContainer.className = `posts-container ${viewMode}-view`;
  postsContainer.innerHTML = posts.map(post => createBlogCard(post, viewMode === 'grid' ? 'compact' : 'full')).join('');
}

// Event handlers
function handleCardKeydown(event, postId) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    handleViewPost(postId);
  }
}

function handleViewPost(postId) {
  try {
    const post = mockData.blogPosts.find(p => p.id === postId);
    if (post) {
      appState.selectedPost = post;
      console.log('Viewing post:', post.title);
      // In a real app, this would navigate to the post detail page
      alert(`Viewing post: ${post.title}`);
    }
  } catch (error) {
    handleError(error, 'handleViewPost');
  }
}

function handleEditPost(postId) {
  try {
    const post = mockData.blogPosts.find(p => p.id === postId);
    if (post) {
      console.log('Editing post:', post.title);
      // In a real app, this would open an edit modal or navigate to edit page
      alert(`Editing post: ${post.title}`);
    }
  } catch (error) {
    handleError(error, 'handleEditPost');
  }
}

function handleViewToggle(viewMode) {
  try {
    appState.currentView = viewMode;
    
    // Update button states
    const toggleButtons = document.querySelectorAll('.view-toggle');
    toggleButtons.forEach(button => {
      const isActive = button.dataset.view === viewMode;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', isActive.toString());
    });
    
    // Re-render posts with new view mode
    renderBlogList(mockData.blogPosts, viewMode);
  } catch (error) {
    handleError(error, 'handleViewToggle');
  }
}

function handleMenuToggle() {
  try {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');
    
    if (!sidebar || !menuToggle) return;
    
    appState.sidebarOpen = !appState.sidebarOpen;
    
    sidebar.classList.toggle('open', appState.sidebarOpen);
    menuToggle.setAttribute('aria-expanded', appState.sidebarOpen.toString());
    
    // Update hamburger animation
    const hamburgerLines = menuToggle.querySelectorAll('.hamburger-line');
    hamburgerLines.forEach((line, index) => {
      if (appState.sidebarOpen) {
        if (index === 0) line.style.transform = 'rotate(45deg) translate(5px, 5px)';
        if (index === 1) line.style.opacity = '0';
        if (index === 2) line.style.transform = 'rotate(-45deg) translate(7px, -6px)';
      } else {
        line.style.transform = '';
        line.style.opacity = '';
      }
    });
  } catch (error) {
    handleError(error, 'handleMenuToggle');
  }
}

function handleNavigation(path) {
  try {
    // Update active nav item
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      const isActive = link.dataset.path === path;
      link.classList.toggle('active', isActive);
      link.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
    
    console.log('Navigating to:', path);
    // In a real app, this would handle routing
  } catch (error) {
    handleError(error, 'handleNavigation');
  }
}

// Initialize dashboard
function initializeDashboard() {
  try {
    // Show loading state
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
      loadingOverlay.classList.remove('hidden');
    }
    
    // Simulate loading delay
    setTimeout(() => {
      try {
        // Hide loading overlay
        if (loadingOverlay) {
          loadingOverlay.classList.add('hidden');
        }
        
        // Render components
        renderStats(mockData.stats);
        renderBlogList(mockData.blogPosts, appState.currentView);
        
        appState.loading = false;
        
        // Set up event listeners
        setupEventListeners();
        
        console.log('Dashboard initialized successfully');
      } catch (error) {
        handleError(error, 'Dashboard initialization');
      }
    }, 1500); // Simulate loading time
    
  } catch (error) {
    handleError(error, 'initializeDashboard');
  }
}

// Set up event listeners
function setupEventListeners() {
  try {
    // Menu toggle
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
      menuToggle.addEventListener('click', handleMenuToggle);
    }
    
    // View toggles
    const viewToggles = document.querySelectorAll('.view-toggle');
    viewToggles.forEach(button => {
      button.addEventListener('click', () => {
        handleViewToggle(button.dataset.view);
      });
    });
    
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        handleNavigation(link.dataset.path);
      });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      // Close sidebar on Escape
      if (e.key === 'Escape' && appState.sidebarOpen) {
        handleMenuToggle();
      }
    });
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
      const sidebar = document.getElementById('sidebar');
      const menuToggle = document.getElementById('menuToggle');
      
      if (appState.sidebarOpen && 
          sidebar && 
          !sidebar.contains(e.target) && 
          !menuToggle.contains(e.target)) {
        handleMenuToggle();
      }
    });
    
  } catch (error) {
    handleError(error, 'setupEventListeners');
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeDashboard);

// Handle window resize for responsive behavior
window.addEventListener('resize', () => {
  // Close sidebar on desktop size
  if (window.innerWidth > 768 && appState.sidebarOpen) {
    handleMenuToggle();
  }
});

// Export for potential testing (in a real app, this would be handled by a module system)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    formatUtils,
    handleError,
    renderStats,
    createBlogCard,
    renderBlogList
  };
}
