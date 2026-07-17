/**
 * VICO ARQ GROUP - Main JavaScript
 * Handles: Navbar scroll states, Mobile Menu Drawer, Scroll Reveal Animations (IntersectionObserver), and Accordion enhancements.
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    initMobileDrawer();
    initScrollReveal();
    initSmoothScroll();
    initAccordionBehavior();
});

/**
 * 1. Navbar Sticky & Scrolled State
 */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
            navbar.classList.remove('py-4');
            navbar.classList.add('py-3');
        } else {
            navbar.classList.remove('navbar-scrolled');
            navbar.classList.remove('py-3');
            navbar.classList.add('py-4');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial scroll state
}

/**
 * 2. Mobile Drawer Menu Logic
 */
function initMobileDrawer() {
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-drawer-btn');
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('drawer-overlay');
    const drawerLinks = drawer ? drawer.querySelectorAll('a') : [];

    if (!menuBtn || !drawer || !overlay) return;

    const openDrawer = () => {
        drawer.classList.remove('translate-x-full');
        drawer.classList.add('translate-x-0');
        overlay.classList.remove('opacity-0', 'pointer-events-none');
        overlay.classList.add('opacity-100', 'pointer-events-auto');
        document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
        drawer.classList.remove('translate-x-0');
        drawer.classList.add('translate-x-full');
        overlay.classList.remove('opacity-100', 'pointer-events-auto');
        overlay.classList.add('opacity-0', 'pointer-events-none');
        document.body.style.overflow = '';
    };

    menuBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    overlay.addEventListener('click', closeDrawer);

    // Close drawer when clicking any navigation link
    drawerLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeDrawer();
        });
    });

    // Close drawer on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !drawer.classList.contains('translate-x-full')) {
            closeDrawer();
        }
    });
}

/**
 * 3. Scroll Reveal Animations with IntersectionObserver
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    if (revealElements.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.12
    };

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, parseInt(delay, 10));
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(revealCallback, observerOptions);
    revealElements.forEach(el => observer.observe(el));
}

/**
 * 4. Smooth Scroll with Navbar Offset Compensation
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId) return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navbarHeight = document.getElementById('navbar') ? document.getElementById('navbar').offsetHeight : 80;
                const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - navbarHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * 5. FAQ Accordion Enhancements
 */
function initAccordionBehavior() {
    const detailsElements = document.querySelectorAll('#faq details');
    detailsElements.forEach(detail => {
        const summary = detail.querySelector('summary');
        if (!summary) return;

        summary.addEventListener('click', (e) => {
            // Optional: close other open accordions when one is opened
            detailsElements.forEach(otherDetail => {
                if (otherDetail !== detail && otherDetail.hasAttribute('open')) {
                    otherDetail.removeAttribute('open');
                }
            });
        });
    });
}
