/* =====================================================================
   Kółko i Krzyżyk — interakcje frontu
   Lekkie, vanilla JS, bez zależności. Bezpieczne dla Theme Editor.
   ===================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Scroll reveal (IntersectionObserver) ---- */
  function initReveal() {
    var els = document.querySelectorAll('.ttt-reveal');
    if (!els.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---- Sticky CTA: pokaż po opuszczeniu hero ---- */
  function initSticky() {
    var bar = document.querySelector('[data-ttt-sticky]');
    if (!bar) return;
    var anchor = document.querySelector('[data-ttt-hero-cta]') || document.querySelector('[data-ttt-hero]');
    if (!anchor || !('IntersectionObserver' in window)) { bar.classList.add('is-visible'); return; }
    var io = new IntersectionObserver(function (entries) {
      // gdy kotwica hero zniknie z widoku -> pokaż sticky
      bar.classList.toggle('is-visible', !entries[0].isIntersecting);
    }, { threshold: 0 });
    io.observe(anchor);
  }

  /* ---- Smooth scroll dla CTA-kotwic w obrębie strony ---- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"][data-ttt-scroll]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var t = document.querySelector(a.getAttribute('href'));
        if (!t) return;
        e.preventDefault();
        t.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      });
    });
  }

  function init() { initReveal(); initSticky(); initSmoothScroll(); }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }

  // Theme Editor: re-inicjalizacja po przeładowaniu sekcji
  document.addEventListener('shopify:section:load', init);
})();
