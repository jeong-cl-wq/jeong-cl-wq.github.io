/* =============================================================
   FITROOM — 화면 동작
   ============================================================= */
(function () {
  'use strict';

  const ITEMS = window.FASHION_ITEMS;
  const OPTS = window.FITROOM_OPTIONS;
  const SVG = window.FITROOM_SVG;
  const MAIL = 'jaw00214@naver.com';
  const byId = (id) => ITEMS.find((i) => i.id === id) || null;
  const won = (n) => n.toLocaleString('ko-KR') + '원';
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));

  const SLOTS = [
    { key: 'outer', label: '아우터' },
    { key: 'top', label: '상의' },
    { key: 'bottom', label: '하의' },
    { key: 'shoes', label: '신발' },
    { key: 'point', label: '포인트' }
  ];
  const CAT_LABEL = { outer: '아우터', top: '상의', bottom: '하의', shoes: '신발', point: '가방·포인트' };

  const state = {
    body: 'female',
    mood: 'studio',
    outfit: {},
    colors: {},
    filter: 'all'
  };

  /* ---------------- 코디 계산 ---------------- */
  function wornItems() {
    return SLOTS.map((s) => (state.outfit[s.key] ? byId(state.outfit[s.key]) : null)).filter(Boolean);
  }
  function totalOf() {
    return wornItems().reduce((sum, it) => sum + it.price, 0);
  }
  function colorOf(item) {
    return item.colors[state.colors[item.id] || 0] || item.colors[0];
  }
  function lookSummary() {
    const list = SLOTS.map((s) => state.outfit[s.key] && byId(state.outfit[s.key])).filter(Boolean);
    return list.map((i) => i.short);
  }

  /* ---------------- 토스트 ---------------- */
  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ---------------- 히어로 마네킹 ---------------- */
  const HERO_LOOK = {
    outer: 'outer-coat',
    top: 'top-knit',
    bottom: 'bottom-slacks',
    shoes: 'shoes-loafer',
    point: 'point-crossbody'
  };
  function renderHero() {
    $('#heroFigure').innerHTML = SVG.drawFigure({
      body: 'female',
      mood: 'studio',
      bare: true,
      outfit: HERO_LOOK,
      colors: { 'point-crossbody': 0 }
    });
  }
  /* ---------------- 스튜디오 ---------------- */
  function stageName() {
    const list = lookSummary();
    if (!list.length) return '아직 아무것도 입지 않은 마네킹';
    if (list.length <= 2) return list.join(' · ');
    return list[0] + ' 외 ' + (list.length - 1) + '종';
  }

  function renderStage() {
    const canvas = $('#stageCanvas');
    canvas.dataset.mood = state.mood;
    canvas.innerHTML = SVG.drawFigure(state);
    $('#lookName').textContent = stageName();
    renderPanel();
  }

  function renderPanel() {
    const list = $('#outfitList');
    let html = '';
    SLOTS.forEach((slot) => {
      const item = state.outfit[slot.key] ? byId(state.outfit[slot.key]) : null;
      if (!item) {
        html += `<li class="empty-row"><span class="slot">${slot.label}</span><span class="empty">아직 비어 있어요</span></li>`;
        return;
      }
      const c = colorOf(item);
      html += `<li class="has">
        <span class="slot">${slot.label}</span>
        <span class="nm"><b>${item.name}</b><span>${c.name} · ${item.fit}</span></span>
        <span class="pr">${won(item.price)}</span>
        <button class="x" type="button" data-remove="${item.id}" aria-label="${item.name} 빼기">✕</button>
      </li>`;
    });
    list.innerHTML = html;
    const count = wornItems().length;
    $('#wornCount').textContent = String(count);
    $('#totalPrice').textContent = won(totalOf());
    renderTips();

    const href = buildMailto();
    const btn = $('#orderBtn');
    if (href) {
      btn.setAttribute('href', href);
      btn.classList.remove('is-empty');
    } else {
      btn.setAttribute('href', '#');
      btn.classList.add('is-empty');
    }
    syncTryButtons();
  }

  function renderTips() {
    const el = $('#panelTips');
    if (!el) return;
    const items = wornItems().slice(0, 3);
    if (!items.length) {
      el.innerHTML = '<p class="tips-empty">코디를 입히면 아이템별 스타일링 팁이 여기에 모입니다.</p>';
      return;
    }
    el.innerHTML = `<h4>스타일링 팁</h4>` + items.map((it) =>
      `<p><b>${it.short}</b> · ${it.tip}</p>`).join('');
  }

  function buildMailto() {
    const items = SLOTS.map((s) => (state.outfit[s.key] ? byId(state.outfit[s.key]) : null)).filter(Boolean);
    if (!items.length) return null;
    const total = items.reduce((sum, it) => sum + it.price, 0);
    const first = items[0];
    const subject = `[FITROOM] 코디 주문·문의 — ${first.name}${items.length > 1 ? ' 외 ' + (items.length - 1) + '종' : ''} (${won(total)})`;
    const lines = [
      '안녕하세요, FITROOM 코디 문의드립니다.',
      '',
      '[코디 내역]',
      items.map((it) => `· ${CAT_LABEL[it.cat]} : ${it.name} (${colorOf(it).name}) · ${won(it.price)}`).join('\n'),
      '',
      `세트 합계 : ${won(total)}`,
      '',
      '[요청 사항]',
      '- 사이즈 : ',
      '- 배송지 : ',
      '- 받는 분 : ',
      '',
      '마네킹 피팅 스튜디오에서 고른 코디입니다.'
    ];
    return `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  }

  function wearItem(id) {
    const item = byId(id);
    if (!item) return;
    if (state.outfit[item.cat] === id) {
      delete state.outfit[item.cat];
      toast(item.name + ' 코디에서 뺐어요');
    } else {
      state.outfit[item.cat] = id;
      toast(item.name + ' 입혔어요');
    }
    renderStage();
    updateReviewLook();
  }

  function syncTryButtons() {
    $$('.try-btn').forEach((btn) => {
      const id = btn.closest('.card').dataset.id;
      const item = byId(id);
      const on = item && state.outfit[item.cat] === id;
      btn.classList.toggle('on', !!on);
      btn.textContent = on ? '입고 있어요 ✓' : '입혀보기';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /* ---------------- 카탈로그 ---------------- */
  function cardHTML(item) {
    const c = colorOf(item);
    const swatches = item.colors
      .map((col, i) => `<button class="swatch ${i === (state.colors[item.id] || 0) ? 'on' : ''}" type="button"
        data-color="${item.id}:${i}" style="background:${col.hex}" title="${col.name}" aria-label="${col.name} 색상"></button>`)
      .join('');
    return `<article class="card" data-id="${item.id}" data-cat="${item.cat}">
      <div class="card-media">
        <span class="badge">샘플 상품(예시)</span>
        <div class="card-art">${SVG.flatGarment(item, state.colors[item.id] || 0)}</div>
      </div>
      <div class="card-body">
        <div class="card-eyebrow"><span>${CAT_LABEL[item.cat]}</span><span>${item.fit}</span></div>
        <h3>${item.name}</h3>
        <div class="swatches">${swatches}<span class="swatch-name">${c.name}</span></div>
        <div class="card-foot">
          <span class="price">${item.price.toLocaleString('ko-KR')}<small>원</small></span>
          <button class="try-btn" type="button" data-try="${item.id}">입혀보기</button>
        </div>
      </div>
    </article>`;
  }

  function renderCatalog() {
    const grid = $('#catalogGrid');
    grid.innerHTML = ITEMS.map(cardHTML).join('');
    applyFilter(state.filter);
    syncTryButtons();
  }

  function applyFilter(cat) {
    state.filter = cat;
    $$('#filters button').forEach((b) => b.classList.toggle('on', b.dataset.filter === cat));
    $$('.card').forEach((card) => {
      card.style.display = cat === 'all' || card.dataset.cat === cat ? '' : 'none';
    });
  }

  /* ---------------- 룩북 ---------------- */
  const LOOKS = [
    {
      title: '출근 첫인상',
      desc: '울 코트에 옥스퍼드 셔츠, 테이퍼드 슬랙스. 어깨선을 살리고 하체를 좁혀 단정한 인상을 만드는 조합.',
      body: 'female',
      mood: 'studio',
      outfit: { outer: 'outer-coat', top: 'top-shirt', bottom: 'bottom-slacks', shoes: 'shoes-loafer' }
    },
    {
      title: '주말 카페',
      desc: '데님 트러커에 후드, 스트레이트 데님. 힘을 뺀 실루엣에 러닝 스니커즈로 무게를 더했어요.',
      body: 'male',
      mood: 'cafe',
      outfit: { outer: 'outer-trucker', top: 'top-hoodie', bottom: 'bottom-jeans', shoes: 'shoes-running', point: 'point-tote' }
    },
    {
      title: '저녁 약속',
      desc: '트렌치에 실크 블라우스와 플리츠 스커트, 앵클 부츠. 걸을 때 흔들리는 주름이 분위기를 만들어요.',
      body: 'female',
      mood: 'night',
      outfit: { outer: 'outer-trench', top: 'top-blouse', bottom: 'bottom-skirt', shoes: 'shoes-boots', point: 'point-scarf' }
    }
  ];

  function renderLooks() {
    const wrap = $('#looks');
    wrap.innerHTML = LOOKS.map((look, i) => {
      const items = SLOTS.map((s) => look.outfit[s.key]).filter(Boolean).map(byId);
      const total = items.reduce((sum, it) => sum + it.price, 0);
      const names = items.map((it) => it.short).join(' · ');
      return `<article class="look">
        <div class="look-art">${SVG.drawFigure({ body: look.body, mood: look.mood, outfit: look.outfit })}</div>
        <div class="look-body">
          <h3>${look.title}</h3>
          <p>${look.desc}</p>
          <p class="look-items">${names}</p>
          <div class="look-foot">
            <span class="look-total">${won(total)}</span>
            <button class="btn btn-line" type="button" data-look="${i}">이 룩 입혀보기</button>
          </div>
        </div>
      </article>`;
    }).join('');
  }

  /* ---------------- 코디봇 ---------------- */
  const bot = { step: 0, sit: null, style: null, budget: null, picks: [], result: null, note: '' };

  function openBot() {
    bot.step = 0;
    bot.picks = [];
    bot.result = null;
    bot.note = '';
    $('#botModal').classList.add('open');
    $('#botModal').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    renderBot();
    setTimeout(() => {
      const first = $('#botBody .opt');
      if (first) first.focus();
    }, 60);
  }
  function closeBot() {
    $('#botModal').classList.remove('open');
    $('#botModal').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderBot() {
    const steps = $('#botSteps');
    const idx = Math.min(bot.step, 3);
    $$('i', steps).forEach((el, i) => el.classList.toggle('on', i <= idx - 1 || (idx === 3 && i < 3)));
    if (bot.step < 3) {
      steps.style.display = '';
    } else {
      steps.style.display = '';
    }
    const body = $('#botBody');
    if (bot.step === 0) {
      body.innerHTML = `<h3 class="bot-q">오늘은 어떤 날인가요?</h3>
        <p class="bot-sub">상황에 따라 아우터의 무게와 색이 달라져요.</p>
        <div class="opts">${OPTS.situations.map((s) => `
          <button class="opt" type="button" data-sit="${s.key}">
            <span><b>${s.label}</b><span>${s.desc}</span></span>
            <span class="o-arrow">→</span>
          </button>`).join('')}</div>`;
    } else if (bot.step === 1) {
      body.innerHTML = `<h3 class="bot-q">어떤 분위기를 좋아하세요?</h3>
        <p class="bot-sub">${sitLabel()} 자리에 맞춰 옷의 결을 고를게요.</p>
        <div class="opts">${OPTS.styles.map((s) => `
          <button class="opt" type="button" data-style="${s.key}">
            <span><b>${s.label}</b><span>${s.desc}</span></span>
            <span class="o-arrow">→</span>
          </button>`).join('')}</div>
        <button class="link bot-back" type="button" data-back="0">← 상황 다시 고르기</button>`;
    } else if (bot.step === 2) {
      body.innerHTML = `<h3 class="bot-q">예산은 어느 정도로 볼까요?</h3>
        <p class="bot-sub">아우터·상의·하의·신발 네 가지 합계 기준이에요.</p>
        <div class="opts opt-grid3">${OPTS.budgets.map((b) => `
          <button class="opt budget" type="button" data-budget="${b.key}">
            <b>${b.label}</b>
          </button>`).join('')}</div>
        <button class="link bot-back" type="button" data-back="1">← 취향 다시 고르기</button>`;
    } else {
      body.innerHTML = resultHTML();
    }
    body.scrollTop = 0;
  }

  function sitLabel() {
    const s = OPTS.situations.find((x) => x.key === bot.sit);
    return s ? s.label : '';
  }
  function styleLabel() {
    const s = OPTS.styles.find((x) => x.key === bot.style);
    return s ? s.label : '';
  }

  function scoreItem(item) {
    return (item.moods[bot.sit] || 0) * 2 + (item.styles[bot.style] || 0) * 1.5;
  }

  function buildCombos() {
    const budget = (OPTS.budgets.find((b) => b.key === bot.budget) || OPTS.budgets[2]).max;
    const pool = (cat) => ITEMS.filter((i) => i.cat === cat && !(i.femaleOnly && state.body === 'male'));
    const outer = pool('outer'), top = pool('top'), bottom = pool('bottom'), shoes = pool('shoes');
    const combos = [];
    outer.forEach((o) => top.forEach((t) => bottom.forEach((b) => shoes.forEach((s) => {
      const total = o.price + t.price + b.price + s.price;
      const weak = [o, t, b, s].filter((x) => (x.moods[bot.sit] || 0) === 0).length;
      combos.push({
        items: { outer: o, top: t, bottom: b, shoes: s },
        total,
        weak,
        score: scoreItem(o) + scoreItem(t) + scoreItem(b) + scoreItem(s),
        key: [o.id, t.id, b.id, s.id].join('|')
      });
    }))));
    const under = combos.filter((c) => c.total <= budget);
    under.sort((a, b) => a.weak - b.weak || b.score - a.score || a.total - b.total);
    return { list: under, all: combos.sort((a, b) => a.weak - b.weak || b.score - a.score || a.total - b.total), budget };
  }

  function pickCombo() {
    const { list, all, budget } = buildCombos();
    let source = list;
    let overBudget = false;
    if (!list.length) { source = all.slice().sort((a, b) => a.total - b.total).slice(0, 12); overBudget = true; }
    const previous = bot.picks[bot.picks.length - 1];
    let chosen = null;
    for (let i = 0; i < source.length; i++) {
      const cand = source[i];
      if (!previous) { chosen = cand; break; }
      const shared = cand.key.split('|').filter((id, k) => id === previous.key.split('|')[k]).length;
      if (shared <= 2) { chosen = cand; break; }
    }
    if (!chosen) chosen = source[bot.picks.length % Math.max(1, source.length)];
    bot.picks.push(chosen);
    bot.result = chosen;
    bot.overBudget = overBudget;
    bot.budgetMax = budget;
    return chosen;
  }

  function applyCombo(combo) {
    const outfit = {};
    Object.keys(combo.items).forEach((slot) => { outfit[slot] = combo.items[slot].id; });
    state.outfit = outfit;
    renderStage();
    updateReviewLook();
  }

  function commentLines(combo) {
    const sit = OPTS.situations.find((s) => s.key === bot.sit);
    const sty = OPTS.styles.find((s) => s.key === bot.style);
    const it = combo.items;
    const colorNames = [it.outer, it.top, it.bottom].map((x) => colorOf(x).name);
    const line1 = `${it.outer.short} + ${it.top.short} + ${it.bottom.short} 조합에 ${it.shoes.short}를 더했어요. ${it.outer.proportion}`;
    const line2 = `${sit.line} ${sty.line.replace('{colors}', colorNames.join(' · '))}`;
    return [line1, line2];
  }

  function resultHTML() {
    const combo = bot.result;
    if (!combo) return '';
    const it = combo.items;
    const lines = commentLines(combo);
    const rows = ['outer', 'top', 'bottom', 'shoes'].map((slot) => {
      const item = it[slot];
      return `<div class="bot-item"><b>${item.name}</b><span>${colorOf(item).name} · ${won(item.price)}</span></div>`;
    }).join('');
    const pointItems = ITEMS.filter((i) => i.cat === 'point');
    const pointChips = pointItems.map((p) => {
      const added = state.outfit.point === p.id;
      return `<button class="point-chip ${added ? 'added' : ''}" type="button" data-point="${p.id}">
        ${added ? '✓ ' : '+ '}${p.short} ${p.price.toLocaleString('ko-KR')}원</button>`;
    }).join('');
    const overNote = bot.overBudget
      ? `<p class="bot-sub" style="color:#8f4e30">${bot.budgetMax === Infinity ? '' : won(bot.budgetMax) + ' 이하로는 네 가지를 모두 맞추기 어려워 가장 가까운 조합을 골랐어요.'}</p>`
      : '';
    return `<div class="bot-result">
      <div class="result-figure">
        <div class="rf-canvas">${SVG.drawFigure(state)}</div>
        <div>
          <h4>${sitLabel()} · ${styleLabel()}</h4>
          <p>${combo.total <= (bot.budgetMax || Infinity) ? '예산 안에서 맞춘 코디예요.' : '예산에 가장 가까운 코디예요.'}<br>마네킹에 바로 입혀두었어요.</p>
        </div>
      </div>
      ${overNote}
      <div class="bot-comment">
        <p>${lines[0]}</p>
        <p>${lines[1]}</p>
      </div>
      <div class="bot-items">${rows}</div>
      <div class="bot-total"><span>세트 합계</span><strong>${won(combo.total + (state.outfit.point ? byId(state.outfit.point).price : 0))}</strong></div>
      <div>
        <p class="bot-sub" style="margin:0 0 6px">포인트 아이템 더하기</p>
        <div class="bot-points">${pointChips}</div>
      </div>
      <div class="bot-acts">
        <button class="btn btn-line" type="button" data-reroll>다른 조합 추천받기</button>
        <a class="btn btn-ink" href="${buildMailto() || '#'}" data-mail>이 코디로 문의하기</a>
      </div>
      <button class="link" type="button" data-goto-studio>스튜디오에서 직접 보기 →</button>
    </div>`;
  }

  function reroll() {
    pickCombo();
    applyCombo(bot.result);
    renderBot();
    toast('새 조합으로 입혔어요');
  }

  /* ---------------- 후기 ---------------- */
  const RV_KEY = 'fitroom.comments.v1';
  let memComments = null;
  const SAMPLE_REVIEWS = [
    { name: '민트초코', stars: 5, text: '코트에 니트 넣고 로퍼까지 맞춰봤는데 화면에서 보는 것과 실제 비슷해서 놀랐어요. 세트 금액이 바로 나오는 게 제일 편했습니다.', look: ['오버핏 울 코트', '울 니트', '테이퍼드 슬랙스', '페니 로퍼'], sample: true, date: '2026-12-14T11:20:00' },
    { name: '주말엔카페', stars: 4, text: '코디봇이 추천한 조합이 평소에 안 입던 색이라 신선했어요. 다른 조합 추천 계속 눌러보는 재미가 있네요.', look: ['데님 트러커', '오버핏 후드', '데님 팬츠', '러닝 스니커즈'], sample: true, date: '2026-12-15T18:05:00' }
  ];

  function readComments() {
    if (memComments) return memComments.slice();
    try {
      const raw = localStorage.getItem(RV_KEY);
      memComments = raw ? JSON.parse(raw) : [];
    } catch (e) {
      memComments = [];
    }
    return memComments.slice();
  }
  function writeComments(list) {
    memComments = list.slice();
    try { localStorage.setItem(RV_KEY, JSON.stringify(memComments)); } catch (e) { /* 미리보기 모드: 메모리에만 유지 */ }
  }
  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function fmtDate(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return '';
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function reviewHTML(rv) {
    const initial = (rv.name || '익').slice(0, 1);
    const stars = rv.stars ? `<span class="review-stars">${'★'.repeat(rv.stars)}${'☆'.repeat(5 - rv.stars)}</span>` : '';
    const look = rv.look && rv.look.length
      ? `<div class="review-look"><span>입혀본 코디</span>${rv.look.map((n) => `<span class="tag">${escapeHTML(n)}</span>`).join('')}</div>`
      : '';
    return `<li class="review" data-rv="${rv.id || ''}">
      <div class="review-top">
        <span class="avatar" style="background:${rv.sample ? '#8b7d6e' : '#17130f'}">${escapeHTML(initial)}</span>
        <b>${escapeHTML(rv.name || '익명')}</b>
        ${rv.sample ? '<span class="tag" style="background:#efe8dd;color:#8b7d6e;border-radius:6px;padding:1px 6px;font-size:10.5px">예시</span>' : ''}
        ${stars}
        <span class="date">${fmtDate(rv.date)}</span>
      </div>
      <p class="review-text">${escapeHTML(rv.text)}</p>
      ${look}
      ${rv.sample ? '' : `<button class="review-del" type="button" data-del="${rv.id}">삭제</button>`}
    </li>`;
  }
  function renderReviews() {
    const stored = readComments();
    const list = $('#reviewList');
    if (!stored.length) {
      list.innerHTML = SAMPLE_REVIEWS.map(reviewHTML).join('');
    } else {
      const all = stored.concat(SAMPLE_REVIEWS);
      list.innerHTML = all.map(reviewHTML).join('');
    }
  }

  function updateReviewLook() {
    const names = lookSummary();
    const el = $('#rvLook');
    if (!names.length) {
      el.textContent = '코디를 입혀보면 여기에 함께 담깁니다.';
      return;
    }
    const total = totalOf();
    el.innerHTML = `<b>이 코디로 후기 남기기</b> · ${names.join(' · ')} <span style="color:#8b7d6e">(${won(total)})</span>`;
  }

  function submitReview(e) {
    e.preventDefault();
    const text = $('#rvText').value.trim();
    if (!text) {
      toast('후기 내용을 적어 주세요');
      $('#rvText').focus();
      return;
    }
    const stars = Number($('#starPick').dataset.stars || 5);
    const name = $('#rvName').value.trim() || '익명';
    const stored = readComments();
    stored.unshift({
      id: 'rv' + Date.now().toString(36),
      name,
      stars,
      text,
      look: lookSummary(),
      date: new Date().toISOString()
    });
    writeComments(stored);
    $('#rvText').value = '';
    $('#rvCount').textContent = '0';
    renderReviews();
    toast('후기를 남겼어요 (내 기기에 저장)');
  }

  /* ---------------- 이벤트 ---------------- */
  function bind() {
    // 카탈로그: 입혀보기 / 색상 / 삭제
    $('#catalogGrid').addEventListener('click', (e) => {
      const tryBtn = e.target.closest('[data-try]');
      if (tryBtn) { wearItem(tryBtn.dataset.try); return; }
      const swatch = e.target.closest('[data-color]');
      if (swatch) {
        const [id, idx] = swatch.dataset.color.split(':');
        state.colors[id] = Number(idx);
        const item = byId(id);
        const card = swatch.closest('.card');
        $('.card-art', card).innerHTML = SVG.flatGarment(item, Number(idx));
        const nameEl = $('.swatch-name', card);
        if (nameEl) nameEl.textContent = (item.colors[Number(idx)] || item.colors[0]).name;
        $$('.swatch', card).forEach((s) => s.classList.toggle('on', s === swatch));
        if ([].concat(SLOTS.map((s) => state.outfit[s.key])).indexOf(id) >= 0) renderStage();
        return;
      }
    });

    // 필터
    $('#filters').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-filter]');
      if (!b) return;
      applyFilter(b.dataset.filter);
    });
    $$('.nav a[data-filter]').forEach((a) => {
      a.addEventListener('click', () => { applyFilter(a.dataset.filter); });
    });

    // 체형 / 배경
    $('#bodySeg').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-body]');
      if (!b) return;
      state.body = b.dataset.body;
      $$('#bodySeg button').forEach((x) => x.classList.toggle('on', x === b));
      renderStage();
    });
    $('#moodSeg').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-mood]');
      if (!b) return;
      state.mood = b.dataset.mood;
      $$('#moodSeg button').forEach((x) => x.classList.toggle('on', x === b));
      renderStage();
    });

    // 코디 목록 삭제 / 초기화
    $('#outfitList').addEventListener('click', (e) => {
      const b = e.target.closest('[data-remove]');
      if (!b) return;
      wearItem(b.dataset.remove);
    });
    $('#resetBtn').addEventListener('click', () => {
      if (!wornItems().length) { toast('이미 비어 있어요'); return; }
      state.outfit = {};
      renderStage();
      updateReviewLook();
      toast('코디를 초기화했어요');
    });
    $('#orderBtn').addEventListener('click', (e) => {
      if (!wornItems().length) {
        e.preventDefault();
        toast('먼저 마네킹에 코디를 입혀 주세요');
      }
    });

    // 룩북
    $('#looks').addEventListener('click', (e) => {
      const b = e.target.closest('[data-look]');
      if (!b) return;
      const look = LOOKS[Number(b.dataset.look)];
      state.outfit = Object.assign({}, look.outfit);
      state.body = look.body;
      state.mood = look.mood;
      $$('#bodySeg button').forEach((x) => x.classList.toggle('on', x.dataset.body === look.body));
      $$('#moodSeg button').forEach((x) => x.classList.toggle('on', x.dataset.mood === look.mood));
      renderStage();
      updateReviewLook();
      document.getElementById('studio').scrollIntoView({ behavior: 'smooth', block: 'start' });
      toast('‘' + look.title + '’ 룩을 입혔어요');
    });

    // 코디봇 열기/닫기
    $$('[data-open-bot]').forEach((b) => b.addEventListener('click', openBot));
    $$('#botModal [data-close]').forEach((b) => b.addEventListener('click', closeBot));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && $('#botModal').classList.contains('open')) closeBot();
    });

    // 코디봇 단계
    $('#botBody').addEventListener('click', (e) => {
      const sit = e.target.closest('[data-sit]');
      if (sit) { bot.sit = sit.dataset.sit; bot.step = 1; renderBot(); return; }
      const sty = e.target.closest('[data-style]');
      if (sty) { bot.style = sty.dataset.style; bot.step = 2; renderBot(); return; }
      const bud = e.target.closest('[data-budget]');
      if (bud) {
        bot.budget = bud.dataset.budget;
        bot.step = 3;
        pickCombo();
        applyCombo(bot.result);
        renderBot();
        toast('코디봇이 코디를 입혔어요');
        return;
      }
      const back = e.target.closest('[data-back]');
      if (back) { bot.step = Number(back.dataset.back); renderBot(); return; }
      if (e.target.closest('[data-reroll]')) { reroll(); return; }
      const pt = e.target.closest('[data-point]');
      if (pt) {
        const id = pt.dataset.point;
        if (state.outfit.point === id) delete state.outfit.point;
        else state.outfit.point = id;
        renderStage();
        updateReviewLook();
        renderBot();
        return;
      }
      if (e.target.closest('[data-goto-studio]')) {
        closeBot();
        document.getElementById('studio').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    // 후기
    $('#reviewForm').addEventListener('submit', submitReview);
    $('#rvText').addEventListener('input', (e) => {
      $('#rvCount').textContent = String(e.target.value.length);
    });
    $('#starPick').addEventListener('click', (e) => {
      const b = e.target.closest('[data-star]');
      if (!b) return;
      const n = Number(b.dataset.star);
      $('#starPick').dataset.stars = String(n);
      $$('#starPick button').forEach((x) => x.classList.toggle('on', Number(x.dataset.star) <= n));
    });
    $('#reviewList').addEventListener('click', (e) => {
      const b = e.target.closest('[data-del]');
      if (!b) return;
      const list = readComments().filter((rv) => rv.id !== b.dataset.del);
      writeComments(list);
      renderReviews();
      toast('후기를 삭제했어요');
    });
  }

  /* ---------------- 시작 ---------------- */
  function init() {
    renderHero();
    renderCatalog();
    renderLooks();
    renderStage();
    renderReviews();
    updateReviewLook();
    $('#starPick').dataset.stars = '5';
    $$('#starPick button').forEach((x) => x.classList.add('on'));
    bind();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
