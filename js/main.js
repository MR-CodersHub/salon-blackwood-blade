/* ============================================================
   Blackwood & Blade — shared page behaviour
   Scroll reveal + accordions (used on every public page).
   Nav, mobile menu, theme and forms are handled by their own
   files (navbar.js, theme.js, form-validation.js).
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Accordions (delegated so dynamic content works) ---------- */
  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('.accordion-trigger');
    if (!trigger) return;

    var item = trigger.closest('.accordion-item');
    if (!item) return;

    var panel = item.querySelector('.accordion-panel');
    var isOpen = item.classList.contains('open');

    if (isOpen) {
      item.classList.remove('open');
      if (panel) panel.classList.add('hidden');
      trigger.setAttribute('aria-expanded', 'false');
    } else {
      item.classList.add('open');
      if (panel) panel.classList.remove('hidden');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
})();
