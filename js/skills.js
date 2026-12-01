/* Skills section: gentle reveal on scroll. */
(function () {
  var section = document.querySelector('.skills');
  if (!section) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    section.classList.add('is-in');
    return;
  }

  function inView() {
    var r = section.getBoundingClientRect();
    return r.top < window.innerHeight * 0.92 && r.bottom > 0;
  }
  if (inView()) {
    section.classList.add('is-in');
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        section.classList.add('is-in');
        io.unobserve(section);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  io.observe(section);
})();
