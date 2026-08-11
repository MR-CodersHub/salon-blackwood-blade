/* ============================================================
   Blackwood & Blade — services listing page
   Renders the service grid from the shared dataset and adds
   category filtering.
   ============================================================ */

(function () {
  'use strict';

  var services = window.BWBSERVICES || [];
  var grid = document.getElementById('servicesGrid');
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-cat]'));
  var countEl = document.getElementById('servicesCount');

  function card(s) {
    var imgUrl = (s.image && s.image.indexOf('http') === 0 && s.image.indexOf('w=') === -1)
      ? (s.image.indexOf('?') !== -1 ? s.image + '&w=800' : s.image + '?w=800')
      : s.image;

    return (
      '<article class="card group flex flex-col reveal">' +
        '<a href="service-details.html?id=' + s.id + '" class="block overflow-hidden aspect-[16/10]">' +
          '<img src="' + imgUrl + '" alt="' + s.name + '" class="w-full h-full object-cover grayscale-[35%] brightness-[0.85] group-hover:grayscale-0 group-hover:brightness-100 transition duration-500 group-hover:scale-[1.05]" loading="lazy" />' +
        '</a>' +
        '<div class="p-7 flex flex-col grow">' +
          '<div class="flex items-center justify-between gap-3 mb-4">' +
            '<span class="text-gold text-[10px] uppercase tracking-[0.25em]">' + s.category + ' · ' + s.duration + '</span>' +
          '</div>' +
          '<h3 class="font-display text-xl mb-2">' +
            '<a href="service-details.html?id=' + s.id + '" class="hover:text-gold transition">' + s.name + '</a>' +
          '</h3>' +
          '<p class="text-bone/60 text-sm leading-relaxed grow">' + s.summary + '</p>' +
          '<div class="flex items-center justify-between pt-5 mt-6 border-t border-smoke">' +
            '<span class="font-display text-xl text-gold">$' + s.price + '</span>' +
            '<a href="service-details.html?id=' + s.id + '" class="text-xs uppercase tracking-[0.2em] text-bone/70 group-hover:text-gold">Details →</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function render(cat) {
    var list = cat === 'All' ? services : services.filter(function (s) { return s.category === cat; });
    if (grid) grid.innerHTML = list.map(card).join('');
    if (countEl) countEl.textContent = list.length + (list.length === 1 ? ' service' : ' services');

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
    grid.querySelectorAll('.reveal').forEach(function (el) {
      if (io) io.observe(el);
      else el.classList.add('is-visible');
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      render(chip.getAttribute('data-cat'));
    });
  });

  render('All');
})();
