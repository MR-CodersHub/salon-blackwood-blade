/* ============================================================
   Blackwood & Blade — shared footer
   Injects the identical footer into every public page.
   ============================================================ */

(function () {
  'use strict';

  var path = window.location.pathname;
  var isSubPage = /\/pages\//.test(path) || /\/pages$/.test(path) || /\/pages\/$/.test(path);
  var base = isSubPage ? '../' : '';

  var year = new Date().getFullYear();

  var explore = [
    { label: 'Home',        href: base + 'index.html' },
    { label: 'Home 2',      href: base + 'pages/home-2.html' },
    { label: 'About',       href: base + 'pages/about.html' },
    { label: 'Services',    href: base + 'pages/services.html' },
    { label: 'Blog',        href: base + 'pages/blog.html' },
    { label: 'Pricing',        href: base + 'pages/pricing.html' },
    { label: 'Contact',     href: base + 'pages/contact.html' }
  ];

  var services = [
    { label: 'Classic Haircut',     href: base + 'pages/service-details.html?id=classic-cut' },
    { label: 'The Signature',       href: base + 'pages/service-details.html?id=signature-cut' },
    { label: 'Royal Hot-Towel Shave', href: base + 'pages/service-details.html?id=royal-shave' },
    { label: 'Beard Trim & Line-Up', href: base + 'pages/service-details.html?id=beard-sculpt' },
    { label: 'The Full Service',    href: base + 'pages/service-details.html?id=full-service' }
  ];
  var html =
    '<footer class="py-16 bg-ink border-t border-smoke">' +
      '<div class="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">' +
        '<div class="md:col-span-3 lg:col-span-1">' +
          '<a href="' + base + 'index.html#top" class="font-display text-2xl text-bone inline-flex items-center gap-3">' +
            '<img src="' + base + 'assets/logo.png" alt="Blackwood & Blade Logo" class="h-9 w-auto object-contain shrink-0" />' +
            '<span>Blackwood <span class="text-gold">&amp;</span> Blade</span>' +
          '</a>' +
          '<p class="text-bone/50 text-sm mt-4 leading-relaxed max-w-md lg:max-w-xs">' +
            'A modern grooming salon for men who notice the details. Precision cuts, classic shaves, and a chair worth sitting in.' +
          '</p>' +
          '<div class="flex gap-5 mt-6 text-bone/60">' +
            '<a href="#" class="hover:text-gold transition" aria-label="Instagram">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5"/></svg>' +
            '</a>' +
            '<a href="#" class="hover:text-gold transition" aria-label="Facebook">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 8h2.5V4.5H14A4.5 4.5 0 0 0 9.5 9v2.5H7V16h2.5v6H14v-6h2.5l.5-4.5H14V9a1 1 0 0 1 1-1z"/></svg>' +
            '</a>' +
            '<a href="#" class="hover:text-gold transition" aria-label="TikTok">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 4v9.5a4 4 0 1 1-4-4"/><path d="M14 4c.3 2.5 2 4.5 4.5 4.7"/></svg>' +
            '</a>' +
            '<a href="#" class="hover:text-gold transition" aria-label="YouTube">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="M10.5 9.5v5l4.5-2.5z"/></svg>' +
            '</a>' +
          '</div>' +
        '</div>' +

        '<div>' +
          '<h4 class="text-xs uppercase tracking-[0.25em] text-gold mb-4">Explore</h4>' +
          '<ul class="space-y-3 text-sm text-bone/70">' +
            explore.map(function (l) { return '<li><a href="' + l.href + '" class="hover:text-gold transition">' + l.label + '</a></li>'; }).join('') +
          '</ul>' +
        '</div>' +

        '<div>' +
          '<h4 class="text-xs uppercase tracking-[0.25em] text-gold mb-4">Services</h4>' +
          '<ul class="space-y-3 text-sm text-bone/70">' +
            services.map(function (l) { return '<li><a href="' + l.href + '" class="hover:text-gold transition">' + l.label + '</a></li>'; }).join('') +
          '</ul>' +
        '</div>' +

        '<div>' +
          '<h4 class="text-xs uppercase tracking-[0.25em] text-gold mb-4">Visit</h4>' +
          '<p class="text-sm text-bone/70 leading-relaxed">' +
            '228 Mercer Street<br />New York, NY 10012<br />(212) 555-0142<br />hello@blackwoodandblade.com' +
          '</p>' +
          '<p class="text-sm text-bone/70 leading-relaxed mt-4">' +
            'Tue – Fri · 10am – 7pm<br />Sat · 9am – 6pm<br />Sun · 11am – 5pm<br />Mon · Closed' +
          '</p>' +
        '</div>' +
      '</div>' +

      '<div class="max-w-7xl mx-auto px-6 lg:px-10 mt-12 pt-8 border-t border-smoke flex flex-col md:flex-row justify-between gap-4 text-xs text-bone/40 uppercase tracking-[0.2em]">' +
        '<span>&copy; ' + year + ' Blackwood &amp; Blade &middot; All rights reserved</span>' +
        '<div class="flex gap-6">' +
          '<a href="' + base + 'pages/Privacy-policy.html" class="hover:text-gold transition">Privacy</a>' +
          '<a href="' + base + 'pages/Terms-of-service.html" class="hover:text-gold transition">Terms</a>' +
          '<a href="' + base + 'pages/FAQ.html" class="hover:text-gold transition">FAQs</a>' +
          
        '</div>' +
      '</div>' +
    '</footer>';

  var rootEl = document.getElementById('footer-root');
  if (rootEl) rootEl.innerHTML = html;
})();
