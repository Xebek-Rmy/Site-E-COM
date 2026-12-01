/* =============================================================================
   SOLESTEP — CONTACT : validation + FAQ accordéon
   ============================================================================= */
(function () {
  'use strict';

  /* ---------- FORMULAIRE ---------- */
  const form = document.getElementById('contactForm');
  if (form) {
    const rules = {
      contactLastName:  { test: function (v) { return v.trim().length >= 2; }, msg: 'Nom requis (2 caractères min.).' },
      contactFirstName: { test: function (v) { return v.trim().length >= 2; }, msg: 'Prénom requis.' },
      contactEmail:     { test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }, msg: 'E-mail invalide.' },
      contactSubject:   { test: function (v) { return v.trim().length >= 3; }, msg: 'Sujet requis.' },
      contactCategory:  { test: function (v) { return v !== ''; }, msg: 'Choisissez une catégorie.' },
      contactMessage:   { test: function (v) { return v.trim().length >= 20; }, msg: 'Message trop court (20 caractères min.).' }
    };

    function setError(id, msg) {
      const field = document.getElementById(id);
      const error = document.getElementById('error-' + id);
      if (!field || !error) return;
      if (msg) {
        field.setAttribute('aria-invalid', 'true');
        field.style.borderColor = 'var(--danger)';
        error.textContent = msg;
        error.hidden = false;
      } else {
        field.removeAttribute('aria-invalid');
        field.style.borderColor = '';
        error.hidden = true;
      }
    }

    function validate() {
      let ok = true;
      Object.keys(rules).forEach(function (id) {
        const field = document.getElementById(id);
        if (!field) return;
        const valid = rules[id].test(field.value);
        setError(id, valid ? null : rules[id].msg);
        if (!valid) ok = false;
      });
      const consent = document.getElementById('contactConsent');
      const cErr = document.getElementById('error-contactConsent');
      if (consent && !consent.checked) {
        cErr.textContent = 'Vous devez accepter la politique de confidentialité.';
        cErr.hidden = false;
        ok = false;
      } else if (cErr) {
        cErr.hidden = true;
      }
      return ok;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      const success = document.getElementById('contactSuccess');
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
    });

    form.querySelectorAll('input, textarea, select').forEach(function (f) {
      f.addEventListener('blur', function () {
        if (rules[f.id]) {
          const valid = rules[f.id].test(f.value);
          setError(f.id, valid ? null : rules[f.id].msg);
        }
      });
    });
  }

  /* ---------- FAQ ACCORDÉON ---------- */
  document.querySelectorAll('.faq__trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const icon = btn.querySelector('.faq__icon i');

      // Ferme les autres
      document.querySelectorAll('.faq__trigger[aria-expanded="true"]').forEach(function (b) {
        if (b === btn) return;
        b.setAttribute('aria-expanded', 'false');
        const p = document.getElementById(b.getAttribute('aria-controls'));
        if (p) p.style.maxHeight = '0';
        const i = b.querySelector('.faq__icon i');
        if (i) { i.classList.remove('fa-minus'); i.classList.add('fa-plus'); }
      });

      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (panel) panel.style.maxHeight = expanded ? '0' : panel.scrollHeight + 'px';
      if (icon) {
        icon.classList.toggle('fa-plus', expanded);
        icon.classList.toggle('fa-minus', !expanded);
      }
    });
  });
})();