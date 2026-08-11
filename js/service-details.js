/* ============================================================
   Blackwood & Blade — service details page
   Reads ?id= from the URL, loads the matching service from the
   shared dataset and renders the full page content dynamically.
   ============================================================ */

(function () {
  'use strict';

  var services = window.BWBSERVICES || [];
  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');
  var service = services.filter(function (s) { return s.id === id; })[0];

  var header = document.getElementById('serviceHeader');
  var body = document.getElementById('serviceBody');

  function heroHtml(s) {
    return (
      '<div class="max-w-7xl mx-auto px-6 lg:px-10">' +
        '<a href="services.html" class="inline-block text-xs uppercase tracking-[0.25em] text-bone/50 hover:text-gold transition mb-8">&larr; All Services</a>' +
        '<div class="grid lg:grid-cols-2 gap-10 items-center">' +
          '<div>' +
            '<p class="text-gold text-sm uppercase tracking-[0.4em] mb-5">' + s.category + ' · ' + s.duration + '</p>' +
            '<h1 class="font-display text-4xl md:text-6xl leading-[1.05]">' + s.name + '</h1>' +
            '<p class="mt-5 text-lg text-bone/70">' + s.tagline + '</p>' +
            '<div class="mt-8 flex flex-col sm:flex-row gap-4">' +
              '<a href="contact.html" class="btn btn-gold">Book This Service</a>' +
              '<a href="pricing.html" class="btn btn-outline">View Memberships</a>' +
            '</div>' +
          '</div>' +
          '<div class="relative">' +
            '<img src="' + s.image + '" alt="' + s.name + '" class="w-full aspect-[4/3] object-cover border border-smoke" loading="lazy" />' +
            '<div class="absolute -bottom-5 left-6 bg-coal border border-gold px-6 py-4">' +
              '<p class="text-[10px] uppercase tracking-[0.25em] text-bone/50">From</p>' +
              '<p class="font-display text-3xl text-gold">$' + s.price + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function bodyHtml(s) {
    var related = services
      .filter(function (x) { return x.id !== s.id && x.category === s.category; })
      .concat(services.filter(function (x) { return x.id !== s.id && x.category !== s.category; }))
      .slice(0, 3);

    var relatedCards = related.map(function (x) {
      return (
        '<a href="service-details.html?id=' + x.id + '" class="card group p-7 flex flex-col reveal">' +
          '<div class="text-gold mb-5">' +
            '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">' + x.icon + '</svg>' +
          '</div>' +
          '<h3 class="font-display text-xl mb-2 group-hover:text-gold transition">' + x.name + '</h3>' +
          '<p class="text-bone/60 text-sm leading-relaxed mb-5 grow">' + x.summary + '</p>' +
          '<div class="flex items-center justify-between pt-5 border-t border-smoke">' +
            '<span class="font-display text-xl text-gold">$' + x.price + '</span>' +
            '<span class="text-xs uppercase tracking-[0.2em] text-bone/70 group-hover:text-gold">View →</span>' +
          '</div>' +
        '</a>'
      );
    }).join('');

    var tierRows = s.tiers.map(function (t) {
      return (
        '<div class="price-row py-3">' +
          '<dt>' + t.label + ' <span class="text-bone/40 text-xs ml-2">' + t.note + '</span></dt>' +
          '<dd>' + t.price + '</dd>' +
        '</div>'
      );
    }).join('');

    var faqItems = s.faqs.map(function (f) {
      return (
        '<div class="accordion-item">' +
          '<button type="button" class="accordion-trigger" aria-expanded="false">' +
            '<span>' + f.q + '</span>' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 5v14M5 12h14"/></svg>' +
          '</button>' +
          '<div class="accordion-panel hidden">' + f.a + '</div>' +
        '</div>'
      );
    }).join('');

    var features = s.features.map(function (f) {
      return (
        '<li class="flex items-start gap-3">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-gold shrink-0 mt-1"><path d="M20 6L9 17l-5-5"/></svg>' +
          '<span class="text-bone/75 text-sm leading-relaxed">' + f + '</span>' +
        '</li>'
      );
    }).join('');

    var includes = s.includes.map(function (i) {
      return '<li class="text-bone/70 text-sm leading-relaxed">' + i + '</li>';
    }).join('');

    return (
      '<div class="space-y-20">' +

        '<section class="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12">' +
          '<div>' +
            '<p class="text-gold text-sm uppercase tracking-[0.4em] mb-4">The Overview</p>' +
            '<h2 class="font-display text-4xl mb-6">What to expect</h2>' +
            s.overview.map(function (p) {
              return '<p class="text-bone/70 leading-relaxed mb-5">' + p + '</p>';
            }).join('') +
          '</div>' +
          '<div class="card p-8 self-start">' +
            '<h3 class="font-display text-2xl mb-6 pb-4 border-b border-smoke">What is included</h3>' +
            '<ul class="space-y-3">' + includes + '</ul>' +
          '</div>' +
        '</section>' +

        '<section class="bg-coal py-20">' +
          '<div class="max-w-7xl mx-auto px-6 lg:px-10">' +
            '<div class="text-center mb-14">' +
              '<p class="text-gold text-sm uppercase tracking-[0.4em] mb-4">Why Clients Choose It</p>' +
              '<h2 class="font-display text-4xl md:text-5xl">Every detail, covered</h2>' +
            '</div>' +
            '<ul class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">' + features + '</ul>' +
          '</div>' +
        '</section>' +

        '<section class="max-w-5xl mx-auto px-6 lg:px-10">' +
          '<div class="text-center mb-12">' +
            '<p class="text-gold text-sm uppercase tracking-[0.4em] mb-4">Pricing Tiers</p>' +
            '<h2 class="font-display text-4xl md:text-5xl">Ways to book</h2>' +
          '</div>' +
          '<div class="bg-coal border border-smoke p-8 md:p-12">' + tierRows + '</div>' +
          '<p class="text-center text-bone/50 text-xs uppercase tracking-[0.25em] mt-8">First-time clients get $20 off with code FIRSTBLADE</p>' +
        '</section>' +

        '<section class="max-w-3xl mx-auto px-6 lg:px-10">' +
          '<div class="text-center mb-12">' +
            '<p class="text-gold text-sm uppercase tracking-[0.4em] mb-4">Good to Know</p>' +
            '<h2 class="font-display text-4xl md:text-5xl">Common questions</h2>' +
          '</div>' +
          '<div class="space-y-4">' + faqItems + '</div>' +
        '</section>' +

        '<section class="max-w-7xl mx-auto px-6 lg:px-10">' +
          '<div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">' +
            '<div>' +
              '<p class="text-gold text-sm uppercase tracking-[0.4em] mb-4">Keep Exploring</p>' +
              '<h2 class="font-display text-4xl md:text-5xl">You may also like</h2>' +
            '</div>' +
            '<a href="services.html" class="btn btn-outline">All Services</a>' +
          '</div>' +
          '<div class="grid md:grid-cols-3 gap-6">' + relatedCards + '</div>' +
        '</section>' +

        '<section class="bg-coal py-20 text-center">' +
          '<div class="max-w-2xl mx-auto px-6">' +
            '<p class="text-gold text-sm uppercase tracking-[0.4em] mb-4">Ready When You Are</p>' +
            '<h2 class="font-display text-4xl md:text-5xl mb-6">Walk in or book a chair.</h2>' +
            '<p class="text-bone/60 mb-8 max-w-md mx-auto">Walk-ins welcome while chairs are open. To lock in your slot, send us a quick message.</p>' +
            '<a href="contact.html" class="btn btn-gold">Book an Appointment</a>' +
          '</div>' +
        '</section>' +
      '</div>'
    );
  }

  if (!service) {
    header.innerHTML =
      '<div class="max-w-3xl mx-auto px-6 text-center py-16">' +
        '<p class="text-gold text-sm uppercase tracking-[0.4em] mb-4">Service not found</p>' +
        '<h1 class="font-display text-4xl md:text-6xl">That service is off the menu.</h1>' +
        '<p class="text-bone/60 mt-6 max-w-md mx-auto">It may have been renamed or retired. Browse the full list instead.</p>' +
        '<a href="services.html" class="btn btn-gold mt-10">View All Services</a>' +
      '</div>';
    return;
  }

  if (header) header.innerHTML = heroHtml(service);
  if (body) body.innerHTML = bodyHtml(service);

  var reveals = document.querySelectorAll('.reveal');
  var io = 'IntersectionObserver' in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 })
    : null;
  reveals.forEach(function (el) {
    if (io) io.observe(el);
    else el.classList.add('is-visible');
  });
})();
