// NightRide Prototype Script (Intentionally includes accessibility issues)

(function() {
  const pickup = document.getElementById('pickup');
  const destination = document.getElementById('destination');
  const requestBtn = document.getElementById('requestRideBtn');
  const countdownEl = document.getElementById('countdown');
  const helpIcon = document.querySelector('.help-icon');
  const circles = Array.from(document.querySelectorAll('.status-circles .circle'));
  const issueModal = document.getElementById('issueModal');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalSubmitBtn = document.querySelector('.modal-submit-btn');

  // Update circles based on pickup text length (purely visual; no accessible description)
  function updateCircles() {
    const len = pickup.value.trim().length;
    // Reset all states first
    circles.forEach(c => c.classList.remove('active', 'inactive'));
    if (len === 0) {
      // show all equally (no active highlight)
      return;
    }
    let activeIndex;
    if (len > 10) {
      activeIndex = 2; // red = full
    } else if (len > 4) {
      activeIndex = 1; // yellow = almost full
    } else {
      activeIndex = 0; // green = plenty of space
    }
    circles.forEach((c,i) => {
      if (i === activeIndex) {
        c.classList.add('active');
      } else {
        c.classList.add('inactive');
      }
    });
  }

  // Reveal button only when both fields contain text (no keyboard accessibility added)
  function checkFields() {
    if (pickup.value.trim().length > 0 && destination.value.trim().length > 0) {
      if (requestBtn.style.display === 'none') {
        requestBtn.style.display = 'block';
      }
    }
  }

  pickup.addEventListener('input', () => {
    checkFields();
    updateCircles();
  });
  destination.addEventListener('input', checkFields);

  // Click handler (mouse users only effectively) - no key handler.
  requestBtn.addEventListener('click', () => {
    alert('Ride requested (prototype).');
  });

  // Countdown timer (updates visually only; no aria-live region for SR announcements)
  let remaining = 15;
  const timer = setInterval(() => {
    remaining--;
    if (remaining <= 0) {
      clearInterval(timer);
      countdownEl.textContent = 'Booking time expired';
      countdownEl.classList.remove('flash');
      return;
    }
    // Flash effect: toggle class
    countdownEl.classList.toggle('flash');
    // Update text (screen readers may not announce without focus or aria-live)
    countdownEl.textContent = `${remaining} seconds left to finish your booking`;
  }, 1000);

  // Tab order confusion: when help icon gains focus, push user back to first footer link each time.
  helpIcon.addEventListener('focus', () => {
    setTimeout(() => {
      const firstFooterLink = document.querySelector('.footer-nav a');
      if (firstFooterLink) firstFooterLink.focus();
    }, 150); // slight delay so user perceives jump
  });

  // Prevent default '#' scroll jump (not an accessibility fix, just smoother UX)
  helpIcon.addEventListener('click', e => {
    e.preventDefault();
    openModal();
  });

  function openModal() {
    if (issueModal) issueModal.style.display = 'flex';
    if (modalOverlay) modalOverlay.style.display = 'block';
    // No focus management or announcements (intentional)
  }
  function closeModal() {
    if (issueModal) issueModal.style.display = 'none';
    if (modalOverlay) modalOverlay.style.display = 'none';
  }
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => closeModal());
  }
  if (modalOverlay) {
    modalOverlay.addEventListener('click', () => closeModal());
  }
  if (modalSubmitBtn) {
    modalSubmitBtn.addEventListener('click', () => {
      // Silently close without validation or feedback (intentional)
      closeModal();
    });
  }

  // The colored circles have no semantic meaning; nothing added here deliberately.
})();