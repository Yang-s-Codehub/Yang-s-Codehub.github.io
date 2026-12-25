/* Progressive scroll-reveal. Without this script, all content stays visible. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  var targets = document.querySelectorAll('.section, .card, .feature, .gallery figure, .dl');
  if (!targets.length) return;

  var root = document.documentElement;
  root.classList.add('js-motion');

  targets.forEach(function (el) {
    el.classList.add('reveal');
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      var el = entry.target;
      var siblings = el.parentElement
        ? Array.prototype.filter.call(el.parentElement.children, function (child) {
            return child.classList.contains('reveal');
          })
        : [el];

      el.style.transitionDelay = (Math.min(siblings.indexOf(el), 7) * 55) + 'ms';
      el.classList.add('in');
      observer.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

  targets.forEach(function (el) {
    observer.observe(el);
  });
})();
