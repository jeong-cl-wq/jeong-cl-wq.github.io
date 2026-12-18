/* ==========================================================================
   assets/js/hub.js — 통합 자사몰(index.html) 동작
   · data/products.js 를 읽어 상품 그리드 렌더링
   · 카테고리 필터 · 상세 모달 · 주문/입고 문의 mailto
   · 공지 회전 · 모바일 드로어 · 스크롤 등장
   ========================================================================== */
(function () {
  'use strict';

  var MAIL = 'jaw00214@naver.com';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var won = window.HUB_WON || function (n) { return String(n); };
  var products = window.HUB_PRODUCTS || [];

  /* 공지 회전·헤더·드로어는 assets/js/ui.js 가 담당합니다. */

  /* ---------- 3. 상품 그리드 ---------- */
  var grid = $('#product-grid');
  var countEl = $('#product-count');
  var emptyEl = $('#product-empty');
  var currentCat = 'all';

  function rate(p) {
    if (!p.orig || p.orig <= p.price) return '';
    return Math.round((p.orig - p.price) / p.orig * 100) + '%';
  }

  function mailtoFor(p, kind) {
    var subject = '[모찌랩] ' + p.name + (kind === 'order' ? ' 주문 문의' : ' 입고·재고 문의');
    var body = '안녕하세요, 모찌랩 스토어에서 문의드립니다.\n\n'
      + '· 상품명: ' + p.name + '\n'
      + '· 옵션: ' + (p.opt || '-') + '\n'
      + '· 희망 수량: 1개\n'
      + '· 표시 가격: ' + won(p.price) + '원 (예시 가격)\n\n'
      + '재고와 배송 가능일, 결제 방법을 알려주세요.\n'
      + '받으실 분 성함 / 연락처 / 주소는 회신 후 전달드리겠습니다.\n';
    return 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function cardHTML(p) {
    var r = rate(p);
    var badge = p.badge
      ? '<span class="badge badge--' + p.badge.type + '">' + p.badge.label + '</span>'
      : '';
    return '' +
      '<article class="pcard" data-id="' + p.id + '">' +
        '<div class="pcard__art" style="background:' + p.tint + '">' +
          '<div class="pcard__badges"><span class="badge badge--sample">샘플 큐레이션(예시)</span>' + badge + '</div>' +
          '<span class="pcard__fav" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.35-7-9.2A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7 2.8C19 15.65 12 20 12 20z" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
          p.art +
        '</div>' +
        '<div class="pcard__body">' +
          '<div class="pcard__brand">' + p.brand + ' · ' + p.catLabel + '</div>' +
          '<h3 class="pcard__name">' + p.name + '</h3>' +
          '<div class="pcard__opt">' + p.opt + '</div>' +
          '<div class="pcard__price">' +
            (r ? '<span class="rate">' + r + '</span>' : '') +
            '<span class="now">' + won(p.price) + '<small>원</small></span>' +
            (p.orig && p.orig > p.price ? '<span class="was">' + won(p.orig) + '원</span>' : '') +
          '</div>' +
          '<div class="pcard__flags">' + p.flags.map(function (f) { return '<span>' + f + '</span>'; }).join('') + '</div>' +
          '<div class="pcard__cta">' +
            '<button type="button" class="btn btn--dark" data-open="' + p.id + '">상세 보기</button>' +
            '<a class="btn btn--ghost" href="' + mailtoFor(p, 'ask') + '">문의</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderGrid(cat) {
    if (!grid) return;
    currentCat = cat || 'all';
    var list = products.filter(function (p) { return currentCat === 'all' || p.cat === currentCat; });
    grid.innerHTML = list.map(cardHTML).join('');
    if (countEl) countEl.innerHTML = '<b>' + list.length + '</b>개 상품';
    if (emptyEl) emptyEl.hidden = list.length !== 0;
    $$('.pcard', grid).forEach(function (card) {
      card.classList.add('reveal');
      card.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        openModal(card.getAttribute('data-id'));
      });
      card.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a,button')) {
          e.preventDefault();
          openModal(card.getAttribute('data-id'));
        }
      });
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', card.querySelector('.pcard__name').textContent + ' 상세 보기');
    });
    observeReveal();
  }

  $$('.filters button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('.filters button').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      renderGrid(btn.getAttribute('data-cat'));
    });
  });

  /* ---------- 4. 상품 상세 모달 ---------- */
  var modal = $('#pmodal');
  var lastFocus = null;

  function openModal(id) {
    var p = products.filter(function (x) { return x.id === id; })[0];
    if (!p || !modal) return;
    lastFocus = document.activeElement;
    $('#pm-art').innerHTML = p.art;
    $('#pm-badges').innerHTML =
      '<span class="badge badge--sample">샘플 큐레이션(예시)</span>' +
      (p.badge ? '<span class="badge badge--' + p.badge.type + '">' + p.badge.label + '</span>' : '');
    $('#pm-brand').textContent = p.brand + ' · ' + p.catLabel;
    $('#pm-title').textContent = p.name;
    $('#pm-desc').textContent = p.desc;
    var r = rate(p);
    $('#pm-price').innerHTML =
      (r ? '<span class="rate">' + r + '</span>' : '') +
      '<span class="now">' + won(p.price) + '원</span>' +
      (p.orig && p.orig > p.price ? '<span class="was">' + won(p.orig) + '원</span>' : '');
    $('#pm-spec').innerHTML = p.spec.map(function (row) {
      return '<dt>' + row[0] + '</dt><dd>' + row[1] + '</dd>';
    }).join('');
    $('#pm-points').innerHTML = p.points.map(function (t) {
      return '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6 9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + t + '</span></li>';
    }).join('');
    $('#pm-order').href = mailtoFor(p, 'order');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var closeBtn = $('.modal__close', modal);
    if (closeBtn) closeBtn.focus();
    if (history.replaceState) history.replaceState(null, '', '#p=' + p.id);
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search + '#digital');
  }

  if (modal) {
    $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', closeModal); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'Tab' && modal.classList.contains('is-open')) {
        var focusables = $$('a[href], button:not([disabled])', modal).filter(function (el) { return el.offsetParent !== null; });
        if (!focusables.length) return;
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- 5. 스크롤 등장 ---------- */
  var io = null;
  function observeReveal() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    $$('.reveal:not(.is-in):not([data-rv])').forEach(function (el) { el.setAttribute('data-rv', '1'); io.observe(el); });
  }

  /* ---------- 6. 초기화 ---------- */
  renderGrid('all');
  observeReveal();

  // ?p=상품ID 또는 #p=상품ID 로 들어오면 해당 상품 상세를 바로 엽니다.
  (function deepLink() {
    var q = new URLSearchParams(location.search).get('p');
    var h = (location.hash || '').replace(/^#?p=/, '');
    var id = q || (location.hash.indexOf('p=') > -1 ? h : '');
    if (id && products.some(function (p) { return p.id === id; })) {
      setTimeout(function () { openModal(id); }, 60);
    }
  })();
})();
