document.addEventListener('DOMContentLoaded', function () {
  // Show the floating Back to top link after the visitor passes halfway down.
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    function updateBackToTopVisibility() {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      backToTop.classList.toggle('hidden', maxScroll <= 0 || window.scrollY < maxScroll / 4);
    }

    window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
    window.addEventListener('resize', updateBackToTopVisibility);
    updateBackToTopVisibility();
  }
  
  // 1. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIcon = document.getElementById('close-icon');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', function () {
      const isOpen = !mobileMenu.classList.contains('hidden');
      if (isOpen) {
        mobileMenu.classList.add('hidden');
        hamburgerIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
      } else {
        mobileMenu.classList.remove('hidden');
        hamburgerIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
      }
    });

    // Close mobile menu on clicking any link
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        hamburgerIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
      });
    });
  }

  // 2. Book a consultation CTA scroll / trigger
  const headerConsultBtn = document.getElementById('header-consult-btn');
  const mobileConsultBtn = document.getElementById('mobile-consult-btn');
  
  function scrollToContact() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('client-name');
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 600);
      }
    }
  }

  if (headerConsultBtn) headerConsultBtn.addEventListener('click', scrollToContact);
  if (mobileConsultBtn) mobileConsultBtn.addEventListener('click', () => {
    if (mobileMenu) {
      mobileMenu.classList.add('hidden');
      hamburgerIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
    }
    scrollToContact();
  });

  // 3. Property Category Filter Tabs
  const filterTabs = document.querySelectorAll('.filter-tab');
  const propertyCards = document.querySelectorAll('.property-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const filter = this.getAttribute('data-filter');

      // Update active tab styles
      filterTabs.forEach(t => {
        t.classList.remove('bg-brand-forest', 'text-brand-ivory');
        t.classList.add('text-brand-forestDeep');
      });
      this.classList.remove('text-brand-forestDeep');
      this.classList.add('bg-brand-forest', 'text-brand-ivory');

      // Filter cards
      propertyCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 4. Property Details Modal
  const modal = document.getElementById('property-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalCancelBtn = document.getElementById('modal-cancel-btn');
  const modalInquireBtn = document.getElementById('modal-inquire-btn');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalLocation = document.getElementById('modal-location');
  const modalSpecs = document.getElementById('modal-specs');
  const modalPrice = document.getElementById('modal-price');

  function openModal(card) {
    const cImg = card.querySelector('img'); if (cImg) modalImg.src = cImg.src;
    modalTitle.textContent = card.getAttribute('data-name');
    modalLocation.innerHTML = `<svg class="w-3.5 h-3.5 mr-1 text-brand-bronze" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg>${card.getAttribute('data-loc')}`;
    modalSpecs.textContent = card.getAttribute('data-specs');
    modalPrice.textContent = card.getAttribute('data-price');
    modal.classList.remove('hidden');
  }

  function closeModal() {
    modal.classList.add('hidden');
  }

  document.querySelectorAll('.view-details-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const card = this.closest('.property-card');
      if (card) openModal(card);
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modalCancelBtn) modalCancelBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    });
  }

  if (modalInquireBtn) {
    modalInquireBtn.addEventListener('click', function () {
      const propName = modalTitle.textContent;
      closeModal();
      scrollToContact();
      const messageField = document.getElementById('client-message');
      if (messageField) {
        messageField.value = `I am interested in scheduling a viewing for: ${propName}.`;
      }
    });
  }

  // 5. Interactive Intent Button Selection
  const intentButtons = document.querySelectorAll('.intent-btn');
  const hiddenIntent = document.getElementById('selected-intent');

  intentButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      const val = this.getAttribute('data-intent');
      hiddenIntent.value = val;

      intentButtons.forEach(b => b.setAttribute('aria-pressed', 'false'));
      this.setAttribute('aria-pressed', 'true');

      const intentError = document.getElementById('intent-error');
      if (intentError) {
        intentError.classList.remove('is-visible');
        intentError.textContent = '';
      }
    });
  });

  // Global helper to select service intent from "What We Do" cards
  window.selectServiceIntent = function (serviceName) {
    scrollToContact();
    const targetBtn = Array.from(intentButtons).find(b => b.getAttribute('data-intent') === serviceName);
    if (targetBtn) {
      targetBtn.click();
    }
  };

  // 6. Interactive Form Submission
  const form = document.getElementById('consultation-form');
  const successBanner = document.getElementById('form-success-banner');
  const resetBtn = document.getElementById('reset-form-btn');

  const errorIcon = '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-4a1 1 0 00-1 1v3a1 1 0 102 0V7a1 1 0 00-1-1zm0 8a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd"/></svg>';

  const setMessage = (el, msg) => {
    if (!el) return;
    el.innerHTML = '';
    if (!msg) {
      el.classList.remove('is-visible');
      return;
    }
    const text = document.createElement('span');
    text.textContent = msg;
    el.insertAdjacentHTML('afterbegin', errorIcon);
    el.appendChild(text);
    el.classList.add('is-visible');
  };

  const clearFieldError = (field) => {
    field.removeAttribute('aria-invalid');
    const errorEl = field.closest('.field')?.querySelector('.error-msg');
    setMessage(errorEl, '');
  };

  if (form) {
    form.querySelectorAll('.field-input').forEach(input => {
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') clearFieldError(input);
      });
    });

    const phoneInput = form.querySelector('[name="phone"]');
    if (phoneInput) {
      phoneInput.addEventListener('input', () => {
        phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const form = e.target;
      const formData = new FormData(form);
      const action = form.dataset.action;
      let isValid = true;
      let firstInvalid = null;

      // Reset messages
      form.querySelectorAll('[aria-invalid="true"]').forEach(clearFieldError);
      form.querySelectorAll('.error-msg').forEach(el => setMessage(el, ''));
      const responseMsg = form.querySelector('.responseMsg');
      setMessage(responseMsg, '');

      // Append action
      formData.append('action', action);

      // -------- HELPERS -------- //

      const getVal = (name) => {
          const el = form.querySelector(`[name="${name}"]`);
          return el ? el.value.trim() : '';
      };

      const showError = (name, msg) => {
          const field = form.querySelector(`[name="${name}"]`);
          if (!field) return;

          const row = field.closest('.field');
          if (row) setMessage(row.querySelector('.error-msg'), msg);

          if (field.type !== 'hidden') {
              field.setAttribute('aria-invalid', 'true');
              if (!firstInvalid) firstInvalid = field;
          }

          isValid = false;
      };

      // -------- VALIDATION -------- //

      if (form.querySelector('[name="name"]')) {
          if (getVal('name') === '') {
              showError('name', 'Enter your full name so we know who to ask for.');
          }
      }

      if (form.querySelector('[name="phone"]')) {
          const phone = getVal('phone');

          if (phone === '') {
              showError('phone', 'Enter a phone number for the call back.');
          } else if (!/^[0-9]{10}$/.test(phone)) {
              showError('phone', `Phone number must be 10 digits. You entered ${phone.length}.`);
          }
      }

      if (form.querySelector('[name="email"]')) {
          const email = getVal('email');
          const emailExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

          if (email === '') {
              showError('email', 'Enter your email address.');
          } else if (!emailExp.test(email)) {
              showError('email', 'That email doesn\u2019t look right. Try name@example.com.');
          }
      }

      if (form.querySelector('[name="intent"]')) {
          if (getVal('intent') === '') {
              showError('intent', 'Choose what you\u2019re looking to do.');
          }
      }

      if (firstInvalid) firstInvalid.focus();

      // -------- AJAX (FETCH API) -------- //
      if (isValid) {
          const submitBtn = form.querySelector('button[type="submit"]');
          const submitLabel = submitBtn?.querySelector('.submit-label');

          if (submitBtn) {
              submitBtn.disabled = true;
              submitBtn.classList.add('is-loading');
              if (submitLabel) submitLabel.textContent = 'Sending\u2026';
          }

          fetch('includes/ajax-action.php', {
              method: 'POST',
              body: formData
          })
          .then(res => res.text())
          .then(data => {
              try {
                  const obj = JSON.parse(data);
                  if (obj[0].field === "success") {
                      form.reset();
                      form.classList.add('hidden');
                      successBanner.classList.remove('hidden');
                  } 
                  else if (obj[0].field === "error") {
                      setMessage(responseMsg, obj[0].msg);
                  } 
                  else {
                      showError(obj[0].field, obj[0].msg);
                      if (firstInvalid) firstInvalid.focus();
                  }

              } catch (err) {
                  setMessage(responseMsg, 'We couldn\u2019t process your request. Please try again in a moment.');
              }
          })
          .catch(() => {
              setMessage(responseMsg, 'We couldn\u2019t reach our server. Check your connection and try again.');
          })
          .finally(() => {
              if (submitBtn) {
                  submitBtn.disabled = false;
                  submitBtn.classList.remove('is-loading');
                  if (submitLabel) submitLabel.textContent = 'Request a call back';
              }
          });
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      form.reset();
      // reset intent pill
      const firstIntent = intentButtons[0];
      if (firstIntent) firstIntent.click();

      form.classList.remove('hidden');
      successBanner.classList.add('hidden');
    });
  }

  function numbersonly(evt)
  {
      var charCode = (evt.which) ? evt.which : evt.keyCode
      if (charCode > 31 && (charCode < 48 || charCode > 57))
      return false;
  }
});


