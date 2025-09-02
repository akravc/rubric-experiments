// Mock Data
const mockPosts = [
    {
        id: 1,
        title: "Getting Started with Web Components",
        status: "published",
        views: 1250,
        comments: 23,
        date: "2024-01-15",
        content: "Web components are a powerful way to create reusable UI elements..."
    },
    {
        id: 2,
        title: "React Best Practices for 2024",
        status: "published",
        views: 980,
        comments: 18,
        date: "2024-01-12",
        content: "Modern React development has evolved significantly..."
    },
    {
        id: 3,
        title: "CSS Grid vs Flexbox: When to Use What",
        status: "draft",
        views: 0,
        comments: 0,
        date: "2024-01-10",
        content: "Understanding the differences between CSS Grid and Flexbox..."
    },
    {
        id: 4,
        title: "JavaScript Performance Optimization",
        status: "published",
        views: 2100,
        comments: 45,
        date: "2024-01-08",
        content: "Performance optimization is crucial for modern web applications..."
    },
    {
        id: 5,
        title: "Building Accessible Web Applications",
        status: "published",
        views: 750,
        comments: 12,
        date: "2024-01-05",
        content: "Accessibility should be a core consideration in web development..."
    }
];

const mockComments = [
    {
        id: 1,
        author: "Alice Johnson",
        content: "Great article! This really helped me understand the concepts better.",
        date: "2024-01-16",
        status: "approved",
        postTitle: "Getting Started with Web Components"
    },
    {
        id: 2,
        author: "Bob Smith",
        content: "Could you provide more examples of practical use cases?",
        date: "2024-01-15",
        status: "pending",
        postTitle: "React Best Practices for 2024"
    },
    {
        id: 3,
        author: "Carol Davis",
        content: "This is exactly what I was looking for. Thank you!",
        date: "2024-01-14",
        status: "approved",
        postTitle: "JavaScript Performance Optimization"
    },
    {
        id: 4,
        author: "David Wilson",
        content: "I disagree with some of the points made here. What about...",
        date: "2024-01-13",
        status: "pending",
        postTitle: "CSS Grid vs Flexbox: When to Use What"
    }
];

// Application State
let currentSection = 'dashboard';
let currentCommentFilter = 'all';

// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const contentSections = document.querySelectorAll('.content-section');
const sidebarToggle = document.querySelector('.sidebar-toggle');
const sidebar = document.querySelector('.sidebar');
const pageTitle = document.querySelector('.page-title');
const newPostBtn = document.getElementById('newPostBtn');
const newPostModal = document.getElementById('newPostModal');
const modalClose = document.querySelector('.modal-close');
const cancelPost = document.getElementById('cancelPost');
const newPostForm = document.getElementById('newPostForm');
const searchInput = document.getElementById('searchInput');

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeModal();
    initializeSearch();
    initializeTheme();
    renderPosts();
    renderComments();
    renderAnalytics();
    initializeCharts();
});

// Navigation
function initializeNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            switchSection(section);
        });
    });

    // Sidebar toggle for mobile
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });
    }
}

function switchSection(section) {
    // Update navigation
    navLinks.forEach(link => {
        link.parentElement.classList.remove('active');
    });
    document.querySelector(`[data-section="${section}"]`).parentElement.classList.add('active');

    // Update content
    contentSections.forEach(contentSection => {
        contentSection.classList.remove('active');
    });
    document.getElementById(section).classList.add('active');

    // Update page title
    const titles = {
        dashboard: 'Dashboard',
        posts: 'Manage Posts',
        analytics: 'Analytics',
        comments: 'Comments',
        settings: 'Settings'
    };
    pageTitle.textContent = titles[section] || 'Dashboard';
    currentSection = section;

    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('open');
    }
}

// Modal Management
function initializeModal() {
    newPostBtn.addEventListener('click', function() {
        newPostModal.classList.add('active');
    });

    modalClose.addEventListener('click', closeModal);
    cancelPost.addEventListener('click', closeModal);

    newPostModal.addEventListener('click', function(e) {
        if (e.target === newPostModal) {
            closeModal();
        }
    });

    newPostForm.addEventListener('submit', function(e) {
        e.preventDefault();
        createNewPost();
    });
}

function closeModal() {
    newPostModal.classList.remove('active');
    newPostForm.reset();
}

function createNewPost() {
    const title = document.getElementById('postTitle').value;
    const content = document.getElementById('postContent').value;
    const status = document.getElementById('postStatus').value;

    const newPost = {
        id: mockPosts.length + 1,
        title,
        content,
        status,
        views: 0,
        comments: 0,
        date: new Date().toISOString().split('T')[0]
    };

    mockPosts.unshift(newPost);
    renderPosts();
    closeModal();
    
    // Show success message
    showNotification('Post created successfully!', 'success');
}

// Search Functionality
function initializeSearch() {
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        if (currentSection === 'posts') {
            filterPosts(query);
        } else if (currentSection === 'comments') {
            filterComments(query);
        }
    });
}

function filterPosts(query) {
    const filteredPosts = mockPosts.filter(post => 
        post.title.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query)
    );
    renderPosts(filteredPosts);
}

function filterComments(query) {
    const filteredComments = mockComments.filter(comment => 
        comment.author.toLowerCase().includes(query) ||
        comment.content.toLowerCase().includes(query) ||
        comment.postTitle.toLowerCase().includes(query)
    );
    renderComments(filteredComments);
}

// Posts Management
function renderPosts(posts = mockPosts) {
    const tbody = document.getElementById('postsTableBody');
    if (!tbody) return;

    tbody.innerHTML = posts.map(post => `
        <tr>
            <td>
                <div class="post-title">${post.title}</div>
            </td>
            <td>
                <span class="status-badge status-${post.status}">${post.status}</span>
            </td>
            <td>${post.views.toLocaleString()}</td>
            <td>${post.comments}</td>
            <td>${formatDate(post.date)}</td>
            <td>
                <div class="post-actions">
                    <button onclick="editPost(${post.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="viewPost(${post.id})" title="View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button onclick="deletePost(${post.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function editPost(id) {
    const post = mockPosts.find(p => p.id === id);
    if (post) {
        document.getElementById('postTitle').value = post.title;
        document.getElementById('postContent').value = post.content;
        document.getElementById('postStatus').value = post.status;
        newPostModal.classList.add('active');
        
        // Update form to edit mode
        newPostForm.onsubmit = function(e) {
            e.preventDefault();
            updatePost(id);
        };
    }
}

function updatePost(id) {
    const post = mockPosts.find(p => p.id === id);
    if (post) {
        post.title = document.getElementById('postTitle').value;
        post.content = document.getElementById('postContent').value;
        post.status = document.getElementById('postStatus').value;
        
        renderPosts();
        closeModal();
        showNotification('Post updated successfully!', 'success');
        
        // Reset form to create mode
        newPostForm.onsubmit = function(e) {
            e.preventDefault();
            createNewPost();
        };
    }
}

function viewPost(id) {
    const post = mockPosts.find(p => p.id === id);
    if (post) {
        showNotification(`Viewing: ${post.title}`, 'info');
    }
}

function deletePost(id) {
    if (confirm('Are you sure you want to delete this post?')) {
        const index = mockPosts.findIndex(p => p.id === id);
        if (index > -1) {
            mockPosts.splice(index, 1);
            renderPosts();
            showNotification('Post deleted successfully!', 'success');
        }
    }
}

// Comments Management
function renderComments(comments = mockComments) {
    const commentsList = document.getElementById('commentsList');
    if (!commentsList) return;

    const filteredComments = comments.filter(comment => {
        if (currentCommentFilter === 'all') return true;
        return comment.status === currentCommentFilter;
    });

    commentsList.innerHTML = filteredComments.map(comment => `
        <div class="comment-item">
            <div class="comment-header">
                <div>
                    <span class="comment-author">${comment.author}</span>
                    <span class="comment-date">${formatDate(comment.date)}</span>
                </div>
                <span class="status-badge status-${comment.status}">${comment.status}</span>
            </div>
            <div class="comment-content">${comment.content}</div>
            <div class="comment-meta">
                <small>On: ${comment.postTitle}</small>
            </div>
            <div class="comment-actions">
                ${comment.status === 'pending' ? `
                    <button class="approve-btn" onclick="approveComment(${comment.id})">
                        <i class="fas fa-check"></i> Approve
                    </button>
                    <button class="reject-btn" onclick="rejectComment(${comment.id})">
                        <i class="fas fa-times"></i> Reject
                    </button>
                ` : ''}
                <button onclick="deleteComment(${comment.id})" style="background: var(--error-color); color: white;">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `).join('');

    // Initialize comment filters
    const filterButtons = document.querySelectorAll('.comment-filters .btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCommentFilter = this.dataset.filter;
            renderComments();
        });
    });
}

function approveComment(id) {
    const comment = mockComments.find(c => c.id === id);
    if (comment) {
        comment.status = 'approved';
        renderComments();
        showNotification('Comment approved!', 'success');
    }
}

function rejectComment(id) {
    const comment = mockComments.find(c => c.id === id);
    if (comment) {
        comment.status = 'rejected';
        renderComments();
        showNotification('Comment rejected!', 'info');
    }
}

function deleteComment(id) {
    if (confirm('Are you sure you want to delete this comment?')) {
        const index = mockComments.findIndex(c => c.id === id);
        if (index > -1) {
            mockComments.splice(index, 1);
            renderComments();
            showNotification('Comment deleted!', 'success');
        }
    }
}

// Analytics
function renderAnalytics() {
    const topPostsList = document.getElementById('topPostsList');
    if (!topPostsList) return;

    const sortedPosts = [...mockPosts]
        .filter(post => post.status === 'published')
        .sort((a, b) => b.views - a.views)
        .slice(0, 5);

    topPostsList.innerHTML = sortedPosts.map(post => `
        <div class="top-post-item">
            <div class="top-post-title">${post.title}</div>
            <div class="top-post-views">${post.views.toLocaleString()} views</div>
        </div>
    `).join('');
}

// Charts
function initializeCharts() {
    // Views Over Time Chart
    const viewsCtx = document.getElementById('viewsChart');
    if (viewsCtx) {
        new Chart(viewsCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Page Views',
                    data: [1200, 1900, 3000, 5000, 2000, 3000, 4500],
                    borderColor: '#4f46e5',
                    backgroundColor: 'rgba(79, 70, 229, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Traffic Sources Chart
    const trafficCtx = document.getElementById('trafficChart');
    if (trafficCtx) {
        new Chart(trafficCtx, {
            type: 'doughnut',
            data: {
                labels: ['Direct', 'Social Media', 'Search Engines', 'Referrals'],
                datasets: [{
                    data: [35, 25, 30, 10],
                    backgroundColor: [
                        '#4f46e5',
                        '#10b981',
                        '#f59e0b',
                        '#ef4444'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }
}

// Theme Management
function initializeTheme() {
    const themeButtons = document.querySelectorAll('.theme-btn');
    themeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            themeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const theme = this.dataset.theme;
            if (theme === 'dark') {
                document.body.classList.add('dark-theme');
            } else {
                document.body.classList.remove('dark-theme');
            }
            
            showNotification(`Switched to ${theme} theme`, 'info');
        });
    });
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;

    // Add styles for notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        min-width: 300px;
        animation: slideInRight 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Close notification
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    return colors[type] || '#3b82f6';
}

// Add notification animations to CSS dynamically
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.25rem;
        cursor: pointer;
        padding: 0.25rem;
        border-radius: 0.25rem;
        opacity: 0.8;
    }
    
    .notification-close:hover {
        opacity: 1;
        background: rgba(255, 255, 255, 0.1);
    }
`;
document.head.appendChild(notificationStyles);

// Real-time Updates Simulation
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Randomly update view counts
        const randomPost = mockPosts[Math.floor(Math.random() * mockPosts.length)];
        if (randomPost.status === 'published') {
            randomPost.views += Math.floor(Math.random() * 10) + 1;
            
            // Update stats if on dashboard
            if (currentSection === 'dashboard') {
                updateDashboardStats();
            }
            
            // Update posts table if visible
            if (currentSection === 'posts') {
                renderPosts();
            }
        }
    }, 30000); // Update every 30 seconds
}

function updateDashboardStats() {
    const totalViews = mockPosts.reduce((sum, post) => sum + post.views, 0);
    const totalComments = mockPosts.reduce((sum, post) => sum + post.comments, 0);
    
    // Update stats in DOM
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length >= 4) {
        statNumbers[0].textContent = mockPosts.length;
        statNumbers[1].textContent = formatNumber(totalViews);
        statNumbers[2].textContent = totalComments;
        statNumbers[3].textContent = '1.2K'; // Subscribers (static for demo)
    }
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Settings Management
function initializeSettings() {
    const settingsForm = document.querySelector('.settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Settings saved successfully!', 'success');
        });
    }
}

// Analytics Filter
function initializeAnalyticsFilter() {
    const analyticsFilter = document.getElementById('analyticsFilter');
    if (analyticsFilter) {
        analyticsFilter.addEventListener('change', function() {
            const days = this.value;
            showNotification(`Analytics updated for last ${days} days`, 'info');
            // Here you would typically fetch new data based on the filter
        });
    }
}

// Initialize all features
document.addEventListener('DOMContentLoaded', function() {
    initializeSettings();
    initializeAnalyticsFilter();
    simulateRealTimeUpdates();
    
    // Initial stats update
    updateDashboardStats();
});

// Keyboard Shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + N for new post
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        if (currentSection === 'posts') {
            newPostModal.classList.add('active');
        }
    }
    
    // Escape to close modal
    if (e.key === 'Escape') {
        if (newPostModal.classList.contains('active')) {
            closeModal();
        }
    }
});

// Responsive behavior
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        sidebar.classList.remove('open');
    }
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Blog Dashboard initialized successfully!');
});
