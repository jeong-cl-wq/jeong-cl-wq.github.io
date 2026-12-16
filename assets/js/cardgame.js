/* ==========================================================================
   assets/js/cardgame.js — 짝맞추기 (살림 아이템 8쌍 · 4×4)
   · 기록은 메모리에만 저장(새로고침 시 초기화) · 서버 없음
   ========================================================================== */
(function () {
  'use strict';

  var root = document.querySelector('[data-match]');
  if (!root) return;

  var SITE = 'https://jeong-cl-wq.github.io/play.html';

  var ITEMS = [
    {
      id: 'washer', name: '세탁기', color: '#1F6FB2',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#1F6FB2" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2.5" width="16" height="19" rx="2.5"/><circle cx="12" cy="14" r="5"/><circle cx="12" cy="14" r="1.6"/><path d="M7.5 6h4"/><circle cx="17" cy="6" r=".9" fill="#1F6FB2"/></svg>'
    },
    {
      id: 'pot', name: '냄비', color: '#D9502A',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#D9502A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M2 11.5 4 10M22 11.5 20 10"/><path d="M8 7c0-1.4 1-1.6 1-3M13 7c0-1.4 1-1.6 1-3"/></svg>'
    },
    {
      id: 'broom', name: '빗자루', color: '#2C6E52',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#2C6E52" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 3 11.5 12"/><path d="M11.5 12 4.5 16l5 4.5L13 13z"/><path d="M7.5 15.5 11 19M9.5 14.2l3.5 3.5"/></svg>'
    },
    {
      id: 'mug', name: '머그컵', color: '#8A5B33',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#8A5B33" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h11v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M15 10h2.5a2.5 2.5 0 0 1 0 5H15"/><path d="M8 4.5V3M11 4.5V3"/></svg>'
    },
    {
      id: 'sponge', name: '수세미', color: '#C79A3E',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#C79A3E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="9" width="17" height="10" rx="3"/><path d="M7 13h.01M11 15.5h.01M15 12.5h.01M18 15h.01M9 17h.01"/><path d="M12 9V5"/></svg>'
    },
    {
      id: 'glove', name: '고무장갑', color: '#6047E0',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#6047E0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 21v-6l-1.6-3.2a2 2 0 0 1 3.4-2L10 12V6a1.8 1.8 0 0 1 3.6 0v5-1.4a1.8 1.8 0 0 1 3.6 0V12a1.8 1.8 0 0 1 3.4.7L20 17c-.6 2.4-2 4-4.6 4z"/></svg>'
    },
    {
      id: 'plant', name: '화분', color: '#4E9376',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#4E9376" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 13h10l-1.4 7.5H8.4z"/><path d="M12 13V8"/><path d="M12 9c-3 0-4.5-1.4-4.5-4C10.5 5 12 6.4 12 9z"/><path d="M12 7.5c0-2.4 1.5-3.6 4.2-3.6C16.2 6 14.6 7.5 12 7.5z"/></svg>'
    },
    {
      id: 'iron', name: '다리미', color: '#B03C1B',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#B03C1B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h18v2.5H3z"/><path d="M5 17v-3a6 6 0 0 1 6-6h6.5a2.5 2.5 0 0 1 2.5 2.5V17"/><path d="M12.5 8V5.5A1.5 1.5 0 0 1 14 4h3"/><path d="M9 12h5"/></svg>'
    }
  ];

  var boardEl = root.querySelector('[data-match-board]');
  var movesEl = root.querySelector('[data-match-moves]');
  var pairsEl = root.querySelector('[data-match-pairs]');
  var timeEl = root.querySelector('[data-match-time]');
  var overEl = root.querySelector('[data-match-over]');
  var restartBtns = root.querySelectorAll('[data-match-restart]');

  var deck = [];
  var first = null;
  var locked = false;
  var moves = 0;
  var pairs = 0;
  var startedAt = 0;
  var timerId = null;
  var best = null; // 이번 방문 중 최고 기록(메모리)

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function fmtTime(ms) {
    var s = Math.floor(ms / 1000);
    var m = Math.floor(s / 60);
    s = s % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function tick() {
    if (!startedAt) return;
    if (timeEl) timeEl.textContent = fmtTime(Date.now() - startedAt);
  }

  function startTimer() {
    if (startedAt) return;
    startedAt = Date.now();
    timerId = setInterval(tick, 300);
  }

  function stopTimer() {
    if (timerId) clearInterval(timerId);
    timerId = null;
  }

  function build() {
    deck = [];
    ITEMS.forEach(function (item) {
      deck.push({ key: item.id, item: item });
      deck.push({ key: item.id, item: item });
    });
    shuffle(deck);

    first = null; locked = false; moves = 0; pairs = 0;
    startedAt = 0; stopTimer();
    if (movesEl) movesEl.textContent = '0';
    if (pairsEl) pairsEl.textContent = '0 / ' + ITEMS.length;
    if (timeEl) timeEl.textContent = '0:00';
    if (overEl) overEl.hidden = true;

    var html = '';
    deck.forEach(function (card, i) {
      html +=
        '<button class="mcard" type="button" data-i="' + i + '" aria-label="카드 ' + (i + 1) + ', 뒤집기">' +
          '<span class="mcard__inner">' +
            '<span class="mcard__face mcard__back" aria-hidden="true">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="#F7EFDF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 4 8v8l8 4 8-4V8z"/><path d="M4 8l8 4 8-4M12 12v8"/></svg>' +
            '</span>' +
            '<span class="mcard__face mcard__front" aria-hidden="true">' + card.item.svg + '</span>' +
          '</span>' +
        '</button>';
    });
    boardEl.innerHTML = html;

    Array.prototype.forEach.call(boardEl.querySelectorAll('.mcard'), function (btn) {
      btn.addEventListener('click', function () { flip(btn); });
    });
  }

  function flip(btn) {
    if (locked) return;
    if (btn.classList.contains('is-open') || btn.classList.contains('is-done')) return;
    var i = parseInt(btn.getAttribute('data-i'), 10);
    var card = deck[i];
    startTimer();
    btn.classList.add('is-open');
    btn.setAttribute('aria-label', '카드 ' + (i + 1) + ', ' + card.item.name);

    if (!first) { first = { btn: btn, i: i }; return; }

    moves++;
    if (movesEl) movesEl.textContent = String(moves);

    if (deck[first.i].key === card.key) {
      first.btn.classList.add('is-done');
      btn.classList.add('is-done');
      first.btn.setAttribute('aria-label', '카드 ' + (first.i + 1) + ', ' + deck[first.i].item.name + ', 짝 맞춤');
      btn.setAttribute('aria-label', '카드 ' + (i + 1) + ', ' + card.item.name + ', 짝 맞춤');
      first = null;
      pairs++;
      if (pairsEl) pairsEl.textContent = pairs + ' / ' + ITEMS.length;
      if (pairs === ITEMS.length) win();
    } else {
      locked = true;
      var a = first;
      first = null;
      a.btn.classList.add('is-wrong');
      btn.classList.add('is-wrong');
      setTimeout(function () {
        a.btn.classList.remove('is-open', 'is-wrong');
        btn.classList.remove('is-open', 'is-wrong');
        a.btn.setAttribute('aria-label', '카드 ' + (a.i + 1) + ', 뒤집기');
        btn.setAttribute('aria-label', '카드 ' + (i + 1) + ', 뒤집기');
        locked = false;
      }, 720);
    }
  }

  function win() {
    stopTimer();
    var ms = startedAt ? Date.now() - startedAt : 0;
    var isBest = !best || moves < best.moves;
    if (isBest) best = { moves: moves, ms: ms };
    if (overEl) {
      overEl.hidden = false;
      overEl.innerHTML =
        '<h3>8쌍 완성! 🎉</h3>' +
        '<p>' + (isBest ? '이번 방문 최고 기록이에요.' : '이번 방문 최고 기록은 ' + best.moves + '번 시도 / ' + fmtTime(best.ms) + '입니다.') + '</p>' +
        '<div class="rec">' +
          '<div><b>' + moves + '번</b><span>시도</span></div>' +
          '<div><b>' + fmtTime(ms) + '</b><span>걸린 시간</span></div>' +
        '</div>' +
        '<div class="row">' +
          '<button class="btn btn--dark" type="button" data-match-restart>한 번 더</button>' +
          '<button class="btn btn--ghost" type="button" data-win-copy>기록 복사</button>' +
        '</div>' +
        '<p class="fcard__note" style="margin-top:8px">기록은 이 화면에서만 유지되고 저장되지 않습니다.</p>';
      overEl.querySelector('[data-match-restart]').addEventListener('click', build);
      overEl.querySelector('[data-win-copy]').addEventListener('click', function () {
        copy('🧩 짝맞추기 8쌍 완성 — ' + moves + '번 시도 / ' + fmtTime(ms) + '\n모찌랩 매일 놀이터 ' + SITE);
      });
    }
  }

  function copy(text) {
    var ok = function () { toast('기록을 복사했어요.'); };
    var fallback = function () {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select();
        var r = document.execCommand('copy');
        document.body.removeChild(ta);
        r ? ok() : toast('복사가 안 됐어요.');
      } catch (e) { toast('복사가 안 됐어요.'); }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok, fallback);
    } else { fallback(); }
  }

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
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2200);
  }

  Array.prototype.forEach.call(restartBtns, function (b) { b.addEventListener('click', build); });

  build();
})();
