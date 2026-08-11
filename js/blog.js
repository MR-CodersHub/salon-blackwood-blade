/* ============================================================
   Blackwood & Blade — blog listing page
   Client-side search + category filtering, rendered from the
   shared blog dataset.
   ============================================================ */

(function () {
  'use strict';

  var posts = window.BWBPOSTS || [];
  var grid = document.getElementById('blogGrid');
  var searchInput = document.getElementById('blogSearch');
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-cat]'));
  var countEl = document.getElementById('resultCount');
  var emptyEl = document.getElementById('emptyState');

  var state = { q: '', cat: 'All' };

  function card(p) {
    var imgUrl = (p.image && p.image.indexOf('http') === 0 && p.image.indexOf('w=') === -1)
      ? (p.image.indexOf('?') !== -1 ? p.image + '&w=800' : p.image + '?w=800')
      : p.image;

    return (
      '<article class="card group flex flex-col reveal">' +
        '<a href="blog-details.html?id=' + p.id + '" class="block overflow-hidden aspect-[16/10]">' +
          '<img src="' + imgUrl + '" alt="' + p.title.replace(/"/g, '&quot;') + '" class="w-full h-full object-cover grayscale-[35%] brightness-[0.85] group-hover:grayscale-0 group-hover:brightness-100 transition duration-500 group-hover:scale-[1.05]" loading="lazy" />' +
        '</a>' +
        '<div class="p-7 flex flex-col grow">' +
          '<div class="flex items-center justify-between gap-3 mb-4">' +
            '<span class="text-gold text-[10px] uppercase tracking-[0.25em]">' + p.category + '</span>' +
            '<span class="text-bone/40 text-[10px] uppercase tracking-[0.2em]">' + p.readTime + '</span>' +
          '</div>' +
          '<h3 class="font-display text-xl leading-snug mb-3">' +
            '<a href="blog-details.html?id=' + p.id + '" class="hover:text-gold transition">' + p.title + '</a>' +
          '</h3>' +
          '<p class="text-bone/60 text-sm leading-relaxed grow">' + p.excerpt + '</p>' +
          '<div class="flex items-center justify-between mt-6 pt-5 border-t border-smoke">' +
            '<span class="text-xs text-bone/50">' + p.author + ' · ' + p.date + '</span>' +
            '<a href="blog-details.html?id=' + p.id + '" class="text-xs uppercase tracking-[0.2em] text-bone/70 group-hover:text-gold">Read →</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function matches(p) {
    var hay = (p.title + ' ' + p.excerpt + ' ' + p.category + ' ' + p.tags.join(' ')).toLowerCase();
    return hay.indexOf(state.q) !== -1 && (state.cat === 'All' || p.category === state.cat);
  }

  function render() {
    var filtered = posts.filter(matches);
    if (grid) {
      grid.innerHTML = filtered.length ? filtered.map(card).join('') : '';
    }
    if (countEl) {
      countEl.textContent = filtered.length + (filtered.length === 1 ? ' article' : ' articles');
    }
    if (emptyEl) {
      emptyEl.classList.toggle('hidden', filtered.length > 0);
    }
    /* trigger reveal on the freshly rendered cards */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      grid.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
    } else {
      grid.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      state.q = searchInput.value.trim().toLowerCase();
      render();
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      state.cat = chip.getAttribute('data-cat');
      render();
    });
  });

  var clearBtn = document.getElementById('clearFilters');
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      if (searchInput) searchInput.value = '';
      state.q = '';
      state.cat = 'All';
      chips.forEach(function (c) { c.classList.toggle('active', c.getAttribute('data-cat') === 'All'); });
      render();
    });
  }

  render();
})();
