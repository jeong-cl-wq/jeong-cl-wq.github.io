/* ==========================================================================
   assets/js/community.js — 생활 수다방 (세대별 게시판 · 글·댓글·좋아요)
   · 서버 없음. 내가 쓴 글·좋아요·댓글은 이 브라우저(localStorage)에만 저장됩니다.
   · 예시 글은 두지 않습니다. 방문자가 쓴 글만 표시합니다.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.querySelector('[data-board]');
  if (!root) return;

  var KEY = 'mochilab_hub_board_v1';

  var BOARDS = [
    {
      id: 'all', label: '전체 수다방', short: '전체',
      guide: '세대별 방과 공구·제보방의 새 글을 한 번에 봅니다. 오늘 올라온 이야기부터 훑어보세요.',
      topics: ['새 글', '오늘의 수다', '꿀템', '공구']
    },
    {
      id: 'g1020', label: '1020 트렌드·꿀템·취업/부업방', short: '1020',
      guide: '자취·사회생활 첫 살림, 요즘 뜨는 살림템, 취업·부업 준비 이야기를 나눕니다.',
      topics: ['자취 살림', '꿀템 후기', '알바·부업', '면접·취업', '가성비 템']
    },
    {
      id: 'g3040', label: '3040 살림·재테크·육아방', short: '3040',
      guide: '맞벌이 살림, 가계부와 고정비, 아이 용품과 육아 고민처럼 매일 부딪히는 이야기를 나눕니다.',
      topics: ['가계부', '고정비 점검', '육아용품', '아이 옷·세탁', '맞벌이 살림']
    },
    {
      id: 'g5060', label: '5060+ 은퇴·여가·살림방', short: '5060+',
      guide: '부모님 댁 살림, 은퇴 준비와 취미·여가 이야기를 나눕니다.',
      topics: ['부모님 살림', '은퇴 준비', '취미·여가', '안전 손잡이']
    },
    {
      id: 'group', label: '공구 요청 · 꿀팁 제보방', short: '공구·제보',
      guide: '같이 사면 싼 물건(공동구매) 모집과, 직접 써보고 알게 된 살림 꿀팁을 올리는 방입니다.',
      topics: ['공구 모집', '나눔', '꿀팁 제보', '제품 후기']
    }
  ];

  /* 예시 글은 두지 않습니다. 방문자가 쓴 글만 표시합니다. */
  var SAMPLES = [];

  /* ---------- 상태 ---------- */
  var state = { posts: [], liked: {}, comments: {} };
  var boardId = 'all';
  var sort = 'new';
  var query = '';

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var obj = JSON.parse(raw);
      if (obj && typeof obj === 'object') {
        if (Array.isArray(obj.posts)) state.posts = obj.posts.filter(function (p) { return p && p.id && p.text; });
        if (obj.liked && typeof obj.liked === 'object') state.liked = obj.liked;
        if (obj.comments && typeof obj.comments === 'object') state.comments = obj.comments;
      }
    } catch (e) { /* 저장소를 못 쓰면 이번 방문 동안만 동작 */ }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function timeAgo(ts) {
    var diff = Math.max(0, Date.now() - ts);
    var m = Math.floor(diff / 60000);
    if (m < 1) return '방금 전';
    if (m < 60) return m + '분 전';
    var h = Math.floor(m / 60);
    if (h < 24) return h + '시간 전';
    var d = Math.floor(h / 24);
    if (d < 7) return d + '일 전';
    var dt = new Date(ts);
    return dt.getFullYear() + '.' + (dt.getMonth() + 1) + '.' + dt.getDate();
  }

  function boardOf(id) {
    for (var i = 0; i < BOARDS.length; i++) if (BOARDS[i].id === id) return BOARDS[i];
    return BOARDS[0];
  }

  function allPosts() {
    var mine = state.posts.map(function (p) {
      return {
        id: p.id, board: p.board, name: p.name || '익명', title: p.title || '', text: p.text,
        at: p.at, mine: true, sample: false,
        likes: (state.liked[p.id] ? 1 : 0),
        comments: state.comments[p.id] || []
      };
    });
    var samples = SAMPLES.map(function (p) {
      return {
        id: p.id, board: p.board, name: p.name, title: p.title, text: p.text,
        at: 0, mine: false, sample: true,
        likes: (state.liked[p.id] ? 1 : 0),
        comments: state.comments[p.id] || p.comments || []
      };
    });
    return mine.concat(samples);
  }

  /* ---------- 탭 · 안내 ---------- */
  var tabsEl = root.querySelector('[data-board-tabs]');
  var guideEl = root.querySelector('[data-board-guide]');
  var listEl = root.querySelector('[data-board-list]');
  var countEl = root.querySelector('[data-board-count]');

  function renderTabs() {
    var posts = allPosts();
    var html = '';
    BOARDS.forEach(function (b) {
      var n = b.id === 'all' ? posts.length
        : posts.filter(function (p) { return p.board === b.id; }).length;
      html += '<button type="button" data-board-tab="' + b.id + '" aria-pressed="' + (b.id === boardId) + '">' +
        esc(b.label) + '<span class="n">' + n + '</span></button>';
    });
    tabsEl.innerHTML = html;
    Array.prototype.forEach.call(tabsEl.querySelectorAll('[data-board-tab]'), function (btn) {
      btn.addEventListener('click', function () {
        boardId = btn.getAttribute('data-board-tab');
        renderAll();
      });
    });
  }

  function renderGuide() {
    if (!guideEl) return;
    var b = boardOf(boardId);
    guideEl.innerHTML =
      '<div class="bguide">' +
        '<div class="bguide__head"><span class="bguide__label">게시판 안내</span><h3>' + esc(b.label) + '</h3></div>' +
        '<p>' + esc(b.guide) + '</p>' +
        '<div class="bguide__chips">' + b.topics.map(function (t) { return '<span>#' + esc(t) + '</span>'; }).join('') + '</div>' +
      '</div>';
  }

  /* ---------- 글 목록 ---------- */
  function renderList() {
    var q = query.trim().toLowerCase();
    var posts = allPosts().filter(function (p) {
      if (boardId !== 'all' && p.board !== boardId) return false;
      if (!q) return true;
      return (p.title + ' ' + p.text + ' ' + p.name).toLowerCase().indexOf(q) > -1;
    });

    var mine = posts.filter(function (p) { return !p.sample; });
    var samples = posts.filter(function (p) { return p.sample; });

    mine.sort(function (a, b) {
      if (sort === 'like') {
        if (b.likes !== a.likes) return b.likes - a.likes;
        return (b.at || 0) - (a.at || 0);
      }
      return (b.at || 0) - (a.at || 0);
    });

    if (countEl) {
      countEl.innerHTML = q
        ? '검색 결과 <b>' + (mine.length + samples.length) + '</b>개'
        : '<b>' + mine.length + '</b>개 글';
    }

    if (!mine.length && !samples.length) {
      listEl.innerHTML = q
        ? '<div class="post__empty"><b>“' + esc(q) + '” 검색 결과가 없어요.</b>다른 단어로 찾아보거나, 이 이야기를 첫 글로 남겨보세요.</div>'
        : '<div class="post__empty"><b>이 게시판은 아직 조용해요.</b>첫 글을 남겨보세요. 위의 글쓰기 칸에서 바로 올릴 수 있습니다.</div>';
      return;
    }

    var html = '';
    if (mine.length) html += mine.map(postHtml).join('');
    if (samples.length) {
      html += '<p class="plist__note">아래 글은 게시판 분위기를 보여주는 <b>예시</b>입니다. 실제 방문자가 쓴 글이 아니며, 같은 방식으로 새 글을 올리면 위에 표시됩니다.</p>';
      html += samples.map(postHtml).join('');
    }
    listEl.innerHTML = html;
    bindList();
  }

  function postHtml(p) {
    var b = boardOf(p.board);
    var open = p.comments.length > 0 ? '' : ' hidden';
    var catClass = p.board === 'group' ? ' post__cat--group' : (p.board === 'g3040' ? ' post__cat--tip' : (p.board === 'g1020' ? ' post__cat--talk' : ''));
    return '<article class="post' + (p.sample ? ' post--seed' : '') + '" data-post="' + p.id + '">' +
      '<div class="post__top">' +
        '<span class="post__cat' + catClass + '">' + esc(b.short) + '</span>' +

        '<span class="post__name">' + esc(p.name) + '</span>' +
        '<span class="post__time">' + (p.sample ? '안내용 예시' : timeAgo(p.at)) + '</span>' +
        (p.mine ? '<button class="post__del" type="button" data-del="' + p.id + '" aria-label="내 글 삭제">삭제</button>' : '') +
      '</div>' +
      '<h3>' + esc(p.title || '제목 없음') + '</h3>' +
      '<p class="post__text is-clamped">' + esc(p.text) + '</p>' +
      '<div class="post__foot">' +
        '<button class="pbtn' + (state.liked[p.id] ? ' is-liked' : '') + '" type="button" data-like="' + p.id + '" aria-pressed="' + !!state.liked[p.id] + '" aria-label="좋아요">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.3-7-9.2A4 4 0 0 1 12 8a4 4 0 0 1 7 2.8C19 15.7 12 20 12 20z"/></svg>' +
          '<span data-like-count="' + p.id + '">' + p.likes + '</span>' +
        '</button>' +
        '<button class="pbtn" type="button" data-cmt="' + p.id + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H8l-5 2 1.5-4.2A8 8 0 1 1 21 12z"/></svg>' +
          '댓글 <span data-cmt-count="' + p.id + '">' + p.comments.length + '</span>' +
        '</button>' +
      '</div>' +
      '<div class="pcomments" data-cmts="' + p.id + '"' + open + '>' +
        p.comments.map(function (c) {
          return '<p class="pcomment"><b>' + esc(c.name || '익명') + '</b> <span>' + esc(c.text) + '</span></p>';
        }).join('') +
        '<form class="pcform" data-cmform="' + p.id + '">' +
          '<input type="text" maxlength="120" placeholder="댓글 남기기 (선택: 닉네임)" aria-label="댓글 내용" data-cmtext="' + p.id + '">' +
          '<button type="submit">등록</button>' +
        '</form>' +
      '</div>' +
    '</article>';
  }

  function bindList() {
    Array.prototype.forEach.call(listEl.querySelectorAll('.post__text.is-clamped'), function (el) {
      if (el.scrollHeight <= el.clientHeight + 2) return;
      var more = document.createElement('button');
      more.type = 'button';
      more.className = 'post__more';
      more.textContent = '더보기';
      more.addEventListener('click', function () {
        el.classList.remove('is-clamped');
        more.remove();
      });
      el.insertAdjacentElement('afterend', more);
    });

    Array.prototype.forEach.call(listEl.querySelectorAll('[data-like]'), function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-like');
        var on = !state.liked[id];
        if (on) state.liked[id] = true; else delete state.liked[id];
        save();
        btn.classList.toggle('is-liked', on);
        btn.setAttribute('aria-pressed', String(on));
        var c = listEl.querySelector('[data-like-count="' + id + '"]');
        if (c) c.textContent = on ? '1' : '0';
      });
    });

    Array.prototype.forEach.call(listEl.querySelectorAll('[data-cmt]'), function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-cmt');
        var box = listEl.querySelector('[data-cmts="' + id + '"]');
        if (box) box.hidden = !box.hidden;
      });
    });

    Array.prototype.forEach.call(listEl.querySelectorAll('[data-cmform]'), function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var id = form.getAttribute('data-cmform');
        var input = form.querySelector('input');
        var text = (input.value || '').trim();
        if (!text) { input.focus(); return; }
        if (!state.comments[id]) state.comments[id] = [];
        state.comments[id].push({ name: '나', text: text.slice(0, 120) });
        save();
        renderList();
      });
    });

    Array.prototype.forEach.call(listEl.querySelectorAll('[data-del]'), function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-del');
        if (!window.confirm('이 글을 삭제할까요? (내 기기에서만 지워집니다)')) return;
        state.posts = state.posts.filter(function (p) { return p.id !== id; });
        delete state.liked[id];
        delete state.comments[id];
        save();
        renderAll();
      });
    });
  }

  /* ---------- 글쓰기 ---------- */
  var form = root.querySelector('#post-form');
  var nameInput = root.querySelector('#pf-name');
  var titleInput = root.querySelector('#pf-title');
  var textInput = root.querySelector('#pf-text');
  var countEl2 = root.querySelector('.postform__count');
  var okEl = root.querySelector('.postform__ok');
  var MAX = 600;

  function renderFormCats() {
    var wrap = root.querySelector('[data-form-cats]');
    if (!wrap) return;
    var options = BOARDS.filter(function (b) { return b.id !== 'all'; });
    var current = boardId === 'all' ? 'g3040' : boardId;
    wrap.innerHTML = options.map(function (b) {
      return '<button type="button" data-form-board="' + b.id + '" aria-pressed="' + (b.id === current) + '">' + esc(b.label) + '</button>';
    }).join('');
    Array.prototype.forEach.call(wrap.querySelectorAll('[data-form-board]'), function (btn) {
      btn.addEventListener('click', function () {
        Array.prototype.forEach.call(wrap.querySelectorAll('[data-form-board]'), function (o) {
          o.setAttribute('aria-pressed', String(o === btn));
        });
      });
    });
  }

  function selectedBoard() {
    var on = root.querySelector('[data-form-board][aria-pressed="true"]');
    return on ? on.getAttribute('data-form-board') : 'g3040';
  }

  if (textInput && countEl2) {
    textInput.setAttribute('maxlength', String(MAX));
    var sync = function () { countEl2.textContent = textInput.value.length + ' / ' + MAX; };
    textInput.addEventListener('input', sync);
    sync();
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = (textInput.value || '').trim();
      var title = (titleInput.value || '').trim();
      if (!text) { textInput.focus(); return; }
      if (!title) title = text.slice(0, 40) + (text.length > 40 ? '…' : '');
      var post = {
        id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        board: selectedBoard(),
        name: (nameInput.value || '').trim().slice(0, 12) || '익명',
        title: title.slice(0, 60),
        text: text.slice(0, MAX),
        at: Date.now()
      };
      state.posts.unshift(post);
      save();
      textInput.value = '';
      titleInput.value = '';
      if (countEl2) countEl2.textContent = '0 / ' + MAX;
      if (okEl) {
        okEl.classList.add('is-on');
        setTimeout(function () { okEl.classList.remove('is-on'); }, 2600);
      }
      boardId = post.board;
      renderAll();
      var first = listEl.querySelector('[data-post="' + post.id + '"]');
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------- 검색 ---------- */
  var searchEl = root.querySelector('#board-search');
  if (searchEl) {
    searchEl.addEventListener('input', function () {
      query = searchEl.value || '';
      renderList();
    });
  }

  /* ---------- 정렬 ---------- */
  Array.prototype.forEach.call(root.querySelectorAll('[data-sort]'), function (btn) {
    btn.addEventListener('click', function () {
      sort = btn.getAttribute('data-sort');
      Array.prototype.forEach.call(root.querySelectorAll('[data-sort]'), function (o) {
        o.setAttribute('aria-pressed', String(o === btn));
      });
      renderList();
    });
  });

  /* ---------- 통계 ---------- */
  function renderStats() {
    var mine = state.posts.length;
    var all = mine + SAMPLES.length;
    var el = document.querySelector('[data-stat-posts]');
    if (el) el.textContent = String(mine);
    var el2 = document.querySelector('[data-stat-all]');
    if (el2) el2.textContent = String(all);
    var el3 = document.querySelector('[data-stat-boards]');
    if (el3) el3.textContent = String(BOARDS.length - 1);
  }

  function renderAll() {
    renderTabs();
    renderGuide();
    renderFormCats();
    renderList();
    renderStats();
  }

  load();
  renderAll();
})();
