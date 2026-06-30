/**
 * LINEAR TACTICS LEAGUE - MAIN JAVASCRIPT
 * Handles animations, interactions, and countdown timer
 */

// ==========================================
// MOBILE MENU TOGGLE
// ==========================================

/**
 * Initialize mobile menu functionality
 * Toggles nav menu visibility on hamburger click
 */
function initializeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!hamburger) return;
    
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// ==========================================
// COUNTDOWN TIMER
// ==========================================

/**
 * Calculate next Wednesday at 12:00 PM Central Time
 * @returns {Date} Next tournament date
 */
function getNextTournamentDate() {
    const now = new Date();
    
    // Create a date object for current date in Central Time
    const centralDate = new Date(now.toLocaleString('en-US', { timeZone: 'America/Chicago' }));
    
    // Calculate next Wednesday
    const currentDay = centralDate.getDay();
    let daysUntilWednesday = (3 - currentDay + 7) % 7;
    
    // If today is Wednesday and it's before 12 PM, use today
    if (daysUntilWednesday === 0) {
        const centralHour = centralDate.getHours();
        if (centralHour >= 12) {
            // If already past noon, next tournament is next Wednesday
            daysUntilWednesday = 7;
        }
    } else if (daysUntilWednesday === 0) {
        daysUntilWednesday = 7;
    }
    
    // Calculate next tournament date
    const nextTournament = new Date(centralDate);
    nextTournament.setDate(nextTournament.getDate() + daysUntilWednesday);
    nextTournament.setHours(12, 0, 0, 0);
    
    return nextTournament;
}

/**
 * Update countdown timer display
 * Updates every second to show time until next tournament
 */
function updateCountdown() {
    const targetDate = getNextTournamentDate();
    
    const interval = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance < 0) {
            // Tournament has started, recalculate
            clearInterval(interval);
            updateCountdown();
            return;
        }
        
        // Calculate time units
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update DOM
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        
        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }, 1000);
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

/**
 * Intersection Observer for fade-in animations
 * Triggers animations when elements enter viewport
 */
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });
}

// ==========================================
// INTERACTIVE TIC TAC TOE BOARD
// ==========================================

/**
 * Add interactivity to hero board cells
 * Random animations on hover
 */
function initializeBoardInteraction() {
    const cells = document.querySelectorAll('.board-cell');
    
    cells.forEach(cell => {
        cell.addEventListener('mouseenter', () => {
            cell.style.transform = `scale(1.1) rotate(${Math.random() * 10 - 5}deg)`;
        });
        
        cell.addEventListener('mouseleave', () => {
            cell.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// ==========================================
// SMOOTH SCROLL BEHAVIOR
// ==========================================

/**
 * Enhance smooth scrolling for nav links
 * Already handled by CSS, but adding JS for older browsers
 */
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==========================================
// LEADERBOARD ANIMATIONS
// ==========================================

/**
 * Animate leaderboard rows with staggered effect
 * Numbers count up from 0 to final value
 */
function initializeLeaderboardAnimation() {
    const leaderboardRows = document.querySelectorAll('.leaderboard-row');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const pointsCell = entry.target.querySelector('.points');
                const finalValue = parseInt(pointsCell.textContent.replace(/,/g, ''));
                
                if (!isNaN(finalValue)) {
                    animateNumberCount(pointsCell, finalValue);
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    leaderboardRows.forEach(row => observer.observe(row));
}

/**
 * Animate a number from 0 to target value
 * @param {HTMLElement} element - Element to update
 * @param {number} finalValue - Target value
 * @param {number} duration - Animation duration in ms
 */
function animateNumberCount(element, finalValue, duration = 1000) {
    let currentValue = 0;
    const startTime = Date.now();
    
    const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        currentValue = Math.floor(finalValue * progress);
        element.textContent = currentValue.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            element.textContent = finalValue.toLocaleString();
        }
    };
    
    animate();
}

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================

/**
 * Add scroll effect to navbar
 * Change styling when scrolled
 */
function initializeNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 50) {
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.5)';
            navbar.style.backdropFilter = 'blur(15px)';
        } else {
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
    }, { passive: true });
}

// ==========================================
// PARALLAX EFFECT
// ==========================================

/**
 * Add parallax scrolling effect to hero section
 * Creates depth effect as user scrolls
 */
function initializeParallax() {
    const heroSection = document.querySelector('.hero');
    const boardGlow = document.querySelector('.board-glow');
    
    if (!heroSection || !boardGlow) return;
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const heroBottom = heroSection.offsetHeight;
        
        if (scrollY < heroBottom) {
            boardGlow.style.transform = `translateY(${scrollY * 0.3}px)`;
        }
    }, { passive: true });
}

// ==========================================
// RIPPLE EFFECT
// ==========================================

/**
 * Add ripple effect to all buttons
 * Creates material-design ripple on click
 */
function initializeRippleEffect() {
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mousedown', function (e) {
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            const ripple = document.createElement('span');
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================

/**
 * Defer non-critical animations for slower devices
 * Improves initial page load performance
 */
function optimizePerformance() {
    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--transition-normal', '0.01s');
        document.documentElement.style.setProperty('--transition-slow', '0.01s');
    }
}

// ==========================================
// FAQ INTERACTIONS
// ==========================================

/**
 * Add toggle functionality to FAQ items
 * Smooth expand/collapse on click
 */
function initializeFAQInteractions() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach((item, index) => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (!question || !answer) return;
        
        question.addEventListener('click', () => {
            // Close all other items
            faqItems.forEach((otherItem, otherIndex) => {
                if (otherIndex !== index) {
                    const otherQuestion = otherItem.querySelector('.faq-question');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    if (otherQuestion && otherAnswer) {
                        otherQuestion.classList.remove('active');
                        otherAnswer.style.display = 'none';
                    }
                }
            });
            
            // Toggle current item
            question.classList.toggle('active');
            answer.style.display = answer.style.display === 'none' ? 'block' : 'none';
        });
    });
}

// ==========================================
// RESPONSIVE MOBILE OPTIMIZATIONS
// ==========================================

/**
 * Optimize for mobile devices
 * Adjust animations and interactions for touch screens
 */
function optimizeForMobile() {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    
    if (isMobile) {
        // Disable hover effects on touch devices
        document.addEventListener('touchstart', function () {
            document.body.classList.add('touch-device');
        }, { once: true });
        
        // Reduce animation intensity on mobile
        document.querySelectorAll('[style*="animation"]').forEach(el => {
            el.style.animationDuration = '0.3s';
        });
    }
}

// ==========================================
// PAGE VISIBILITY
// ==========================================

/**
 * Pause/resume animations when page is hidden
 * Saves resources when tab is not active
 */
function handlePageVisibility() {
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            console.log('Page hidden - pausing animations');
            document.body.style.animationPlayState = 'paused';
        } else {
            console.log('Page visible - resuming animations');
            document.body.style.animationPlayState = 'running';
        }
    });
}

// ==========================================
// CSS STYLES FOR RIPPLE EFFECT
// ==========================================

/**
 * Add ripple effect CSS to page
 * Handles the visual ripple animation
 */
function initializeRippleStyles() {
    if (!document.getElementById('ripple-styles')) {
        const rippleStyles = document.createElement('style');
        rippleStyles.id = 'ripple-styles';
        rippleStyles.textContent = `
            .btn {
                position: relative;
                overflow: hidden;
            }
            
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
                pointer-events: none;
            }
            
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(rippleStyles);
    }
}

// ==========================================
// ERROR HANDLING
// ==========================================

/**
 * Global error handler for production
 * Logs errors without breaking functionality
 */
window.addEventListener('error', (event) => {
    console.error('An error occurred:', event.error);
    // In production, send to error tracking service
});

// ==========================================
// UTILITIES
// ==========================================

/**
 * Utility function to debounce event handlers
 * Improves performance during scroll events
 * @param {Function} func - Function to debounce
 * @param {number} wait - Delay in milliseconds
 * @returns {Function} Debounced function
 */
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

/**
 * Utility function to throttle event handlers
 * Ensures consistent execution rate
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ==========================================
// INITIALIZATION
// ==========================================

/**
 * Initialize all features when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎮 Initializing Linear Tactics League website...');
    
    // Initialize ripple styles
    initializeRippleStyles();
    
    // Core functionality
    initializeMobileMenu();
    updateCountdown();
    initializeSmoothScroll();
    
    // Animations and interactions
    initializeScrollAnimations();
    initializeBoardInteraction();
    initializeLeaderboardAnimation();
    initializeNavbarScroll();
    initializeParallax();
    initializeRippleEffect();
    initializeFAQInteractions();
    
    // Performance optimizations
    optimizePerformance();
    optimizeForMobile();
    handlePageVisibility();
    
    console.log('✅ Linear Tactics League website ready!');
});

// ==========================================
// EXPORT FOR TESTING (if needed)
// ==========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeMobileMenu,
        getNextTournamentDate,
        updateCountdown,
        initializeScrollAnimations,
        initializeBoardInteraction,
        initializeSmoothScroll,
        initializeLeaderboardAnimation,
        animateNumberCount,
        initializeNavbarScroll,
        initializeParallax,
        initializeRippleEffect,
        optimizePerformance,
        initializeFAQInteractions,
        optimizeForMobile,
        debounce,
        throttle
    };
}
