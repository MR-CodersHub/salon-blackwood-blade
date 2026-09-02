/* ============================================================
   Blackwood & Blade — blog article page
   Reads ?id= from the URL, loads the matching article from the
   shared dataset and renders the full page content dynamically.
   ============================================================ */

(function () {
  'use strict';

  var posts = window.BWBPOSTS || [];
  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');
  var post = posts.filter(function (p) { return p.id === id; })[0];

  var header = document.getElementById('articleHeader');
  var body = document.getElementById('articleBody');

  function blockHtml(b) {
    if (b.type === 'p') {
      return '<p class="text-bone/70 leading-[1.9] text-[15px] mb-6">' + b.text + '</p>';
    }
    if (b.type === 'h2') {
      return '<h2 class="font-display text-2xl md:text-3xl mt-10 mb-4">' + b.text + '</h2>';
    }
    if (b.type === 'list') {
      var items = b.items.map(function (i) {
        return '<li class="text-bone/70 leading-relaxed">' + i + '</li>';
      }).join('');
      return '<ul class="list-dots space-y-2.5 mb-6 mt-4">' + items + '</ul>';
    }
    if (b.type === 'quote') {
      return (
        '<blockquote class="border-l-2 border-gold pl-6 my-8 font-display text-xl md:text-2xl text-gold leading-snug">' +
          b.text +
        '</blockquote>'
      );
    }
    if (b.type === 'img') {
      return (
        '<figure class="my-8">' +
          '<img src="' + b.src + '&w=1000" alt="' + b.alt + '" class="w-full object-cover aspect-[16/9]" loading="lazy" />' +
          (b.caption ? '<figcaption class="text-center text-bone/40 text-xs uppercase tracking-[0.2em] mt-3">' + b.caption + '</figcaption>' : '') +
        '</figure>'
      );
    }
    return '';
  }

  function headerHtml(p) {
    var mainImg = (p.image && p.image.indexOf('http') === 0 && p.image.indexOf('w=') === -1)
      ? (p.image.indexOf('?') !== -1 ? p.image + '&w=1400' : p.image + '?w=1400')
      : p.image;

    return (
      '<div class="max-w-3xl mx-auto text-center flex flex-col items-center justify-center">' +
        '<a href="blog.html" class="inline-block text-xs uppercase tracking-[0.25em] text-bone/50 hover:text-gold transition mb-8">&larr; Back to Journal</a>' +
        '<p class="text-gold text-sm uppercase tracking-[0.4em] mb-5">' + p.category + '</p>' +
        '<h1 class="font-display text-4xl md:text-6xl leading-[1.05] mx-auto">' + p.title + '</h1>' +
        '<div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-8 text-sm text-bone/50">' +
          '<span>By <span class="text-bone/80">' + p.author + '</span></span>' +
          '<span>·</span><span>' + p.date + '</span>' +
          '<span>·</span><span>' + p.readTime + '</span>' +
        '</div>' +
        '<img src="' + mainImg + '" alt="' + p.title.replace(/"/g, '&quot;') + '" class="w-full object-cover aspect-[21/10] mt-10 border border-smoke" loading="lazy" />' +
      '</div>'
    );
  }

  function sidebarHtml() {
    var recent = posts.slice(0, 3).map(function (p) {
      var thumbImg = (p.image && p.image.indexOf('http') === 0 && p.image.indexOf('w=') === -1)
        ? (p.image.indexOf('?') !== -1 ? p.image + '&w=160' : p.image + '?w=160')
        : p.image;

      return (
        '<li class="group">' +
          '<a href="blog-details.html?id=' + p.id + '" class="flex gap-4 items-start">' +
            '<img src="' + thumbImg + '" alt="" class="w-16 h-16 object-cover grayscale-[35%] group-hover:grayscale-0 transition" loading="lazy" />' +
            '<span class="text-sm text-bone/70 leading-snug hover:text-gold transition group-hover:text-gold">' + p.title + '</span>' +
          '</a>' +
        '</li>'
      );
    }).join('');

    var cats = [];
    posts.forEach(function (p) {
      if (cats.indexOf(p.category) === -1) cats.push(p.category);
    });
    var catLinks = cats.map(function (c) {
      return '<a href="blog.html" class="text-sm text-bone/70 hover:text-gold transition flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-gold"></span>' + c + '</a>';
    }).join('');

    var allTags = [];
    posts.forEach(function (p) {
      p.tags.forEach(function (t) { if (allTags.indexOf(t) === -1) allTags.push(t); });
    });
    var tags = allTags.map(function (t) {
      return '<a href="blog.html" class="tag hover:text-gold hover:border-gold transition">' + t + '</a>';
    }).join('');

    return (
      '<div class="space-y-8 lg:sticky lg:top-28">' +
        '<aside class="sidebar-card">' +
          '<h4>Recent Articles</h4>' +
          '<ul class="space-y-4">' + recent + '</ul>' +
        '</aside>' +
        '<aside class="sidebar-card">' +
          '<h4>Categories</h4>' +
          '<div class="space-y-3">' + catLinks + '</div>' +
        '</aside>' +
        '<aside class="sidebar-card">' +
          '<h4>Tags</h4>' +
          '<div class="flex flex-wrap gap-2">' + tags + '</div>' +
        '</aside>' +
        '<aside class="sidebar-card">' +
          '<h4>The Newsletter</h4>' +
          '<p class="text-sm text-bone/60 leading-relaxed mb-4">One sharp email a month — grooming tips, product notes, and first dibs on openings.</p>' +
          '<form class="newsletter-form space-y-4" data-success="sideNewsSuccess" novalidate>' +
            '<label class="field">' +
              '<span>Email</span>' +
              '<input type="email" name="email" placeholder="you@example.com" required autocomplete="email" />' +
              '<span class="form-error"></span>' +
            '</label>' +
            '<button type="submit" class="btn btn-gold btn-sm w-full">Subscribe</button>' +
          '</form>' +
          '<p id="sideNewsSuccess" class="hidden success-banner mt-4">Thanks — you are on the list. Watch your inbox.</p>' +
        '</aside>' +
      '</div>'
    );
  }

  function bodyHtml(p) {
    var content = p.content.map(blockHtml).join('');

    var idx = posts.indexOf(p);
    var prev = posts[idx + 1] || null;
    var next = posts[idx - 1] || null;
    var navLinks = '';
    if (prev || next) {
      navLinks =
        '<div class="grid md:grid-cols-2 gap-6 mt-14 pt-8 border-t border-smoke">' +
          (prev
            ? '<a href="blog-details.html?id=' + prev.id + '" class="card p-6 group">' +
                '<span class="text-[10px] uppercase tracking-[0.25em] text-gold">Newer</span>' +
                '<span class="block font-display text-lg mt-2 leading-snug group-hover:text-gold transition">' + prev.title + '</span>' +
              '</a>'
            : '<span></span>') +
          (next
            ? '<a href="blog-details.html?id=' + next.id + '" class="card p-6 group text-right">' +
                '<span class="text-[10px] uppercase tracking-[0.25em] text-gold">Older</span>' +
                '<span class="block font-display text-lg mt-2 leading-snug group-hover:text-gold transition">' + next.title + '</span>' +
              '</a>'
            : '<span></span>') +
        '</div>';
    }

    return (
      '<div class="grid lg:grid-cols-[1fr_320px] gap-12">' +
        '<article class="min-w-0">' +
          content +
          '<div class="flex flex-wrap gap-2 mt-8 pt-8 border-t border-smoke">' +
            p.tags.map(function (t) { return '<span class="tag">#' + t + '</span>'; }).join('') +
          '</div>' +
          '<div class="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 p-6 card">' +
            '<div class="w-16 h-16 rounded-full overflow-hidden border border-smoke shrink-0">' +
              '<img src="' + p.image + '&w=120" alt="' + p.author + '" class="w-full h-full object-cover" loading="lazy" />' +
            '</div>' +
            '<div class="grow">' +
              '<p class="text-[10px] uppercase tracking-[0.25em] text-gold">Written by</p>' +
              '<p class="font-display text-xl mt-1">' + p.author + '</p>' +
              '<p class="text-sm text-bone/50">' + p.authorRole + '</p>' +
            '</div>' +
            '<div class="flex gap-3 shrink-0">' +
              '<a href="#" class="w-10 h-10 inline-flex items-center justify-center border border-smoke text-bone/60 hover:border-gold hover:text-gold transition" aria-label="Share">' +
                '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12v8h16v-8M12 3v13M8 7l4-4 4 4"/></svg>' +
              '</a>' +
              '<a href="#" class="w-10 h-10 inline-flex items-center justify-center border border-smoke text-bone/60 hover:border-gold hover:text-gold transition" aria-label="Copy link">' +
                '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 14a5 5 0 0 0 7.1.5l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 10a5 5 0 0 0-7.1-.5l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/></svg>' +
              '</a>' +
            '</div>' +
          '</div>' +
          navLinks +
        '</article>' +
        sidebarHtml() +
      '</div>'
    );
  }

  if (!post) {
    header.innerHTML =
      '<div class="max-w-3xl mx-auto text-center py-16">' +
        '<p class="text-gold text-sm uppercase tracking-[0.4em] mb-4">Article not found</p>' +
        '<h1 class="font-display text-4xl md:text-6xl">We could not find that story.</h1>' +
        '<p class="text-bone/60 mt-6 max-w-md mx-auto">The article may have been moved. Head back to the journal and pick another read.</p>' +
        '<a href="blog.html" class="btn btn-gold mt-10">Back to the Journal</a>' +
      '</div>';
    return;
  }

  if (header) header.innerHTML = headerHtml(post);
  if (body) body.innerHTML = bodyHtml(post);

  /* Reveal the dynamically injected blocks */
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
