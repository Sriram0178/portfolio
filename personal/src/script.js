// Smooth scrolling navigation and interactive functionality
document.addEventListener('DOMContentLoaded', function() {
    // Add loaded class for smooth entry animation
    document.body.classList.add('loaded');
    
    // Handle navigation clicks
    const navLinks = document.querySelectorAll('[data-target]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target');
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Handle contact form submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Show success message (in a real application, you would send this data to a server)
            showNotification('Thank you for your message! I\'ll get back to you soon.', 'success');
            
            // Reset form
            this.reset();
        });
    }
    
    // Add scroll effect for header
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', debounce(function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.backgroundColor = 'rgba(18, 18, 24, 0.95)';
            header.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.2), inset 0 0 30px rgba(0, 255, 136, 0.1)';
        } else {
            header.style.backgroundColor = 'rgba(18, 18, 24, 0.9)';
            header.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.1), inset 0 0 20px rgba(0, 255, 136, 0.05)';
        }
        
        lastScrollTop = scrollTop;
    }, 10));
    
    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all cards and content sections for fade-in animation
    const animatedElements = document.querySelectorAll('.card, .hero-content, .hero-image, .section-header');
    animatedElements.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
    
    // Add progress bar animation for skills
    const skillProgressBars = document.querySelectorAll('.skill-progress');
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const targetWidth = progressBar.getAttribute('data-width');
                progressBar.style.width = '0%';
                
                setTimeout(() => {
                    progressBar.style.width = targetWidth + '%';
                }, 200);
            }
        });
    }, { threshold: 0.5 });
    
    skillProgressBars.forEach(bar => {
        skillObserver.observe(bar);
    });
    
    // Add hover effects for project cards
    const projectCards = document.querySelectorAll('.project-card, .project-card-small');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 0 40px rgba(0, 255, 136, 0.3), inset 0 0 40px rgba(0, 255, 136, 0.1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.1), inset 0 0 20px rgba(0, 255, 136, 0.05)';
        });
    });
    
    // Add typing effect for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const nameSpan = heroTitle.querySelector('.text-neon-green');
        if (nameSpan) {
            const originalText = nameSpan.textContent;
            nameSpan.textContent = '';
            
            let i = 0;
            function typeWriter() {
                if (i < originalText.length) {
                    nameSpan.textContent += originalText.charAt(i);
                    i++;
                    setTimeout(typeWriter, 150);
                }
            }
            
            // Start typing effect after a short delay
            setTimeout(typeWriter, 1000);
        }
    }
    
    // Add mobile menu functionality
    let mobileMenuOpen = false;
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenuOpen = !mobileMenuOpen;
            
            if (mobileMenuOpen) {
                createMobileMenu();
            }
        });
    }
    
    // Add active section highlighting in navigation
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('[data-target]');
    
    window.addEventListener('scroll', debounce(function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            const target = item.getAttribute('data-target');
            if (target === current) {
                item.style.color = 'var(--neon-green)';
                item.style.textShadow = '0 0 10px var(--neon-green)';
            } else if (!item.classList.contains('btn')) {
                item.style.color = 'white';
                item.style.textShadow = 'none';
            }
        });
    }, 100));
    
    // Add form input animations
    const formInputs = document.querySelectorAll('.form-input, .form-textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.transform = 'scale(1.02)';
            this.style.borderColor = 'var(--neon-green)';
            this.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.3)';
        });
        
        input.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
            this.style.borderColor = 'var(--border)';
            this.style.boxShadow = 'none';
        });
        
        // Add floating label effect
        input.addEventListener('input', function() {
            const label = this.parentElement.querySelector('label');
            if (this.value) {
                label.style.color = 'var(--neon-green)';
                label.style.textShadow = '0 0 10px var(--neon-green)';
            } else {
                label.style.color = 'white';
                label.style.textShadow = 'none';
            }
        });
    });
    
    // Add particle animation effects
    createFloatingParticles();
    
    // Add smooth scroll to top functionality
    let scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.className = 'scroll-to-top btn btn-primary';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 3rem;
        height: 3rem;
        border-radius: 50%;
        opacity: 0;
        transform: translateY(100px);
        transition: all 0.3s ease;
        z-index: 1000;
        font-size: 1.2rem;
        font-weight: bold;
    `;
    document.body.appendChild(scrollToTopBtn);
    
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', debounce(function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.transform = 'translateY(0)';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.transform = 'translateY(100px)';
        }
    }, 100));
    
    // Add badge hover effects
    const badges = document.querySelectorAll('.badge');
    badges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.boxShadow = '0 0 20px currentColor';
        });
        
        badge.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = this.className.includes('outline') ? 'none' : '0 0 10px rgba(0, 255, 136, 0.2)';
        });
    });
    
    // Add button hover sound effect (visual feedback)
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1.05)';
        });
    });
    
    // Initialize parallax effect for hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        window.addEventListener('scroll', debounce(function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translateY(${rate}px)`;
        }, 10));
    }
    
    // Add dynamic gradient background animation
    let gradientAngle = 0;
    setInterval(function() {
        gradientAngle += 0.5;
        document.body.style.backgroundImage = `
            radial-gradient(circle at ${20 + Math.sin(gradientAngle * 0.01) * 10}% ${80 + Math.cos(gradientAngle * 0.01) * 10}%, rgba(0, 255, 136, 0.1) 0%, transparent 50%),
            radial-gradient(circle at ${80 + Math.sin(gradientAngle * 0.015) * 10}% ${20 + Math.cos(gradientAngle * 0.015) * 10}%, rgba(0, 212, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at ${40 + Math.sin(gradientAngle * 0.02) * 10}% ${40 + Math.cos(gradientAngle * 0.02) * 10}%, rgba(255, 0, 136, 0.05) 0%, transparent 50%)
        `;
    }, 100);
});

// Helper Functions

// Email validation helper function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        padding: 1rem 1.5rem;
        border-radius: var(--radius);
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
        ${type === 'success' ? 'background: rgba(0, 255, 136, 0.2); border: 1px solid var(--neon-green); box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);' : ''}
        ${type === 'error' ? 'background: rgba(255, 0, 136, 0.2); border: 1px solid var(--neon-pink); box-shadow: 0 0 20px rgba(255, 0, 136, 0.3);' : ''}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Create mobile menu
function createMobileMenu() {
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu-overlay';
    mobileMenu.innerHTML = `
        <div class="mobile-menu-content neon-card">
            <button class="mobile-menu-close">✕</button>
            <nav class="mobile-nav">
                <button class="mobile-nav-link" data-target="about">About</button>
                <button class="mobile-nav-link" data-target="skills">Skills</button>
                <button class="mobile-nav-link" data-target="experience">Experience</button>
                <button class="mobile-nav-link" data-target="projects">Projects</button>
                <button class="mobile-nav-link" data-target="contact">Contact</button>
            </nav>
        </div>
    `;
    
    mobileMenu.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.8);
        z-index: 100;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(10px);
    `;
    
    const menuContent = mobileMenu.querySelector('.mobile-menu-content');
    menuContent.style.cssText = `
        padding: 2rem;
        max-width: 300px;
        width: 90%;
        position: relative;
        text-align: center;
    `;
    
    const closeBtn = mobileMenu.querySelector('.mobile-menu-close');
    closeBtn.style.cssText = `
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: var(--neon-pink);
        transition: all 0.3s ease;
    `;
    
    closeBtn.addEventListener('mouseenter', function() {
        this.style.color = 'var(--neon-green)';
        this.style.textShadow = '0 0 10px var(--neon-green)';
        this.style.transform = 'scale(1.2)';
    });
    
    closeBtn.addEventListener('mouseleave', function() {
        this.style.color = 'var(--neon-pink)';
        this.style.textShadow = 'none';
        this.style.transform = 'scale(1)';
    });
    
    const mobileNav = mobileMenu.querySelector('.mobile-nav');
    mobileNav.style.cssText = `
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin-top: 2rem;
    `;
    
    const mobileNavLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach((link, index) => {
        link.style.cssText = `
            background: transparent;
            border: 1px solid var(--border);
            color: white;
            font-size: 1.125rem;
            font-weight: 500;
            padding: 0.75rem;
            border-radius: var(--radius);
            cursor: pointer;
            transition: all 0.3s ease;
            opacity: 0;
            transform: translateY(20px);
        `;
        
        // Stagger animation
        setTimeout(() => {
            link.style.opacity = '1';
            link.style.transform = 'translateY(0)';
        }, 100 + index * 100);
        
        link.addEventListener('mouseenter', function() {
            this.style.borderColor = 'var(--neon-green)';
            this.style.color = 'var(--neon-green)';
            this.style.textShadow = '0 0 10px var(--neon-green)';
            this.style.transform = 'scale(1.05)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.borderColor = 'var(--border)';
            this.style.color = 'white';
            this.style.textShadow = 'none';
            this.style.transform = 'scale(1)';
        });
        
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target');
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            
            closeMobileMenu();
        });
    });
    
    closeBtn.addEventListener('click', closeMobileMenu);
    mobileMenu.addEventListener('click', function(e) {
        if (e.target === mobileMenu) {
            closeMobileMenu();
        }
    });
    
    document.body.appendChild(mobileMenu);
    document.body.style.overflow = 'hidden';
    
    function closeMobileMenu() {
        document.body.removeChild(mobileMenu);
        document.body.style.overflow = '';
    }
}

// Create floating particles
function createFloatingParticles() {
    const particleCount = 5;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-bg-particle';
        
        const colors = ['var(--neon-green)', 'var(--neon-blue)', 'var(--neon-pink)', 'var(--neon-orange)', 'var(--neon-purple)'];
        const color = colors[i % colors.length];
        const size = Math.random() * 4 + 2;
        const left = Math.random() * 100;
        const animationDuration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            left: ${left}%;
            top: 100%;
            pointer-events: none;
            z-index: 1;
            opacity: 0.6;
            box-shadow: 0 0 20px ${color};
            animation: floatUp ${animationDuration}s linear infinite;
            animation-delay: ${delay}s;
        `;
        
        document.body.appendChild(particle);
    }
    
    // Add CSS animation for floating particles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotateZ(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.6;
            }
            90% {
                opacity: 0.6;
            }
            100% {
                transform: translateY(-100vh) rotateZ(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close mobile menu with Escape key
    const mobileMenu = document.querySelector('.mobile-menu-overlay');
    if (e.key === 'Escape' && mobileMenu) {
        document.body.removeChild(mobileMenu);
        document.body.style.overflow = '';
    }
    
    // Navigate sections with arrow keys (when focused on nav)
    if (document.activeElement.hasAttribute('data-target')) {
        const navItems = Array.from(document.querySelectorAll('[data-target]'));
        const currentIndex = navItems.indexOf(document.activeElement);
        
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            const nextIndex = (currentIndex + 1) % navItems.length;
            navItems[nextIndex].focus();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const prevIndex = currentIndex === 0 ? navItems.length - 1 : currentIndex - 1;
            navItems[prevIndex].focus();
        } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            document.activeElement.click();
        }
    }
});

// Performance optimization: Reduce animations on low-end devices
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.documentElement.style.setProperty('--animation-duration', '0.1s');
}

// Add loading animation
window.addEventListener('load', function() {
    const loadingOverlay = document.createElement('div');
    loadingOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--background);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: opacity 0.5s ease;
    `;
    
    loadingOverlay.innerHTML = `
        <div style="
            width: 50px;
            height: 50px;
            border: 3px solid var(--border);
            border-top: 3px solid var(--neon-green);
            border-radius: 50%;
            animation: spin 1s linear infinite;
            box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
        "></div>
    `;
    
    document.body.appendChild(loadingOverlay);
    
    setTimeout(() => {
        loadingOverlay.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(loadingOverlay);
        }, 500);
    }, 1000);
});

// Add CSS for spin animation
const spinStyle = document.createElement('style');
spinStyle.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(spinStyle);