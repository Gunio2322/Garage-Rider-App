// ===== GARAGE RIDER BLOG - MAIN JAVASCRIPT =====

// ===== DOM ELEMENTS =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const backToTop = document.getElementById('back-to-top');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.querySelector('.contact-form');

// ===== NAVIGATION FUNCTIONALITY =====
function initNavigation() {
    // Handle navbar scroll effect
    function handleScroll() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar?.classList.add('scrolled');
                backToTop?.classList.add('visible');
            } else {
                navbar?.classList.remove('scrolled');
                backToTop?.classList.remove('visible');
            }
        });
    }

    // Handle mobile menu toggle
    function handleMobileMenu() {
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
                
                // Prevent body scroll when menu is open
                document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
            });
        }

        // Close mobile menu when clicking on nav links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu?.classList.remove('active');
                navToggle?.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navbar && !navbar.contains(e.target)) {
                navMenu?.classList.remove('active');
                navToggle?.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Handle smooth scrolling for navigation links
    function handleSmoothScroll() {
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                // If it's an internal link (starting with #), prevent default and scroll
                if (href?.startsWith('#')) {
                    e.preventDefault();
                    
                    const targetSection = document.querySelector(href);
                    
                    if (targetSection) {
                        const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                        
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }
                // For external links (.html files), let the browser handle navigation normally
            });
        });

        // Back to top button
        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }

    // Handle active navigation links
    function handleActiveLinks() {
        const sections = document.querySelectorAll('section[id]');
        
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    if (correspondingLink) {
                        correspondingLink.classList.add('active');
                    }
                }
            });
        });
    }

    // Initialize all navigation functionality
    handleScroll();
    handleMobileMenu();
    handleSmoothScroll();
    handleActiveLinks();
}

// ===== FORM HANDLING =====
function initFormHandler() {
    function handleContactForm() {
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                processForm(e.target);
            });
        }
    }

    function processForm(form) {
        const formData = new FormData(form);
        const formObject = {};
        
        // Convert FormData to object
        formData.forEach((value, key) => {
            formObject[key] = value;
        });

        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Wysyłanie...';
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Success message
            showMessage('Dziękuję za wiadomość! Odezwę się do Ciebie wkrótce.', 'success');
            
            // Reset form
            form.reset();
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }

    function addFormValidation() {
        const inputs = document.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                validateField(input);
            });
            
            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    validateField(input);
                }
            });
        });
    }

    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove existing error styling
        clearFieldError(field);

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'To pole jest wymagane';
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Podaj prawidłowy adres email';
            }
        }

        // Display error if validation failed
        if (!isValid) {
            showFieldError(field, errorMessage);
        }

        return isValid;
    }

    function showFieldError(field, message) {
        field.classList.add('error');
        
        // Create or update error message
        let errorElement = field.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'error-message';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    function clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }

    function showMessage(message, type = 'info') {
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `message message-${type}`;
        messageEl.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="message-close">
                <i class="fas fa-times"></i>
            </button>
        `;

        // Add to page
        document.body.appendChild(messageEl);

        // Show with animation
        setTimeout(() => messageEl.classList.add('show'), 100);

        // Auto remove after 5 seconds
        setTimeout(() => removeMessage(messageEl), 5000);

        // Handle close button
        messageEl.querySelector('.message-close').addEventListener('click', () => {
            removeMessage(messageEl);
        });
    }

    function removeMessage(messageEl) {
        messageEl.classList.remove('show');
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.parentNode.removeChild(messageEl);
            }
        }, 300);
    }

    // Initialize form handling
    handleContactForm();
    addFormValidation();
}

// ===== ANIMATIONS & EFFECTS =====
function initAnimationEffects() {
    // Initialize AOS (Animate On Scroll)
    function initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-in-out-cubic',
                once: true,
                offset: 100,
                delay: 0
            });
        }
    }

    // Add hover effects to cards
    function addHoverEffects() {
        const cards = document.querySelectorAll('.blog-card, .gallery-item');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                addFloatingEffect(e.target);
            });
            
            card.addEventListener('mouseleave', (e) => {
                removeFloatingEffect(e.target);
            });
        });
    }

    function addFloatingEffect(element) {
        element.style.transform = 'translateY(-8px) scale(1.02)';
        element.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
    }

    function removeFloatingEffect(element) {
        element.style.transform = '';
        element.style.boxShadow = '';
    }

    // Add subtle parallax effect to hero section
    function addParallaxEffect() {
        const hero = document.querySelector('.hero');
        
        if (hero) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.3;
                
                if (scrolled < hero.offsetHeight) {
                    hero.style.transform = `translateY(${rate}px)`;
                }
            });
        }
    }

    // Add typing effect to hero title
    function addTypingEffect() {
        const heroTitle = document.querySelector('.hero-title-main');
        
        if (heroTitle) {
            const text = heroTitle.textContent;
            heroTitle.textContent = '';
            heroTitle.style.borderRight = '3px solid var(--candy-apple-red)';
            
            let i = 0;
            const typing = setInterval(() => {
                if (i < text.length) {
                    heroTitle.textContent += text.charAt(i);
                    i++;
                } else {
                    clearInterval(typing);
                    // Remove cursor after typing is complete
                    setTimeout(() => {
                        heroTitle.style.borderRight = 'none';
                    }, 1000);
                }
            }, 100);
        }
    }

    // Initialize all animation effects
    initAOS();
    addHoverEffects();
    addParallaxEffect();
    addTypingEffect();
}

// ===== PERFORMANCE OPTIMIZATIONS =====
function initPerformanceOptimizations() {
    // Lazy load images when they come into viewport
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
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
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src;
                img.classList.remove('lazy');
            });
        }
    }

    // Throttle scroll events for better performance
    function throttleScrollEvents() {
        let ticking = false;
        
        const updateScrollEffects = () => {
            // Update scroll-dependent effects here
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        });
    }

    // Preload critical resources
    function preloadCriticalResources() {
        // Preload critical fonts
        const criticalFonts = [
            'https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap',
            'https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600&display=swap'
        ];

        criticalFonts.forEach(font => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'style';
            link.href = font;
            document.head.appendChild(link);
        });
    }

    // Initialize performance optimizations
    lazyLoadImages();
    throttleScrollEvents();
    preloadCriticalResources();
}

// ===== UTILITY FUNCTIONS =====
const utils = {
    debounce(func, wait, immediate) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func.apply(this, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(this, args);
        };
    },

    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    isMobile() {
        return window.innerWidth <= 768;
    },

    getScrollPercentage() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        return (scrollTop / docHeight) * 100;
    }
};

// ===== APPLICATION INITIALIZATION =====
function initGarageRiderApp() {
    console.log('🏍️ Garage Rider Blog - Initialized');
    
    try {
        // Initialize all components
        initNavigation();
        initFormHandler();
        initAnimationEffects();
        initPerformanceOptimizations();
        initGalleryFilter();
        
        // Add custom event listeners
        addCustomEventListeners();
        
        // Initialize service worker (if available)
        initializeServiceWorker();
        
        console.log('✅ All components initialized successfully');
    } catch (error) {
        console.error('❌ Error initializing app:', error);
    }
}

function addCustomEventListeners() {
    // Handle resize events
    window.addEventListener('resize', utils.debounce(() => {
        handleResize();
    }, 250));

    // Handle visibility change (tab switching)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // Page is hidden - pause animations, etc.
            pauseAnimations();
        } else {
            // Page is visible - resume animations, etc.
            resumeAnimations();
        }
    });

    // Handle online/offline status
    window.addEventListener('online', () => {
        showMessage('Połączenie przywrócone', 'success');
    });

    window.addEventListener('offline', () => {
        showMessage('Brak połączenia z internetem', 'warning');
    });
}

function handleResize() {
    // Recalculate layouts on resize
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

function pauseAnimations() {
    document.body.classList.add('animations-paused');
}

function resumeAnimations() {
    document.body.classList.remove('animations-paused');
}

function showMessage(message, type = 'info') {
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `message message-${type}`;
    messageEl.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button class="message-close">
            <i class="fas fa-times"></i>
        </button>
    `;

    // Add to page
    document.body.appendChild(messageEl);

    // Show with animation
    setTimeout(() => messageEl.classList.add('show'), 100);

    // Auto remove after 5 seconds
    setTimeout(() => removeMessage(messageEl), 5000);

    // Handle close button
    messageEl.querySelector('.message-close').addEventListener('click', () => {
        removeMessage(messageEl);
    });
}

function removeMessage(messageEl) {
    messageEl.classList.remove('show');
    setTimeout(() => {
        if (messageEl.parentNode) {
            messageEl.parentNode.removeChild(messageEl);
        }
    }, 300);
}

function initializeServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(() => console.log('🔧 Service Worker registered'))
            .catch(() => console.log('❌ Service Worker registration failed'));
    }
}

// ===== CSS FOR MESSAGES & ERRORS =====
const additionalCSS = `
    .error {
        border-color: var(--candy-apple-red) !important;
        box-shadow: 0 0 0 3px rgba(210, 0, 31, 0.1) !important;
    }
    
    .error-message {
        display: block;
        color: var(--candy-apple-red);
        font-size: 0.85rem;
        margin-top: 5px;
        font-family: var(--font-heading);
    }
    
    .message {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 15px 20px;
        border-radius: var(--border-radius);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 10000;
        transform: translateX(400px);
        opacity: 0;
        transition: all 0.3s ease;
        max-width: 400px;
        border-left: 4px solid var(--candy-apple-red);
    }
    
    .message.show {
        transform: translateX(0);
        opacity: 1;
    }
    
    .message-success {
        border-left-color: var(--forest-green);
    }
    
    .message-success i {
        color: var(--forest-green);
    }
    
    .message-warning {
        border-left-color: var(--sunset-orange);
    }
    
    .message-warning i {
        color: var(--sunset-orange);
    }
    
    .message-close {
        background: none;
        border: none;
        color: var(--warm-gray);
        cursor: pointer;
        margin-left: auto;
        padding: 5px;
        transition: var(--hover-transition);
    }
    
    .message-close:hover {
        color: var(--charcoal);
    }
    
    .animations-paused * {
        animation-play-state: paused !important;
        transition-duration: 0s !important;
    }
    
    .lazy {
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    .lazy.loaded {
        opacity: 1;
    }
`;

// Inject additional CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalCSS;
document.head.appendChild(styleSheet);

// ===== GALLERY FILTER =====
function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    function handleFiltering() {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Filter gallery items
                galleryItems.forEach(item => {
                    const categories = item.getAttribute('data-category');
                    
                    if (filter === 'all' || (categories && categories.includes(filter))) {
                        item.style.display = 'block';
                        // Re-trigger AOS animation
                        item.classList.add('aos-animate');
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Initialize gallery filter if elements exist
    if (filterButtons.length > 0) {
        handleFiltering();
    }
}

// ===== START THE APPLICATION =====
// Check if DOM is already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGarageRiderApp);
} else {
    initGarageRiderApp();
}
