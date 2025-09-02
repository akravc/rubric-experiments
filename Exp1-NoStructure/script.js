// Dashboard functionality
class BlogDashboard {
    constructor() {
        this.currentSection = 'overview';
        this.sidebarOpen = false;
        this.init();
    }

    init() {
        this.bindEvents();
        this.initChart();
        this.updateDateTime();
        setInterval(() => this.updateDateTime(), 60000); // Update every minute
    }

    bindEvents() {
        // Navigation
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = item.dataset.section;
                this.switchSection(section);
                this.updateActiveNav(item);
                this.updatePageTitle(section);
            });
        });

        // Mobile menu toggle
        const menuToggle = document.querySelector('.menu-toggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                this.toggleSidebar();
            });
        }

        // Search functionality
        const searchInput = document.querySelector('.search-box input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }

        // Notification button
        const notificationBtn = document.querySelector('.notification-btn');
        if (notificationBtn) {
            notificationBtn.addEventListener('click', () => {
                this.showNotifications();
            });
        }

        // Post action buttons
        this.bindPostActions();

        // Comment actions
        this.bindCommentActions();

        // Settings form
        this.bindSettingsForm();

        // Toggle switches
        this.bindToggleSwitches();

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            const sidebar = document.querySelector('.sidebar');
            const menuToggle = document.querySelector('.menu-toggle');
            
            if (window.innerWidth <= 768 && 
                this.sidebarOpen && 
                !sidebar.contains(e.target) && 
                !menuToggle.contains(e.target)) {
                this.toggleSidebar();
            }
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                this.sidebarOpen = false;
                document.querySelector('.sidebar').classList.remove('open');
            }
        });
    }

    switchSection(sectionName) {
        // Hide all sections
        const sections = document.querySelectorAll('.content-section');
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Show selected section
        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionName;
        }

        // Special handling for different sections
        if (sectionName === 'analytics') {
            this.updateAnalytics();
        } else if (sectionName === 'posts') {
            this.loadPosts();
        }
    }

    updateActiveNav(activeItem) {
        // Remove active class from all nav items
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.classList.remove('active');
        });

        // Add active class to clicked item
        activeItem.classList.add('active');
    }

    updatePageTitle(section) {
        const pageTitle = document.querySelector('.page-title');
        const titles = {
            overview: 'Dashboard Overview',
            posts: 'Manage Posts',
            analytics: 'Analytics',
            comments: 'Comments',
            settings: 'Settings'
        };

        if (pageTitle && titles[section]) {
            pageTitle.textContent = titles[section];
        }
    }

    toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        this.sidebarOpen = !this.sidebarOpen;
        
        if (this.sidebarOpen) {
            sidebar.classList.add('open');
        } else {
            sidebar.classList.remove('open');
        }
    }

    handleSearch(query) {
        console.log('Searching for:', query);
        // Implement search functionality here
        // This could filter posts, comments, or other content
        
        if (query.length > 2) {
            this.performSearch(query);
        }
    }

    performSearch(query) {
        // Mock search implementation
        const searchResults = [
            'Getting Started with React',
            'JavaScript Best Practices',
            'CSS Grid vs Flexbox'
        ].filter(item => 
            item.toLowerCase().includes(query.toLowerCase())
        );

        // You could display search results in a dropdown or modal
        console.log('Search results:', searchResults);
    }

    showNotifications() {
        // Mock notification system
        const notifications = [
            { id: 1, message: 'New comment on your post', time: '2 minutes ago', read: false },
            { id: 2, message: 'Post published successfully', time: '1 hour ago', read: false },
            { id: 3, message: '5 new subscribers', time: '3 hours ago', read: true }
        ];

        // Create and show notification dropdown
        this.createNotificationDropdown(notifications);
    }

    createNotificationDropdown(notifications) {
        // Remove existing dropdown
        const existingDropdown = document.querySelector('.notification-dropdown');
        if (existingDropdown) {
            existingDropdown.remove();
            return;
        }

        const dropdown = document.createElement('div');
        dropdown.className = 'notification-dropdown';
        dropdown.innerHTML = `
            <div class="notification-header">
                <h3>Notifications</h3>
                <button class="mark-all-read">Mark all read</button>
            </div>
            <div class="notification-list">
                ${notifications.map(notif => `
                    <div class="notification-item ${notif.read ? 'read' : 'unread'}">
                        <p>${notif.message}</p>
                        <span>${notif.time}</span>
                    </div>
                `).join('')}
            </div>
        `;

        // Add styles
        dropdown.style.cssText = `
            position: absolute;
            top: 100%;
            right: 0;
            width: 320px;
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 0.5rem;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            margin-top: 0.5rem;
        `;

        const notificationBtn = document.querySelector('.notification-btn');
        notificationBtn.style.position = 'relative';
        notificationBtn.appendChild(dropdown);

        // Add event listener to mark all read button
        dropdown.querySelector('.mark-all-read').addEventListener('click', () => {
            this.markAllNotificationsRead();
            dropdown.remove();
        });
    }

    markAllNotificationsRead() {
        const badge = document.querySelector('.badge');
        if (badge) {
            badge.style.display = 'none';
        }
    }

    bindPostActions() {
        // Edit post buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.btn-icon') && e.target.closest('.btn-icon').querySelector('.fa-edit')) {
                const row = e.target.closest('tr');
                const postTitle = row.querySelector('.post-title h4').textContent;
                this.editPost(postTitle);
            }

            // Delete post buttons
            if (e.target.closest('.btn-icon') && e.target.closest('.btn-icon').querySelector('.fa-trash')) {
                const row = e.target.closest('tr');
                const postTitle = row.querySelector('.post-title h4').textContent;
                this.deletePost(postTitle, row);
            }
        });

        // New post button
        const newPostBtn = document.querySelector('.btn-primary');
        if (newPostBtn && newPostBtn.textContent.includes('New Post')) {
            newPostBtn.addEventListener('click', () => {
                this.createNewPost();
            });
        }
    }

    editPost(postTitle) {
        alert(`Edit post: ${postTitle}`);
        // Implement post editing functionality
    }

    deletePost(postTitle, row) {
        if (confirm(`Are you sure you want to delete "${postTitle}"?`)) {
            row.style.opacity = '0.5';
            setTimeout(() => {
                row.remove();
                this.showToast('Post deleted successfully', 'success');
            }, 300);
        }
    }

    createNewPost() {
        alert('Opening post editor...');
        // Implement new post creation
    }

    bindCommentActions() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-text')) {
                const action = e.target.textContent.toLowerCase();
                const commentItem = e.target.closest('.comment-item');
                const author = commentItem.querySelector('.comment-header h4').textContent;

                switch (action) {
                    case 'reply':
                        this.replyToComment(author);
                        break;
                    case 'approve':
                        this.approveComment(commentItem);
                        break;
                    case 'delete':
                        this.deleteComment(commentItem);
                        break;
                }
            }
        });
    }

    replyToComment(author) {
        const reply = prompt(`Reply to ${author}:`);
        if (reply) {
            this.showToast('Reply sent successfully', 'success');
        }
    }

    approveComment(commentItem) {
        commentItem.style.borderLeft = '4px solid #16a34a';
        this.showToast('Comment approved', 'success');
    }

    deleteComment(commentItem) {
        if (confirm('Are you sure you want to delete this comment?')) {
            commentItem.style.opacity = '0.5';
            setTimeout(() => {
                commentItem.remove();
                this.showToast('Comment deleted', 'success');
            }, 300);
        }
    }

    bindSettingsForm() {
        const settingsForm = document.querySelector('.settings-form');
        if (settingsForm) {
            settingsForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveSettings();
            });
        }
    }

    saveSettings() {
        // Simulate saving settings
        const saveBtn = document.querySelector('.settings-form .btn-primary');
        const originalText = saveBtn.textContent;
        
        saveBtn.textContent = 'Saving...';
        saveBtn.disabled = true;

        setTimeout(() => {
            saveBtn.textContent = originalText;
            saveBtn.disabled = false;
            this.showToast('Settings saved successfully', 'success');
        }, 1000);
    }

    bindToggleSwitches() {
        const toggles = document.querySelectorAll('.toggle input');
        toggles.forEach(toggle => {
            toggle.addEventListener('change', (e) => {
                const setting = e.target.closest('.toggle-item').querySelector('span').textContent;
                const enabled = e.target.checked;
                this.showToast(`${setting} ${enabled ? 'enabled' : 'disabled'}`, 'info');
            });
        });
    }

    initChart() {
        // Mock chart data
        const chartData = {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Page Views',
                data: [1200, 1900, 3000, 5000, 2300, 3200],
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4
            }]
        };

        // Replace chart placeholder with simple visualization
        const chartPlaceholder = document.querySelector('.chart-placeholder');
        if (chartPlaceholder) {
            chartPlaceholder.innerHTML = this.createSimpleChart(chartData);
        }
    }

    createSimpleChart(data) {
        const maxValue = Math.max(...data.datasets[0].data);
        const bars = data.datasets[0].data.map((value, index) => {
            const height = (value / maxValue) * 200;
            return `
                <div class="chart-bar" style="height: ${height}px;">
                    <div class="bar-value">${value}</div>
                    <div class="bar-label">${data.labels[index]}</div>
                </div>
            `;
        }).join('');

        return `
            <div class="simple-chart">
                <div class="chart-bars">${bars}</div>
            </div>
            <style>
                .simple-chart {
                    height: 100%;
                    display: flex;
                    align-items: end;
                    justify-content: center;
                }
                .chart-bars {
                    display: flex;
                    align-items: end;
                    gap: 1rem;
                    height: 250px;
                }
                .chart-bar {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    width: 40px;
                    border-radius: 4px 4px 0 0;
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    justify-content: end;
                    transition: all 0.3s ease;
                }
                .chart-bar:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
                }
                .bar-value {
                    position: absolute;
                    top: -25px;
                    left: 50%;
                    transform: translateX(-50%);
                    font-size: 0.75rem;
                    font-weight: 600;
                    color: #334155;
                }
                .bar-label {
                    position: absolute;
                    bottom: -25px;
                    left: 50%;
                    transform: translateX(-50%);
                    font-size: 0.75rem;
                    color: #64748b;
                }
            </style>
        `;
    }

    updateAnalytics() {
        // Simulate real-time analytics updates
        const analyticsCards = document.querySelectorAll('.analytics-card .number');
        analyticsCards.forEach(card => {
            const currentValue = parseInt(card.textContent.replace(/,/g, ''));
            const newValue = currentValue + Math.floor(Math.random() * 100);
            
            // Animate number change
            this.animateNumber(card, currentValue, newValue);
        });
    }

    animateNumber(element, start, end) {
        const duration = 1000;
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const current = Math.floor(start + (end - start) * progress);
            element.textContent = current.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }

    loadPosts() {
        // Simulate loading posts with animation
        const tableRows = document.querySelectorAll('.posts-table tbody tr');
        tableRows.forEach((row, index) => {
            row.style.opacity = '0';
            row.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                row.style.transition = 'all 0.3s ease';
                row.style.opacity = '1';
                row.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    updateDateTime() {
        // Update any datetime elements
        const now = new Date();
        const timeElements = document.querySelectorAll('[data-time="relative"]');
        
        timeElements.forEach(element => {
            // Update relative time displays
            element.textContent = this.getRelativeTime(now);
        });
    }

    getRelativeTime(date) {
        const now = new Date();
        const diff = now - date;
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
        if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
        if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
        return 'Just now';
    }

    showToast(message, type = 'info') {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#16a34a' : type === 'error' ? '#dc2626' : '#667eea'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(toast);
        
        // Animate in
        setTimeout(() => {
            toast.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove
        setTimeout(() => {
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BlogDashboard();
});

// Add some mock data updates
setInterval(() => {
    // Update view count randomly
    const viewCount = document.querySelector('.stat-card .stat-info h3');
    if (viewCount && Math.random() > 0.8) {
        const current = parseInt(viewCount.textContent.replace(/,/g, ''));
        const newCount = current + Math.floor(Math.random() * 10);
        viewCount.textContent = newCount.toLocaleString();
    }
}, 5000);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search focus
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('.search-box input');
        if (searchInput) {
            searchInput.focus();
        }
    }
    
    // Escape to close modals/dropdowns
    if (e.key === 'Escape') {
        const dropdown = document.querySelector('.notification-dropdown');
        if (dropdown) {
            dropdown.remove();
        }
    }
});
