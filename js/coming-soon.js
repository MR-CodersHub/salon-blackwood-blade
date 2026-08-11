/* ============================================================
   Blackwood & Blade — coming soon page
   Live countdown to launch + notify form is handled by
   form-validation.js.
   ============================================================ */

(function () {
  'use strict';

  var dayEl = document.getElementById('cdDays');
  var hourEl = document.getElementById('cdHours');
  var minEl = document.getElementById('cdMins');
  var secEl = document.getElementById('cdSecs');

  /* Launch 45 days from first visit (always in the future) */
  var launch = new Date(Date.now() + 45 * 24 * 60 * 60 * 1000);

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function tick() {
    var diff = Math.max(0, launch.getTime() - Date.now());
    var d = Math.floor(diff / 86400000);
    var h = Math.floor((diff % 86400000) / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    var s = Math.floor((diff % 60000) / 1000);

    if (dayEl) dayEl.textContent = pad(d);
    if (hourEl) hourEl.textContent = pad(h);
    if (minEl) minEl.textContent = pad(m);
    if (secEl) secEl.textContent = pad(s);
  }

  tick();
  setInterval(tick, 1000);
})();
