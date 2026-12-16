/* ==========================================================================
   assets/js/ui.js — 공통 UI (모든 페이지)
   · 상단 공지 회전 · 스크롤 시 헤더 그림자 · 모바일 드로어
   ========================================================================== */
(function () {
  'use strict';

  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* 상단 공지 회전 */
  (function notices() {
    var items = $$('.noticebar__item');
    if (items.length < 2) return;
    var i = 0;
    setInterval(function () {
      items[i].classList.remove('is-on');
      i = (i + 1) % items.length;
      items[i].classList.add('is-on');
    }, 4200);
  })();

  /* 헤더 + 드로어 */
  (function header() {
    var head = document.querySelector('.site-head');
    var onScroll = function () {
      if (!head) return;
      head.classList.toggle('is-stuck', window.scrollY > 6);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var burger = document.querySelector('.burger');
    var drawer = document.getElementById('drawer');
    if (!burger || !drawer) return;

    function open() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      burger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      var first = drawer.querySelector('a, button');
      if (first) first.focus();
    }
    function close() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      burger.focus();
    }
    burger.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) close(); else open();
    });
    $$('[data-drawer-close]', drawer).forEach(function (b) { b.addEventListener('click', close); });
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) close();
    });
  })();

  /* 스크롤 등장 (.reveal) — 모든 페이지 공통 */
  (function revealScan() {
    var pending = function () {
      return Array.prototype.slice.call(document.querySelectorAll('.reveal:not(.is-in):not([data-rv])'));
    };
    if (!('IntersectionObserver' in window)) {
      pending().forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    function scan() {
      pending().forEach(function (el) { el.setAttribute('data-rv', '1'); io.observe(el); });
    }
    scan();
    window.revealScan = scan;
  })();
})();
