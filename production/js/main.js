/**
 * 皇驾贡酒 - 公共 JavaScript
 */

(function() {
  'use strict';

  // ========================================
  // Header Scroll Effect
  // ========================================
  const header = document.getElementById('siteHeader');
  if (header) {
    const syncHeader = () => header.classList.toggle('scrolled', window.scrollY > 20);
    window.addEventListener('scroll', syncHeader, { passive: true });
    syncHeader();
  }

  // ========================================
  // Mobile Menu Toggle
  // ========================================
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
      document.querySelector('main')?.setAttribute('inert', isOpen ? '' : '');
      document.querySelector('.hj-site-header')?.setAttribute('inert', isOpen ? '' : '');
      if (isOpen && mobileNav.querySelectorAll('a').length > 0) {
        mobileNav.querySelector('a').focus();
      }
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        document.querySelector('main')?.removeAttribute('inert');
        document.querySelector('.hj-site-header')?.removeAttribute('inert');
        menuToggle.focus();
      });
    });
  }

  // ========================================
  // Smooth Scroll for Anchor Links
  // ========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = header ? header.offsetHeight + 20 : 100;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ========================================
  // Scroll Reveal Animation
  // ========================================
  const revealElements = document.querySelectorAll('.reveal, [data-animate]');
  if (revealElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => observer.observe(el));
  }

  // ========================================
  // Active Nav Link based on current page
  // ========================================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.hj-desktop-nav a, .hj-mobile-nav a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

})();
