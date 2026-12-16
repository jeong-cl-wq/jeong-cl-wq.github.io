/* ==========================================================================
   assets/js/fortune.js — 오늘의 띠별·생년월일 운세 & 행운 번호(로또) 조합기
   · 서버 없음. 오늘 날짜(KST)와 생년월일로만 계산 → 같은 날 같은 결과
   · 날짜가 바뀌면 결과가 새로 뽑혀 매일 다시 볼 이유가 생깁니다
   ========================================================================== */
(function () {
  'use strict';

  var root = document.querySelector('[data-fortune]');
  if (!root) return;

  var SITE = 'https://jeong-cl-wq.github.io/play.html';
  var STORE_KEY = 'mochilab_play_birth_v1';

  /* ---------- 날짜·시드 ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function prettyDate(d) {
    var w = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + w + ')';
  }

  function hash(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pick(r, arr) { return arr[Math.floor(r() * arr.length) % arr.length]; }

  /* ---------- 띠 ---------- */
  var ZODIAC = [
    { emoji: '🐭', name: '쥐띠', years: '1960·1972·1984·1996·2008·2020' },
    { emoji: '🐮', name: '소띠', years: '1961·1973·1985·1997·2009·2021' },
    { emoji: '🐯', name: '호랑이띠', years: '1962·1974·1986·1998·2010·2022' },
    { emoji: '🐰', name: '토끼띠', years: '1963·1975·1987·1999·2011·2023' },
    { emoji: '🐲', name: '용띠', years: '1964·1976·1988·2000·2012·2024' },
    { emoji: '🐍', name: '뱀띠', years: '1965·1977·1989·2001·2013·2025' },
    { emoji: '🐴', name: '말띠', years: '1966·1978·1990·2002·2014·2026' },
    { emoji: '🐐', name: '양띠', years: '1967·1979·1991·2003·2015' },
    { emoji: '🐵', name: '원숭이띠', years: '1968·1980·1992·2004·2016' },
    { emoji: '🐔', name: '닭띠', years: '1969·1981·1993·2005·2017' },
    { emoji: '🐶', name: '개띠', years: '1970·1982·1994·2006·2018' },
    { emoji: '🐷', name: '돼지띠', years: '1971·1983·1995·2007·2019' }
  ];

  function zodiacOf(year) {
    var idx = ((year - 4) % 12 + 12) % 12;
    return { idx: idx, data: ZODIAC[idx] };
  }

  /* ---------- 문장 풀 ---------- */
  var HEADLINES = {
    high: ['오늘은 흐름이 내 편이에요', '막혀 있던 일이 스르르 풀립니다', '손끝이 잘 따라주는 하루', '미뤄둔 일을 꺼내기 좋은 날'],
    mid: ['무난하게 굴러가는 하루예요', '작은 성취가 하나씩 쌓이는 날', '평소처럼만 해도 충분해요', '한 걸음씩이면 넉넉한 날'],
    low: ['서두르면 한 번 꼬일 수 있어요', '속도를 반쯤 늦추면 좋은 날', '확인 한 번 더가 약이에요', '말보다 손이 먼저인 날']
  };

  var DESCS = {
    high: [
      '아침에 정한 순서대로만 움직여도 하루가 깔끔하게 정리됩니다. 미뤄둔 연락 하나를 오늘 보내면 다음 일이 가벼워져요.',
      '누군가 먼저 도와주는 날입니다. 혼자 다 하려 하지 말고 "이거 같이 해줄래?"를 한 번만 꺼내 보세요.',
      '고민하던 선택에 답이 보입니다. 오전보다 오후에 판단이 또렷하니, 큰 결정은 점심 뒤로 미뤄도 좋아요.'
    ],
    mid: [
      '특별한 사건 없이 흘러가지만, 정리한 만큼 그대로 남는 날입니다. 서랍 하나, 장바구니 하나만 정리해도 이득이에요.',
      '기분의 기복이 적어 무난합니다. 대신 "나중에"를 오늘 안으로 바꾸면 하루가 한 칸 앞으로 갑니다.',
      '사람 사이가 편안합니다. 고맙다는 말 한마디가 오래 남는 하루예요.'
    ],
    low: [
      '몸이 먼저 지치는 날이라 무리한 계획은 접는 게 좋습니다. 물 한 잔 자주, 잠은 조금 일찍.',
      '말이 꼬이기 쉬우니 메시지는 한 번 읽고 보내세요. 특히 돈 이야기는 오늘 결론을 내지 않는 편이 낫습니다.',
      '예상 밖의 작은 변수 하나가 생깁니다. 여유 시간 10분만 미리 비워두면 흔들리지 않아요.'
    ]
  };

  var COLORS = ['크림 베이지', '딥 그린', '코랄 오렌지', '잉크 블랙', '라벤더', '하늘색', '버건디', '머스터드'];
  var ITEMS = ['따뜻한 차 한 잔', '새 수건', '정리된 서랍 한 칸', '향초', '가벼운 산책', '메모 한 장', '손 세정제', '잘 맞는 앞치마'];
  var TIMES = ['오전 7~9시', '오전 10~12시', '점심 직후', '오후 2~4시', '저녁 6~8시', '밤 9~11시'];
  var CAUTIONS = [
    '큰 지출은 하루만 미뤄보세요. 오늘 산 물건은 내일 다시 보면 절반은 필요 없습니다.',
    '밤늦은 결정은 피하세요. 아침의 나에게 맡기는 편이 낫습니다.',
    '냉장고 정리하다 시간이 훅 갑니다. 알람을 맞춰두세요.',
    '말 한마디를 아끼면 관계가 편해집니다. 오늘은 듣는 쪽이 이득이에요.',
    '충동 장바구니는 24시간 보관함으로. 오늘은 결제 버튼을 누르지 마세요.'
  ];

  var ZLINES = [
    '작은 정리가 큰 이득으로 돌아옵니다', '먼저 웃는 쪽이 오늘의 주인공', '고민은 짧게, 실행은 가볍게',
    '아끼는 마음이 통장에 남습니다', '집 안 공기가 바뀌는 하루', '한 번 더 확인하면 실수 없음',
    '미뤄둔 연락 하나, 오늘 보내보세요', '몸을 조금 움직이면 머리가 맑아집니다',
    '남는 시간에 한 가지를 끝내세요', '작은 지출을 살피면 큰돈이 남습니다',
    '기분 좋은 소식이 올 수 있어요', '서두르지 않으면 오히려 빠릅니다'
  ];

  function band(score) {
    if (score >= 78) return 'high';
    if (score >= 60) return 'mid';
    return 'low';
  }

  /* ---------- 운세 계산 ---------- */
  function compute(y, m, d) {
    var now = new Date();
    var tKey = todayKey(now);
    var bKey = y + '-' + pad(m) + '-' + pad(d);
    var r = rng(hash(tKey + '|' + bKey));

    var total = 52 + Math.floor(r() * 46);            // 52 ~ 97
    var b = band(total);

    var work = Math.min(99, Math.max(35, total + Math.floor(r() * 24) - 12));
    var money = Math.min(99, Math.max(35, total + Math.floor(r() * 24) - 12));
    var love = Math.min(99, Math.max(35, total + Math.floor(r() * 24) - 12));

    var z = zodiacOf(y);

    /* 행운 번호 6 + 보너스 1 (중복 없음) */
    var pool = [];
    for (var i = 1; i <= 45; i++) pool.push(i);
    var nums = [];
    for (var k = 0; k < 7; k++) {
      var idx = Math.floor(r() * pool.length) % pool.length;
      nums.push(pool.splice(idx, 1)[0]);
    }
    var bonus = nums.pop();
    nums.sort(function (a, b) { return a - b; });

    return {
      tKey: tKey,
      dateText: prettyDate(now),
      birthText: y + '년 ' + m + '월 ' + d + '일생',
      zodiac: z.data,
      total: total,
      work: work, money: money, love: love,
      headline: pick(r, HEADLINES[b]),
      desc: pick(r, DESCS[b]),
      color: pick(r, COLORS),
      item: pick(r, ITEMS),
      time: pick(r, TIMES),
      caution: pick(r, CAUTIONS),
      nums: nums,
      bonus: bonus
    };
  }

  /* ---------- 띠별 오늘의 운세 (12띠 순위) ---------- */
  function zodiacBoard() {
    var tKey = todayKey();
    /* 12띠가 서로 다른 한 줄을 받도록 문장을 섞어 하나씩 배분합니다 */
    var lines = ZLINES.slice();
    var lr = rng(hash(tKey + '|zline'));
    for (var k = lines.length - 1; k > 0; k--) {
      var j = Math.floor(lr() * (k + 1)) % (k + 1);
      var t = lines[k]; lines[k] = lines[j]; lines[j] = t;
    }
    var rows = ZODIAC.map(function (z, i) {
      var r = rng(hash(tKey + '|zodiac|' + i));
      return { i: i, z: z, weight: r(), line: lines[i % lines.length] };
    });
    var sorted = rows.slice().sort(function (a, b) { return b.weight - a.weight; });
    sorted.forEach(function (row, idx) { row.rank = idx + 1; });
    return rows.sort(function (a, b) { return a.i - b.i; });
  }

  function renderZodiac() {
    var grid = root.querySelector('#zgrid');
    if (!grid) return;
    var rows = zodiacBoard();
    var html = '';
    rows.forEach(function (row) {
      html += '<div class="zcard' + (row.rank <= 3 ? ' zcard--' + row.rank : '') + '">' +
        '<div class="zcard__top"><span class="zcard__emoji" aria-hidden="true">' + row.z.emoji + '</span>' +
        '<span class="zcard__name">' + row.z.name + '</span>' +
        '<span class="zcard__rank">' + row.rank + '위</span></div>' +
        '<p class="zcard__line">' + row.line + '</p></div>';
    });
    grid.innerHTML = html;
  }

  /* ---------- 렌더 ---------- */
  var state = { data: null };

  function ballClass(n) {
    if (n <= 10) return '';
    if (n <= 20) return ' lball--b';
    if (n <= 30) return ' lball--r';
    if (n <= 40) return ' lball--g';
    return ' lball--e';
  }

  function render(data, demo) {
    state.data = data;
    var box = root.querySelector('#fortune-result');
    if (!box) return;

    var balls = data.nums.map(function (n) {
      return '<span class="lball' + ballClass(n) + '">' + n + '</span>';
    }).join('');
    balls += '<span class="lball lball--plus" aria-hidden="true">+</span>' +
      '<span class="lball lball--bonus">' + data.bonus + '</span>';

    var actions = demo
      ? '<div class="fcard__actions">' +
          '<button class="btn btn--accent" type="button" data-focus>내 생년월일로 보기</button>' +
          '<a class="btn btn--ghost" href="#zgrid">띠별 운세만 보기</a>' +
        '</div>'
      : '<div class="fcard__actions">' +
          '<button class="btn btn--dark" type="button" data-share>카톡·문자로 공유</button>' +
          '<button class="btn btn--ghost" type="button" data-copy>결과 복사</button>' +
          '<span class="fcopy-done" data-done>복사했어요</span>' +
        '</div>';

    var ribbon = demo
      ? '<div class="fcard__demo"><span class="badge badge--sample">예시 결과</span>아래는 1990년 3월 5일생으로 뽑은 예시입니다. 내 생년월일을 넣으면 이 자리에 내 운세가 나옵니다.</div>'
      : '';

    box.innerHTML =
      '<article class="fcard' + (demo ? ' fcard--demo' : '') + '">' +
        ribbon +
        '<div class="fcard__top">' +
          '<span class="fcard__zodiac" aria-hidden="true">' + data.zodiac.emoji + '</span>' +
          '<div class="fcard__id">' +
            '<span class="who">' + data.zodiac.name + ' · ' + data.birthText + '</span>' +
            '<h3>' + data.dateText + ' 오늘의 운세</h3>' +
          '</div>' +
          '<div class="score" style="--p:' + data.total + '" role="img" aria-label="오늘의 총운 ' + data.total + '점">' +
            '<b>' + data.total + '<small>점</small></b>' +
          '</div>' +
        '</div>' +
        '<div class="fcard__body">' +
          '<p class="fcard__line">' + data.headline + '</p>' +
          '<p class="fcard__desc">' + data.desc + '</p>' +
          '<div class="fcard__bars">' +
            '<div class="fbar"><span>일·공부</span><span class="fbar__track"><i class="fbar__fill" style="width:' + data.work + '%"></i></span><b>' + data.work + '</b></div>' +
            '<div class="fbar fbar--money"><span>돈</span><span class="fbar__track"><i class="fbar__fill" style="width:' + data.money + '%"></i></span><b>' + data.money + '</b></div>' +
            '<div class="fbar fbar--love"><span>관계</span><span class="fbar__track"><i class="fbar__fill" style="width:' + data.love + '%"></i></span><b>' + data.love + '</b></div>' +
          '</div>' +
          '<div class="fcard__lucky">' +
            '<div><span>행운 색</span><b>' + data.color + '</b></div>' +
            '<div><span>행운 아이템</span><b>' + data.item + '</b></div>' +
            '<div><span>행운 시간</span><b>' + data.time + '</b></div>' +
          '</div>' +
          '<p class="fcard__warn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg><span>' + data.caution + '</span></p>' +
          '<div class="lotto">' +
            '<div class="lotto__head">행운 번호 6 + 보너스<span>' + data.tKey + ' 기준</span></div>' +
            '<div class="lotto__balls">' + balls + '</div>' +
          '</div>' +
          actions +
          '<p class="fcard__note">재미로 보는 운세입니다. 생년월일은 서버로 전송되지 않고, 이 화면에서만 계산됩니다. 결과는 매일 0시에 새로 뽑힙니다.</p>' +
        '</div>' +
      '</article>';

    var copyBtn = box.querySelector('[data-copy]');
    var shareBtn = box.querySelector('[data-share]');
    var done = box.querySelector('[data-done]');
    var focusBtn = box.querySelector('[data-focus]');
    if (copyBtn) copyBtn.addEventListener('click', function () { copyText(shareText(data), done); });
    if (shareBtn) shareBtn.addEventListener('click', function () { shareText2(shareText(data), done); });
    if (focusBtn) focusBtn.addEventListener('click', function () {
      if (dateInput) { dateInput.focus(); if (dateInput.showPicker) { try { dateInput.showPicker(); } catch (e) {} } }
    });
  }

  function shareText(d) {
    return '🍀 ' + d.dateText + ' 오늘의 운세\n' +
      d.birthText + ' · ' + d.zodiac.name + '\n' +
      '총운 ' + d.total + '점 — ' + d.headline + '\n' +
      '일 ' + d.work + ' · 돈 ' + d.money + ' · 관계 ' + d.love + '\n' +
      '행운 색 ' + d.color + ' / 행운 아이템 ' + d.item + ' / ' + d.time + '\n' +
      '행운 번호 ' + d.nums.join(' ') + ' + ' + d.bonus + '\n' +
      '※ 재미로 보는 운세 · 모찌랩 매일 놀이터\n' + SITE;
  }

  var toastEl = null;
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'copy-toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2400);
  }

  function flash(done) {
    if (done) {
      done.classList.add('is-on');
      setTimeout(function () { done.classList.remove('is-on'); }, 2400);
    }
  }

  function copyText(text, done) {
    var ok = function () { flash(done); showToast('결과를 복사했어요. 카톡방에 붙여넣기 하세요.'); };
    var fail = function () { showToast('복사가 잘 안 됐어요. 길게 눌러 직접 복사해 주세요.'); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok, function () { fallback(text) ? ok() : fail(); });
    } else {
      fallback(text) ? ok() : fail();
    }
  }

  function fallback(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function shareText2(text, done) {
    if (navigator.share) {
      navigator.share({ title: '오늘의 운세 · 모찌랩 매일 놀이터', text: text, url: SITE })
        .then(function () { flash(done); }, function () { /* 사용자가 취소 */ });
    } else {
      copyText(text, done);
    }
  }

  /* ---------- 폼 ---------- */
  var form = root.querySelector('#fortune-form');
  var dateInput = root.querySelector('#fb-date');
  var storeBox = root.querySelector('#fb-save');

  if (dateInput) {
    var y = new Date().getFullYear();
    dateInput.setAttribute('max', y + '-12-31');
    dateInput.setAttribute('min', '1930-01-01');
  }

  function submit() {
    if (!dateInput || !dateInput.value) {
      showToast('생년월일을 먼저 넣어주세요.');
      if (dateInput) dateInput.focus();
      return;
    }
    var parts = dateInput.value.split('-');
    var yy = parseInt(parts[0], 10), mm = parseInt(parts[1], 10), dd = parseInt(parts[2], 10);
    if (!yy || !mm || !dd) { showToast('생년월일을 확인해 주세요.'); return; }
    render(compute(yy, mm, dd));
    if (storeBox && storeBox.checked) {
      try { localStorage.setItem(STORE_KEY, dateInput.value); } catch (e) {}
    } else {
      try { localStorage.removeItem(STORE_KEY); } catch (e) {}
    }
    var out = document.getElementById('fortune');
    if (out && window.innerWidth < 960) {
      var top = out.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  if (form) {
    form.addEventListener('submit', function (e) { e.preventDefault(); submit(); });
  }

  /* 저장된 생년월일 복원 */
  var saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
  if (saved && dateInput) {
    dateInput.value = saved;
    if (storeBox) storeBox.checked = true;
    submit();
  } else {
    /* 아직 생년월일이 없으면 예시 결과를 먼저 보여줍니다 */
    render(compute(1990, 3, 5), true);
  }

  renderZodiac();

  /* 오늘의 꿀팁 한 편 (data/tips.js) */
  (function todayTip() {
    var box = document.querySelector('[data-today-tip]');
    if (!box || !window.TIP_TIPS || !window.TIP_TIPS.length) return;
    var idx = hash(todayKey() + '|tip') % window.TIP_TIPS.length;
    var tip = window.TIP_TIPS[idx];
    box.innerHTML =
      '<span class="today-tip__kicker">오늘의 꿀팁</span>' +
      '<div class="today-tip__body"><b>' + tip.title + '</b><span>' + tip.catLabel + ' · ' + tip.time + ' · 준비물 ' + tip.materials.length + '가지</span></div>' +
      '<a class="btn" href="tips.html#tip=' + tip.id + '">30초 만에 보기</a>';
  })();

  /* 오늘 날짜 표시 */
  (function stamp() {
    var el = document.querySelector('[data-today-date]');
    if (el) el.textContent = prettyDate(new Date());
    var sub = document.querySelector('[data-today-sub]');
    if (sub) sub.textContent = '매일 0시에 운세·행운 번호가 새로 뽑힙니다';
    var top = document.querySelector('[data-today-top]');
    if (top) {
      var rows = zodiacBoard().slice().sort(function (a, b) { return a.rank - b.rank; });
      if (rows.length) top.textContent = rows[0].z.emoji + ' ' + rows[0].z.name;
    }
  })();
})();
