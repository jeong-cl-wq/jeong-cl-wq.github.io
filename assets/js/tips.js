/* ==========================================================================
   assets/js/tips.js — 세탁·살림 꿀팁 게시판
   · data/tips.js 의 10편을 렌더링, 카테고리 필터 + 검색
   · 카드 클릭 시 상세 모달(재료·순서·주의·추천 상품)
   ========================================================================== */
(function () {
  'use strict';

  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var $ = function (s, r) { return (r || document).querySelector(s); };

  var tips = window.TIP_TIPS || [];
  var cats = window.TIP_CATS || [];
  var listEl = $('#tip-list');
  var countEl = $('#tip-count');
  var emptyEl = $('#tip-empty');
  var searchEl = $('#tip-search');
  var state = { cat: 'all', q: '' };

  var ICONS = {
    laundry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3.5 4 6 7 6 10a6 6 0 0 1-12 0c0-3 2.5-6 6-10z"/></svg>',
    care: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7a2.5 2.5 0 1 1 2.5-2.5"/><path d="M12 7v3l-8 6v5h16v-5l-8-6"/></svg>',
    kitchen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M5 9h14M9 6h.01M9 13v4"/></svg>',
    baby: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v3H9zM8 6h8l1.5 13a2 2 0 0 1-2 2H8.5a2 2 0 0 1-2-2z"/><path d="M10 12h4M10 16h4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg>'
  };

  function matches(t) {
    if (state.cat !== 'all' && t.cat !== state.cat) return false;
    if (!state.q) return true;
    var hay = (t.title + ' ' + t.summary + ' ' + t.tags.join(' ') + ' ' + t.catLabel).toLowerCase();
    return hay.indexOf(state.q.toLowerCase()) > -1;
  }

  function card(t) {
    return '' +
      '<button type="button" class="tipcard" data-tip="' + t.id + '">' +
        '<div class="tipcard__top">' +
          '<span class="tipcard__cat">' + ICONS[t.cat] + t.catLabel + '</span>' +
          '<span class="tipcard__time">' + ICONS.clock + t.time + '</span>' +
        '</div>' +
        '<h3>' + t.title + '</h3>' +
        '<p>' + t.summary + '</p>' +
        '<div class="tipcard__tags">' + t.tags.slice(0, 3).map(function (g) { return '<span>#' + g + '</span>'; }).join('') + '</div>' +
        '<span class="tipcard__foot">자세히 보기 ' + ICONS.arrow + '</span>' +
      '</button>';
  }

  function render() {
    if (!listEl) return;
    var list = tips.filter(matches);
    listEl.innerHTML = list.map(card).join('');
    if (countEl) countEl.innerHTML = '<b>' + list.length + '</b>편';
    if (emptyEl) emptyEl.hidden = list.length !== 0;
    $$('.tipcard', listEl).forEach(function (el) {
      el.addEventListener('click', function () { openTip(el.getAttribute('data-tip')); });
    });
  }

  function setCat(id) {
    state.cat = id;
    $$('[data-cat]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-cat') === id ? 'true' : 'false');
    });
    render();
  }

  $$('[data-cat]').forEach(function (btn) {
    btn.addEventListener('click', function () { setCat(btn.getAttribute('data-cat')); });
  });

  if (searchEl) {
    searchEl.addEventListener('input', function () {
      state.q = searchEl.value.trim();
      if (state.q && state.cat !== 'all') setCat('all');  // 검색은 전체 범위에서
      else render();
    });
  }

  /* ---------- 상세 모달 ---------- */
  var modal = $('#tmodal');
  var lastFocus = null;

  function openTip(id) {
    var t = tips.filter(function (x) { return x.id === id; })[0];
    if (!t || !modal) return;
    lastFocus = document.activeElement;
    $('#tm-cat').innerHTML = ICONS[t.cat] + t.catLabel;
    $('#tm-time').textContent = t.time;
    $('#tm-level').textContent = '난이도 ' + t.level;
    $('#tm-title').textContent = t.title;
    $('#tm-sub').textContent = t.summary;
    $('#tm-chips').innerHTML = t.tags.map(function (g) { return '<span>#' + g + '</span>'; }).join('');
    $('#tm-mat').innerHTML = t.materials.map(function (m) { return '<span>' + m + '</span>'; }).join('');
    $('#tm-steps').innerHTML = t.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('');
    $('#tm-warn').innerHTML = '<strong>주의할 점</strong><ul>' + t.warn.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul>';
    var promoBox = $('.tmodal__promo', modal);
    if (t.promo) {
      $('#tm-promo-kind').textContent = t.promo.kind;
      $('#tm-promo-title').textContent = t.promo.title;
      $('#tm-promo-text').textContent = t.promo.text;
      $('#tm-promo-link').href = t.promo.href;
      if (promoBox) promoBox.style.display = '';
    } else if (promoBox) {
      promoBox.style.display = 'none';
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var c = $('.modal__close', modal);
    if (c) c.focus();
    if (history.replaceState) history.replaceState(null, '', '#tip=' + t.id);
  }

  function closeTip() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    if (history.replaceState) history.replaceState(null, '', location.pathname);
  }

  if (modal) {
    $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', closeTip); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeTip();
      if (e.key === 'Tab' && modal.classList.contains('is-open')) {
        var f = $$('a[href], button:not([disabled])', modal).filter(function (el) { return el.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  render();

  (function deepLink() {
    var m = (location.hash || '').match(/^#tip=(.+)$/);
    if (m && tips.some(function (t) { return t.id === m[1]; })) {
      setTimeout(function () { openTip(m[1]); }, 80);
    }
  })();
})();
