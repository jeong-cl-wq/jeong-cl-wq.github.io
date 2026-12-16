/* ==========================================================================
   assets/js/community.js — 생활 수다방 (세대별 게시판 · 글·댓글·좋아요)
   · 서버 없음. 내가 쓴 글·좋아요·댓글은 이 브라우저(localStorage)에만 저장됩니다.
   · 예시 글은 게시판 분위기를 보여주려고 넣어둔 안내용 샘플입니다.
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
      id: 'g5060', label: '5060+ 건강·노후·여가방', short: '5060+',
      guide: '부모님 댁 살림, 건강 관리와 건강식품, 은퇴 준비와 취미·여가 이야기를 나눕니다.',
      topics: ['부모님 살림', '건강 관리', '은퇴 준비', '취미·여가', '안전 손잡이']
    },
    {
      id: 'group', label: '공구 요청 · 꿀팁 제보방', short: '공구·제보',
      guide: '같이 사면 싼 물건(공동구매) 모집과, 직접 써보고 알게 된 살림 꿀팁을 올리는 방입니다.',
      topics: ['공구 모집', '나눔', '꿀팁 제보', '제품 후기']
    }
  ];

  var SAMPLES = [
    {
      id: 's1020-1', board: 'g1020', name: '예시 글', title: '자취방 무선 청소기, 20만원대면 충분할까요?',
      text: '원룸 6평인데 유선 청소기가 너무 무거워서 알아보는 중이에요. 20만원대 무선이면 흡입력 괜찮은지, 배터리 오래 쓰는 브랜드가 있는지 궁금합니다. 써보신 분 후기 부탁드려요.',
      comments: [{ name: '예시 댓글', text: '6평이면 20만원대도 충분해요. 대신 배터리 교체되는 모델로 고르세요.' }]
    },
    {
      id: 's1020-2', board: 'g1020', name: '예시 글', title: '퇴근 후 2시간 부업으로 스티커 만드는 사람 있어요?',
      text: '디자인 툴 조금 다룰 줄 아는데, 저녁에 조금씩 만들어서 파는 쪽에 관심이 있어요. 처음엔 어떤 것부터 시작하면 좋을까요?',
      comments: []
    },
    {
      id: 's3040-1', board: 'g3040', name: '예시 글', title: '맞벌이 가계부, 고정비부터 줄이는 순서 공유해요',
      text: '카드값부터 보면 매달 같은 자리에서 막혀서, 순서를 바꿨습니다. ① 통신·인터넷 ② 구독 ③ 보험 ④ 식비 순으로 봤더니 한 달에 8만원 정도가 남았어요. 아이 용품은 정기배송을 두 달 쉬는 것만으로도 차이가 컸습니다.',
      comments: [{ name: '예시 댓글', text: '구독 정리만 해도 생각보다 많이 나오더라고요. 저도 순서대로 해볼게요.' }]
    },
    {
      id: 's3040-2', board: 'g3040', name: '예시 글', title: '세탁기 통세척, 몇 달마다 하세요?',
      text: '아기 옷을 같이 빨다 보니 통세척 주기가 신경 쓰여서요. 한 달에 한 번이 적당한지, 세제는 어떤 걸 쓰는지 궁금합니다.',
      comments: []
    },
    {
      id: 's5060-1', board: 'g5060', name: '예시 글', title: '부모님 댁 욕실, 미끄럼 방지 어떻게 하셨나요',
      text: '두 분 다 연세가 있으시고 혼자 사시다 보니 욕조에 손잡이를 달아드리고 싶어요. 직접 시공 가능한 제품이 있는지, 어떤 걸 고르셨는지 알려주시면 감사하겠습니다.',
      comments: [{ name: '예시 댓글', text: '접착식 손잡이는 타일 재질을 꼭 확인하세요. 젖은 타일엔 흡착식이 더 안전했습니다.' }]
    },
    {
      id: 's5060-2', board: 'g5060', name: '예시 글', title: '은퇴 후 취미로 텃밭 시작한 기록',
      text: '작년 봄에 베란다 텃밭으로 시작했는데 상추·깻잎만으로도 반찬이 됩니다. 물 주는 요일을 정해두는 게 제일 중요했어요.',
      comments: []
    },
    {
      id: 'sgroup-1', board: 'group', name: '예시 글', title: '[공구 요청] 아기 물티슈 30팩 같이 사실 분 (서울 강서)',
      class: 'group',
      text: '낱개로 사면 1팩에 2,900원인데 30팩 묶으면 2,200원까지 내려가요. 5명만 모이면 됩니다. 나눔 장소는 강서구청 근처로 생각하고 있어요.',
      comments: []
    },
    {
      id: 'sgroup-2', board: 'group', name: '예시 글', title: '[꿀팁 제보] 패딩 세탁 후 테니스공 3개 넣고 건조하면 뭉침이 덜해요',
      text: '패딩 물세탁은 찬물·중성세제로 하고, 건조기에는 테니스공 3개를 같이 넣어주세요. 뭉친 솜이 풀려서 훨씬 도톰하게 살아납니다.',
      comments: [{ name: '예시 댓글', text: '건조기 없으면 선풍기 앞에서 두 시간 말려도 비슷해요.' }]
    }
  ];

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
        : '<b>' + mine.length + '</b>개 글 · 예시 ' + samples.length + '개';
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
