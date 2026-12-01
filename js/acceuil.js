/* =============================================================================
   SOLESTEP — ACCUEIL
   ============================================================================= */
(function () {
  'use strict';
  const SS = window.SS;
  if (!SS) return;
  const qs = SS.ui.qs, qsa = SS.ui.qsa;

  function renderGrid(sel, type, limit) {
    const c = qs(sel);
    if (!c) return;
    const items = SS.pick(type, limit);
    c.innerHTML = items.map(function (p, i) { return SS.cardHTML(p, i); }).join('');
    SS.ui.reveal(c);
  }

  function renderStats() {
    const products = SS.PRODUCTS;
    const avg = products.reduce(function (s, p) { return s + p.rating; }, 0) / (products.length || 1);
    const values = {
      products: products.length,
      rating: avg.toFixed(1).replace('.', ','),
      brands: SS.brandList().length
    };
    qsa('[data-stat]').forEach(function (n) {
      const k = n.dataset.stat;
      if (values[k] !== undefined) n.textContent = values[k];
    });
    const hr = document.getElementById('heroRating');
    if (hr) hr.textContent = values.rating + ' / 5';
  }

  function renderMaxDiscount() {
    const t = document.getElementById('promoMax');
    if (!t) return;
    const max = SS.PRODUCTS.reduce(function (b, p) { return Math.max(b, SS.discountPercent(p)); }, 0);
    t.textContent = max;
  }

  function renderBrandsMarquee() {
    const track = document.getElementById('brandsTrack');
    if (!track) return;
    const brands = SS.brandList();
    const group = brands.map(function (b) { return '<span class="marquee__item">' + SS.escapeHtml(b) + '</span>'; }).join('');
    track.innerHTML =
      '<div class="marquee__group">' + group + '</div>' +
      '<div class="marquee__group" aria-hidden="true">' + group + '</div>';
  }

  function init() {
    renderGrid('#newProducts', 'new', 4);
    renderGrid('#bestProducts', 'best', 4);
    renderGrid('#promoProducts', 'promo', 3);
    renderStats();
    renderMaxDiscount();
    renderBrandsMarquee();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();