/* =============================================================================
   SOLESTEP — FAVORIS (localStorage)
   ============================================================================= */
(function () {
  'use strict';
  const SS = window.SS;
  if (!SS) return;
  const KEY = 'solestep_favs_v1';
  const qsa = SS.ui.qsa;

  const Fav = {
    ids: [],
    load: function () {
      try { this.ids = JSON.parse(localStorage.getItem(KEY) || '[]'); }
      catch (e) { this.ids = []; }
    },
    save: function () {
      localStorage.setItem(KEY, JSON.stringify(this.ids));
      this.sync();
    },
    has: function (id) { return this.ids.includes(id); },
    toggle: function (id) {
      const i = this.ids.indexOf(id);
      if (i === -1) this.ids.push(id);
      else this.ids.splice(i, 1);
      this.save();
    },
    sync: function () {
      const n = this.ids.length;
      qsa('#favCount').forEach(function (b) { b.textContent = n; b.hidden = n === 0; });
      qsa('[data-fav]').forEach(function (btn) {
        const active = Fav.has(btn.getAttribute('data-fav'));
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.innerHTML = '<i class="fa-' + (active ? 'solid' : 'regular') + ' fa-heart" aria-hidden="true"></i>';
      });
    }
  };

  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-fav]');
    if (!btn) return;
    Fav.toggle(btn.getAttribute('data-fav'));
  });

  Fav.load();
  Fav.sync();
  SS.Favoris = Fav;
})();