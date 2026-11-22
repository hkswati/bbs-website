/* Beyond Borders site script (replaces the Airspace theme's script.js,
   which depends on plugins we don't load). Runs after jQuery + Bootstrap. */
(function ($) {
  'use strict';

  // Shadow on the sticky header once the page scrolls
  var $header = $('.navigation');
  function onScroll() { $header.toggleClass('is-scrolled', window.scrollY > 10); }
  $(window).on('scroll', onScroll);
  onScroll();

  // Desktop: open the Services dropdown on hover; the link itself goes to /services/
  var desktop = window.matchMedia('(min-width: 992px)');
  $('.navigation .dropdown').on('mouseenter', function () {
    if (desktop.matches) $(this).addClass('open');
  }).on('mouseleave', function () {
    if (desktop.matches) $(this).removeClass('open');
  });
  $('.navigation .dropdown > .dropdown-toggle').on('click', function (e) {
    if (desktop.matches) { e.stopPropagation(); window.location = this.href; }
  });

  // Count-up animation for the stats band, run once when it scrolls into view
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target, target = parseInt(el.getAttribute('data-count'), 10), start = null;
        io.unobserve(el);
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / 1200, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) window.requestAnimationFrame(step);
        }
        window.requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { el.textContent = '0'; io.observe(el); });
  }
})(jQuery);
