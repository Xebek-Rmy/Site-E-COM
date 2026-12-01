/* =============================================================================
   SOLESTEP — BOUTIQUE (filtres, tri, fiche produit)
   ============================================================================= */
(function () {
  'use strict';
  const SS = window.SS;
  if (!SS) return;
  const qs = SS.ui.qs, qsa = SS.ui.qsa;

  const PRICE_MAX = Math.ceil(
    SS.PRODUCTS.reduce(function (b, p) { return Math.max(b, p.price); }, 0) / 10
  ) * 10;

  const state = {
    q: '', brands: [], categories: [], genders: [], sizes: [],
    min: 0, max: PRICE_MAX, promo: false, isNew: false,
    sort: 'default'
  };

  /* ---------- FILTRES ---------- */
  function buildFilter(sel, items, stateKey) {
    const c = qs('[data-filter-body="' + sel + '"]');
    if (!c) return;
    c.innerHTML = items.map(function (item) {
      const value = item.value !== undefined ? item.value : item;
      const label = item.label !== undefined ? item.label : item;
      const count = SS.PRODUCTS.filter(function (p) {
        return (p[stateKey] || []).includes?.(value) || p[stateKey] === value ||
               (sel === 'size' && (p.sizes || []).includes(value));
      }).length;
      return (
        '<label class="option">' +
          '<input type="checkbox" name="' + sel + '" value="' + SS.escapeHtml(value) + '">' +
          '<span class="option__box" aria-hidden="true"></span>' +
          '<span class="option__label">' + SS.escapeHtml(label) + '</span>' +
          '<span class="option__count">' + count + '</span>' +
        '</label>'
      );
    }).join('');
  }

  function initFilters() {
    buildFilter('brand', SS.brandList(), 'brand');
    buildFilter('category', SS.categoryList(), 'category');
    buildFilter('gender', SS.genderList(), 'gender');
    buildFilter('size', SS.sizeList(), 'sizes');

    // Prix
    const pMin = document.getElementById('priceMin');
    const pMax = document.getElementById('priceMax');
    const pMinL = document.getElementById('priceMinLabel');
    const pMaxL = document.getElementById('priceMaxLabel');
    if (pMin && pMax) {
      pMin.max = PRICE_MAX; pMax.max = PRICE_MAX; pMax.value = PRICE_MAX;
      pMin.addEventListener('input', function () {
        if (+pMin.value > +pMax.value) pMin.value = pMax.value;
        pMinL.textContent = pMin.value + ' €';
        state.min = +pMin.value;
        apply();
      });
      pMax.addEventListener('input', function () {
        if (+pMax.value < +pMin.value) pMax.value = pMin.value;
        pMaxL.textContent = pMax.value + ' €';
        state.max = +pMax.value;
        apply();
      });
    }

    // Recherche
    const search = document.getElementById('shopSearch');
    if (search) {
      search.addEventListener('input', function () {
        state.q = search.value.toLowerCase().trim();
        apply();
      });
    }

    // Sélections
    const fNew = document.getElementById('filterNew');
    const fPromo = document.getElementById('filterPromo');
    if (fNew) fNew.addEventListener('change', function () { state.isNew = fNew.checked; apply(); });
    if (fPromo) fPromo.addEventListener('change', function () { state.promo = fPromo.checked; apply(); });

    // Tri
    const sort = document.getElementById('sortSelect');
    if (sort) sort.addEventListener('change', function () { state.sort = sort.value; apply(); });

    // Cases
    qsa('.filters input[type="checkbox"][name]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        const key = cb.name + 's';
        if (!state[key]) state[key] = [];
        if (cb.checked) { if (!state[key].includes(cb.value)) state[key].push(cb.value); }
        else { state[key] = state[key].filter(function (v) { return v !== cb.value; }); }
        apply();
      });
    });

    // Reset
    qsa('[data-reset-filters]').forEach(function (b) {
      b.addEventListener('click', reset);
    });
  }

  function reset() {
    state.q = ''; state.brands = []; state.categories = []; state.genders = [];
    state.sizes = []; state.min = 0; state.max = PRICE_MAX;
    state.promo = false; state.isNew = false; state.sort = 'default';
    qsa('.filters input[type="checkbox"]').forEach(function (c) { c.checked = false; });
    qsa('.filters input[type="search"]').forEach(function (c) { c.value = ''; });
    const pMin = document.getElementById('priceMin');
    const pMax = document.getElementById('priceMax');
    if (pMin) pMin.value = 0;
    if (pMax) pMax.value = PRICE_MAX;
    const pMinL = document.getElementById('priceMinLabel');
    const pMaxL = document.getElementById('priceMaxLabel');
    if (pMinL) pMinL.textContent = '0 €';
    if (pMaxL) pMaxL.textContent = PRICE_MAX + ' €';
    const fNew = document.getElementById('filterNew');
    const fPromo = document.getElementById('filterPromo');
    if (fNew) fNew.checked = false;
    if (fPromo) fPromo.checked = false;
    const sort = document.getElementById('sortSelect');
    if (sort) sort.value = 'default';
    apply();
  }

  /* ---------- FILTRAGE + RENDU ---------- */
  function filter() {
    return SS.PRODUCTS.filter(function (p) {
      if (state.q && !(p.name + ' ' + p.brand).toLowerCase().includes(state.q)) return false;
      if (state.brands.length && !state.brands.includes(p.brand)) return false;
      if (state.categories.length && !state.categories.includes(p.category)) return false;
      if (state.genders.length && !state.genders.includes(p.gender)) return false;
      if (state.sizes.length) {
        const numeric = state.sizes.map(Number);
        const has = (p.sizes || []).some(function (s) { return numeric.includes(s); });
        if (!has) return false;
      }
      if (p.price < state.min || p.price > state.max) return false;
      if (state.promo && !p.isPromo) return false;
      if (state.isNew && !p.isNew) return false;
      return true;
    });
  }

  function sortList(list) {
    const copy = list.slice();
    switch (state.sort) {
      case 'price-asc':  return copy.sort(function (a,b) { return a.price - b.price; });
      case 'price-desc': return copy.sort(function (a,b) { return b.price - a.price; });
      case 'rating':     return copy.sort(function (a,b) { return b.rating - a.rating; });
      case 'new':        return copy.sort(function (a,b) { return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0); });
      default:           return copy;
    }
  }

  function apply() {
    const list = sortList(filter());
    const grid = document.getElementById('shopGrid');
    const empty = document.getElementById('shopEmpty');
    const count = document.getElementById('resultCount');
    const label = document.getElementById('resultLabel');

    if (count) count.textContent = list.length;
    if (label) label.textContent = list.length > 1 ? 'produits' : 'produit';

    if (!list.length) {
      if (grid) grid.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    if (grid) {
      grid.innerHTML = list.map(function (p, i) { return SS.cardHTML(p, i); }).join('');
      SS.ui.reveal(grid);
      // Rafraîchir les cœurs
      if (SS.Favoris) SS.Favoris.sync();
    }
  }

  /* ---------- FICHE PRODUIT (query string ?produit=id) ---------- */
  function renderProductDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('produit');
    if (!id) return;

    const product = SS.byId(id);
    const modal = document.getElementById('productModal');
    const body = document.getElementById('productModalBody');
    if (!product || !modal || !body) return;

    const discount = SS.discountPercent(product);
    const sizes = (product.sizes || []).map(function (s) {
      return '<option value="' + s + '">' + s + '</option>';
    }).join('');

    body.innerHTML =
      '<div class="pd">' +
        '<div class="pd__media"><img src="' + product.image + '" alt="' + SS.escapeHtml(product.name) + '"></div>' +
        '<div class="pd__info">' +
          '<span class="product-card__brand">' + SS.escapeHtml(product.brand) + '</span>' +
          '<h2 class="display">' + SS.escapeHtml(product.name) + '</h2>' +
          '<div class="pd__rating">' +
            '<span class="pd__stars">' + '★'.repeat(Math.round(product.rating)) + '</span>' +
            '<span>' + product.rating.toFixed(1) + ' · ' + product.reviews + ' avis</span>' +
          '</div>' +
          '<div class="pd__price">' +
            '<strong>' + SS.formatPrice(product.price) + '</strong>' +
            (product.oldPrice ? '<del>' + SS.formatPrice(product.oldPrice) + '</del>' : '') +
            (discount ? '<span class="badge badge--promo">-' + discount + '%</span>' : '') +
          '</div>' +
          '<p class="pd__desc">' + SS.escapeHtml(product.description || '') + '</p>' +
          (sizes ?
            '<div class="form-field"><label for="productSize">Pointure</label>' +
              '<select id="productSize"><option value="">— Choisir —</option>' + sizes + '</select></div>'
            : '') +
          '<div class="pd__actions">' +
            '<button class="btn btn--dark btn--block" type="button" data-add="' + product.id + '">' +
              '<i class="fa-solid fa-bag-shopping"></i> Ajouter au panier' +
            '</button>' +
            '<button class="btn btn--ghost" type="button" data-fav="' + product.id + '" aria-pressed="false">' +
              '<i class="fa-regular fa-heart"></i> Favori' +
            '</button>' +
          '</div>' +
          '<p class="pd__note"><i class="fa-solid fa-truck-fast"></i> Livraison offerte dès 100 € · Retours 30 jours</p>' +
        '</div>' +
      '</div>';

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    // Fermeture : bouton, clic extérieur, ESC → retour à la boutique
    const close = function () {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (window.history.replaceState) {
        window.history.replaceState({}, '', 'boutique.html');
      }
    };
    document.getElementById('productModalClose')?.addEventListener('click', close);
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); }
    });

    if (SS.Favoris) SS.Favoris.sync();
  }

  /* ---------- PANNEAU FILTRES MOBILE ---------- */
  function initFiltersPanel() {
    const btn = document.querySelector('[data-filters-open]');
    const panel = document.getElementById('filtersPanel');
    if (!btn || !panel) return;
    btn.addEventListener('click', function () {
      panel.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      btn.setAttribute('aria-expanded', 'true');
    });
    panel.querySelectorAll('[data-close]').forEach(function (c) {
      c.addEventListener('click', function () {
        panel.classList.remove('is-open');
        document.body.style.overflow = '';
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function init() {
    initFilters();
    initFiltersPanel();
    apply();
    renderProductDetail();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();