/* ============================================
   Animations.js — Scroll Reveal (IntersectionObserver)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Make all elements visible immediately
    document.querySelectorAll('[data-animate]').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  // --- Scroll Reveal with IntersectionObserver ---
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements with data-animate attribute
  document.querySelectorAll('[data-animate]').forEach(el => {
    revealObserver.observe(el);
  });

  // --- Stagger animation delay for children ---
  document.querySelectorAll('[data-animate-stagger]').forEach(parent => {
    const children = parent.querySelectorAll('[data-animate]');
    children.forEach((child, index) => {
      child.style.transitionDelay = `${index * 0.15}s`;
    });
  });
});
