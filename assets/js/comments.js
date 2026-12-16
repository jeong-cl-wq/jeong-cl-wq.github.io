/* ==========================================================================
   assets/js/comments.js — 방문자 댓글·의견 (미리보기 모드)
   · 서버/DB 없음. 작성한 글은 이 브라우저의 localStorage에만 저장됩니다.
   · GitHub(Giscus) 연동 시 #giscus-comments 자리에 전체 공유 댓글이 표시됩니다.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.querySelector('[data-comments]');
  if (!root) return;

  var page = root.getAttribute('data-page') || 'index';
  var KEY = 'mochilab_hub_comments_v1:' + page;
  var MAX = 300;

  var form = root.querySelector('.cform');
  var nameInput = root.querySelector('#c-name');
  var textInput = root.querySelector('#c-text');
  var countEl = root.querySelector('.cform__count');
  var okEl = root.querySelector('.cform__ok');
  var listEl = root.querySelector('.clist');
  var totalEl = root.querySelector('[data-comment-total]');

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function write(arr) {
    try { localStorage.setItem(KEY, JSON.stringify(arr.slice(0, 100))); } catch (e) {}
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

  function initial(name) {
    name = (name || '').trim();
    return name ? name.slice(0, 1).toUpperCase() : '익';
  }

  function render() {
    var items = read();
    if (totalEl) totalEl.textContent = String(items.length);
    listEl.innerHTML = '';
    if (!items.length) {
      var empty = document.createElement('div');
      empty.className = 'clist__empty';
      empty.innerHTML = '<b>아직 남겨진 의견이 없어요.</b>이 페이지에서 궁금한 점, 갖고 싶은 상품, 이런 꿀팁이 필요하다는 의견을 남겨 주세요.';
      listEl.appendChild(empty);
      return;
    }
    items.forEach(function (item) {
      var el = document.createElement('article');
      el.className = 'citem';

      var top = document.createElement('div');
      top.className = 'citem__top';
      var ava = document.createElement('span');
      ava.className = 'citem__ava';
      ava.textContent = initial(item.name);
      var nm = document.createElement('span');
      nm.className = 'citem__name';
      nm.textContent = (item.name || '').trim() || '익명';
      var tm = document.createElement('span');
      tm.className = 'citem__time';
      tm.textContent = timeAgo(item.at || Date.now());
      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'citem__del';
      del.textContent = '삭제';
      del.setAttribute('aria-label', '내가 쓴 의견 삭제');
      del.addEventListener('click', function () {
        if (!window.confirm('이 의견을 삭제할까요? (내 기기에서만 삭제됩니다)')) return;
        write(read().filter(function (x) { return x.id !== item.id; }));
        render();
      });
      top.appendChild(ava); top.appendChild(nm); top.appendChild(tm); top.appendChild(del);

      var body = document.createElement('p');
      body.className = 'citem__text';
      body.textContent = item.text;

      el.appendChild(top);
      el.appendChild(body);
      listEl.appendChild(el);
    });
  }

  if (textInput && countEl) {
    var syncCount = function () {
      countEl.textContent = textInput.value.length + ' / ' + MAX;
    };
    textInput.setAttribute('maxlength', String(MAX));
    textInput.addEventListener('input', syncCount);
    syncCount();
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = (textInput.value || '').trim();
      if (!text) {
        textInput.focus();
        return;
      }
      var items = read();
      items.unshift({
        id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name: (nameInput.value || '').trim().slice(0, 12),
        text: text.slice(0, MAX),
        at: Date.now()
      });
      write(items);
      textInput.value = '';
      if (countEl) countEl.textContent = '0 / ' + MAX;
      render();
      if (okEl) {
        okEl.classList.add('is-on');
        setTimeout(function () { okEl.classList.remove('is-on'); }, 2600);
      }
      listEl.scrollTop = 0;
    });
  }

  render();
})();
