/* ============================================================
   Blackwood & Blade — theme engine
   - Dark / Light mode with automatic system-preference detection
   - RTL / LTR layout toggle
   - Preferences are persisted in localStorage
   ============================================================ */

(function () {
  'use strict';

  var KEY = 'bwb-theme';
  var DIRKEY = 'bwb-dir';
  var root = document.documentElement;

  function current() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function currentDir() {
    return root.getAttribute('dir') === 'rtl' ? 'rtl' : 'ltr';
  }

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* private mode */ }
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    store(KEY, theme);
    paint();
  }

  function applyDir(dir) {
    root.setAttribute('dir', dir);
    store(DIRKEY, dir);
    paint();
  }

  /* Reflect the active theme/direction on all toggle buttons */
  function paint() {
    var t = current();
    var d = currentDir();

    var themeBtns = document.querySelectorAll('.theme-toggle, #themeToggle');
    themeBtns.forEach(function (btn) {
      var sun = btn.querySelector('.ico-sun');
      var moon = btn.querySelector('.ico-moon');
      if (sun) sun.classList.toggle('hidden', t !== 'light');
      if (moon) moon.classList.toggle('hidden', t !== 'dark');
    });

    var rtlBtns = document.querySelectorAll('.rtl-toggle, #rtlToggle');
    rtlBtns.forEach(function (btn) {
      btn.setAttribute('aria-pressed', d === 'rtl');
      var label = btn.querySelector('.rtl-label, #rtlLabel');
      if (label) label.textContent = d === 'ltr' ? 'RTL' : 'LTR';
    });
  }

  /* Apply stored preference or detect system preference */
  function init() {
    var stored = null;
    try { stored = localStorage.getItem(KEY); } catch (e) { /* ignore */ }

    var theme = stored;
    if (theme !== 'dark' && theme !== 'light') {
      theme = (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches)
        ? 'light'
        : 'dark';
    }
    root.setAttribute('data-theme', theme);

    var dirStored = null;
    try { dirStored = localStorage.getItem(DIRKEY); } catch (e) { /* ignore */ }
    root.setAttribute('dir', dirStored === 'rtl' ? 'rtl' : 'ltr');

    paint();
  }

  /* Wire up all toggle buttons (injected by navbar.js) */
  function attach() {
    var themeBtns = document.querySelectorAll('.theme-toggle, #themeToggle');
    themeBtns.forEach(function (btn) {
      btn.onclick = function () {
        applyTheme(current() === 'light' ? 'dark' : 'light');
      };
    });

    var rtlBtns = document.querySelectorAll('.rtl-toggle, #rtlToggle');
    rtlBtns.forEach(function (btn) {
      btn.onclick = function () {
        applyDir(currentDir() === 'rtl' ? 'ltr' : 'rtl');
      };
    });

    paint();
  }

  window.BWBTheme = {
    init: init,
    attach: attach,
    applyTheme: applyTheme,
    applyDir: applyDir,
    current: current,
    currentDir: currentDir
  };

  init();
})();
