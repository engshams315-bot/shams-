document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animation - Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                // Optional: stop observing once animated
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .zoom-in');
    animatedElements.forEach(el => observer.observe(el));

    // Navbar & Back to top scroll effect
    const nav = document.querySelector('nav');
    const backToTop = document.getElementById('back-to-top');

    const handleScroll = () => {
        const scrollPos = window.scrollY || document.documentElement.scrollTop;

        // Navbar visibility
        if (scrollPos > 50) {
            nav.classList.add('scrolled', 'backdrop-blur-md');
        } else {
            nav.classList.remove('scrolled', 'backdrop-blur-md');
        }

        // Back to top button visibility
        if (backToTop) {
            if (scrollPos > 400) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }
    };

    window.addEventListener('scroll', handleScroll);

    // Initial check on load
    handleScroll();

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuClose = document.getElementById('mobile-menu-close');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        mobileMenuClose.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    // Parallax Effect for Hero
    const heroImage = document.querySelector('.hero-video');
    if (heroImage) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            heroImage.style.transform = `translateY(${scrolled * 0.4}px)`;
        });
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // If it's just "#", scroll to top
            if (href === '#') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }

            // For other IDs
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Page Transitions (Simple fade out/in effect)
    window.addEventListener('beforeunload', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
    });

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle ? themeToggle.querySelector('i') : null;

    if (themeToggle && icon) {
        // Check for saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            body.setAttribute('data-theme', 'light');
            icon.classList.replace('fa-moon', 'fa-sun');
        }

        themeToggle.addEventListener('click', () => {
            if (body.hasAttribute('data-theme')) {
                body.removeAttribute('data-theme');
                icon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('theme', 'dark');
            } else {
                body.setAttribute('data-theme', 'light');
                icon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // Contact Form Validation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const fields = [
                { id: 'first-name', name: 'First name' },
                { id: 'last-name', name: 'Last name' },
                { id: 'email', name: 'Email', type: 'email' },
                { id: 'destination', name: 'Destination' },
                { id: 'message', name: 'Message' }
            ];

            fields.forEach(field => {
                const input = document.getElementById(field.id);
                const errorSpan = input.nextElementSibling;
                const value = input.value.trim();

                let fieldValid = true;
                if (!value) {
                    fieldValid = false;
                } else if (field.type === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        fieldValid = false;
                    }
                }

                if (!fieldValid) {
                    input.classList.add('border-red-500');
                    if (errorSpan && errorSpan.classList.contains('error-msg')) {
                        errorSpan.classList.remove('hidden');
                    }
                    isValid = false;
                } else {
                    input.classList.remove('border-red-500');
                    if (errorSpan && errorSpan.classList.contains('error-msg')) {
                        errorSpan.classList.add('hidden');
                    }
                }
            });

            if (isValid) {
                // Show success popup alert
                const successPopup = document.getElementById('custom-success-alert');
                if (successPopup) {
                    successPopup.classList.add('show');
                    contactForm.reset();
                    
                    // Hide success popup after 4 seconds
                    setTimeout(() => {
                        successPopup.classList.remove('show');
                    }, 4000);
                }
            }
        });

        // Real-time validation on input
        contactForm.querySelectorAll('input, textarea, select').forEach(input => {
            input.addEventListener('input', () => {
                input.classList.remove('border-red-500');
                const errorSpan = input.nextElementSibling;
                if (errorSpan && errorSpan.classList.contains('error-msg')) {
                    errorSpan.classList.add('hidden');
                }
            });
        });
    }
});
