/* ============================================================
   Blackwood & Blade — shared navbar
   Injects the identical navigation into every public page and
   wires up scroll blur + mobile menu behaviour.
   ============================================================ */

(function () {
  'use strict';

  /* Compute the relative path prefix for assets/links.
     Pages live one folder deeper than index.html, so they need
     a leading ../ */
  var path = window.location.pathname;
  var isSubPage = /\/pages\//.test(path) || /\/pages$/.test(path) || /\/pages\/$/.test(path);
  var base = isSubPage ? '../' : '';

  var currentFile = (path.split('/').pop() || 'index.html').replace(/\.html$/, '');

  var links = [
    { label: 'Home',      href: base + 'index.html',                id: 'home' },
    { label: 'Home 2',    href: base + 'pages/home-2.html',         id: 'home-2' },
    { label: 'About',     href: base + 'pages/about.html',          id: 'about' },
    { label: 'Services',  href: base + 'pages/services.html',       id: 'services' },
    { label: 'Blog',      href: base + 'pages/blog.html',           id: 'blog' },
    { label: 'Contact',   href: base + 'pages/contact.html',        id: 'contact' }
  ];

  function linkClass(id) {
    return currentFile === id
      ? 'nav-link active'
      : 'nav-link';
  }

  var toggles =
    '<div class="flex items-center gap-2 xl:gap-3 h-9 shrink-0">' +
      '<button type="button" class="theme-toggle w-9 h-9 inline-flex items-center justify-center border border-smoke rounded-full text-bone/80 hover:border-gold hover:text-gold transition shrink-0" aria-label="Toggle dark / light theme">' +
        '<svg class="ico-sun hidden" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>' +
        '<svg class="ico-moon hidden" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
      '</button>' +
      '<button type="button" class="rtl-toggle h-9 px-2.5 xl:px-3 inline-flex items-center gap-1.5 xl:gap-2 border border-smoke rounded-full text-bone/80 text-[11px] xl:text-xs uppercase tracking-[0.14em] xl:tracking-[0.18em] hover:border-gold hover:text-gold transition shrink-0 whitespace-nowrap" aria-pressed="false" aria-label="Toggle RTL layout">' +
      '<span class="rtl-label">RTL</span>' +
      '</button>' +
    '</div>';

  var navHtml =
    '<header id="nav" class="fixed top-0 inset-x-0 z-50 transition-all duration-300">' +
      '<nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-4 lg:py-5 flex items-center justify-between gap-3 xl:gap-6">' +
        '<a href="' + base + 'index.html#top" class="font-display text-lg lg:text-xl xl:text-2xl tracking-wide xl:tracking-wider text-bone inline-flex items-center gap-2.5 xl:gap-3 h-9 leading-none whitespace-nowrap shrink-0">' +
          '<img src="' + base + 'assets/logo.png" alt="Blackwood & Blade Logo" class="h-8 lg:h-8.5 xl:h-9 w-auto object-contain shrink-0" />' +
          '<span>Blackwood <span class="text-gold">&amp;</span> Blade</span>' +
        '</a>' +
        '<ul class="hidden lg:flex items-center gap-3.5 xl:gap-7 text-xs xl:text-sm uppercase tracking-[0.1em] xl:tracking-[0.18em] text-bone/80 h-9 shrink-0 whitespace-nowrap">' +
          links.map(function (l) {
            return '<li class="h-full flex items-center"><a href="' + l.href + '" class="' + linkClass(l.id) + ' inline-flex items-center h-full whitespace-nowrap hover:text-gold transition">' + l.label + '</a></li>';
          }).join('') +
        '</ul>' +
        '<div class="hidden lg:flex items-center gap-2.5 xl:gap-4 h-9 shrink-0">' +
          toggles +
          '<a href="' + base + 'pages/booking.html" class="nav-book-btn">Book a Seat</a>' +
        '</div>' +
        '<button id="menuToggle" class="lg:hidden text-bone w-9 h-9 inline-flex items-center justify-center shrink-0" aria-label="Open menu">' +
          '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 6h18M3 12h18M3 18h18"/></svg>' +
        '</button>' +
      '</nav>' +
      '<div id="mobileMenu" class="lg:hidden hidden bg-coal border-t border-smoke">' +
        '<ul class="flex flex-col px-6 py-6 gap-4 text-sm uppercase tracking-[0.18em]">' +
          links.map(function (l) {
            return '<li><a href="' + l.href + '" class="' + linkClass(l.id) + ' block hover:text-gold">' + l.label + '</a></li>';
          }).join('') +
          '<li class="pt-3 border-t border-smoke">' + toggles + '</li>' +
          '<li class="pt-4 border-t border-smoke">' +
            '<a href="' + base + 'pages/booking.html" class="nav-book-btn w-full">Book a Seat</a>' +
          '</li>' +
        '</ul>' +
      '</div>' +
    '</header>';

  var rootEl = document.getElementById('navbar-root');
  if (rootEl) rootEl.innerHTML = navHtml;

  /* ---------- Nav: blur on scroll & hero contrast detection ---------- */
  var nav = document.getElementById('nav');
  var hasDarkHero = !!document.querySelector('.hero, .page-hero');

  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
      nav.classList.remove('on-dark-hero');
    } else {
      nav.classList.remove('scrolled');
      if (hasDarkHero) {
        nav.classList.add('on-dark-hero');
      } else {
        nav.classList.remove('on-dark-hero');
      }
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu toggle ---------- */
  var toggle = document.getElementById('menuToggle');
  var menu = document.getElementById('mobileMenu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      menu.classList.toggle('hidden');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.add('hidden'); });
    });
  }

  /* ---------- Theme / RTL buttons ---------- */
  if (window.BWBTheme) window.BWBTheme.attach();
})();
