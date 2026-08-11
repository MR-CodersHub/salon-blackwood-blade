/* ============================================================
   Blackwood & Blade — Interactive Booking System
   Handles step-by-step appointment reservation, barber selection,
   date & time slot picking, summary calculations, and confirmation.
   ============================================================ */

(function () {
  'use strict';

  var currentStep = 1;
  var totalSteps = 4;

  var bookingData = {
    serviceId: 'signature-cut',
    serviceName: 'The Signature',
    servicePrice: 85,
    serviceDuration: '60 min',
    barberId: 'any',
    barberName: 'Any Available Barber',
    date: getTomorrowDateStr(),
    time: '11:15 AM',
    name: '',
    email: '',
    phone: '',
    notes: ''
  };

  function getTomorrowDateStr() {
    var today = new Date();
    today.setDate(today.getDate() + 1);
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var dd = String(today.getDate()).padStart(2, '0');
    return yyyy + '-' + mm + '-' + dd;
  }

  function init() {
    var dateInput = document.getElementById('bookingDate');
    if (dateInput) {
      dateInput.min = new Date().toISOString().split('T')[0];
      dateInput.value = bookingData.date;
      dateInput.addEventListener('change', function (e) {
        bookingData.date = e.target.value;
        updateSummary();
      });
    }

    // Step navigation buttons
    var nextBtns = document.querySelectorAll('[data-next-step]');
    nextBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (validateStep(currentStep)) {
          goToStep(currentStep + 1);
        }
      });
    });

    var prevBtns = document.querySelectorAll('[data-prev-step]');
    prevBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        goToStep(currentStep - 1);
      });
    });

    // Service Selection
    var serviceCards = document.querySelectorAll('[data-service-id]');
    serviceCards.forEach(function (card) {
      card.addEventListener('click', function () {
        serviceCards.forEach(function (c) { c.classList.remove('active-service', 'border-gold', 'bg-coal'); c.classList.add('border-smoke'); });
        card.classList.add('active-service', 'border-gold', 'bg-coal');
        card.classList.remove('border-smoke');

        bookingData.serviceId = card.getAttribute('data-service-id');
        bookingData.serviceName = card.getAttribute('data-service-name');
        bookingData.servicePrice = parseFloat(card.getAttribute('data-service-price')) || 0;
        bookingData.serviceDuration = card.getAttribute('data-service-duration') || '';

        updateSummary();
      });
    });

    // Barber Selection
    var barberCards = document.querySelectorAll('[data-barber-id]');
    barberCards.forEach(function (card) {
      card.addEventListener('click', function () {
        barberCards.forEach(function (c) { c.classList.remove('active-barber', 'border-gold', 'bg-coal'); c.classList.add('border-smoke'); });
        card.classList.add('active-barber', 'border-gold', 'bg-coal');
        card.classList.remove('border-smoke');

        bookingData.barberId = card.getAttribute('data-barber-id');
        bookingData.barberName = card.getAttribute('data-barber-name');

        updateSummary();
      });
    });

    // Time Slots
    var timeSlots = document.querySelectorAll('[data-time-slot]');
    timeSlots.forEach(function (slot) {
      slot.addEventListener('click', function () {
        timeSlots.forEach(function (s) { s.classList.remove('bg-gold', 'text-ink'); s.classList.add('border-smoke', 'text-bone/80'); });
        slot.classList.add('bg-gold', 'text-ink');
        slot.classList.remove('border-smoke', 'text-bone/80');

        bookingData.time = slot.getAttribute('data-time-slot');
        updateSummary();
      });
    });

    // Form submit
    var form = document.getElementById('bookingWizardForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (validateStep(4)) {
          showConfirmation();
        }
      });
    }

    updateSummary();
  }

  function validateStep(step) {
    if (step === 1) {
      if (!bookingData.serviceId) {
        alert('Please select a service before proceeding.');
        return false;
      }
    }
    if (step === 3) {
      if (!bookingData.date || !bookingData.time) {
        alert('Please select both a date and time slot.');
        return false;
      }
    }
    if (step === 4) {
      var name = document.getElementById('clientName');
      var email = document.getElementById('clientEmail');
      var valid = true;

      if (name && !name.value.trim()) {
        name.classList.add('border-red-500');
        valid = false;
      } else if (name) {
        name.classList.remove('border-red-500');
      }

      if (email && (!email.value.trim() || email.value.indexOf('@') === -1)) {
        email.classList.add('border-red-500');
        valid = false;
      } else if (email) {
        email.classList.remove('border-red-500');
      }

      if (!valid) return false;

      bookingData.name = name ? name.value.trim() : '';
      bookingData.email = email ? email.value.trim() : '';
      var phone = document.getElementById('clientPhone');
      var notes = document.getElementById('clientNotes');
      bookingData.phone = phone ? phone.value.trim() : '';
      bookingData.notes = notes ? notes.value.trim() : '';
    }
    return true;
  }

  function goToStep(step) {
    if (step < 1 || step > totalSteps) return;

    // Hide step containers
    for (var i = 1; i <= totalSteps; i++) {
      var stepEl = document.getElementById('bookingStep' + i);
      if (stepEl) {
        if (i === step) {
          stepEl.classList.remove('hidden');
        } else {
          stepEl.classList.add('hidden');
        }
      }

      var indicator = document.getElementById('stepIndicator' + i);
      if (indicator) {
        if (i === step) {
          indicator.className = 'w-10 h-10 rounded-full border-2 border-gold bg-gold text-ink font-semibold flex items-center justify-center text-sm';
        } else if (i < step) {
          indicator.className = 'w-10 h-10 rounded-full border-2 border-gold bg-coal text-gold font-semibold flex items-center justify-center text-sm';
        } else {
          indicator.className = 'w-10 h-10 rounded-full border-2 border-smoke bg-ink text-bone/40 font-semibold flex items-center justify-center text-sm';
        }
      }
    }

    currentStep = step;
    window.scrollTo({ top: document.getElementById('bookingWizard').offsetTop - 100, behavior: 'smooth' });
  }

  function updateSummary() {
    var serviceNameEls = document.querySelectorAll('.summary-service-name');
    var servicePriceEls = document.querySelectorAll('.summary-service-price');
    var serviceDurationEls = document.querySelectorAll('.summary-service-duration');
    var barberNameEls = document.querySelectorAll('.summary-barber-name');
    var dateTimeEls = document.querySelectorAll('.summary-date-time');

    var formattedDate = bookingData.date;
    try {
      var d = new Date(bookingData.date + 'T00:00:00');
      formattedDate = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    } catch (err) {}

    serviceNameEls.forEach(function (el) { el.textContent = bookingData.serviceName; });
    servicePriceEls.forEach(function (el) { el.textContent = '$' + bookingData.servicePrice; });
    serviceDurationEls.forEach(function (el) { el.textContent = bookingData.serviceDuration; });
    barberNameEls.forEach(function (el) { el.textContent = bookingData.barberName; });
    dateTimeEls.forEach(function (el) { el.textContent = formattedDate + ' at ' + bookingData.time; });
  }

  function showConfirmation() {
    var wizard = document.getElementById('bookingWizard');
    var success = document.getElementById('bookingSuccess');

    if (wizard) wizard.classList.add('hidden');
    if (success) {
      success.classList.remove('hidden');
      var refCode = 'BB-' + Math.floor(100000 + Math.random() * 900000);
      var refEl = document.getElementById('confirmRefCode');
      if (refEl) refEl.textContent = refCode;

      var nameEl = document.getElementById('confirmName');
      if (nameEl) nameEl.textContent = bookingData.name;

      var serviceEl = document.getElementById('confirmService');
      if (serviceEl) serviceEl.textContent = bookingData.serviceName;

      var barberEl = document.getElementById('confirmBarber');
      if (barberEl) barberEl.textContent = bookingData.barberName;

      var dateEl = document.getElementById('confirmDate');
      if (dateEl) dateEl.textContent = bookingData.date + ' at ' + bookingData.time;

      window.scrollTo({ top: success.offsetTop - 120, behavior: 'smooth' });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
