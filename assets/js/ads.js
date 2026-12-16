/* ==========================================================================
   assets/js/ads.js — 주문의뢰 · 협업 · 광고 페이지
   · 3개 탭 전환 · 유형별 문의 양식 복사 / mailto 접수
   · 서버 없음 (전송은 사용자의 메일 앱으로)
   ========================================================================== */
(function () {
  'use strict';

  var MAIL = 'jaw00214@naver.com';
  var tabsWrap = document.querySelector('[data-ad-tabs]');
  var tabs = tabsWrap ? Array.prototype.slice.call(tabsWrap.querySelectorAll('[data-tab]')) : [];
  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-panel]'));

  var SUBJECTS = {
    order: '[모찌랩] 주문 의뢰',
    collab: '[모찌랩] 협업·제휴 제안',
    banner: '[모찌랩] 배너·스폰서 입점 문의'
  };

  /* ---------- 탭 ---------- */
  function activate(name, opts) {
    opts = opts || {};
    var found = false;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-tab') === name;
      if (on) found = true;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (p) {
      var on = p.getAttribute('data-panel') === name;
      p.hidden = !on;
    });
    if (!found) return;
    if (opts.scroll) {
      var panel = document.querySelector('[data-panel="' + name + '"]');
      if (panel) {
        var top = panel.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    }
    if (opts.hash !== false) {
      try { history.replaceState(null, '', '#' + name); } catch (e) {}
    }
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      activate(t.getAttribute('data-tab'), { scroll: false });
    });
    t.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(t);
      if (e.key === 'ArrowRight') { e.preventDefault(); tabs[(i + 1) % tabs.length].focus(); tabs[(i + 1) % tabs.length].click(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); var p = tabs[(i - 1 + tabs.length) % tabs.length]; p.focus(); p.click(); }
    });
  });

  /* ---------- 상단 3창구 카드 ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-goto]'), function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      activate(a.getAttribute('data-goto'), { scroll: true });
    });
  });

  /* ---------- 양식 → 텍스트 ---------- */
  function fieldLabel(el) {
    var label = el.id ? document.querySelector('label[for="' + el.id + '"]') : null;
    return label ? label.textContent.trim() : (el.name || '');
  }

  function formLines(form) {
    var lines = [];
    Array.prototype.forEach.call(form.querySelectorAll('input, select, textarea'), function (el) {
      if (el.type === 'checkbox' || el.type === 'radio') return;
      var v = (el.value || '').trim();
      if (!v) return;
      lines.push('· ' + fieldLabel(el) + ': ' + v);
    });
    return lines;
  }

  function subjectFor(form) {
    var kind = form.getAttribute('data-inquiry');
    var base = SUBJECTS[kind] || '[모찌랩] 문의';
    var who = form.querySelector('input[type="text"]');
    var name = who && (who.value || '').trim();
    return name ? base + ' — ' + name : base;
  }

  function bodyFor(form) {
    var head = subjectFor(form).replace('[모찌랩] ', '');
    var lines = formLines(form);
    var text = head + '\n\n' + (lines.length ? lines.join('\n') : '(내용을 적어주세요)');
    var panel = form.getAttribute('data-inquiry');
    var tail = panel === 'order'
      ? '사이트: https://jeong-cl-wq.github.io/ads.html'
      : '사이트: https://jeong-cl-wq.github.io/ads.html';
    return text + '\n\n' + tail;
  }

  function mailto(form) {
    return 'mailto:' + MAIL +
      '?subject=' + encodeURIComponent(subjectFor(form)) +
      '&body=' + encodeURIComponent(bodyFor(form));
  }

  function copyText(text, done) {
    var ok = function () { if (done) { done.classList.add('is-on'); setTimeout(function () { done.classList.remove('is-on'); }, 2400); } toast('양식을 복사했어요. 메일 본문에 붙여넣으세요.'); };
    var fb = function () {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select();
        var r = document.execCommand('copy');
        document.body.removeChild(ta);
        r ? ok() : toast('복사가 안 됐어요. 직접 선택해 복사해 주세요.');
      } catch (e) { toast('복사가 안 됐어요. 직접 선택해 복사해 주세요.'); }
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fb);
    else fb();
  }

  Array.prototype.forEach.call(document.querySelectorAll('form[data-inquiry]'), function (form) {
    var copyBtn = form.querySelector('[data-copy-form]');
    var done = form.querySelector('[data-form-done]');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var kind = form.getAttribute('data-inquiry');
      var need = ['이름', '연락처'].filter(function () { return true; });
      /* 필수 항목 확인: data-required 표시가 아니어도 첫 두 입력이 비면 알려줍니다 */
      var first = form.querySelector('input[type="text"]');
      var contact = form.querySelector('input[id$="-contact"]');
      if (first && !first.value.trim()) { first.focus(); toast('가게·브랜드 이름을 먼저 적어주세요.'); return; }
      if (contact && !contact.value.trim()) { contact.focus(); toast('답장받을 연락처를 적어주세요.'); return; }
      window.location.href = mailto(form);
      toast('메일 앱을 열었습니다. 보내기만 누르면 접수됩니다.');
      if (kind) { /* no-op */ }
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () { copyText(bodyFor(form), done); });
    }
  });

  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'copy-toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }

  /* ---------- 상품 카드 → 양식 미리 채우기 ---------- */
  var FILL = {
    package: { tab: 'order', select: 'o-item', value: '올인원 패키지' },
    custom: { tab: 'order', select: 'o-item', value: '맞춤 PDF·툴' },
    mall: { tab: 'order', select: 'o-item', value: '쇼핑몰 구축·상세페이지' },
    detail: { tab: 'order', select: 'o-item', value: '상세페이지 단품' },
    'collab-trial': { tab: 'collab', select: 'c-type', value: '제품 체험단' },
    'collab-group': { tab: 'collab', select: 'c-type', value: '공동구매(공구)' },
    'collab-content': { tab: 'collab', select: 'c-type', value: '콘텐츠 협업' }
  };

  Array.prototype.forEach.call(document.querySelectorAll('[data-fill]'), function (a) {
    a.addEventListener('click', function () {
      var cfg = FILL[a.getAttribute('data-fill')];
      if (!cfg) return;
      activate(cfg.tab, { scroll: false, hash: false });
      var sel = document.getElementById(cfg.select);
      if (sel) {
        Array.prototype.forEach.call(sel.options, function (o) {
          if (o.value === cfg.value) sel.value = cfg.value;
        });
      }
      var form = document.querySelector('form[data-inquiry="' + cfg.tab + '"]');
      if (form) {
        setTimeout(function () {
          var top = form.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: top, behavior: 'smooth' });
          var first = form.querySelector('input[type="text"]');
          if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 420);
        }, 40);
      }
    });
  });

  /* ---------- 진입 해시 ---------- */
  (function boot() {
    var h = (location.hash || '').replace('#', '');
    var map = { order: 'order', 'order-form': 'order', collab: 'collab', 'collab-form': 'collab', banner: 'banner', 'banner-form': 'banner' };
    var target = map[h];
    if (target) activate(target, { scroll: !!h && h.indexOf('-form') < 0 ? false : false, hash: false });
    else activate('order', { hash: false });

    window.addEventListener('hashchange', function () {
      var k = map[(location.hash || '').replace('#', '')];
      if (k) activate(k, { hash: false });
    });
  })();
})();
