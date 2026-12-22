/* ==========================================================================
   assets/js/budget.js — 모찌랩 가계부 1개월 무료 체험판
   · 로그인 없음 · localStorage 자동 저장 · 당월 1개월만 기록(무료)
   · PRO 잠금 카드 4종 → 정식판 미리보기 모달 + 크티 정식판(125332) 연결
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'mochi-budget-v1';
  var NOW = new Date();
  var CY = NOW.getFullYear();
  var CM = NOW.getMonth() + 1;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var CUR_MONTH = CY + '-' + pad(CM);
  var LAST_DAY = new Date(CY, CM, 0).getDate();
  var MIN_DATE = CUR_MONTH + '-01';
  var MAX_DATE = CUR_MONTH + '-' + pad(LAST_DAY);
  var WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
  var CATS = ['식비', '카페', '생활·마트', '교통', '고정비', '육아·반려', '기타'];
  var PAID_URL = 'https://ctee.kr/item/store/125332';   /* 정식판 12,900원 */
  var FREE_PDF_URL = 'https://ctee.kr/item/store/125359'; /* 무료 PDF 체험판 0원 */

  var $ = function (id) { return document.getElementById(id); };
  var fmt = function (n) { return Math.round(n).toLocaleString('ko-KR') + '원'; };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  };
  var uid = function () { return 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };

  var state = { month: CUR_MONTH, budget: 0, items: [], example: false, seq: 0 };
  var rolled = false;

  /* ---------- 저장 / 불러오기 ---------- */
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 저장 불가 환경 무시 */ }
    flashSaved();
  }
  function load() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { raw = null; }
    if (!raw) return;
    var d;
    try { d = JSON.parse(raw); } catch (e) { return; }
    if (!d || typeof d !== 'object') return;
    if (d.month !== CUR_MONTH) {
      /* 무료 체험판은 당월 1개월만 — 지난달 기록은 이월되지 않음 */
      if ((Array.isArray(d.items) && d.items.length) || (d.budget || 0) > 0) rolled = true;
      return;
    }
    if (Array.isArray(d.items)) state.items = d.items.filter(function (it) { return it && it.date && it.amount; });
    state.budget = Math.max(0, parseInt(d.budget, 10) || 0);
    state.example = !!d.example;
    state.seq = parseInt(d.seq, 10) || state.items.length;
  }

  /* ---------- PRO 기능 정의 (실제 정식판 구성 기준) ---------- */
  var FEATURES = {
    '1': {
      title: '12개월 연간 누적 & 연간 대시보드',
      lead: '무료 체험판은 이번 달 1개월만 기록할 수 있어요. 정식판은 2027년 1월부터 12월까지 12개월을 이어서 기록하고, 연간 대시보드에서 한 해 전체를 한 장으로 봅니다.',
      preview: '<div class="bg-pv-months" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
        '<div class="bg-pv-cap"><span>2027-01</span><span>2027 연간 대시보드 미리보기</span><span>2027-12</span></div>',
      bullets: [
        '2027-01 ~ 2027-12 월별 시트 12장 — 매달 같은 형식으로 수입·지출 기록',
        '예산설정 시트에 적은 카테고리별 월 예산이 12개월 시트와 연간 대시보드에 자동 적용',
        '연간 대시보드 — 12개월 합계, 월별 수입·지출·잔액·저축률, 카테고리 비중, 예산 초과 항목 자동 계산'
      ]
    },
    '2': {
      title: '고정비·구독료 12개월 관리',
      lead: '매달 자동으로 나가는 돈부터 정리하면 1년이 편해집니다. 정식판 고정비관리 시트에서 통신비·구독료·보험료·관리비를 12개월 납부 체크로 관리합니다.',
      preview: '<div class="bg-pv-fixed" aria-hidden="true">' +
        '<div><span>통신·인터넷</span><em>1~12월 ○ 체크</em></div>' +
        '<div><span>OTT·음악 구독</span><em>1~12월 ○ 체크</em></div>' +
        '<div><span>보험료 · 관리비</span><em>1~12월 ○ 체크</em></div></div>' +
        '<div class="bg-pv-cap"><span>고정비관리 시트 미리보기</span><span>납부 횟수 · 연간 금액 자동 계산</span></div>',
      bullets: [
        '고정비관리 시트 — 항목별 월 금액을 적고 1~12월 납부를 ○로 체크',
        '납부 횟수와 연간 금액(월 금액 × 납부 횟수) 자동 계산',
        '굿노트 PDF 고정비 점검표(p.5) — 안 쓰는 구독을 이번 달에 정리하는 체크리스트'
      ]
    },
    '3': {
      title: '엑셀(.xlsx) · 구글 시트 원본 전체',
      lead: '정식판 전체 파일을 결제 즉시 ZIP(21MB) 하나로 받습니다. 매크로 없는 .xlsx라 엑셀·구글 시트·한셀에서 열립니다.',
      preview: '<div class="bg-pv-files" aria-hidden="true"><span>엑셀 16시트</span><span>굿노트 PDF 40p</span><span>체크리스트 12p</span><span>스티커 40종</span><span>미니 다이어리 24p</span><span>사용가이드 6p</span></div>',
      bullets: [
        '2027 살림·육아 자동계산 엑셀 16시트 (.xlsx, 매크로 없음) — 대시보드·예산설정·2027-01~12·고정비관리·사용안내',
        '구글 드라이브에 올려 Google 스프레드시트로 열면 수식이 그대로 동작',
        '함께 들어 있는 파일 — 굿노트 가계부 40p · 살림·육아 체크리스트 12p · 스티커 40종 · 미니 다이어리 24p · 2026 회고·2027 목표 워크시트 8p · 사용가이드 6p'
      ]
    },
    '4': {
      title: '2027 연간 캘린더 & 가족과 함께',
      lead: '정식판에는 2027년 한 해를 미리 그려 보는 연간 캘린더와 연간 예산 계획이 들어 있고, 엑셀 파일을 구글 드라이브에 올리면 가족과 같은 시트를 함께 열 수 있습니다.',
      preview: '<div class="bg-pv-cal" aria-hidden="true"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i><i>10</i><i>11</i><i>12</i></div>' +
        '<div class="bg-pv-cap"><span>2027 연간 캘린더(정미년) 미리보기</span><span>굿노트 PDF p.3~4</span></div>',
      bullets: [
        '굿노트 PDF 2027 연간 캘린더(정미년) · 연간 예산 계획 페이지',
        '1~12월 월간 예산 + 주간 지출 + 12월 결산 페이지',
        '엑셀 파일을 구글 드라이브에 올리면 부부·가족이 같은 시트를 함께 열어 기록할 수 있어요'
      ]
    }
  };

  /* ---------- 렌더 ---------- */
  function renderMonthPills() {
    var box = $('monthPills');
    if (!box) return;
    var html = '<button type="button" class="bg-month__pill is-on" aria-pressed="true">' + CY + '년 ' + CM + '월 <small>무료</small></button>';
    for (var i = 1; i <= 3; i++) {
      var d = new Date(CY, CM - 1 + i, 1);
      html += '<button type="button" class="bg-month__pill is-locked" data-locked="1">🔒 ' +
        d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 <small>PRO</small></button>';
    }
    box.innerHTML = html;
  }

  function sums() {
    var income = 0, expense = 0, fixed = 0, variable = 0;
    state.items.forEach(function (it) {
      if (it.type === 'income') income += it.amount;
      else {
        expense += it.amount;
        if (it.costType === 'fixed') fixed += it.amount;
        else variable += it.amount;
      }
    });
    return { income: income, expense: expense, fixed: fixed, variable: variable };
  }

  function renderSummary() {
    var s = sums();
    var budget = state.budget || 0;
    var left = budget - s.expense;
    var rate = budget > 0 ? Math.round((s.expense / budget) * 100) : 0;

    $('sumIncome').textContent = fmt(s.income);
    $('sumExpense').textContent = fmt(s.expense);
    var leftEl = $('sumLeft');
    if (budget > 0) {
      leftEl.textContent = (left < 0 ? '-' : '') + fmt(Math.abs(left));
      leftEl.parentNode.classList.toggle('is-over', left < 0);
    } else {
      leftEl.textContent = '예산 미설정';
      leftEl.parentNode.classList.remove('is-over');
    }
    $('sumRate').textContent = budget > 0 ? rate + '%' : '—';

    var track = $('gaugeBar');
    var fill = $('gaugeFill');
    var w = budget > 0 ? Math.max(0, Math.min(rate, 100)) : 0;
    fill.style.width = w + '%';
    track.classList.toggle('is-warn', rate >= 70 && rate < 100);
    track.classList.toggle('is-over', rate >= 100);
    track.setAttribute('aria-valuenow', String(Math.min(rate, 100)));

    var msg = $('gaugeMsg');
    if (budget <= 0) {
      msg.innerHTML = '월 예산을 먼저 입력해 주세요. 예산을 정하면 소진율을 계산해 드립니다.';
    } else if (left < 0) {
      msg.innerHTML = '예산을 <b>' + fmt(-left) + '</b> 초과했어요. 지출 내역을 점검해 보세요.';
    } else {
      msg.innerHTML = '예산의 <b>' + rate + '%</b> 사용 · 남은 금액 <b>' + fmt(left) + '</b>';
    }

    $('sumFixed').textContent = fmt(s.fixed);
    $('sumVariable').textContent = fmt(s.variable);
  }

  function renderChart() {
    var box = $('catChart');
    var empty = $('chartEmpty');
    var totalEl = $('chartTotal');
    var byCat = {};
    var total = 0;
    state.items.forEach(function (it) {
      if (it.type !== 'expense') return;
      var c = CATS.indexOf(it.category) >= 0 ? it.category : '기타';
      byCat[c] = (byCat[c] || 0) + it.amount;
      total += it.amount;
    });
    var rows = Object.keys(byCat).map(function (k) { return { cat: k, amt: byCat[k] }; })
      .sort(function (a, b) { return b.amt - a.amt; });
    if (!rows.length) {
      box.innerHTML = '';
      empty.hidden = false;
      totalEl.textContent = '';
      return;
    }
    empty.hidden = true;
    totalEl.textContent = '총 지출 ' + fmt(total);
    box.innerHTML = rows.map(function (r) {
      var pct = Math.round((r.amt / total) * 100);
      return '<div class="bg-bar" data-cat="' + esc(r.cat) + '">' +
        '<div class="bg-bar__top"><b>' + esc(r.cat) + '</b><em>' + pct + '%</em><span>' + fmt(r.amt) + '</span></div>' +
        '<div class="bg-bar__track"><span class="bg-bar__fill" style="width:' + Math.max(pct, 2) + '%"></span></div>' +
        '</div>';
    }).join('');
  }

  function dateText(iso) {
    var p = iso.split('-');
    if (p.length !== 3) return iso;
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return (+p[1]) + '.' + p[2] + ' (' + WEEKDAYS[d.getDay()] + ')';
  }

  function renderList() {
    var ul = $('entryList');
    var empty = $('listEmpty');
    var note = $('exampleNote');
    $('listCount').textContent = state.items.length + '건';
    note.hidden = !(state.example && state.items.length > 0);
    if (!state.items.length) {
      ul.innerHTML = '';
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    var sorted = state.items.slice().sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return (b.n || 0) - (a.n || 0);
    });
    ul.innerHTML = sorted.map(function (it) {
      var isIn = it.type === 'income';
      var cat = isIn ? '수입' : (CATS.indexOf(it.category) >= 0 ? it.category : '기타');
      var tag = isIn ? '' : '<span class="bg-tag' + (it.costType === 'fixed' ? ' bg-tag--fixed' : '') + '">' + (it.costType === 'fixed' ? '고정비' : '변동비') + '</span>';
      return '<li class="bg-item">' +
        '<span class="bg-item__dot" data-cat="' + esc(cat) + '" aria-hidden="true"></span>' +
        '<div class="bg-item__body">' +
          '<div class="bg-item__top"><b>' + esc(it.name) + '</b>' +
            '<span class="bg-item__amt' + (isIn ? ' is-in' : '') + '">' + (isIn ? '+' : '-') + fmt(it.amount) + '</span></div>' +
          '<div class="bg-item__meta"><span>' + dateText(it.date) + '</span><span>' + esc(cat) + '</span>' + tag + '</div>' +
        '</div>' +
        '<button class="bg-item__del" type="button" data-del="' + esc(it.id) + '" aria-label="' + esc(it.name) + ' 기록 삭제">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 7h14M10 7V5h4v2M8 7l1 12h6l1-12M10.5 11v5M13.5 11v5"/></svg>' +
        '</button>' +
      '</li>';
    }).join('');
  }

  function renderAll() {
    renderSummary();
    renderChart();
    renderList();
  }

  function syncBudgetInput() {
    $('budgetInput').value = state.budget > 0 ? String(state.budget) : '';
  }

  var savedTimer = null;
  function flashSaved() {
    var el = $('savedBadge');
    if (!el) return;
    el.textContent = '저장됨 ✓';
    clearTimeout(savedTimer);
    savedTimer = setTimeout(function () { el.textContent = '이 브라우저에 자동 저장됨'; }, 1800);
  }

  /* ---------- 폼 상태 ---------- */
  var formType = 'expense';
  var formCat = '식비';
  var formCost = 'variable';

  function setType(t) {
    formType = t;
    Array.prototype.forEach.call(document.querySelectorAll('.bg-seg [data-type]'), function (b) {
      var on = b.getAttribute('data-type') === t;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $('catField').classList.toggle('is-off', t === 'income');
    $('costField').classList.toggle('is-off', t === 'income');
    $('fName').placeholder = t === 'income' ? '예: 12월 급여' : '예: 이마트 장보기';
  }
  function setCat(c) {
    formCat = c;
    Array.prototype.forEach.call(document.querySelectorAll('#catField [data-cat]'), function (b) {
      var on = b.getAttribute('data-cat') === c;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function setCost(c) {
    formCost = c;
    Array.prototype.forEach.call(document.querySelectorAll('#costField [data-cost]'), function (b) {
      var on = b.getAttribute('data-cost') === c;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function showErr(msg) {
    var el = $('entryErr');
    el.textContent = msg;
    el.hidden = false;
  }
  function clearErr() { $('entryErr').hidden = true; }

  /* ---------- 예시 데이터 ---------- */
  function exampleItems() {
    var rows = [
      [1, 'income', '월급', '', '', 4000000],
      [2, 'expense', '월세·관리비', '고정비', 'fixed', 800000],
      [3, 'expense', '통신·인터넷', '고정비', 'fixed', 78000],
      [4, 'expense', '구독료(영상·음악)', '고정비', 'fixed', 27000],
      [5, 'expense', '이마트 장보기', '생활·마트', 'variable', 96400],
      [6, 'expense', '점심 김치찌개', '식비', 'variable', 11000],
      [8, 'expense', '카페 아메리카노 두 잔', '카페', 'variable', 9800],
      [9, 'expense', '지하철·버스 충전', '교통', 'variable', 30000],
      [10, 'expense', '기저귀 한 묶음', '육아·반려', 'variable', 39900],
      [12, 'expense', '저녁 배달', '식비', 'variable', 32000],
      [14, 'expense', '다이소 생활용품', '생활·마트', 'variable', 18000],
      [15, 'expense', '경조사 봉투', '기타', 'variable', 100000],
      [16, 'expense', '주말 장보기', '식비', 'variable', 54200]
    ];
    return rows.map(function (r, i) {
      return {
        id: 'e' + i,
        n: i + 1,
        date: CUR_MONTH + '-' + pad(r[0]),
        type: r[1],
        name: r[2],
        category: r[1] === 'income' ? '수입' : r[3],
        costType: r[1] === 'income' ? '' : r[4],
        amount: r[5]
      };
    });
  }
  function loadExample() {
    state.budget = 2800000;
    state.items = exampleItems();
    state.example = true;
    state.seq = state.items.length;
    syncBudgetInput();
    save();
    renderAll();
  }

  /* ---------- 버튼 2단계 확인 ---------- */
  function disarm(btn) {
    clearTimeout(btn._t);
    btn.classList.remove('is-armed');
    btn.textContent = btn.id === 'btnExample' ? '예시 데이터 채우기' : '초기화';
  }
  function disarmAll() {
    ['btnExample', 'btnReset'].forEach(function (id) { var b = $(id); if (b) disarm(b); });
  }
  function armOrRun(btn, armedText, fn) {
    if (btn.classList.contains('is-armed')) { disarm(btn); fn(); return; }
    disarmAll();
    btn.classList.add('is-armed');
    btn.textContent = armedText;
    btn._t = setTimeout(function () { disarm(btn); }, 4000);
  }

  /* ---------- PRO 모달 ---------- */
  var lastFocus = null;
  function openModal(fid, leadOverride) {
    var f = FEATURES[fid] || FEATURES['1'];
    $('proModalTitle').textContent = f.title;
    $('proModalLead').textContent = leadOverride || f.lead;
    $('proModalPreview').innerHTML = f.preview;
    $('proModalList').innerHTML = f.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('');
    $('proModalBuy').setAttribute('href', PAID_URL);
    var m = $('proModal');
    m.hidden = false;
    try { if (window.mlGAEvent) window.mlGAEvent('view_upgrade_modal', {cta_location: location.pathname, from_param: window.mlGAFrom ? window.mlGAFrom() : '', modal_title: f.title}); } catch(e){}
    lastFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    var panel = m.querySelector('.bg-modal__panel');
    if (panel) panel.scrollTop = 0;
    var close = m.querySelector('.bg-modal__close');
    if (close) close.focus();
  }
  function closeModal() {
    var m = $('proModal');
    if (!m || m.hidden) return;
    m.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- 초기화 ---------- */
  function init() {
    load();
    renderMonthPills();
    var fDate = $('fDate');
    fDate.min = MIN_DATE;
    fDate.max = MAX_DATE;
    fDate.value = CUR_MONTH + '-' + pad(Math.min(NOW.getDate(), LAST_DAY));
    syncBudgetInput();
    setType('expense');
    setCat('식비');
    setCost('variable');
    if (rolled) $('rollNote').hidden = false;
    renderAll();

    /* 예산 입력 */
    $('budgetInput').addEventListener('input', function () {
      var v = parseInt(String(this.value).replace(/[^0-9]/g, ''), 10);
      state.budget = isFinite(v) && v > 0 ? v : 0;
      state.example = false;
      save();
      renderSummary();
      renderList();
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-budget-preset]'), function (b) {
      b.addEventListener('click', function () {
        state.budget = parseInt(b.getAttribute('data-budget-preset'), 10) || 0;
        state.example = false;
        syncBudgetInput();
        save();
        renderAll();
      });
    });

    /* 수입/지출 */
    Array.prototype.forEach.call(document.querySelectorAll('.bg-seg [data-type]'), function (b) {
      b.addEventListener('click', function () { setType(b.getAttribute('data-type')); clearErr(); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('#catField [data-cat]'), function (b) {
      b.addEventListener('click', function () { setCat(b.getAttribute('data-cat')); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('#costField [data-cost]'), function (b) {
      b.addEventListener('click', function () { setCost(b.getAttribute('data-cost')); });
    });
    ['fDate', 'fName', 'fAmount'].forEach(function (id) {
      $(id).addEventListener('input', clearErr);
    });

    /* 입력 추가 */
    $('entryForm').addEventListener('submit', function (e) {
      e.preventDefault();
      clearErr();
      var date = $('fDate').value;
      if (!date) { showErr('날짜를 선택해 주세요.'); return; }
      if (date.slice(0, 7) !== CUR_MONTH) {
        showErr('무료 체험판은 이번 달(' + CY + '년 ' + CM + '월) 날짜만 기록할 수 있어요.');
        openModal('1', '무료 체험판은 이번 달 1개월만 기록할 수 있어요. 정식판은 2027년 1~12월 시트와 연간 대시보드로 한 해를 이어서 기록합니다.');
        return;
      }
      var name = $('fName').value.trim();
      if (!name) { showErr('항목을 입력해 주세요. (예: 이마트 장보기)'); $('fName').focus(); return; }
      var amtRaw = $('fAmount').value;
      var amount = Math.floor(Number(amtRaw));
      if (!amtRaw || !isFinite(amount) || amount < 1) { showErr('금액을 1원 이상 입력해 주세요.'); $('fAmount').focus(); return; }
      if (amount > 999999999) { showErr('금액은 999,999,999원 이하로 입력해 주세요.'); $('fAmount').focus(); return; }

      state.seq += 1;
      state.items.push({
        id: uid(),
        n: state.seq,
        date: date,
        type: formType,
        name: name,
        category: formType === 'income' ? '수입' : formCat,
        costType: formType === 'income' ? '' : formCost,
        amount: amount
      });
      state.example = false;
      $('fName').value = '';
      $('fAmount').value = '';
      save();
      renderAll();
    });

    /* 내역 삭제 */
    $('entryList').addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-del]') : null;
      if (!btn) return;
      var id = btn.getAttribute('data-del');
      state.items = state.items.filter(function (it) { return it.id !== id; });
      save();
      renderAll();
    });

    /* 예시 채우기 / 초기화 */
    $('btnExample').addEventListener('click', function () {
      var btn = this;
      if (!state.items.length && !state.budget) { loadExample(); return; }
      armOrRun(btn, '한 번 더 누르면 예시로 바뀜', loadExample);
    });
    $('btnReset').addEventListener('click', function () {
      armOrRun(this, '한 번 더 누르면 모두 지워요', function () {
        state = { month: CUR_MONTH, budget: 0, items: [], example: false, seq: 0 };
        syncBudgetInput();
        clearErr();
        save();
        renderAll();
      });
    });

    /* 달 잠금 */
    $('monthPills').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-locked]') : null;
      if (!b) return;
      openModal('1', '무료 체험판은 이번 달 1개월만 기록할 수 있어요. 정식판은 2027년 1~12월 시트와 연간 대시보드로 한 해를 이어서 기록합니다.');
    });

    /* PRO 카드 / 롤노트 */
    Array.prototype.forEach.call(document.querySelectorAll('.bg-lock[data-feature]'), function (b) {
      b.addEventListener('click', function () { openModal(b.getAttribute('data-feature')); });
    });
    var rn = $('rollNoteBtn');
    if (rn) rn.addEventListener('click', function () {
      openModal('1', '지난달에 적은 기록은 무료 체험판에서 이어지지 않아요. 정식판은 2027년 1~12월 시트와 연간 대시보드로 한 해를 이어서 기록합니다.');
    });

    /* 모달 닫기 */
    $('proModal').addEventListener('click', function (e) {
      if (e.target.closest && (e.target.closest('[data-modal-close]') || e.target.classList.contains('bg-modal__scrim'))) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
