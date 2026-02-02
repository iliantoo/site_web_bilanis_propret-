document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Pinned Scroll Text Animation
    const pinnedSection = document.querySelector('.pinned-scroll-section');
    const scrollText = document.querySelector('.scroll-text');

    if (pinnedSection && scrollText) {
        window.addEventListener('scroll', () => {
            const sectionTop = pinnedSection.getBoundingClientRect().top;
            const sectionHeight = pinnedSection.offsetHeight;
            const windowHeight = window.innerHeight;
            
            // Calculate how far we are into the section
            // We start animating when the section hits the top of the viewport (sticky starts)
            // We end when the bottom of the section hits the bottom of the viewport (sticky ends)
            
            let progress = -sectionTop / (sectionHeight - windowHeight);
            
            // Clamp progress between 0 and 1
            progress = Math.max(0, Math.min(1, progress));
            
            // Calculate translation
            // Move from 100vw (right) to -100% (left)
            const moveAmount = window.innerWidth + scrollText.offsetWidth;
            const currentX = window.innerWidth - (moveAmount * progress);
            
            scrollText.style.transform = `translateX(${currentX}px)`;
        });
    }

    // 2. Theme Toggle (Removed as per request for light theme only)
    /* 
    const themeToggle = document.getElementById('theme-toggle');
    ...
    */
    
    // Ensure light theme is default if any old preference exists
    document.body.removeAttribute('data-theme');

    // 3. Scroll Animation (Fade Up)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in-up class to elements you want to animate
    document.querySelectorAll('.service-item, .about-content, .contact-grid').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(el);
    });
    
    // Modify observer callback slightly to trigger the styles
    const revealElements = (entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }
    
    const scrollObserver = new IntersectionObserver(revealElements, {
        root: null,
        threshold: 0.15
    });
    
    document.querySelectorAll('.service-row, .about-content > *, .contact-grid').forEach(el => {
        scrollObserver.observe(el);
    });

    // 4. Number Counter Animation
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    const countObserver = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting && !hasCounted) {
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000; // ms
                const increment = target / (duration / 16);
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if(current < target) {
                        counter.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCounter();
            });
            hasCounted = true;
        }
    });
    
    const statsSection = document.querySelector('.stats-grid');
    if(statsSection) countObserver.observe(statsSection);

    // 5. Creative Services Hover Effect
    const serviceRows = document.querySelectorAll('.service-row');
    const serviceImages = document.querySelectorAll('.s-img');

    if (serviceRows.length > 0 && serviceImages.length > 0) {
        serviceRows.forEach(row => {
            row.addEventListener('mouseenter', () => {
                const targetId = row.getAttribute('data-target');
                
                // Remove active class from all images
                serviceImages.forEach(img => img.classList.remove('active'));
                
                // Add active class to target image
                const targetImage = document.getElementById(targetId);
                if (targetImage) {
                    targetImage.classList.add('active');
                }
            });
        });
    }

    // 6. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileCloseBtn = document.getElementById('mobile-close-btn');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    // Open mobile menu
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileNav.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
        });
    }

    // Close mobile menu
    const closeMobileMenu = () => {
        mobileNav.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    };

    if (mobileCloseBtn) {
        mobileCloseBtn.addEventListener('click', closeMobileMenu);
    }

    // Close menu when clicking on a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close menu when clicking outside
    if (mobileNav) {
        mobileNav.addEventListener('click', (e) => {
            if (e.target === mobileNav) {
                closeMobileMenu();
            }
        });
    }
});