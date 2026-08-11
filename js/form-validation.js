/* ============================================================
   Blackwood & Blade — form validation
   Client-side validation + acknowledgement messages for:
   - Contact form (pages/contact.html)
   - Newsletter signup (blog, blog-details, pricing)
   - Coming-soon notify form
   - Booking form (index.html)
   All behaviour is UI-only; no backend required.
   ============================================================ */

(function () {
  'use strict';

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var PHONE_RE = /^[+()\-.\s\d]{7,20}$/;

  function setError(field, message) {
    var errorEl = field.parentElement.querySelector('.form-error');
    if (errorEl) {
      errorEl.textContent = message || '';
      errorEl.classList.add('visible');
    }
    field.classList.add('invalid');
  }

  function clearError(field) {
    var errorEl = field.parentElement.querySelector('.form-error');
    if (errorEl) errorEl.classList.remove('visible');
    field.classList.remove('invalid');
  }

  function clearFormErrors(form) {
    form.querySelectorAll('.form-error').forEach(function (el) { el.classList.remove('visible'); });
    form.querySelectorAll('.invalid').forEach(function (el) { el.classList.remove('invalid'); });
  }

  function validateField(field) {
    var value = String(field.value || '').trim();
    var isRequired = field.required || field.hasAttribute('data-required');
    var label = (field.name || 'field').replace(/[_-]/g, ' ');

    if (isRequired && !value) {
      setError(field, label + ' is required');
      return false;
    }

    if (value) {
      if (field.type === 'email' && !EMAIL_RE.test(value)) {
        setError(field, 'Enter a valid email address');
        return false;
      }
      if (field.type === 'tel' && !PHONE_RE.test(value)) {
        setError(field, 'Enter a valid phone number');
        return false;
      }
    }

    clearError(field);
    return true;
  }

  function showSuccess(el) {
    if (!el) return;
    el.classList.remove('hidden');
  }

  function handleForm(form) {
    if (!form) return;
    var success = document.getElementById(form.getAttribute('data-success')) || null;
    var errorBanner = document.getElementById(form.getAttribute('data-error')) || null;
    var fields = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea'))
      .filter(function (f) { return f.type !== 'checkbox' && f.type !== 'hidden'; });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearFormErrors(form);
      if (errorBanner) errorBanner.classList.add('hidden');

      var valid = fields.map(validateField).every(Boolean);
      if (!valid) {
        if (errorBanner) errorBanner.classList.remove('hidden');
        var firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      form.reset();
      if (success) {
        showSuccess(success);
        if (window.innerWidth < 768) {
          success.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var contact = document.getElementById('contactForm');
    if (contact) handleForm(contact);

    var booking = document.getElementById('bookingForm');
    if (booking) handleForm(booking);

    document.querySelectorAll('.newsletter-form').forEach(handleForm);
    document.querySelectorAll('.notify-form').forEach(handleForm);
  });
})();
