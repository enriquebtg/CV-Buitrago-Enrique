/**
 * Navigation — Smooth scroll, Navbar active state, and scroll-to-top
 * Handles: CTA buttons, navbar highlight via IntersectionObserver, mobile menu
 */

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initNavbarHighlight();
    initNavbarHide();
    initMobileMenu();
    initScrollToTop();
});

/** Smooth scroll for all anchor links */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (!targetElement) return;

            const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
            const targetPosition = targetElement.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            closeMobileMenu();
        });
    });
}

/** Navbar active link highlight based on current section in viewport */
function initNavbarHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar__link');

    if (sections.length === 0 || navLinks.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const activeId = entry.target.id;

            navLinks.forEach(link => {
                link.classList.remove('navbar__link--active');
                const linkHref = link.getAttribute('href');
                if (linkHref === `#${activeId}`) {
                    link.classList.add('navbar__link--active');
                }
            });
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));
}

/** Hide/show navbar on scroll direction */
function initNavbarHide() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (ticking) return;

        ticking = true;
        requestAnimationFrame(() => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > 100 && currentScrollY > lastScrollY) {
                navbar.classList.add('navbar--hidden');
            } else {
                navbar.classList.remove('navbar--hidden');
            }

            lastScrollY = currentScrollY;
            ticking = false;
        });
    });
}

/** Mobile menu toggle */
function initMobileMenu() {
    const toggle = document.querySelector('.navbar__toggle');
    const links = document.querySelector('.navbar__links');

    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        links.classList.toggle('open');
        document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
    });
}

function closeMobileMenu() {
    const toggle = document.querySelector('.navbar__toggle');
    const links = document.querySelector('.navbar__links');

    if (toggle && links) {
        toggle.classList.remove('active');
        links.classList.remove('open');
        document.body.style.overflow = '';
    }
}

/** Scroll to top button */
function initScrollToTop() {
    const btn = document.querySelector('.scroll-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
