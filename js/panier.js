/* =============================================================================
   SOLESTEP — PANIER (localStorage)
   - Ajout, retrait, quantités, total
   - Sélection de pointure obligatoire
   - Drawer panier glissant
   ============================================================================= */
(function () {
  'use strict';
  const SS = window.SS;
  if (!SS) return;
  const qs = SS.ui.qs, qsa = SS.ui.qsa;
  const KEY = 'solestep_cart_v1';

  const Cart = {
    items: [],

    load: function () {
      try {
        const raw = localStorage.getItem(KEY);
        this.items = raw ? JSON.parse(raw) : [];
      } catch (e) { this.items = []; }
    },

    save: function () {
      localStorage.setItem(KEY, JSON.stringify(this.items));
      this.sync();
    },

    find: function (id, size) {
      return this.items.find(function (it) { return it.id === id && it.size === size; });
    },

    add: function (id, size, qty) {
      qty = qty || 1;
      const product = SS.byId(id);
      if (!product) return false;
      if (!size && product.sizes?.length) return { needsSize: true };

      const line = this.find(id, size);
      if (line) {
        line.qty = Math.min(line.qty + qty, 10);
      } else {
        this.items.push({ id: id, size: size || null, qty: qty });
      }
      this.save();
      return true;
    },

    remove: function (id, size) {
      this.items = this.items.filter(function (it) {
        return !(it.id === id && it.size === size);
      });
      this.save();
    },

    updateQty: function (id, size, qty) {
      const line = this.find(id, size);
      if (!line) return;
      line.qty = Math.max(1, Math.min(10, qty));
      this.save();
    },

    count: function () {
      return this.items.reduce(function (n, it) { return n + it.qty; }, 0);
    },

    total: function () {
      return this.items.reduce(function (sum, it) {
        const p = SS.byId(it.id);
        return p ? sum + p.price * it.qty : sum;
      }, 0);
    },

    /* ---------- RENDU ---------- */
    sync: function () {
      this.updateBadge();
      this.renderDrawer();
    },

    updateBadge: function () {
      const n = this.count();
      qsa('#cartCount').forEach(function (b) {
        b.textContent = n;
        b.hidden = n === 0;
      });
    },

    renderDrawer: function () {
      const body = document.getElementById('cartBody');
      const foot = document.getElementById('cartFoot');
      if (!body) return;

      if (!this.items.length) {
        body.innerHTML =
          '<div class="drawer__empty">' +
            '<i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>' +
            '<p>Votre panier est vide.</p>' +
            '<a href="boutique.html" class="btn btn--gold btn--sm" style="margin-top:1rem;">Découvrir la boutique</a>' +
          '</div>';
        if (foot) foot.innerHTML = '';
        return;
      }

      body.innerHTML = this.items.map(function (it) {
        const p = SS.byId(it.id);
        if (!p) return '';
        return (
          '<div class="cart-line">' +
            '<div class="cart-line__img"><img src="' + p.image + '" alt="' + SS.escapeHtml(p.name) + '"></div>' +
            '<div class="cart-line__info">' +
              '<h4>' + SS.escapeHtml(p.name) + '</h4>' +
              '<p>' + SS.escapeHtml(p.brand) + (it.size ? ' · Taille ' + it.size : '') + '</p>' +
              '<div class="cart-line__qty">' +
                '<button type="button" data-qty="-1" data-id="' + p.id + '" data-size="' + (it.size || '') + '" aria-label="Diminuer">−</button>' +
                '<span>' + it.qty + '</span>' +
                '<button type="button" data-qty="1" data-id="' + p.id + '" data-size="' + (it.size || '') + '" aria-label="Augmenter">+</button>' +
              '</div>' +
            '</div>' +
            '<div class="cart-line__price">' +
              SS.formatPrice(p.price * it.qty) +
              '<button type="button" class="cart-line__remove" data-remove data-id="' + p.id + '" data-size="' + (it.size || '') + '">Retirer</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      if (foot) {
        const total = this.total();
        const freeShip = total >= 100;
        foot.innerHTML =
          '<div class="cart-total"><span>Sous-total</span><strong>' + SS.formatPrice(total) + '</strong></div>' +
          '<small>' + (freeShip ? '✓ Livraison offerte' : 'Encore ' + SS.formatPrice(100 - total) + ' pour la livraison offerte') + '</small>' +
          '<a href="#" class="btn btn--dark btn--block" style="margin-top:.6rem;" aria-disabled="true" title="Paiement non configuré">' +
            'Passer commande (bientôt)<i class="fa-solid fa-arrow-right"></i>' +
          '</a>' +
          '<p class="cart-note">Le paiement n\'est pas encore configuré sur ce site de démonstration.</p>';
      }
    }
  };

  /* ---------- ÉVÉNEMENTS GLOBAUX ---------- */
  document.addEventListener('click', function (e) {
    // Ajouter au panier (depuis carte produit ou fiche)
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      const id = addBtn.getAttribute('data-add');
      const sizeSelect = document.getElementById('productSize');
      const size = sizeSelect ? parseInt(sizeSelect.value, 10) : null;
      const result = Cart.add(id, size);

      if (result && result.needsSize) {
        // Ouvre la fiche produit pour choisir la pointure
        window.location.href = 'boutique.html?produit=' + id;
        return;
      }
      // Feedback
      addBtn.innerHTML = '<i class="fa-solid fa-check"></i> Ajouté';
      setTimeout(function () {
        addBtn.innerHTML = '<i class="fa-solid fa-bag-shopping"></i> Panier';
      }, 1400);
      openCart();
      return;
    }

    // Quantités
    const qtyBtn = e.target.closest('[data-qty]');
    if (qtyBtn) {
      const delta = parseInt(qtyBtn.getAttribute('data-qty'), 10);
      const id = qtyBtn.getAttribute('data-id');
      const size = qtyBtn.getAttribute('data-size');
      const line = Cart.find(id, size === '' ? null : parseInt(size, 10));
      if (line) Cart.updateQty(id, line.size, line.qty + delta);
      return;
    }

    // Retirer
    const rmBtn = e.target.closest('[data-remove]');
    if (rmBtn) {
      const size = rmBtn.getAttribute('data-size');
      Cart.remove(rmBtn.getAttribute('data-id'), size === '' ? null : parseInt(size, 10));
    }
  });

  /* ---------- DRAWER PANIER ---------- */
  const cartDrawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('drawerOverlay');

  function openCart() {
    if (!cartDrawer) return;
    cartDrawer.classList.add('is-open');
    overlay?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    cartDrawer.setAttribute('aria-hidden', 'false');
  }
  function closeCart() {
    if (!cartDrawer) return;
    cartDrawer.classList.remove('is-open');
    overlay?.classList.remove('is-open');
    document.body.style.overflow = '';
    cartDrawer.setAttribute('aria-hidden', 'true');
  }

  qsa('[data-open="cart"]').forEach(function (b) { b.addEventListener('click', openCart); });
  overlay?.addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCart(); });

  /* ---------- INIT ---------- */
  Cart.load();
  Cart.sync();

  SS.Cart = Cart;
  SS.Cart.openDrawer = openCart;
})();