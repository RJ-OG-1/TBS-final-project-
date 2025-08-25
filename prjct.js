// Tunis Business School - Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all interactive features
    initBackToTop();
    initSmoothScrolling();
    initNavbarEffects();
    initScrollAnimations();
    initCarouselEnhancements();
    initInteractiveCards();
    initSearchFunctionality();
    initMobileMenu();
    initParallaxEffects();
    
    console.log('🎓 TBS Website - Interactive features loaded successfully!');
});

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navbar Effects
function initNavbarEffects() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove background on scroll
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
        
        // Hide/show navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Add hover effect to navbar brand
    const navbarBrand = document.querySelector('.navbar-brand');
    if (navbarBrand) {
        navbarBrand.addEventListener('mouseenter', () => {
            const logo = navbarBrand.querySelector('.navbar-logo');
            if (logo) logo.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        navbarBrand.addEventListener('mouseleave', () => {
            const logo = navbarBrand.querySelector('.navbar-logo');
            if (logo) logo.style.transform = 'scale(1) rotate(0deg)';
        });
    }
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add staggered animation for cards
                if (entry.target.classList.contains('program-card') || 
                    entry.target.classList.contains('club-card')) {
                    const delay = entry.target.dataset.aosDelay || 0;
                    setTimeout(() => {
                        entry.target.style.animation = 'fadeInUp 0.8s ease-out';
                    }, delay);
                }
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Enhanced Carousel Features
function initCarouselEnhancements() {
    const carousel = document.getElementById('heroCarousel');
    if (!carousel) return;
    
    // Add progress bar to carousel
    const progressBar = document.createElement('div');
    progressBar.className = 'carousel-progress';
    progressBar.style.cssText = `
        position: absolute;
        bottom: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, #3498db, #e74c3c);
        width: 0%;
        transition: width 0.1s linear;
        z-index: 10;
    `;
    carousel.appendChild(progressBar);
    
    // Update progress bar
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += 0.1;
        if (progress > 100) progress = 0;
        progressBar.style.width = progress + '%';
    }, 50);
    
    // Pause progress on hover
    carousel.addEventListener('mouseenter', () => clearInterval(progressInterval));
    carousel.addEventListener('mouseleave', () => {
        progressInterval = setInterval(() => {
            progress += 0.1;
            if (progress > 100) progress = 0;
            progressBar.style.width = progress + '%';
        }, 50);
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            const prevBtn = carousel.querySelector('.carousel-control-prev');
            if (prevBtn) prevBtn.click();
        } else if (e.key === 'ArrowRight') {
            const nextBtn = carousel.querySelector('.carousel-control-next');
            if (nextBtn) nextBtn.click();
        }
    });
}

// Interactive Cards
function initInteractiveCards() {
    const cards = document.querySelectorAll('.program-card, .club-card');
    
    cards.forEach(card => {
        // Add click effect
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
        
        // Add tilt effect on mouse move
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        // Reset transform on mouse leave
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
        
        // Add ripple effect on click
        card.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            ripple.className = 'ripple';
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(52, 152, 219, 0.3);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
                z-index: 1;
            `;
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add ripple animation to CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Search Functionality
function initSearchFunctionality() {
    const searchForm = document.querySelector('form[role="search"]');
    const searchInput = searchForm?.querySelector('input[type="search"]');
    
    if (searchForm && searchInput) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = searchInput.value.trim();
            
            if (query) {
                // Simulate search functionality
                showSearchResults(query);
            }
        });
        
        // Add search suggestions
        searchInput.addEventListener('input', function() {
            const query = this.value.trim();
            if (query.length > 2) {
                showSearchSuggestions(query);
            } else {
                hideSearchSuggestions();
            }
        });
    }
}

function showSearchResults(query) {
    // Create a modal with search results
    const modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const content = document.createElement('div');
    content.className = 'search-content';
    content.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 12px;
        max-width: 600px;
        width: 90%;
        text-align: center;
        transform: translateY(-50px);
        transition: transform 0.3s ease;
    `;
    
    content.innerHTML = `
        <h3>Search Results for "${query}"</h3>
        <p>This is a demonstration of search functionality. In a real implementation, this would show actual search results.</p>
        <button class="btn btn-primary" onclick="this.closest('.search-modal').remove()">Close</button>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    // Animate in
    setTimeout(() => {
        modal.style.opacity = '1';
        content.style.transform = 'translateY(0)';
    }, 10);
}

function showSearchSuggestions(query) {
    // Implementation for search suggestions
    console.log('Showing suggestions for:', query);
}

function hideSearchSuggestions() {
    // Implementation for hiding search suggestions
    console.log('Hiding suggestions');
}

// Mobile Menu Enhancements
function initMobileMenu() {
    const mobileToggle = document.querySelector('.navbar-toggler');
    const offcanvas = document.querySelector('.offcanvas');
    
    if (mobileToggle && offcanvas) {
        // Add slide animation
        offcanvas.addEventListener('show.bs.offcanvas', function() {
            this.style.transform = 'translateX(100%)';
            setTimeout(() => {
                this.style.transform = 'translateX(0)';
            }, 10);
        });
        
        // Add close animation
        offcanvas.addEventListener('hide.bs.offcanvas', function() {
            this.style.transform = 'translateX(100%)';
        });
    }
}

// Parallax Effects
function initParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.carousel-item img');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Add loading animation
function addLoadingAnimation() {
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #2c3e50, #3498db);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;
    
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-logo">
                <img src="https://tunis-business-school.tn/media/logo_hu3d8e5f27ad81de36e24c8e7a513aea7c_89571_300x300_fit_lanczos_3.png" alt="TBS Logo" style="width: 80px; height: 80px; border-radius: 50%;">
            </div>
            <div class="loader-text">
                <h3 style="color: white; margin-top: 1rem;">Tunis Business School</h3>
                <div class="loader-spinner"></div>
            </div>
        </div>
    `;
    
    document.body.appendChild(loader);
    
    // Add spinner animation
    const spinnerStyle = document.createElement('style');
    spinnerStyle.textContent = `
        .loader-spinner {
            width: 40px;
            height: 40px;
            border: 4px solid rgba(255, 255, 255, 0.3);
            border-top: 4px solid white;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 1rem auto;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(spinnerStyle);
    
    // Remove loader after page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 500);
        }, 1000);
    });
}

// Add loading animation on page load
addLoadingAnimation();

// Add some fun interactive elements
function addEasterEggs() {
    // Konami code easter egg
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.keyCode);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            showEasterEgg();
            konamiCode = [];
        }
    });
}

function showEasterEgg() {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #e74c3c, #f39c12);
        color: white;
        padding: 1rem 2rem;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.5s ease;
    `;
    
    notification.innerHTML = `
        <h4>🎉 Easter Egg Found!</h4>
        <p>You discovered the secret Konami code! 🎮</p>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 500);
    }, 5000);
}

// Initialize easter eggs
addEasterEggs();

// Performance optimization
function optimizePerformance() {
    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            // Handle scroll-based animations
        }, 16); // ~60fps
    });
}

// Initialize performance optimizations
optimizePerformance();

