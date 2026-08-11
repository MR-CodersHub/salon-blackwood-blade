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

  /* Reflect the active theme/direction on the toggle buttons */
  function paint() {
    var t = current();
    var d = currentDir();
    var sun = document.querySelector('#themeToggle .ico-sun');
    var moon = document.querySelector('#themeToggle .ico-moon');
    if (sun) sun.classList.toggle('hidden', t !== 'light');
    if (moon) moon.classList.toggle('hidden', t !== 'dark');
    var label = document.getElementById('rtlLabel');
    if (label) label.textContent = d === 'ltr' ? 'RTL' : 'LTR';
    var btn = document.getElementById('rtlToggle');
    if (btn) btn.setAttribute('aria-pressed', d === 'rtl');
  }

  /* Apply the stored preference, or detect the system preference */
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

  /* Wire up the toggle buttons (they are injected by navbar.js) */
  function attach() {
    var themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(current() === 'light' ? 'dark' : 'light');
      });
    }

    var rtlBtn = document.getElementById('rtlToggle');
    if (rtlBtn) {
      rtlBtn.addEventListener('click', function () {
        applyDir(currentDir() === 'rtl' ? 'ltr' : 'rtl');
      });
    }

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
