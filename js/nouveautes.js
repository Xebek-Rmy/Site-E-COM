/* =============================================================================
   SOLESTEP — NOUVEAUTÉS
   ============================================================================= */
// compteur de nouveautés
const counter = document.getElementById('newCount');
if (counter) counter.textContent = items.length;

   (function () {
  'use strict';
  const SS = window.SS;
  if (!SS) return;
  const grid = document.getElementById('newGrid');
  if (!grid) return;

  const items = SS.PRODUCTS.filter(function (p) { return p.isNew; });
  if (!items.length) {
    grid.innerHTML = '<p class="empty-state">Aucune nouveauté pour le moment. Revenez bientôt.</p>';
    return;
  }

  grid.innerHTML = items.map(function (p, i) { return SS.cardHTML(p, i); }).join('');
  SS.ui.reveal(grid);
  if (SS.Favoris) SS.Favoris.sync();
})();