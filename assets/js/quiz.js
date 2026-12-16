/* ==========================================================================
   assets/js/quiz.js — 10초 소비·절약 유형 테스트 (6문항)
   · 서버 없음 · 결과는 화면 계산 · 복사/공유 버튼 포함
   ========================================================================== */
(function () {
  'use strict';

  var root = document.querySelector('[data-quiz]');
  if (!root) return;

  var SITE = 'https://jeong-cl-wq.github.io/play.html';
  var ACCOUNT_BOOK = 'https://ctee.kr/item/store/125332';

  var TYPES = {
    save: {
      key: 'save',
      name: '짠테크 수호자',
      kicker: 'SAVE KEEPER',
      tag: '새는 돈을 막는 살림 요정',
      summary: '쓰기 전에 한 번 멈추는 힘이 있어요. 작은 지출을 그냥 넘기지 않는 게 이 유형의 진짜 무기입니다.',
      traits: ['고정비·구독료를 먼저 손봅니다', '1+1보다 "원래 살 것"을 봅니다', '모은 돈이 눈에 보여야 힘이 납니다'],
      watch: '아끼는 데 집중하다 필요한 것까지 미루면, 결국 더 비싸게 사게 됩니다. 이번 주 한 번은 "써도 되는 돈"을 정해두세요.',
      tips: [['fridge', '냉장고 정리로 식비 줄이기', '주방·냉장고'], ['down', '패딩 오래 입는 관리법', '옷 코팅·보관']],
      art: '<svg viewBox="0 0 100 100" role="img" aria-label="짠테크 수호자 캐릭터"><ellipse cx="50" cy="88" rx="26" ry="4" fill="#EFE7DA"/><ellipse cx="50" cy="62" rx="27" ry="23" fill="#FBEFD9"/><path d="M26 44 22 20l22 12z" fill="#FBEFD9"/><path d="M30 38 28 26l13 7z" fill="#F3C3B7"/><path d="M74 44 78 20 56 32z" fill="#FBEFD9"/><path d="M70 38 72 26 59 33z" fill="#F3C3B7"/><ellipse cx="50" cy="52" rx="25" ry="22" fill="#FDF3E1"/><circle cx="41" cy="50" r="2.6" fill="#1A1713"/><circle cx="59" cy="50" r="2.6" fill="#1A1713"/><path d="M46 58c2 2 6 2 8 0" stroke="#1A1713" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="34" cy="57" r="3.4" fill="#F3C3B7" opacity=".8"/><circle cx="66" cy="57" r="3.4" fill="#F3C3B7" opacity=".8"/><rect x="38" y="70" width="24" height="18" rx="4" fill="#2C6E52"/><path d="M44 70v-4a6 6 0 0 1 12 0v4" stroke="#2C6E52" stroke-width="2.6" fill="none"/><text x="50" y="83" font-size="9" font-weight="800" fill="#E8F1EA" text-anchor="middle">₩</text></svg>'
    },
    plan: {
      key: 'plan',
      name: '가계부 대장',
      kicker: 'PLAN MASTER',
      tag: '계획으로 하루를 굴리는 살림 대장',
      summary: '예산·목록·일정을 미리 그려두면 마음이 편한 유형. 이 유형의 가계부는 3일을 못 넘기지 않습니다.',
      traits: ['장보기 전 목록은 필수', '고정비·변동비를 나눠 봅니다', '목표가 있으면 저축이 즐거워집니다'],
      watch: '계획이 틀어지면 하루를 통째로 포기하는 경향이 있어요. 80%만 지켜도 성공이라고 정해두세요.',
      tips: [['fridge', '냉장고 재고표 만들기', '주방·냉장고'], ['wool', '울 니트 보관 수칙', '옷 코팅·보관']],
      art: '<svg viewBox="0 0 100 100" role="img" aria-label="가계부 대장 캐릭터"><ellipse cx="50" cy="88" rx="26" ry="4" fill="#EFE7DA"/><ellipse cx="50" cy="62" rx="27" ry="23" fill="#EEEAFE"/><path d="M26 44 22 20l22 12z" fill="#EEEAFE"/><path d="M30 38 28 26l13 7z" fill="#D9CFF8"/><path d="M74 44 78 20 56 32z" fill="#EEEAFE"/><path d="M70 38 72 26 59 33z" fill="#D9CFF8"/><ellipse cx="50" cy="52" rx="25" ry="22" fill="#F7F4FF"/><circle cx="41" cy="50" r="2.6" fill="#1A1713"/><circle cx="59" cy="50" r="2.6" fill="#1A1713"/><path d="M46 58c2 2 6 2 8 0" stroke="#1A1713" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="60" y="26" width="18" height="22" rx="3" fill="#6047E0"/><path d="M64 32h10M64 37h10M64 42h6" stroke="#EEEAFE" stroke-width="1.8" stroke-linecap="round"/><rect x="36" y="72" width="28" height="14" rx="3" fill="#432FAF"/><path d="M41 79h18" stroke="#C9BDF7" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    hunt: {
      key: 'hunt',
      name: '가성비 탐정',
      kicker: 'VALUE HUNTER',
      tag: '후기와 단가를 파고드는 비교 장인',
      summary: '같은 물건이라도 더 싸게, 더 오래 쓰는 길을 찾아냅니다. 검색창과 후기 목록이 이 유형의 주무기예요.',
      traits: ['단가·용량으로 비교합니다', '후기에서 단점부터 찾습니다', '살 때보다 팔 때까지 계산합니다'],
      watch: '비교에 시간을 너무 쓰면 그 시간이 손해입니다. 30분 안에 결정, 아니면 1순위로 사는 규칙을 두세요.',
      tips: [['collar', '셔츠 깃때 오래 관리하기', '세탁·얼룩제거'], ['knit', '니트 보풀 없이 오래 입기', '옷 코팅·보관']],
      art: '<svg viewBox="0 0 100 100" role="img" aria-label="가성비 탐정 캐릭터"><ellipse cx="50" cy="88" rx="26" ry="4" fill="#EFE7DA"/><ellipse cx="50" cy="62" rx="27" ry="23" fill="#E7F1F9"/><path d="M26 44 22 20l22 12z" fill="#E7F1F9"/><path d="M30 38 28 26l13 7z" fill="#BBD7EC"/><path d="M74 44 78 20 56 32z" fill="#E7F1F9"/><path d="M70 38 72 26 59 33z" fill="#BBD7EC"/><ellipse cx="50" cy="52" rx="25" ry="22" fill="#F1F7FC"/><circle cx="41" cy="50" r="2.6" fill="#1A1713"/><circle cx="59" cy="50" r="2.6" fill="#1A1713"/><path d="M46 58c2 2 6 2 8 0" stroke="#1A1713" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="50" cy="24" r="12" fill="#1F6FB2"/><circle cx="50" cy="24" r="7" fill="#E7F1F9"/><path d="M62 34 70 42" stroke="#1F6FB2" stroke-width="4" stroke-linecap="round"/><rect x="34" y="72" width="32" height="14" rx="3" fill="#1F6FB2"/><path d="M40 79h6M50 79h4M58 79h4" stroke="#E7F1F9" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    spark: {
      key: 'spark',
      name: '즉흥 소비 드래곤',
      kicker: 'SPARK DRAGON',
      tag: '기분이 사면 사는, 오늘을 사는 유형',
      summary: '망설임이 없어 기회를 놓치지 않습니다. 다만 결제 버튼과 감정이 붙어 있다는 것만 알아두면 훨씬 편해져요.',
      traits: ['마음에 들면 바로 삽니다', '할인 문구에 약합니다', '사고 나서 후회보다 활용을 잘합니다'],
      watch: '장바구니 총액을 보고 결제하는 습관 하나면 충분합니다. 24시간 보관함에 넣어두고, 내일도 필요하면 그때 사세요.',
      tips: [['coffee', '커피 얼룩 바로 지우기', '세탁·얼룩제거'], ['wine', '와인 얼룩 응급처치', '세탁·얼룩제거']],
      art: '<svg viewBox="0 0 100 100" role="img" aria-label="즉흥 소비 드래곤 캐릭터"><ellipse cx="50" cy="88" rx="26" ry="4" fill="#EFE7DA"/><ellipse cx="50" cy="62" rx="27" ry="23" fill="#FBEDE7"/><path d="M26 44 22 20l22 12z" fill="#FBEDE7"/><path d="M30 38 28 26l13 7z" fill="#F5BFA8"/><path d="M74 44 78 20 56 32z" fill="#FBEDE7"/><path d="M70 38 72 26 59 33z" fill="#F5BFA8"/><ellipse cx="50" cy="52" rx="25" ry="22" fill="#FFF4EE"/><circle cx="41" cy="50" r="2.6" fill="#1A1713"/><circle cx="59" cy="50" r="2.6" fill="#1A1713"/><path d="M44 58c2.4 2.6 7.6 2.6 10 0" stroke="#1A1713" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M46 66c3 3 7 3 10 0" stroke="#E2603A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M64 30c6-6 14-4 16 2-5-1-9 1-11 4z" fill="#E2603A"/><path d="M62 40c4 1 7 4 8 8" stroke="#E2603A" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="36" y="74" width="28" height="12" rx="3" fill="#D9502A"/><path d="M42 80h16" stroke="#FFF4EE" stroke-width="2" stroke-linecap="round"/></svg>'
    }
  };

  var QUESTIONS = [
    {
      q: '편의점에 들어갔더니 「1+1」 행사가 눈에 들어옵니다.',
      opts: [
        { t: '필요한 것만 산다. 행사는 행사일 뿐', w: { save: 2 } },
        { t: '원래 살 게 있으면 두 개 챙긴다', w: { spark: 1, hunt: 1 } },
        { t: '단가 따져서 진짜 이득인지 확인한다', w: { hunt: 2 } }
      ]
    },
    {
      q: '이번 달 카드값이 예상보다 8만원 더 나왔습니다.',
      opts: [
        { t: '바로 가계부 켜서 어디서 샜는지 찾는다', w: { plan: 2 } },
        { t: '다음 달에 아끼면 되지, 하고 넘긴다', w: { spark: 2 } },
        { t: '고정비 하나를 당장 줄인다', w: { save: 2 } }
      ]
    },
    {
      q: '광고에서 신제품 청소기를 봤습니다. 30% 할인, 오늘까지.',
      opts: [
        { t: '후기 20개 읽고 단점부터 확인한다', w: { hunt: 2 } },
        { t: '필요했으니까, 할인할 때 산다', w: { spark: 2 } },
        { t: '3개월 뒤에도 필요하면 그때 산다', w: { save: 1, plan: 1 } }
      ]
    },
    {
      q: '장 보러 나서기 직전, 당신은?',
      opts: [
        { t: '냉장고 확인하고 목록 적는다', w: { plan: 2 } },
        { t: '가서 보이는 대로 담는다', w: { spark: 2 } },
        { t: '전단지·앱 쿠폰부터 확인한다', w: { save: 2 } }
      ]
    },
    {
      q: '친구가 "이거 진짜 좋아" 하며 3만원짜리를 추천합니다.',
      opts: [
        { t: '뭐가 좋은지 듣고 내 기준에 맞는지 본다', w: { hunt: 2 } },
        { t: '좋다니까 한번 사본다', w: { spark: 2 } },
        { t: '다음 달 예산 남으면 산다', w: { plan: 1, save: 1 } }
      ]
    },
    {
      q: '집에 안 쓰는 물건이 한 상자 쌓였습니다.',
      opts: [
        { t: '중고로 내놓아 돈으로 바꾼다', w: { hunt: 2 } },
        { t: '아까워서 일단 보관해 둔다', w: { spark: 1, save: 1 } },
        { t: '정리해서 필요한 사람에게 준다', w: { plan: 2 } }
      ]
    }
  ];

  var ORDER = ['save', 'plan', 'hunt', 'spark'];
  var LETTER = ['A', 'B', 'C', 'D'];

  var introEl = root.querySelector('[data-quiz-intro]');
  var panelEl = root.querySelector('[data-quiz-panel]');
  var resultEl = root.querySelector('[data-quiz-result]');
  var startBtn = root.querySelector('[data-quiz-start]');

  var idx = 0;
  var score = {};
  var locked = false;

  function reset() {
    idx = 0;
    score = { save: 0, plan: 0, hunt: 0, spark: 0 };
    locked = false;
  }

  function show(el, on) { if (el) el.hidden = !on; }

  function start() {
    reset();
    show(introEl, false);
    show(resultEl, false);
    show(panelEl, true);
    drawQuestion();
  }

  function drawQuestion() {
    var q = QUESTIONS[idx];
    var total = QUESTIONS.length;
    panelEl.innerHTML =
      '<div class="quiz__bar"><span class="track"><i style="width:' + ((idx) / total * 100) + '%"></i></span><b>' + (idx + 1) + ' / ' + total + '</b></div>' +
      '<p class="quiz__q">' + q.q + '</p>' +
      '<div class="quiz__opts" role="group" aria-label="답변 선택">' +
        q.opts.map(function (o, i) {
          return '<button class="quiz__opt" type="button" data-pick="' + i + '"><i>' + LETTER[i] + '</i><span>' + o.t + '</span></button>';
        }).join('') +
      '</div>' +
      '<div class="quiz__nav">' + (idx > 0 ? '<button class="quiz__prev" type="button" data-prev>← 이전 문항</button>' : '') + '</div>';

    Array.prototype.forEach.call(panelEl.querySelectorAll('[data-pick]'), function (btn) {
      btn.addEventListener('click', function () {
        if (locked) return;
        locked = true;
        var i = parseInt(btn.getAttribute('data-pick'), 10);
        btn.classList.add('is-pick');
        var w = q.opts[i].w;
        for (var k in w) if (Object.prototype.hasOwnProperty.call(w, k)) score[k] += w[k];
        setTimeout(function () {
          locked = false;
          if (idx < QUESTIONS.length - 1) { idx++; drawQuestion(); }
          else finish();
        }, 220);
      });
    });

    var prev = panelEl.querySelector('[data-prev]');
    if (prev) {
      prev.addEventListener('click', function () {
        /* 이전 문항으로 돌아가면 그 문항 점수를 되돌립니다 */
        idx--;
        drawQuestion();
      });
    }
  }

  function winner() {
    var best = ORDER[0];
    ORDER.forEach(function (k) { if (score[k] > score[best]) best = k; });
    return TYPES[best];
  }

  function finish() {
    var t = winner();
    show(panelEl, false);
    show(introEl, false);
    show(resultEl, true);
    render(t);
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function render(t) {
    resultEl.innerHTML =
      '<div class="qresult">' +
        '<div class="qresult__head">' +
          '<span class="qresult__art" aria-hidden="true">' + t.art + '</span>' +
          '<div class="qresult__id">' +
            '<span class="kicker">' + t.kicker + '</span>' +
            '<h3>' + t.name + '</h3>' +
            '<p>' + t.tag + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="qresult__body">' +
          '<p class="fcard__desc" style="margin-top:0">' + t.summary + '</p>' +
          '<div class="qresult__cols" style="margin-top:16px">' +
            '<div class="qresult__box"><h4><i>1</i>이런 점이 강해요</h4><ul>' +
              t.traits.map(function (x) { return '<li>' + x + '</li>'; }).join('') +
            '</ul></div>' +
            '<div class="qresult__box qresult__box--warn"><h4><i>!</i>이것만 조심</h4><ul><li>' + t.watch + '</li></ul></div>' +
          '</div>' +
          '<div class="qtips">' +
            t.tips.map(function (tip, i) {
              return '<a class="qtip" href="tips.html#tip=' + tip[0] + '"><span class="n">' + (i + 1) + '</span><span><b>' + tip[1] + '</b><span>' + tip[2] + ' · 30초</span></span></a>';
            }).join('') +
          '</div>' +
          '<div class="qresult__cta">' +
            '<button class="btn btn--dark" type="button" data-qshare>결과 공유하기</button>' +
            '<button class="btn btn--ghost" type="button" data-qcopy>결과 복사</button>' +
            '<button class="btn btn--ghost" type="button" data-qretry>다시 하기</button>' +
            '<a class="btn btn--accent" href="' + ACCOUNT_BOOK + '" target="_blank" rel="noopener">가계부 보기</a>' +
          '</div>' +
          '<p class="fcard__note">테스트 결과는 재미로 보는 것이고, 응답은 어디에도 저장·전송되지 않습니다.</p>' +
        '</div>' +
      '</div>';

    var text = '🧾 내 소비 유형은 「' + t.name + '」\n' + t.tag + '\n' +
      '10초 소비·절약 유형 테스트 · 모찌랩 매일 놀이터\n' + SITE;

    resultEl.querySelector('[data-qcopy]').addEventListener('click', function () { copy(text); });
    resultEl.querySelector('[data-qshare]').addEventListener('click', function () { share(text); });
    resultEl.querySelector('[data-qretry]').addEventListener('click', function () {
      show(resultEl, false);
      show(introEl, false);
      show(panelEl, true);
      reset();
      drawQuestion();
      panelEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  function copy(text) {
    var ok = function () { toast('결과를 복사했어요. 카톡방에 붙여넣기 하세요.'); };
    var fail = function () { toast('복사가 잘 안 됐어요. 길게 눌러 직접 복사해 주세요.'); };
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

  function share(text) {
    if (navigator.share) {
      navigator.share({ title: '내 소비 유형은? · 모찌랩 매일 놀이터', text: text, url: SITE }).catch(function () {});
    } else {
      copy(text);
    }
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
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2400);
  }

  if (startBtn) startBtn.addEventListener('click', start);

  /* 다시 시작 버튼(인트로) */
  var restart = root.querySelector('[data-quiz-restart]');
  if (restart) restart.addEventListener('click', start);
})();
