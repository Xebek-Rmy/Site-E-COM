/* =============================================================================
   SOLESTEP — COLLECTIONS : compte le nombre de modèles par collection
   ============================================================================= */
(function () {
  'use strict';
  const SS = window.SS;
  if (!SS) return;

  document.querySelectorAll('[data-collection]').forEach(function (node) {
    const [key, value] = node.getAttribute('data-collection').split(':');
    let count = 0;
    if (key === 'promo')  count = SS.PRODUCTS.filter(function (p) { return p.isPromo; }).length;
    else if (key === 'new') count = SS.PRODUCTS.filter(function (p) { return p.isNew; }).length;
    else count = SS.PRODUCTS.filter(function (p) {
      return p[key] === value || (p.tags || []).includes(value);
    }).length;
    node.textContent = count + (count > 1 ? ' modèles' : ' modèle');
  });
})();