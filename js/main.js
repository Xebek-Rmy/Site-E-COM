/* =============================================================================
   SOLESTEP — SCRIPT COMMUN (toutes les pages)
   Navbar, mobile nav, recherche, reveal au scroll, newsletter
   ============================================================================= */
(function () {
  'use strict';
  const SS = window.SS;
  if (!SS) return;
  const qs = SS.ui.qs, qsa = SS.ui.qsa;

  /* ---------- HEADER : ombre au scroll ---------- */
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- MOBILE NAV ---------- */
  const mobileNav = document.getElementById('mobileNav');
  function openNav() {
    if (!mobileNav) return;
    mobileNav.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  qsa('[data-open="nav"]').forEach(function (b) {
    b.addEventListener('click', openNav);
    b.setAttribute('aria-expanded', 'false');
  });
  if (mobileNav) {
    mobileNav.querySelectorAll('[data-close], .mobile-nav__links a').forEach(function (el) {
      el.addEventListener('click', closeNav);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
  }

  /* ---------- ANNÉE DYNAMIQUE ---------- */
  qsa('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });

  /* ---------- REVEAL AU SCROLL ---------- */
  SS.ui.reveal(document);

  /* ---------- NEWSLETTER (validation) ---------- */
  qsa('[data-newsletter]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const email = (input?.value || '').trim();
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
      let msg = form.querySelector('.form-message');
      if (!msg) {
        msg = document.createElement('p');
        msg.className = 'form-message';
        form.appendChild(msg);
      }
      msg.style.marginTop = '.6rem';
      msg.style.fontSize = '.85rem';
      if (!ok) {
        msg.style.color = 'var(--danger)';
        msg.textContent = 'Merci de saisir une adresse e-mail valide.';
        input?.focus();
        return;
      }
      msg.style.color = 'var(--success)';
      msg.textContent = 'Merci ! L\'inscription sera activée dès qu\'un service d\'envoi sera connecté.';
      form.reset();
    });
  });

  /* ---------- FERMETURE GÉNÉRIQUE (drawers) ---------- */
  qsa('[data-close]').forEach(function (el) {
    el.addEventListener('click', function () {
      const target = el.closest('.drawer, .filters, .mobile-nav');
      if (target) target.classList.remove('is-open');
      if (target && target.id === 'filtersPanel') target.classList.remove('is-open');
      document.querySelector('.drawer-overlay')?.classList.remove('is-open');
      document.body.style.overflow = '';
    });
  });
})();