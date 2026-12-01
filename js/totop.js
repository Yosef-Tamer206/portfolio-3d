(function () {
  var btn = document.getElementById('toTop');
  if (!btn) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ticking = false;
  function check() {
    ticking = false;
    var doc = document.documentElement;
    var atBottom = window.innerHeight + window.pageYOffset >= doc.scrollHeight - 80;
    var scrollable = doc.scrollHeight > window.innerHeight + 200;
    var on = atBottom && scrollable;
    btn.classList.toggle('show', on);
    btn.tabIndex = on ? 0 : -1;
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(check); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
  check();
})();
