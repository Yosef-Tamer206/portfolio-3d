/* Scroll reveal for Work, Events and Contact. Light, runs once per element. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  var groups = [
    ['.section-head', null],
    ['.case', '.case-shot, .case-info'],
    ['.event', '.event-photos, .event-body'],
    ['.contact-card', null],
    ['.footer', null]
  ];
  var items = [];
  groups.forEach(function (g) {
    document.querySelectorAll(g[0]).forEach(function (host) {
      var kids = g[1] ? host.querySelectorAll(g[1]) : [host];
      kids.forEach(function (el, i) {
        el.classList.add('rv');
        el.style.setProperty('--rv-d', (i * 90) + 'ms');
        items.push(el);
      });
    });
  });
  if (!items.length) return;
  document.documentElement.classList.add('js-rv');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('rv-in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  items.forEach(function (el) { io.observe(el); });

  /* Safety: never leave anything hidden if the observer is slow. */
  setTimeout(function () {
    items.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('rv-in');
    });
  }, 1500);
})();
