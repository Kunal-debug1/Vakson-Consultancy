/**
 * Template Name: Sailor — Vakson Consultancy Services
 * Updated: Jul 2026
 */

(function() {
  "use strict";

  const body = document.body;
  const stickyHeader = document.querySelector('#header:is(.scroll-up-sticky, .sticky-top, .fixed-top)');
  const scrollTop = document.querySelector('.scroll-top');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let previouslyScrolled;

  function updateScrollControls() {
    const scrolled = window.scrollY > 100;
    if (scrolled === previouslyScrolled) return;
    previouslyScrolled = scrolled;
    if (stickyHeader) body.classList.toggle('scrolled', scrolled);
    scrollTop?.classList.toggle('active', scrolled);
  }

  document.addEventListener('scroll', updateScrollControls, { passive: true });
  window.addEventListener('pageshow', updateScrollControls);
  updateScrollControls();
  scrollTop?.addEventListener('click', event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  });

  const nav = document.querySelector('#navmenu');
  const menuButton = nav?.querySelector('.mobile-nav-toggle');
  const desktop = window.matchMedia('(min-width: 1200px)');

  if (menuButton) {
    const label = menuButton.querySelector('.visually-hidden');
    const firstLink = nav.querySelector('a');

    function setMenuOpen(open) {
      body.classList.toggle('mobile-nav-active', open);
      menuButton.classList.toggle('bi-list', !open);
      menuButton.classList.toggle('bi-x', open);
      menuButton.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Close navigation' : 'Open navigation';
    }

    menuButton.addEventListener('click', () => {
      const open = !body.classList.contains('mobile-nav-active');
      setMenuOpen(open);
      if (open) firstLink?.focus();
    });

    nav.addEventListener('click', event => {
      if (!body.classList.contains('mobile-nav-active')) return;
      const link = event.target.closest('a');
      if (event.target.closest('.toggle-dropdown') && link) {
        event.preventDefault();
        const expanded = link.nextElementSibling.classList.toggle('dropdown-active');
        link.classList.toggle('submenu-open', expanded);
      } else if (link || event.target === nav) {
        setMenuOpen(false);
        if (!link) menuButton.focus();
      }
    });

    nav.addEventListener('keydown', event => {
      if (!body.classList.contains('mobile-nav-active')) return;
      const link = event.target.closest('.dropdown > a');
      if (link && event.key === 'ArrowDown') {
        event.preventDefault();
        link.classList.add('submenu-open');
        link.nextElementSibling.classList.add('dropdown-active');
        link.nextElementSibling.querySelector('a')?.focus();
      }
      if (event.key === 'Tab') {
        if (event.shiftKey && event.target === firstLink) {
          event.preventDefault();
          menuButton.focus();
        } else if (!event.shiftKey && event.target === menuButton) {
          event.preventDefault();
          firstLink?.focus();
        }
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && body.classList.contains('mobile-nav-active')) {
        setMenuOpen(false);
        menuButton.focus();
      }
    });

    desktop.addEventListener('change', () => {
      if (desktop.matches) setMenuOpen(false);
    });
  }

  /**
   * Animation on scroll — AOS
   */
  function aosInit() {
    if (typeof AOS !== 'undefined' && !reducedMotion.matches) {
      AOS.init({
        duration: 600,
        easing: 'ease-in-out',
        once: true,
        mirror: false
      });
      document.documentElement.classList.add('aos-enabled');
    }
  }
  aosInit();

  /**
   * Initiate Pure Counter
   */
  if (typeof PureCounter !== 'undefined') {
    new PureCounter();
  }

  /**
   * Animate the skills items on reveal
   */
  if (typeof Waypoint !== 'undefined') {
    let skillsAnimation = document.querySelectorAll('.skills-animation');
    skillsAnimation.forEach((item) => {
      new Waypoint({
        element: item,
        offset: '80%',
        handler: function() {
          let progress = item.querySelectorAll('.progress .progress-bar');
          progress.forEach(el => {
            el.style.width = el.getAttribute('aria-valuenow') + '%';
          });
        }
      });
    });
  }

})();
