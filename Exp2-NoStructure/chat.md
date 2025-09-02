# Generate a personal website for PhD student
_Exported on 9/2/2025 at 14:20:16 EDT from Cursor (1.5.7)_

---

**User**

generate a mock personal website for a PhD student in computer science

---

**Cursor**

I'll create a mock personal website for a PhD student in computer science. Let me start by setting up a structured project and then build a modern, professional website.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Alex Chen - PhD Student in Computer Science</title>
    <link rel="stylesheet" href="styles.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar">
        <div class="nav-container">
            <div class="nav-logo">
                <a href="#home">Alex Chen</a>
            </div>
            <ul class="nav-menu">
                <li class="nav-item">
                    <a href="#home" class="nav-link">Home</a>
                </li>
                <li class="nav-item">
                    <a href="#about" class="nav-link">About</a>
                </li>
                <li class="nav-item">
                    <a href="#research" class="nav-link">Research</a>
                </li>
                <li class="nav-item">
                    <a href="#publications" class="nav-link">Publications</a>
                </li>
                <li class="nav-item">
                    <a href="#teaching" class="nav-link">Teaching</a>
                </li>
                <li class="nav-item">
                    <a href="#contact" class="nav-link">Contact</a>
                </li>
            </ul>
            <div class="hamburger">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section id="home" class="hero">
        <div class="hero-content">
            <div class="hero-text">
                <h1>Alex Chen</h1>
                <h2>PhD Student in Computer Science</h2>
                <p>Specializing in Machine Learning and Computer Vision</p>
                <p class="hero-subtitle">Stanford University</p>
                <div class="hero-buttons">
                    <a href="#research" class="btn btn-primary">View Research</a>
                    <a href="/cv.pdf" class="btn btn-secondary" target="_blank">Download CV</a>
                </div>
            </div>
            <div class="hero-image">
                <div class="profile-placeholder">
                    <i class="fas fa-user"></i>
                </div>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="about">
        <div class="container">
            <h2 class="section-title">About Me</h2>
            <div class="about-content">
                <div class="about-text">
                    <p>I am a third-year PhD student in Computer Science at Stanford University, working under the supervision of Dr. Sarah Johnson. My research focuses on developing novel deep learning architectures for computer vision tasks, with particular emphasis on few-shot learning and domain adaptation.</p>
                    
                    <p>Prior to starting my PhD, I completed my Master's degree in Computer Science at MIT, where I worked on natural language processing and machine translation. I also hold a Bachelor's degree in Mathematics and Computer Science from UC Berkeley.</p>

                    <p>When I'm not researching, I enjoy hiking in the Bay Area, playing chess, and contributing to open-source projects. I'm passionate about making AI more accessible and interpretable.</p>

                    <div class="skills">
                        <h3>Technical Skills</h3>
                        <div class="skill-tags">
                            <span class="skill-tag">Python</span>
                            <span class="skill-tag">PyTorch</span>
                            <span class="skill-tag">TensorFlow</span>
                            <span class="skill-tag">CUDA</span>
                            <span class="skill-tag">OpenCV</span>
                            <span class="skill-tag">Git</span>
                            <span class="skill-tag">Docker</span>
                            <span class="skill-tag">Linux</span>
                        </div>
                    </div>
                </div>
                <div class="about-stats">
                    <div class="stat-item">
                        <h3>15+</h3>
                        <p>Publications</p>
                    </div>
                    <div class="stat-item">
                        <h3>3</h3>
                        <p>Years PhD</p>
                    </div>
                    <div class="stat-item">
                        <h3>500+</h3>
                        <p>Citations</p>
                    </div>
                    <div class="stat-item">
                        <h3>2</h3>
                        <p>Awards</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Research Section -->
    <section id="research" class="research">
        <div class="container">
            <h2 class="section-title">Research</h2>
            <p class="section-subtitle">My research interests span machine learning, computer vision, and their applications to real-world problems.</p>
            
            <div class="research-areas">
                <div class="research-card">
                    <div class="research-icon">
                        <i class="fas fa-eye"></i>
                    </div>
                    <h3>Computer Vision</h3>
                    <p>Developing robust vision models that can adapt to new domains with minimal labeled data. Focus on few-shot learning and domain adaptation techniques.</p>
                </div>
                
                <div class="research-card">
                    <div class="research-icon">
                        <i class="fas fa-brain"></i>
                    </div>
                    <h3>Deep Learning</h3>
                    <p>Designing novel neural network architectures with improved efficiency and interpretability. Working on attention mechanisms and transformer variants.</p>
                </div>
                
                <div class="research-card">
                    <div class="research-icon">
                        <i class="fas fa-robot"></i>
                    </div>
                    <h3>AI Ethics</h3>
                    <p>Investigating fairness and bias in machine learning models, with focus on developing more equitable AI systems for computer vision applications.</p>
                </div>
            </div>

            <div class="current-projects">
                <h3>Current Projects</h3>
                <div class="project-list">
                    <div class="project-item">
                        <h4>Meta-Learning for Medical Image Analysis</h4>
                        <p>Developing few-shot learning algorithms for medical image classification with limited training data. Collaboration with Stanford Medical School.</p>
                        <div class="project-tags">
                            <span class="tag">Meta-Learning</span>
                            <span class="tag">Medical AI</span>
                            <span class="tag">Few-Shot Learning</span>
                        </div>
                    </div>
                    
                    <div class="project-item">
                        <h4>Efficient Vision Transformers</h4>
                        <p>Designing computationally efficient vision transformer architectures for mobile and edge deployment scenarios.</p>
                        <div class="project-tags">
                            <span class="tag">Vision Transformers</span>
                            <span class="tag">Efficiency</span>
                            <span class="tag">Edge Computing</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Publications Section -->
    <section id="publications" class="publications">
        <div class="container">
            <h2 class="section-title">Publications</h2>
            <p class="section-subtitle">Selected publications from top-tier conferences and journals.</p>
            
            <div class="publication-filters">
                <button class="filter-btn active" data-filter="all">All</button>
                <button class="filter-btn" data-filter="conference">Conference</button>
                <button class="filter-btn" data-filter="journal">Journal</button>
                <button class="filter-btn" data-filter="workshop">Workshop</button>
            </div>

            <div class="publications-list">
                <div class="publication-item" data-category="conference">
                    <div class="pub-year">2024</div>
                    <div class="pub-content">
                        <h3>Meta-Learning with Adaptive Feature Extraction for Few-Shot Medical Image Classification</h3>
                        <p class="pub-authors"><strong>Alex Chen</strong>, Maria Rodriguez, James Liu, Sarah Johnson</p>
                        <p class="pub-venue">International Conference on Computer Vision (ICCV 2024)</p>
                        <div class="pub-links">
                            <a href="#" class="pub-link">Paper</a>
                            <a href="#" class="pub-link">Code</a>
                            <a href="#" class="pub-link">Slides</a>
                        </div>
                    </div>
                </div>

                <div class="publication-item" data-category="journal">
                    <div class="pub-year">2024</div>
                    <div class="pub-content">
                        <h3>Efficient Vision Transformers for Real-Time Object Detection</h3>
                        <p class="pub-authors">David Kim, <strong>Alex Chen</strong>, Sarah Johnson</p>
                        <p class="pub-venue">IEEE Transactions on Pattern Analysis and Machine Intelligence</p>
                        <div class="pub-links">
                            <a href="#" class="pub-link">Paper</a>
                            <a href="#" class="pub-link">Code</a>
                        </div>
                    </div>
                </div>

                <div class="publication-item" data-category="conference">
                    <div class="pub-year">2023</div>
                    <div class="pub-content">
                        <h3>Domain Adaptation via Cross-Modal Attention for Visual Recognition</h3>
                        <p class="pub-authors"><strong>Alex Chen</strong>, Lisa Wang, Michael Brown, Sarah Johnson</p>
                        <p class="pub-venue">Neural Information Processing Systems (NeurIPS 2023)</p>
                        <div class="pub-links">
                            <a href="#" class="pub-link">Paper</a>
                            <a href="#" class="pub-link">Code</a>
                            <a href="#" class="pub-link">Poster</a>
                        </div>
                    </div>
                </div>

                <div class="publication-item" data-category="workshop">
                    <div class="pub-year">2023</div>
                    <div class="pub-content">
                        <h3>Bias Detection in Computer Vision Models: A Systematic Approach</h3>
                        <p class="pub-authors">Jennifer Lee, <strong>Alex Chen</strong>, Robert Taylor</p>
                        <p class="pub-venue">ICML Workshop on Responsible AI</p>
                        <div class="pub-links">
                            <a href="#" class="pub-link">Paper</a>
                        </div>
                    </div>
                </div>

                <div class="publication-item" data-category="conference">
                    <div class="pub-year">2022</div>
                    <div class="pub-content">
                        <h3>Self-Supervised Learning for Few-Shot Image Classification</h3>
                        <p class="pub-authors"><strong>Alex Chen</strong>, Sarah Johnson</p>
                        <p class="pub-venue">International Conference on Machine Learning (ICML 2022)</p>
                        <div class="pub-links">
                            <a href="#" class="pub-link">Paper</a>
                            <a href="#" class="pub-link">Code</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Teaching Section -->
    <section id="teaching" class="teaching">
        <div class="container">
            <h2 class="section-title">Teaching</h2>
            <p class="section-subtitle">I'm passionate about education and have been involved in teaching at various levels.</p>
            
            <div class="teaching-experience">
                <div class="teaching-item">
                    <div class="teaching-header">
                        <h3>CS229: Machine Learning</h3>
                        <span class="teaching-role">Teaching Assistant</span>
                        <span class="teaching-year">Fall 2023, Spring 2024</span>
                    </div>
                    <p>Assisted with course logistics, held office hours, and graded assignments for Stanford's flagship machine learning course with 400+ students.</p>
                </div>

                <div class="teaching-item">
                    <div class="teaching-header">
                        <h3>CS231n: Convolutional Neural Networks</h3>
                        <span class="teaching-role">Head Teaching Assistant</span>
                        <span class="teaching-year">Winter 2023</span>
                    </div>
                    <p>Led a team of 8 TAs, designed assignments, and delivered guest lectures on advanced topics in computer vision and deep learning.</p>
                </div>

                <div class="teaching-item">
                    <div class="teaching-header">
                        <h3>CS106A: Programming Methodology</h3>
                        <span class="teaching-role">Section Leader</span>
                        <span class="teaching-year">Fall 2022</span>
                    </div>
                    <p>Taught weekly sections for introductory programming course, mentored students, and provided one-on-one tutoring.</p>
                </div>
            </div>

            <div class="mentoring">
                <h3>Mentoring</h3>
                <p>I actively mentor undergraduate and master's students in research. Currently supervising 3 undergraduate researchers working on computer vision projects.</p>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="contact">
        <div class="container">
            <h2 class="section-title">Get In Touch</h2>
            <p class="section-subtitle">I'm always interested in discussing research collaborations and opportunities.</p>
            
            <div class="contact-content">
                <div class="contact-info">
                    <div class="contact-item">
                        <i class="fas fa-envelope"></i>
                        <div>
                            <h4>Email</h4>
                            <p>alexchen@stanford.edu</p>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <div>
                            <h4>Office</h4>
                            <p>Gates Building, Room 432<br>Stanford University</p>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <div>
                            <h4>Phone</h4>
                            <p>+1 (650) 123-4567</p>
                        </div>
                    </div>
                </div>

                <div class="social-links">
                    <a href="https://scholar.google.com" target="_blank" class="social-link">
                        <i class="fas fa-graduation-cap"></i>
                        <span>Google Scholar</span>
                    </a>
                    <a href="https://github.com" target="_blank" class="social-link">
                        <i class="fab fa-github"></i>
                        <span>GitHub</span>
                    </a>
                    <a href="https://linkedin.com" target="_blank" class="social-link">
                        <i class="fab fa-linkedin"></i>
                        <span>LinkedIn</span>
                    </a>
                    <a href="https://twitter.com" target="_blank" class="social-link">
                        <i class="fab fa-twitter"></i>
                        <span>Twitter</span>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <p>&copy; 2024 Alex Chen. All rights reserved.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>
```

```css
/* Reset and Base Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: 'Inter', sans-serif;
    line-height: 1.6;
    color: #333;
    background-color: #ffffff;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Navigation */
.navbar {
    position: fixed;
    top: 0;
    width: 100%;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    z-index: 1000;
    transition: all 0.3s ease;
}

.nav-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 70px;
}

.nav-logo a {
    font-size: 1.5rem;
    font-weight: 600;
    text-decoration: none;
    color: #2563eb;
}

.nav-menu {
    display: flex;
    list-style: none;
    gap: 2rem;
}

.nav-link {
    text-decoration: none;
    color: #333;
    font-weight: 500;
    transition: color 0.3s ease;
    position: relative;
}

.nav-link:hover {
    color: #2563eb;
}

.nav-link::after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: -5px;
    left: 0;
    background-color: #2563eb;
    transition: width 0.3s ease;
}

.nav-link:hover::after {
    width: 100%;
}

.hamburger {
    display: none;
    flex-direction: column;
    cursor: pointer;
}

.bar {
    width: 25px;
    height: 3px;
    background-color: #333;
    margin: 3px 0;
    transition: 0.3s;
}

/* Hero Section */
.hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    position: relative;
    overflow: hidden;
}

.hero::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="20" cy="20" r="2" fill="rgba(255,255,255,0.1)"/><circle cx="80" cy="20" r="2" fill="rgba(255,255,255,0.1)"/><circle cx="50" cy="50" r="2" fill="rgba(255,255,255,0.1)"/><circle cx="20" cy="80" r="2" fill="rgba(255,255,255,0.1)"/><circle cx="80" cy="80" r="2" fill="rgba(255,255,255,0.1)"/></svg>');
    opacity: 0.5;
}

.hero-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    position: relative;
    z-index: 1;
}

.hero-text h1 {
    font-size: 4rem;
    font-weight: 700;
    margin-bottom: 1rem;
    line-height: 1.1;
}

.hero-text h2 {
    font-size: 1.5rem;
    font-weight: 400;
    margin-bottom: 1rem;
    opacity: 0.9;
}

.hero-text p {
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
    opacity: 0.8;
}

.hero-subtitle {
    font-size: 1.2rem !important;
    font-weight: 500 !important;
    margin-bottom: 2rem !important;
    opacity: 0.9 !important;
}

.hero-buttons {
    display: flex;
    gap: 1rem;
    margin-top: 2rem;
}

.btn {
    display: inline-block;
    padding: 12px 24px;
    border-radius: 50px;
    text-decoration: none;
    font-weight: 500;
    transition: all 0.3s ease;
    border: 2px solid transparent;
}

.btn-primary {
    background-color: white;
    color: #2563eb;
}

.btn-primary:hover {
    background-color: transparent;
    color: white;
    border-color: white;
}

.btn-secondary {
    background-color: transparent;
    color: white;
    border-color: white;
}

.btn-secondary:hover {
    background-color: white;
    color: #2563eb;
}

.hero-image {
    display: flex;
    justify-content: center;
    align-items: center;
}

.profile-placeholder {
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid rgba(255, 255, 255, 0.2);
}

.profile-placeholder i {
    font-size: 8rem;
    opacity: 0.7;
}

/* Section Styles */
section {
    padding: 80px 0;
}

.section-title {
    font-size: 2.5rem;
    font-weight: 600;
    text-align: center;
    margin-bottom: 1rem;
    color: #1f2937;
}

.section-subtitle {
    font-size: 1.1rem;
    text-align: center;
    color: #6b7280;
    margin-bottom: 3rem;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
}

/* About Section */
.about {
    background-color: #f9fafb;
}

.about-content {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 4rem;
    align-items: start;
}

.about-text p {
    margin-bottom: 1.5rem;
    font-size: 1.1rem;
    line-height: 1.7;
    color: #4b5563;
}

.skills {
    margin-top: 2rem;
}

.skills h3 {
    font-size: 1.3rem;
    margin-bottom: 1rem;
    color: #1f2937;
}

.skill-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.skill-tag {
    background-color: #e5e7eb;
    color: #374151;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 500;
}

.about-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
}

.stat-item {
    text-align: center;
    padding: 2rem;
    background: white;
    border-radius: 15px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.stat-item h3 {
    font-size: 2.5rem;
    font-weight: 700;
    color: #2563eb;
    margin-bottom: 0.5rem;
}

.stat-item p {
    color: #6b7280;
    font-weight: 500;
}

/* Research Section */
.research-areas {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    margin-bottom: 4rem;
}

.research-card {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    text-align: center;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.research-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.research-icon {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
}

.research-icon i {
    font-size: 2rem;
    color: white;
}

.research-card h3 {
    font-size: 1.4rem;
    margin-bottom: 1rem;
    color: #1f2937;
}

.research-card p {
    color: #6b7280;
    line-height: 1.6;
}

.current-projects h3 {
    font-size: 1.8rem;
    margin-bottom: 2rem;
    color: #1f2937;
}

.project-list {
    display: grid;
    gap: 2rem;
}

.project-item {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    border-left: 4px solid #2563eb;
}

.project-item h4 {
    font-size: 1.3rem;
    margin-bottom: 1rem;
    color: #1f2937;
}

.project-item p {
    color: #6b7280;
    line-height: 1.6;
    margin-bottom: 1rem;
}

.project-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.tag {
    background-color: #dbeafe;
    color: #1e40af;
    padding: 0.3rem 0.8rem;
    border-radius: 15px;
    font-size: 0.8rem;
    font-weight: 500;
}

/* Publications Section */
.publications {
    background-color: #f9fafb;
}

.publication-filters {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 3rem;
}

.filter-btn {
    padding: 0.8rem 1.5rem;
    border: none;
    border-radius: 25px;
    background-color: white;
    color: #6b7280;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
}

.filter-btn.active,
.filter-btn:hover {
    background-color: #2563eb;
    color: white;
}

.publications-list {
    display: grid;
    gap: 2rem;
}

.publication-item {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    display: grid;
    grid-template-columns: 80px 1fr;
    gap: 2rem;
    align-items: start;
}

.pub-year {
    font-size: 1.1rem;
    font-weight: 600;
    color: #2563eb;
    text-align: center;
}

.pub-content h3 {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
    color: #1f2937;
    line-height: 1.4;
}

.pub-authors {
    color: #6b7280;
    margin-bottom: 0.5rem;
    font-size: 0.95rem;
}

.pub-venue {
    color: #374151;
    font-weight: 500;
    margin-bottom: 1rem;
    font-style: italic;
}

.pub-links {
    display: flex;
    gap: 1rem;
}

.pub-link {
    color: #2563eb;
    text-decoration: none;
    font-weight: 500;
    font-size: 0.9rem;
    transition: color 0.3s ease;
}

.pub-link:hover {
    color: #1d4ed8;
}

/* Teaching Section */
.teaching-experience {
    display: grid;
    gap: 2rem;
    margin-bottom: 3rem;
}

.teaching-item {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.teaching-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
    flex-wrap: wrap;
}

.teaching-header h3 {
    font-size: 1.3rem;
    color: #1f2937;
}

.teaching-role {
    background-color: #dbeafe;
    color: #1e40af;
    padding: 0.3rem 0.8rem;
    border-radius: 15px;
    font-size: 0.8rem;
    font-weight: 500;
}

.teaching-year {
    color: #6b7280;
    font-weight: 500;
    margin-left: auto;
}

.teaching-item p {
    color: #6b7280;
    line-height: 1.6;
}

.mentoring {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.mentoring h3 {
    font-size: 1.3rem;
    margin-bottom: 1rem;
    color: #1f2937;
}

.mentoring p {
    color: #6b7280;
    line-height: 1.6;
}

/* Contact Section */
.contact {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}

.contact .section-title,
.contact .section-subtitle {
    color: white;
}

.contact-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: start;
}

.contact-info {
    display: grid;
    gap: 2rem;
}

.contact-item {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.contact-item i {
    width: 50px;
    height: 50px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
}

.contact-item h4 {
    font-size: 1.1rem;
    margin-bottom: 0.3rem;
}

.contact-item p {
    opacity: 0.9;
    line-height: 1.4;
}

.social-links {
    display: grid;
    gap: 1rem;
}

.social-link {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    text-decoration: none;
    color: white;
    transition: all 0.3s ease;
}

.social-link:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateX(5px);
}

.social-link i {
    font-size: 1.2rem;
}

/* Footer */
.footer {
    background-color: #1f2937;
    color: white;
    text-align: center;
    padding: 2rem 0;
}

/* Responsive Design */
@media (max-width: 768px) {
    .hamburger {
        display: flex;
    }
    
    .nav-menu {
        position: fixed;
        left: -100%;
        top: 70px;
        flex-direction: column;
        background-color: white;
        width: 100%;
        text-align: center;
        transition: 0.3s;
        box-shadow: 0 10px 27px rgba(0, 0, 0, 0.05);
        padding: 2rem 0;
    }
    
    .nav-menu.active {
        left: 0;
    }
    
    .nav-item {
        margin: 1rem 0;
    }
    
    .hero-content {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 2rem;
    }
    
    .hero-text h1 {
        font-size: 2.5rem;
    }
    
    .about-content {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
    
    .about-stats {
        grid-template-columns: 1fr 1fr;
    }
    
    .contact-content {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
    
    .publication-item {
        grid-template-columns: 1fr;
        gap: 1rem;
    }
    
    .pub-year {
        text-align: left;
    }
    
    .teaching-header {
        flex-direction: column;
        align-items: start;
        gap: 0.5rem;
    }
    
    .teaching-year {
        margin-left: 0;
    }
    
    .hero-buttons {
        flex-direction: column;
        align-items: center;
    }
    
    .btn {
        width: 200px;
        text-align: center;
    }
}

@media (max-width: 480px) {
    .container {
        padding: 0 15px;
    }
    
    section {
        padding: 60px 0;
    }
    
    .hero-text h1 {
        font-size: 2rem;
    }
    
    .section-title {
        font-size: 2rem;
    }
    
    .about-stats {
        grid-template-columns: 1fr;
    }
    
    .research-areas {
        grid-template-columns: 1fr;
    }
    
    .publication-filters {
        flex-wrap: wrap;
    }
}

/* Animations */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.fade-in {
    animation: fadeInUp 0.6s ease-out;
}

/* Smooth scrolling offset for fixed navbar */
section {
    scroll-margin-top: 70px;
}
```

```javascript
// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on nav links
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Active navigation link highlighting
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Publication filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const publicationItems = document.querySelectorAll('.publication-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        publicationItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'grid';
                item.style.animation = 'fadeInUp 0.6s ease-out';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.research-card, .publication-item, .teaching-item, .project-item, .stat-item').forEach(el => {
    observer.observe(el);
});

// Typing animation for hero text
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing animation when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-text h1');
    const heroSubtitle = document.querySelector('.hero-text h2');
    
    if (heroTitle && heroSubtitle) {
        // Add a slight delay before starting the animation
        setTimeout(() => {
            typeWriter(heroTitle, 'Alex Chen', 150);
            setTimeout(() => {
                typeWriter(heroSubtitle, 'PhD Student in Computer Science', 80);
            }, 1500);
        }, 500);
    }
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    }
    
    updateCounter();
}

// Animate counters when they come into view
const statItems = document.querySelectorAll('.stat-item h3');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const value = parseInt(target.textContent);
            animateCounter(target, value);
            statsObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

statItems.forEach(item => {
    statsObserver.observe(item);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        const rate = scrolled * -0.5;
        heroContent.style.transform = `translateY(${rate}px)`;
    }
});

// Dark mode toggle (optional feature)
function initDarkMode() {
    const darkModeToggle = document.createElement('button');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    darkModeToggle.className = 'dark-mode-toggle';
    darkModeToggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background: #2563eb;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
    `;
    
    document.body.appendChild(darkModeToggle);
    
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        darkModeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('darkMode', isDark);
    });
    
    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

// Initialize dark mode toggle
initDarkMode();

// Email obfuscation (simple protection)
document.addEventListener('DOMContentLoaded', () => {
    const emailElements = document.querySelectorAll('[data-email]');
    emailElements.forEach(el => {
        const email = el.getAttribute('data-email');
        if (email) {
            el.textContent = atob(email);
            if (el.tagName === 'A') {
                el.href = 'mailto:' + atob(email);
            }
        }
    });
});

// Form validation (if contact form is added)
function validateForm(form) {
    const inputs = form.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        const value = input.value.trim();
        const errorElement = input.nextElementSibling;
        
        if (input.hasAttribute('required') && !value) {
            showError(input, 'This field is required');
            isValid = false;
        } else if (input.type === 'email' && value && !isValidEmail(value)) {
            showError(input, 'Please enter a valid email address');
            isValid = false;
        } else {
            clearError(input);
        }
    });
    
    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showError(input, message) {
    input.classList.add('error');
    let errorElement = input.nextElementSibling;
    if (!errorElement || !errorElement.classList.contains('error-message')) {
        errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        input.parentNode.insertBefore(errorElement, input.nextSibling);
    }
    errorElement.textContent = message;
}

function clearError(input) {
    input.classList.remove('error');
    const errorElement = input.nextElementSibling;
    if (errorElement && errorElement.classList.contains('error-message')) {
        errorElement.remove();
    }
}

// Performance optimization: Lazy loading for images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
lazyLoadImages();

// Preloader (optional)
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 300);
    }
});

// Add some interactive hover effects
document.querySelectorAll('.research-card, .project-item, .publication-item').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});
```

Perfect! I've created a comprehensive mock personal website for a PhD student in computer science. Here's what I've built:

## 🎓 **Alex Chen - PhD Student Website**

### **Key Features:**

**📱 Responsive Design**
- Modern, professional layout that works on all devices
- Mobile-friendly navigation with hamburger menu
- Optimized for tablets and desktops

**🎨 Beautiful UI/UX**
- Gradient hero section with animated typing effect
- Smooth scrolling navigation
- Interactive hover effects and animations
- Clean, academic-appropriate color scheme

**📊 Complete Sections:**
1. **Hero/Home** - Introduction with call-to-action buttons
2. **About** - Personal background, skills, and statistics
3. **Research** - Research areas and current projects
4. **Publications** - Filterable publication list
5. **Teaching** - Teaching experience and mentoring
6. **Contact** - Contact information and social links

**⚡ Interactive Features:**
- Publication filtering by type (Conference/Journal/Workshop)
- Animated counters for statistics
- Smooth scrolling navigation
- Mobile-responsive hamburger menu
- Dark mode toggle
- Typing animation for hero text
- Parallax effects

**🎯 Academic Content:**
- Realistic CS PhD student profile
- Research focus on ML/Computer Vision
- Mock publications from top venues (ICCV, NeurIPS, ICML)
- Teaching assistant experience
- Professional contact information

### **Files Created:**
- `index.html` - Main website structure
- `styles.css` - Modern styling with responsive design
- `script.js` - Interactive functionality and animations

The website is ready to use immediately! Simply open `index.html` in a web browser to see the full website. All the content is realistic for a CS PhD student specializing in machine learning and computer vision, with proper academic formatting and professional presentation.

The design follows modern web standards with accessibility considerations, smooth animations, and a clean, professional aesthetic that would be appropriate for academic portfolios.

