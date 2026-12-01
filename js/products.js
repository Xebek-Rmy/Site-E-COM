/* =============================================================================
   SOLESTEP — CATALOGUE PRODUITS
   -----------------------------------------------------------------------------
   👉 POUR AJOUTER VOS SNEAKERS :
     1. Déposez vos images dans images/sneakers/ (ex: nike-air-max-1.jpg)
     2. Ajoutez un objet dans le tableau PRODUCTS ci-dessous
     3. Rechargez la page
   Champs : id, name, brand, category, gender, price, oldPrice?, rating, reviews,
            image, imageHover?, sizes[], isNew, isPromo, description
   Catégories : sport, lifestyle, boots, edition-limitee
   Genres     : homme, femme, unisexe
   ============================================================================= */

(function () {
  'use strict';

  // ⚠️ Image de remplacement si une photo manque (à placer dans images/)
  const FALLBACK = 'images/placeholder.svg';

  window.SS = window.SS || {};

  // ===========================================================================
  // 👇 REMPLACEZ LES IMAGES UNSPLASH PAR VOS PROPRES PHOTOS
  //    Format conseillé : 800x1000px, JPG, < 150 ko
  // ===========================================================================
  window.SS.PRODUCTS = [
    {
      id: 'nike-air-max-pulse',
      name: 'Air Max Pulse',
      brand: 'Nike',
      category: 'sport',
      gender: 'homme',
      price: 159.99,
      oldPrice: 189.99,
      rating: 4.8, reviews: 214,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=1000&fit=crop',
      sizes: [40, 41, 42, 43, 44, 45],
      isNew: true, isPromo: true,
      description: "Amorti Air visible, tige en mesh respirant. Une silhouette sport qui passe partout."
    },
    {
      id: 'adidas-samba-og',
      name: 'Samba OG',
      brand: 'Adidas',
      category: 'lifestyle',
      gender: 'unisexe',
      price: 109.99,
      rating: 4.9, reviews: 412,
      image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=1000&fit=crop',
      sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      isNew: false, isPromo: false,
      description: "L'icône intemporelle en cuir et suède. Un classique du terrain devenu pièce urbaine."
    },
    {
      id: 'new-balance-990v6',
      name: '990v6',
      brand: 'New Balance',
      category: 'lifestyle',
      gender: 'homme',
      price: 199.99,
      rating: 4.7, reviews: 156,
      image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=1000&fit=crop',
      sizes: [41, 42, 43, 44, 45, 46],
      isNew: true, isPromo: false,
      description: "Fabriquée aux USA. Suède premium et amorti FuelCell pour un confort légendaire."
    },
    {
      id: 'converse-chuck-70',
      name: 'Chuck 70 Hi',
      brand: 'Converse',
      category: 'lifestyle',
      gender: 'unisexe',
      price: 89.99,
      oldPrice: 105.00,
      rating: 4.6, reviews: 389,
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=1000&fit=crop',
      sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45],
      isNew: false, isPromo: true,
      description: "Toile épaisse, semelle vintage, œillets argentés. La montante qui traverse les décennies."
    },
    {
      id: 'vans-old-skool',
      name: 'Old Skool',
      brand: 'Vans',
      category: 'lifestyle',
      gender: 'unisexe',
      price: 74.99,
      rating: 4.5, reviews: 621,
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=1000&fit=crop',
      sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45],
      isNew: false, isPromo: false,
      description: "La sidestripe iconique. Toile résistante, semelle waffle : le skate original."
    },
    {
      id: 'asics-gel-kayano-14',
      name: 'Gel-Kayano 14',
      brand: 'Asics',
      category: 'sport',
      gender: 'homme',
      price: 169.99,
      rating: 4.8, reviews: 178,
      image: 'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800&h=1000&fit=crop',
      sizes: [40, 41, 42, 43, 44, 45],
      isNew: true, isPromo: false,
      description: "Retour d'un classique du running 2008. Gel amorti, mesh respirant, allure Y2K."
    },
    {
      id: 'reebok-club-c-85',
      name: 'Club C 85',
      brand: 'Reebok',
      category: 'lifestyle',
      gender: 'unisexe',
      price: 84.99,
      oldPrice: 99.99,
      rating: 4.4, reviews: 267,
      image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=1000&fit=crop',
      sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      isNew: false, isPromo: true,
      description: "Cuir blanc uni, ligne épurée. La tennis vintage devenue basique du vestiaire."
    },
    {
      id: 'timberland-6-inch',
      name: '6" Premium Boot',
      brand: 'Timberland',
      category: 'boots',
      gender: 'homme',
      price: 219.99,
      rating: 4.7, reviews: 302,
      image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800&h=1000&fit=crop',
      sizes: [40, 41, 42, 43, 44, 45],
      isNew: false, isPromo: false,
      description: "Nubuck hydrofuge, semelle crantée. La botte qui affronte l'hiver sans faiblir."
    }
  ];

  // ===========================================================================
  // Utilitaires — NE PAS MODIFIER (utilisés par tous les modules)
  // ===========================================================================
  SS.escapeHtml = function (str) {
    return String(str ?? '').replace(/[&<>"']/g, function (c) {
      return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c];
    });
  };

  SS.formatPrice = function (n) {
    return new Intl.NumberFormat('fr-FR', { style:'currency', currency:'EUR' }).format(n);
  };

  SS.discountPercent = function (p) {
    if (!p.oldPrice || p.oldPrice <= p.price) return 0;
    return Math.round((1 - p.price / p.oldPrice) * 100);
  };

  SS.byId = function (id) {
    return SS.PRODUCTS.find(function (p) { return p.id === id; });
  };

  SS.brandList = function () {
    return Array.from(new Set(SS.PRODUCTS.map(function (p) { return p.brand; }))).sort();
  };

  SS.categoryList = function () {
    return Array.from(new Set(SS.PRODUCTS.map(function (p) { return p.category; }))).sort();
  };

  SS.genderList = function () {
    return Array.from(new Set(SS.PRODUCTS.map(function (p) { return p.gender; }))).sort();
  };

  SS.sizeList = function () {
    const set = new Set();
    SS.PRODUCTS.forEach(function (p) { (p.sizes || []).forEach(function (s) { set.add(s); }); });
    return Array.from(set).sort(function (a, b) { return a - b; });
  };

  // Sélections prêtes à l'emploi
  SS.pick = function (type, limit) {
    let list;
    switch (type) {
      case 'new':    list = SS.PRODUCTS.filter(function (p) { return p.isNew; }); break;
      case 'promo':  list = SS.PRODUCTS.filter(function (p) { return p.isPromo; }); break;
      case 'best':   list = SS.PRODUCTS.slice().sort(function (a,b) { return b.rating - a.rating; }); break;
      default:       list = SS.PRODUCTS.slice();
    }
    return limit ? list.slice(0, limit) : list;
  };

  // Carte produit réutilisable
  SS.cardHTML = function (product, index) {
    const discount = SS.discountPercent(product);
    const badges = [];
    if (product.isNew)  badges.push('<span class="badge badge--new">Nouveauté</span>');
    if (discount)       badges.push('<span class="badge badge--promo">-' + discount + '%</span>');

    return (
      '<article class="product-card reveal" style="--i:' + (index || 0) + '">' +
        '<div class="product-card__media">' +
          '<a href="boutique.html?produit=' + product.id + '" aria-label="Voir ' + SS.escapeHtml(product.name) + '">' +
            '<img src="' + product.image + '" alt="' + SS.escapeHtml(product.name) + ' — ' + SS.escapeHtml(product.brand) + '" ' +
                 'loading="lazy" width="800" height="1000" ' +
                 'onerror="this.onerror=null;this.src=\'' + FALLBACK + '\'">' +
          '</a>' +
          (badges.length ? '<div class="product-card__badges">' + badges.join('') + '</div>' : '') +
          '<button class="product-card__fav" type="button" data-fav="' + product.id + '" ' +
                  'aria-pressed="false" aria-label="Ajouter ' + SS.escapeHtml(product.name) + ' aux favoris">' +
            '<i class="fa-regular fa-heart" aria-hidden="true"></i>' +
          '</button>' +
        '</div>' +
        '<div class="product-card__body">' +
          '<span class="product-card__brand">' + SS.escapeHtml(product.brand) + '</span>' +
          '<h3 class="product-card__name">' + SS.escapeHtml(product.name) + '</h3>' +
          '<div class="product-card__price">' +
            '<strong>' + SS.formatPrice(product.price) + '</strong>' +
            (product.oldPrice ? '<del>' + SS.formatPrice(product.oldPrice) + '</del>' : '') +
          '</div>' +
          '<div class="product-card__actions">' +
            '<a href="boutique.html?produit=' + product.id + '" class="btn btn--ghost btn--sm">Détails</a>' +
            '<button class="btn btn--dark btn--sm" type="button" data-add="' + product.id + '">' +
              '<i class="fa-solid fa-bag-shopping" aria-hidden="true"></i> Panier' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  };

  // Animation "reveal" à l'apparition
  SS.ui = SS.ui || {};
  SS.ui.reveal = function (container) {
    if (!('IntersectionObserver' in window)) {
      container.querySelectorAll('.reveal').forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    container.querySelectorAll('.reveal').forEach(function (n) { io.observe(n); });
  };
  SS.ui.qsa = function (sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); };
  SS.ui.qs  = function (sel, ctx) { return (ctx || document).querySelector(sel); };
})();
