/* Alternative skills look: pick a tool, the stage follows. Light auto-cycle. */
(function () {
  var section = document.querySelector('.alt-skills');
  if (!section) return;

  var slides = Array.prototype.slice.call(section.querySelectorAll('.alt-slide'));
  var items = Array.prototype.slice.call(section.querySelectorAll('.alt-item'));
  if (!slides.length || slides.length !== items.length) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current = 0;
  var timer = null;
  var hovering = false;
  var visible = true;

  function show(n) {
    n = (n + slides.length) % slides.length;
    if (n === current) return;
    slides[current].classList.remove('is-on');
    items[current].classList.remove('is-on');
    items[current].setAttribute('aria-selected', 'false');
    current = n;
    slides[current].classList.add('is-on');
    items[current].classList.add('is-on');
    items[current].setAttribute('aria-selected', 'true');
  }

  items.forEach(function (btn, n) {
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', n === 0 ? 'true' : 'false');
    btn.addEventListener('mouseenter', function () { show(n); });
    btn.addEventListener('focus', function () { show(n); });
    btn.addEventListener('click', function () { show(n); });
  });

  if (reduce) return;

  function start() {
    if (timer || !visible || hovering) return;
    timer = setInterval(function () {
      if (!hovering && visible) show(current + 1);
    }, 4500);
  }
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  section.addEventListener('mouseenter', function () { hovering = true; stop(); });
  section.addEventListener('mouseleave', function () { hovering = false; start(); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        visible = e.isIntersecting;
        if (visible) start(); else stop();
      });
    }, { threshold: 0.25 }).observe(section);
  } else {
    start();
  }
})();
