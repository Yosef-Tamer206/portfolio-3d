(function () {
  var el = document.getElementById('typeTrack');
  if (!el) return;
  var full = el.getAttribute('data-text') || el.textContent;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  el.textContent = '';
  var i = 0;
  var TYPE_MS = 75, DEL_MS = 40, HOLD_MS = 2000, REST_MS = 600;
  function type() {
    i++;
    el.textContent = full.slice(0, i);
    if (i < full.length) setTimeout(type, TYPE_MS);
    else setTimeout(erase, HOLD_MS);
  }
  function erase() {
    i--;
    el.textContent = full.slice(0, i);
    if (i > 0) setTimeout(erase, DEL_MS);
    else setTimeout(type, REST_MS);
  }
  setTimeout(type, 500);
})();
