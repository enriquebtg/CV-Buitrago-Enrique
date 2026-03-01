/**
 * Animations — Scroll-triggered reveal animations and progress meters
 * Uses IntersectionObserver for performance. Respects prefers-reduced-motion.
 */

document.addEventListener('DOMContentLoaded', () => {
    if (prefersReducedMotion()) return;

    initScrollReveal();
    initProgressRings();
    initSkillBars();
    initParticles();
});

/** Check user's motion preference */
function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Scroll-triggered reveal animations */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    if (revealElements.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
        });
    };

    const observer = new IntersectionObserver(revealCallback, observerOptions);
    revealElements.forEach(el => observer.observe(el));
}

/** Animate circular progress rings when visible */
function initProgressRings() {
    const rings = document.querySelectorAll('.progress-ring__fill');

    if (rings.length === 0) return;

    const observerOptions = {
        threshold: 0.5
    };

    const ringCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const circle = entry.target;
            const targetOffset = circle.getAttribute('data-target-offset');

            if (targetOffset) {
                circle.style.strokeDashoffset = targetOffset;
            }

            observer.unobserve(entry.target);
        });
    };

    const observer = new IntersectionObserver(ringCallback, observerOptions);
    rings.forEach(ring => observer.observe(ring));
}

/** Animate skill bars when visible */
function initSkillBars() {
    const bars = document.querySelectorAll('.skill-bar__fill');

    if (bars.length === 0) return;

    const observerOptions = {
        threshold: 0.5
    };

    const barCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const bar = entry.target;
            const targetWidth = bar.getAttribute('data-width');

            if (targetWidth) {
                bar.style.width = targetWidth;
            }

            observer.unobserve(entry.target);
        });
    };

    const observer = new IntersectionObserver(barCallback, observerOptions);
    bars.forEach(bar => observer.observe(bar));
}

/** Generate floating particles for the Why Engineering section */
function initParticles() {
    const container = document.querySelector('.why__particles');
    if (!container) return;

    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('why__particle');
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        particle.style.animationDuration = `${6 + Math.random() * 6}s`;
        particle.style.width = `${2 + Math.random() * 3}px`;
        particle.style.height = particle.style.width;
        container.appendChild(particle);
    }
}
