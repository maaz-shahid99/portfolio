// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);

// Dark Mode Toggle Functionality
if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Hero Button Interactions
const viewProjectsBtn = document.getElementById('viewProjectsBtn');
const contactBtn = document.getElementById('contactBtn');

if (viewProjectsBtn) {
    viewProjectsBtn.addEventListener('click', () => {
        const projectsSection = document.querySelector('#projects');
        if (projectsSection) {
            const offsetTop = projectsSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
}

if (contactBtn) {
    contactBtn.addEventListener('click', () => {
        const contactSection = document.querySelector('#contact');
        if (contactSection) {
            const offsetTop = contactSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
}

// Project Modal Functionality
const modal = document.getElementById('projectModal');
const projectBtns = document.querySelectorAll('.project-btn');
const closeModal = document.querySelector('.close');

const projectDetails = {
    drone: {
        title: 'Drone Deconfliction Simulator',
        content: `
            <h2 class="modal-project-title">Drone Deconfliction Simulator</h2>
            <div class="modal-project-content">
                <p><strong>Date:</strong> February 2025</p>
                <p><strong>Technologies:</strong> Python, Streamlit, Folium, 3D Spatio-Temporal conflict detection</p>
                <p>This project involved developing a comprehensive simulator for managing multiple autonomous drone flight paths. The system models, visualizes, and analyzes drone trajectories to prevent conflicts in airspace.</p>
                <h3>Key Features:</h3>
                <ul>
                    <li>3D spatio-temporal conflict detection by interpolating drone positions over time</li>
                    <li>Unified horizontal and vertical separation thresholds</li>
                    <li>Interactive geospatial visualization using Folium</li>
                    <li>Real-time display of drone trajectories, conflict points, and time-based movement</li>
                    <li>Timestamp alignment and path interpolation algorithms</li>
                    <li>Conflict summarization and reporting</li>
                </ul>
                <p>The system is structured as a modular, extensible platform suitable for UAV traffic management (UTM) and real-world drone safety applications. It enables realistic simulation of concurrent drone operations and helps prevent potential collisions in shared airspace.</p>
            </div>
        `
    },
    coccidiosis: {
        title: 'CI/CD Pipeline for Coccidiosis Detection',
        content: `
            <h2 class="modal-project-title">CI/CD Pipeline for Coccidiosis Detection using Deep Learning</h2>
            <div class="modal-project-content">
                <p><strong>Date:</strong> December 2023</p>
                <p><strong>Technologies:</strong> Deep Learning, GitHub Actions, AWS (EC2, S3), VGG16 CNN, Python</p>
                <p>This project demonstrates a production-grade CI/CD pipeline for automating the training, testing, and deployment of a deep learning model for coccidiosis detection in microscopic images.</p>
                <h3>Key Features:</h3>
                <ul>
                    <li>Automated CI/CD pipeline using GitHub Actions</li>
                    <li>Cloud infrastructure integration with AWS EC2 and S3</li>
                    <li>VGG16-based Convolutional Neural Network architecture</li>
                    <li>Trained on 500 labeled microscopic images</li>
                    <li>Model versioning and seamless deployment</li>
                </ul>
                <h3>Performance Metrics:</h3>
                <ul>
                    <li><strong>Accuracy:</strong> 96.4%</li>
                    <li><strong>Precision:</strong> 94.8%</li>
                    <li><strong>Recall:</strong> 95.1%</li>
                    <li><strong>F1-Score:</strong> 95.0%</li>
                </ul>
                <p>The system enables scalable, real-time disease prediction through seamless model versioning, data storage, and deployment across cloud infrastructure. This project showcases expertise in MLOps, cloud computing, and deep learning applications in medical diagnostics.</p>
            </div>
        `
    },
    moonquake: {
        title: '3D Simulation of Moonquake',
        content: `
            <h2 class="modal-project-title">3D Simulation of Moonquake - NASA Space Apps Challenge</h2>
            <div class="modal-project-content">
                <p><strong>Achievement:</strong> Galactic Impact Award Winner</p>
                <p><strong>Competition:</strong> NASA Space Apps Challenge Global Hackathon (5,300 teams)</p>
                <p>This award-winning project demonstrates innovative 3D simulation and visualization techniques applied to space science. Our team developed a realistic 3D simulation of moonquake phenomena, contributing to space exploration and research.</p>
                <h3>Key Features:</h3>
                <ul>
                    <li>Realistic 3D simulation of moonquake phenomena</li>
                    <li>Interactive visualization for space science education</li>
                    <li>Advanced 3D modeling and rendering techniques</li>
                    <li>Scientific accuracy in representing lunar seismic activity</li>
                </ul>
                <h3>Achievement:</h3>
                <p>Out of 5,300 teams participating in the NASA Space Apps Challenge Global Hackathon, our project won the <strong>Galactic Impact Award</strong>, recognizing its significant contribution to space exploration and research. This achievement highlights expertise in 3D modeling, scientific visualization, and innovative problem-solving in space science applications.</p>
                <p>The project demonstrates the ability to combine technical skills with scientific knowledge to create impactful solutions that advance our understanding of space phenomena.</p>
            </div>
        `
    }
};

projectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const projectId = btn.getAttribute('data-project');
        const project = projectDetails[projectId];
        
        if (project && modal) {
            const modalBody = document.getElementById('modalBody');
            modalBody.innerHTML = project.content;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    });
});

if (closeModal) {
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}

// Close modal when clicking outside of it
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Download Resume Button
const downloadResumeBtn = document.getElementById('downloadResumeBtn');
if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', () => {
        // Create a link element to trigger download
        const link = document.createElement('a');
        link.href = 'Resume SDE.pdf';
        link.download = 'Maaz_Shahid_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Show a brief notification
        const notification = document.createElement('div');
        notification.textContent = 'Resume download started!';
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background-color: #10b981;
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 3000;
            animation: slideUp 0.3s ease;
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideDown 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 2000);
    });
}

// Add scroll effect to navbar
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    } else {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    }
    
    lastScroll = currentScroll;
});

// Add animation on scroll for project cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add CSS animation for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            transform: translateY(100px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideDown {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
