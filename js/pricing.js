/* ============================================================
   Blackwood & Blade — pricing page
   Monthly / annual billing toggle for the membership plans.
   ============================================================ */

(function () {
  'use strict';

  var PLANS = {
    'walk-in': { monthly: '$0', annual: '$0', note: 'Free forever' },
    'the-regular': { monthly: '$39', annual: '$390', note: 'Per month, billed monthly' },
    'the-insider': { monthly: '$79', annual: '$790', note: 'Per month, billed monthly' },
    'the-legacy': { monthly: '$149', annual: '$1,490', note: 'Per month, billed monthly' }
  };

  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-billing]'));
  var priceEls = function () {
    var out = {};
    document.querySelectorAll('[data-plan]').forEach(function (el) {
      out[el.getAttribute('data-plan')] = el;
    });
    return out;
  }();
  var noteEl = document.getElementById('billingNote');

  function render(period) {
    buttons.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-billing') === period);
    });
    Object.keys(PLANS).forEach(function (key) {
      var el = priceEls[key];
      if (el) el.textContent = PLANS[key][period];
    });
    if (noteEl) {
      noteEl.textContent = period === 'annual'
        ? 'Annual billing — two months free, cancel anytime.'
        : 'Flexible monthly billing — change or cancel whenever you like.';
    }
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      render(b.getAttribute('data-billing'));
    });
  });

  render('monthly');
})();
