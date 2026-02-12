/* ============================================
   Form.js — Contact Form Validation & Submission
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('.contact-form');

  forms.forEach(form => {
    const fields = form.querySelectorAll('[required]');
    const messageEl = form.querySelector('.form-message');
    const submitBtn = form.querySelector('button[type="submit"]');

    // --- Validation on blur ---
    fields.forEach(field => {
      field.addEventListener('blur', () => {
        validateField(field);
      });

      // Clear error on input
      field.addEventListener('input', () => {
        clearFieldError(field);
      });
    });

    // --- Form Submission ---
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Check honeypot
      const honeypot = form.querySelector('.form-honey input');
      if (honeypot && honeypot.value) {
        // Bot detected — silently ignore
        showMessage(messageEl, 'success', 'Votre message a bien \u00e9t\u00e9 envoy\u00e9. Nous vous r\u00e9pondrons dans les plus brefs d\u00e9lais.');
        return;
      }

      // Validate all fields
      let isValid = true;
      fields.forEach(field => {
        if (!validateField(field)) {
          isValid = false;
        }
      });

      // Check checkbox
      const checkbox = form.querySelector('input[type="checkbox"][required]');
      if (checkbox && !checkbox.checked) {
        isValid = false;
        showFieldError(checkbox, 'Veuillez accepter la politique de confidentialit\u00e9.');
      }

      if (!isValid) {
        // Scroll to first error
        const firstError = form.querySelector('.field-error');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      // Submit via Formspree (or fallback)
      submitBtn.disabled = true;
      submitBtn.textContent = 'Envoi en cours...';

      try {
        const formData = new FormData(form);
        const action = form.getAttribute('action');

        if (action && action.includes('formspree')) {
          const response = await fetch(action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
          });

          if (response.ok) {
            showMessage(messageEl, 'success', 'Votre message a bien \u00e9t\u00e9 envoy\u00e9. Nous vous r\u00e9pondrons dans les plus brefs d\u00e9lais.');
            form.reset();
          } else {
            throw new Error('Server error');
          }
        } else {
          // Fallback: mailto link
          const subject = encodeURIComponent(formData.get('objet') || 'Contact depuis le site');
          const body = encodeURIComponent(
            `Entreprise: ${formData.get('entreprise')}\n` +
            `Nom: ${formData.get('nom')}\n` +
            `Email: ${formData.get('email')}\n` +
            `T\u00e9l\u00e9phone: ${formData.get('telephone') || 'Non renseign\u00e9'}\n\n` +
            `Message:\n${formData.get('message')}`
          );
          window.location.href = `mailto:contact@adoptedesabeilles.com?subject=${subject}&body=${body}`;
          showMessage(messageEl, 'success', 'Votre client email va s\'ouvrir. Envoyez le message pour nous contacter.');
        }
      } catch (error) {
        showMessage(messageEl, 'error', 'Une erreur est survenue. Veuillez r\u00e9essayer ou nous contacter par t\u00e9l\u00e9phone au 06 09 94 46 57.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Envoyer votre message';
      }
    });
  });

  // --- Validation Helpers ---
  function validateField(field) {
    const value = field.value.trim();
    const type = field.type;

    clearFieldError(field);

    if (field.required && !value) {
      showFieldError(field, 'Ce champ est requis.');
      return false;
    }

    if (type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        showFieldError(field, 'Veuillez entrer une adresse email valide.');
        return false;
      }
    }

    if (type === 'tel' && value) {
      const cleaned = value.replace(/[\s\-\.]/g, '');
      const phoneRegex = /^(\+33|0)[1-9]\d{8}$/;
      if (!phoneRegex.test(cleaned)) {
        showFieldError(field, 'Veuillez entrer un num\u00e9ro de t\u00e9l\u00e9phone valide.');
        return false;
      }
    }

    return true;
  }

  function showFieldError(field, message) {
    field.classList.add('field-error');
    field.style.borderColor = '#c0392b';

    // Remove existing error message
    const existing = field.parentElement.querySelector('.error-msg');
    if (existing) existing.remove();

    const errorSpan = document.createElement('span');
    errorSpan.className = 'error-msg';
    errorSpan.setAttribute('role', 'alert');
    errorSpan.style.cssText = 'color: #c0392b; font-size: 0.8rem; margin-top: 4px; display: block;';
    errorSpan.textContent = message;

    field.parentElement.appendChild(errorSpan);
  }

  function clearFieldError(field) {
    field.classList.remove('field-error');
    field.style.borderColor = '';
    const errorMsg = field.parentElement.querySelector('.error-msg');
    if (errorMsg) errorMsg.remove();
  }

  function showMessage(el, type, text) {
    if (!el) return;
    el.className = `form-message form-message--${type}`;
    el.textContent = text;
    el.style.display = 'block';
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });

    if (type === 'success') {
      setTimeout(() => {
        el.style.display = 'none';
      }, 8000);
    }
  }
});
