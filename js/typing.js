(function () {
  var el = document.getElementById('typeTrack');
  if (!el) return;
  var full = el.getAttribute('data-text') || el.textContent;
  var caret = el.parentNode.querySelector('.type-caret');
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  el.textContent = '';
  var i = 0;
  function tick() {
    i++;
    el.textContent = full.slice(0, i);
    if (i < full.length) setTimeout(tick, 75);
  }
  setTimeout(tick, 500);
})();
