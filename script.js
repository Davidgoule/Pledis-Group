(function () {
  'use strict';

  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const poleCards = document.querySelectorAll('.pole-card');

  // Header scroll effect
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile navigation
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive pole cards (tap on mobile, hover on desktop)
  poleCards.forEach((card) => {
    card.addEventListener('click', () => {
      const isActive = card.classList.contains('active');
      poleCards.forEach((c) => c.classList.remove('active'));
      if (!isActive) card.classList.add('active');
    });
  });

  // Scroll reveal animation
  const revealElements = document.querySelectorAll(
    '.manifeste-grid, .section-header, .pole-card, .unique-step, .synergy-item, .cta-inner'
  );

  revealElements.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    observer.observe(el);
  });

  // Hero video fallback when no video file is present
  const heroVideo = document.querySelector('.hero-video');
  if (heroVideo) {
    heroVideo.addEventListener('error', () => {
      heroVideo.style.display = 'none';
      const wrap = heroVideo.closest('.hero-video-wrap');
      if (wrap) {
        wrap.style.background =
          'linear-gradient(135deg, #0a1a12 0%, #152820 40%, #1a3025 70%, #0f1814 100%)';
      }
    });
  }
})();
