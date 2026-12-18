/* CreatorKit — free browser tools. Vanilla JS, no dependencies. */
(function () {
  'use strict';

  var STR = window.CK_STR;
  var NICHES = window.CK_NICHES;

  /* TODO after listing: paste the CTEE product URL and Gumroad product URL here. */
  var CONFIG = {
    cteeUrl: "https://ctee.kr/item/store/125973",
    gumroadUrl: "https://wogns7.gumroad.com/l/creator-kit-pro",
    githubPages: "https://jeong-cl-wq.github.io/creator-kit/"
  };

  var LS = {
    lang: "ck_lang_v1", prompt: "ck_prompt_v1", bot: "ck_bot_v1", botCheck: "ck_a2z_v1",
    titleCheck: "ck_titlecheck_v1", zones: "ck_zones_v1"
  };

  var lang = "ko";
  try {
    var savedLang = localStorage.getItem(LS.lang);
    if (savedLang === "ko" || savedLang === "en") lang = savedLang;
  } catch (e) {}

  function $(id) { return document.getElementById(id); }
  function t(key) { return (STR[lang] && STR[lang][key] != null) ? STR[lang][key] : (STR.ko[key] != null ? STR.ko[key] : key); }
  function tpl(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
  }
  function load(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function clamp(v, a, b) { a = a == null ? 0 : a; b = b == null ? 100 : b; return Math.max(a, Math.min(b, v)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function toast(msg) {
    var el = $("toast"); if (!el) return;
    el.textContent = msg; el.classList.add("on");
    clearTimeout(toast._tm);
    toast._tm = setTimeout(function () { el.classList.remove("on"); }, 2200);
  }
  function copyText(txt, okMsg) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      toast(ok ? okMsg : t("toast.copyFail"));
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast(okMsg); }, fallback);
    } else fallback();
  }

  /* =========================================================
     i18n
     ========================================================= */
  function applyI18n() {
    document.documentElement.lang = lang;
    document.title = t("metaTitle");
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i], k = el.getAttribute("data-i18n");
      var v = (STR[lang] && STR[lang][k] != null) ? STR[lang][k] : (STR.ko[k] != null ? STR.ko[k] : null);
      if (v != null) el.textContent = v;
    }
    nodes = document.querySelectorAll("[data-i18n-html]");
    for (i = 0; i < nodes.length; i++) {
      el = nodes[i]; k = el.getAttribute("data-i18n-html");
      v = (STR[lang] && STR[lang][k] != null) ? STR[lang][k] : (STR.ko[k] != null ? STR.ko[k] : null);
      if (v != null) el.innerHTML = v;
    }
    nodes = document.querySelectorAll("[data-i18n-ph]");
    for (i = 0; i < nodes.length; i++) {
      el = nodes[i]; k = el.getAttribute("data-i18n-ph");
      v = (STR[lang] && STR[lang][k] != null) ? STR[lang][k] : (STR.ko[k] != null ? STR.ko[k] : null);
      if (v != null) el.setAttribute("placeholder", v);
    }
    var ko = $("langKo"), en = $("langEn");
    if (ko) ko.classList.toggle("on", lang === "ko");
    if (en) en.classList.toggle("on", lang === "en");
  }

  /* =========================================================
     01 · PROMPT BUILDER
     ========================================================= */
  var pb = null;

  function hookInfo(v) {
    var m = { loss: ["pb.hkLoss", "pb.hkLossD"], number: ["pb.hkNum", "pb.hkNumD"], twist: ["pb.hkTwist", "pb.hkTwistD"], secret: ["pb.hkSecret", "pb.hkSecretD"] }[v] || ["pb.hkLoss", "pb.hkLossD"];
    return { name: t(m[0]), desc: t(m[1]) };
  }
  function toneName(v) { return t({ friendly: "pb.tnFriendly", pro: "pb.tnPro", fast: "pb.tnFast", story: "pb.tnStory" }[v] || "pb.tnFriendly"); }
  function ctaName(v) { return t({ sub: "pb.ctaSub", save: "pb.ctaSave", comment: "pb.ctaComment", link: "pb.ctaLink", none: "pb.ctaNone" }[v] || "pb.ctaSub"); }

  function structureText(fmt) {
    var s, l;
    if (lang === "ko") {
      s = "[쇼츠 45~60초]\n- 0~3초: 훅 — 위 훅 스타일을 그대로 적용한 첫 문장. 첫 프레임에 핵심 문구·표정.\n- 3~8초: 문제 상황 — 타깃 시청자의 현재 모습을 구체적으로.\n- 8~40초: 핵심 포인트 3개 — 각 10초 안에 ‘주장 → 이유 → 예시 또는 행동’.\n- 40~52초: 반전 또는 요약 — 가장 중요한 한 문장.\n- 52~60초: CTA + 여운 남는 마무리 한 문장.\n- 분량: 말로 45~60초. 한국어 약 220~330자, 영어 약 110~150단어. 자막은 한 줄 12자 안팎으로 끊기.";
      l = "[롱폼 5~10분]\n- 0:00~0:15 훅 — 위 훅 스타일로 문제 제기 + ‘끝까지 보면 얻는 것’ 암시.\n- 0:15~0:45 오프닝 — 오늘 다룰 것 3가지 예고. 인사·자기소개는 최소화.\n- 0:45~2:30 본론 1 — 문제 정의와 흔한 오해. 열린 고리 1개 심기.\n- 2:30~4:30 본론 2 — 해결 원리 + 구체적 사례·숫자.\n- 4:30~6:30 본론 3 — 실제 적용 순서(단계별). 화면 예시·자막 활용.\n- 6:30~8:00 반전·심화 — “대부분 여기서 실수한다” 포인트.\n- 8:00~10:00 결론 — 오늘 바로 할 행동 1개 + CTA + 다음 영상 예고.\n- 각 챕터 끝에 다음 챕터로 넘어가는 후킹 브리지 한 문장을 넣는다.\n- 분량: 말로 5~10분. 한국어 약 1,200~2,000자, 영어 약 700~1,000단어.";
      if (fmt === "shorts") return s;
      if (fmt === "long") return l;
      return "A. 쇼츠 45~60초\n" + s.replace("[쇼츠 45~60초]\n", "") + "\n\nB. 롱폼 5~10분\n" + l.replace("[롱폼 5~10분]\n", "") + "\n\n- 두 형식을 각각 완성된 대본으로 따로 작성하라.";
    }
    s = "[Shorts 45–60 sec]\n- 0–3s: Hook — first line using the hook style above. Put the key phrase/expression in frame one.\n- 3–8s: Problem — paint the target viewer's current situation concretely.\n- 8–40s: 3 key points — each within 10 seconds, in the order claim → reason → example or action.\n- 40–52s: Twist or recap — the single most important sentence.\n- 52–60s: CTA + one lingering closing line.\n- Length: 45–60 seconds spoken. About 110–150 English words (220–330 Korean chars). Break captions around 12 chars (KR) / 5–6 words (EN) per line.";
    l = "[Long-form 5–10 min]\n- 0:00–0:15 Hook — raise the problem with the hook style above and hint at what they gain by staying.\n- 0:15–0:45 Opening — preview the 3 things you'll cover. Minimal greeting or self-intro.\n- 0:45–2:30 Body 1 — define the problem and the common misconception. Plant one open loop.\n- 2:30–4:30 Body 2 — the principle + concrete examples and numbers.\n- 4:30–6:30 Body 3 — the step-by-step application. Use on-screen examples and captions.\n- 6:30–8:00 Twist / deeper insight — the “this is where most people mess up” point.\n- 8:00–10:00 Conclusion — one action to take today + CTA + preview of the next video.\n- End each chapter with a one-sentence hook bridge to the next.\n- Length: 5–10 minutes spoken. About 700–1,000 English words (1,200–2,000 Korean chars).";
    if (fmt === "shorts") return s;
    if (fmt === "long") return l;
    return "A. Shorts 45–60 sec\n" + s.replace("[Shorts 45–60 sec]\n", "") + "\n\nB. Long-form 5–10 min\n" + l.replace("[Long-form 5–10 min]\n", "") + "\n\n- Write each format as its own complete script.";
  }

  function buildPrompt(o) {
    var hk = hookInfo(o.hook);
    var topic = (o.topic || "").trim(), audience = (o.audience || "").trim();
    var extra = (o.extra || "").trim();
    var fmtName = { shorts: t("pb.fmtShorts"), long: t("pb.fmtLong"), both: t("pb.fmtBoth") }[o.format] || t("pb.fmtShorts");
    var sl = o.scriptLang === "en" ? "English" : (lang === "ko" ? "한국어" : "Korean");
    if (lang === "ko") {
      return [
        "# 역할",
        "너는 유튜브 알고리즘과 시청 지속시간을 설계하는 10년 차 영상 대본 작가다. 아래 조건으로 실제 촬영·편집에 바로 쓸 수 있는 대본을 써라.",
        "",
        "# 영상 조건",
        "- 채널 주제: " + topic,
        "- 타깃 시청자: " + audience,
        "- 영상 형식: " + fmtName,
        "- 훅 스타일: " + hk.name + " — " + hk.desc,
        "- 말투: " + toneName(o.tone),
        "- 대본 언어: " + sl + " (대사·자막 모두 이 언어로)",
        "- 영상 끝 행동 유도(CTA): " + ctaName(o.cta),
        "- 꼭 담을 내용/키워드: " + (extra || "자유 (주제에 맞게)"),
        "",
        "# 떡상(높은 클릭·시청 지속) 원칙",
        "1. 첫 3초 안에 시청자의 이득 또는 손실을 한 문장으로 던진다. 인사·자기소개·채널 소개로 시작하지 않는다.",
        "2. 시청자가 “나 얘기인데?”라고 느낄 구체적 상황(장면·수치·행동)을 넣는다.",
        "3. 20~30초마다 질문·반전·화면 전환·숫자 공개로 리듬을 바꾼다.",
        "4. 추상적 조언 대신 오늘 바로 해볼 수 있는 행동 1~3개를 제시한다.",
        "5. 과장·허위·공포 마케팅을 쓰지 않는다. 확인되지 않은 수치는 지어내지 말고 [확인 필요]로 표시한다.",
        "6. 같은 말을 반복하지 않는다. 한 문장은 짧게, 말하듯 쓴다.",
        "",
        "# 대본 구조",
        structureText(o.format),
        "",
        "# 출력 형식 (이 순서대로)",
        "1. 제목 후보 5개 — 서로 다른 후킹 유형으로, 핵심 단어가 앞쪽(모바일에서 잘리지 않는 25~30자 안)에 오게.",
        "2. 썸네일 컨셉 3개 — 배경·주인공/사물·얼굴 표정·썸네일 문구(3~5단어).",
        "3. 대본 표 — | 타임코드 | 화면·자막 | 나레이션(대사) | 3열로 작성.",
        "4. 설명란 첫 2줄(검색 키워드 포함) + 고정댓글 1개.",
        "5. 이 대본이 시청 지속을 만드는 장치 3가지를 맨 끝에 3줄로 짧게 메모.",
        "",
        "지금 바로 작성해줘."
      ].join("\n");
    }
    return [
      "# Role",
      "You are a 10-year video scriptwriter who designs for the YouTube algorithm and watch time. Write a script that can be filmed and edited right away under the conditions below.",
      "",
      "# Video conditions",
      "- Channel topic: " + topic,
      "- Target viewer: " + audience,
      "- Format: " + fmtName,
      "- Hook style: " + hk.name + " — " + hk.desc,
      "- Tone: " + toneName(o.tone),
      "- Script language: " + sl + " (all narration and captions in this language)",
      "- End call to action (CTA): " + ctaName(o.cta),
      "- Must include / keywords: " + (extra || "free (whatever fits the topic)"),
      "",
      "# Viral principles (clicks + watch time)",
      "1. Deliver the viewer's gain or loss in one sentence within the first 3 seconds. Never open with a greeting, self-intro or channel promo.",
      "2. Use a concrete situation (scene, number, action) that makes the viewer think “that's me”.",
      "3. Change the rhythm every 20–30 seconds with a question, twist, visual change or number reveal.",
      "4. Replace abstract advice with 1–3 actions they can take today.",
      "5. No exaggeration, lies or fear marketing. Never invent unverified numbers — mark them [verify].",
      "6. Don't repeat yourself. Keep sentences short and spoken.",
      "",
      "# Script structure",
      structureText(o.format),
      "",
      "# Output format (in this order)",
      "1. 5 title options — each a different hook type, with the key words near the front (within the 25–30 mobile units).",
      "2. 3 thumbnail concepts — background, hero/object, facial expression, thumbnail text (3–5 words).",
      "3. Script table — | Timecode | Visual / on-screen text | Narration | in 3 columns.",
      "4. First 2 lines of the description (with search keywords) + 1 pinned comment.",
      "5. At the very end, 3 short lines noting the devices that create watch time in this script.",
      "",
      "Write it now."
    ].join("\n");
  }

  function pbDefaults() {
    return { topic: t("pb.defaultTopic"), audience: t("pb.defaultAudience"), format: "shorts", hook: "loss", tone: "friendly", cta: "sub", scriptLang: lang, extra: "", text: "", edited: false };
  }
  function fillPromptInputs() {
    $("pbTopic").value = pb.topic; $("pbAudience").value = pb.audience;
    $("pbFormat").value = pb.format; $("pbScriptLang").value = pb.scriptLang;
    $("pbTone").value = pb.tone; $("pbCta").value = pb.cta; $("pbExtra").value = pb.extra;
    var radios = document.querySelectorAll('input[name="pbHook"]');
    for (var i = 0; i < radios.length; i++) radios[i].checked = radios[i].value === pb.hook;
  }
  function collectPromptInputs() {
    pb.topic = $("pbTopic").value; pb.audience = $("pbAudience").value;
    pb.format = $("pbFormat").value; pb.scriptLang = $("pbScriptLang").value;
    pb.tone = $("pbTone").value; pb.cta = $("pbCta").value; pb.extra = $("pbExtra").value;
    var r = document.querySelector('input[name="pbHook"]:checked');
    pb.hook = r ? r.value : "loss";
  }
  function updatePbMeta() {
    var n = ($("pbOut").value || "").length;
    $("pbMeta").textContent = lang === "ko" ? (n ? n + "자 · 수정 가능" : "") : (n ? n + " chars · editable" : "");
  }
  function savePrompt() { save(LS.prompt, pb); }
  function doGenerate() {
    collectPromptInputs();
    if (!pb.topic.trim() || !pb.audience.trim()) {
      toast(t("pb.needInput"));
      (!pb.topic.trim() ? $("pbTopic") : $("pbAudience")).focus();
      return false;
    }
    pb.text = buildPrompt(pb);
    pb.edited = false;
    $("pbOut").value = pb.text;
    updatePbMeta(); savePrompt();
    return true;
  }
  function initPrompt() {
    var saved = load(LS.prompt, null);
    if (saved && typeof saved === "object" && typeof saved.text === "string") {
      pb = saved;
      if (pb.strategy) delete pb.strategy;
      if (!pb.scriptLang) pb.scriptLang = lang;
      fillPromptInputs();
      $("pbOut").value = pb.text;
      updatePbMeta(); savePrompt();
    } else {
      pb = pbDefaults();
      fillPromptInputs();
      $("pbOut").placeholder = t("pb.placeholder");
      doGenerate();
    }
    $("pbOut").placeholder = t("pb.placeholder");
    $("pbGenerate").addEventListener("click", function () { if (doGenerate()) toast(lang === "ko" ? "새 프롬프트를 만들었어요" : "New prompt generated"); });
    $("pbReset").addEventListener("click", function () {
      pb = { topic: "", audience: "", format: "shorts", hook: "loss", tone: "friendly", cta: "sub", scriptLang: lang, extra: "", text: "", edited: false };
      fillPromptInputs(); $("pbOut").value = ""; updatePbMeta(); savePrompt(); toast(t("toast.reset"));
    });
    $("pbCopy").addEventListener("click", function () {
      if (!$("pbOut").value.trim()) { toast(t("pb.placeholder")); return; }
      copyText($("pbOut").value, t("toast.copied"));
    });
    $("pbOut").addEventListener("input", function () { pb.text = $("pbOut").value; pb.edited = true; updatePbMeta(); savePrompt(); });
  }

  /* =========================================================
     02 · THUMBNAIL SIMULATOR
     ========================================================= */
  var thumb = {
    img: null, src: "", title: "", channel: "", metrics: null,
    statusKey: "th.statusIdle", statusVars: null, statusErr: false,
    device: "mobile", theme: "dark", zones: !!load(LS.zones, false)
  };

  function setThumbStatus(key, vars, isErr) {
    thumb.statusKey = key; thumb.statusVars = vars || null; thumb.statusErr = !!isErr;
    var el = $("thStatus"); if (!el) return;
    el.textContent = tpl(t(key), vars);
    el.style.color = isErr ? "#ffb3ba" : "";
  }

  function applyPreview() {
    var src = thumb.src;
    var bgs = [$("fThumb"), $("pThumb"), $("shortsFrame")];
    for (var i = 0; i < bgs.length; i++) {
      if (!bgs[i]) continue;
      if (src) bgs[i].style.backgroundImage = "url(\"" + src + "\")";
      else if (i === 2) bgs[i].style.backgroundImage = "";
      else bgs[i].style.backgroundImage = "linear-gradient(135deg,#20283c,#3d2a2a)";
    }
    var title = thumb.title || t("th.sampleTitle");
    var channel = thumb.channel || t("th.sampleChannel");
    ["fTitle", "pTitle", "sTitle"].forEach(function (id) { var el = $(id); if (el) el.textContent = title; });
    ["fChannel", "pChannel", "sChannel"].forEach(function (id) { var el = $(id); if (el) el.textContent = channel; });
  }

  function metricClass(score) { return score >= 70 ? "good" : score >= 50 ? "mid" : ""; }

  function renderAnalysis() {
    var m = thumb.metrics;
    var empty = $("thEmpty"), res = $("thResult");
    if (!m || m.tainted) {
      res.classList.add("hide"); empty.classList.remove("hide");
      empty.textContent = m && m.tainted ? t("th.errCors") : t("th.empty");
      return;
    }
    empty.classList.add("hide"); res.classList.remove("hide");
    var overall = Math.round(m.overall);
    var color = overall >= 80 ? "#b8f24a" : overall >= 65 ? "#9be15d" : overall >= 50 ? "#ffb648" : "#ff5c6c";
    $("thRing").style.setProperty("--v", overall);
    $("thRing").style.setProperty("--c", color);
    $("thScore").textContent = overall;
    var gradeKey = overall >= 80 ? "A" : overall >= 65 ? "B" : overall >= 50 ? "C" : "D";
    $("thGrade").textContent = t("th.grade" + gradeKey);
    $("thGradeSub").textContent = t("th.gradeSub" + gradeKey);

    var items = [
      { n: t("th.mBrightness"), score: m.brightnessScore, val: Math.round(m.mean * 100) + "%" },
      { n: t("th.mContrast"), score: m.contrastScore, val: Math.round(m.std * 100) + "%" },
      { n: t("th.mSaturation"), score: m.satScore, val: Math.round(m.avgSat * 100) + "%" },
      { n: t("th.mComplexity"), score: m.complexityScore, val: m.edgePct.toFixed(1) + "%" },
      { n: t("th.mCenter"), score: m.centerScore, val: Math.round(m.centerRatio * 100) + "%" },
      { n: t("th.mMobile"), score: m.mobileScore, val: Math.round(m.mobileScore) }
    ];
    var html = "";
    items.forEach(function (it) {
      html += '<div class="metric ' + metricClass(it.score) + '"><span class="mname" title="' + esc(it.n) + '">' + esc(it.n) + '</span>' +
        '<span class="mbar"><i style="width:' + Math.round(clamp(it.score)) + '%"></i></span>' +
        '<span class="mval">' + esc(it.val) + '</span></div>';
    });
    $("thMetrics").innerHTML = html;

    var pal = "";
    (m.palette || []).forEach(function (hex) { pal += '<span class="sw" style="background:' + hex + '" title="' + hex + '"></span>'; });
    $("thPalette").innerHTML = (m.palette && m.palette.length) ? '<span class="note" style="margin-right:4px">' + esc(t("th.palette")) + '</span>' + pal : "";

    var warns = [];
    if (m.mean < 0.36) warns.push("th.wTooDark");
    if (m.mean > 0.72) warns.push("th.wTooBright");
    if (m.contrastScore < 52) warns.push("th.wLowContrast");
    if (m.edgePct > 16 || m.complexityScore < 55) warns.push("th.wBusy");
    if (m.edgePct < 1.5) warns.push("th.wSimple");
    if (m.mobileScore < 55) warns.push("th.wLowMobile");
    if (m.centerScore < 40) warns.push("th.wLowCenter");
    var wh = "";
    if (!warns.length) wh = '<li class="ok">' + esc(t("th.wOk")) + '</li>';
    else warns.forEach(function (k) { wh += "<li>" + esc(t(k)) + "</li>"; });
    $("thWarns").innerHTML = wh;
    renderZoneWarn();
  }

  function renderZoneWarn() {
    var el = $("thZoneWarn"); if (!el) return;
    var m = thumb.metrics;
    if (!thumb.zones || !m || m.tainted) { el.classList.add("hide"); return; }
    el.classList.remove("hide");
    var p = Math.round(m.zonePct);
    if (m.zonePct >= 28) { el.textContent = tpl(t("th.zoneHigh"), { p: p }); el.style.color = "#ffd7a6"; }
    else { el.textContent = tpl(t("th.zoneLow"), { p: p }); el.style.color = "#d8f7a0"; }
  }

  function loadImg(src, cors) {
    return new Promise(function (res, rej) {
      var im = new Image();
      if (cors) im.crossOrigin = "anonymous";
      im.onload = function () { res(im); };
      im.onerror = function () { rej(new Error("img load failed")); };
      im.src = src;
    });
  }

  function analyzeThumb(img) {
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    if (!iw || !ih) throw new Error("no size");
    var W = 256, H = Math.max(1, Math.round(W * ih / iw));
    var c = document.createElement("canvas"); c.width = W; c.height = H;
    var ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, W, H);
    var data = ctx.getImageData(0, 0, W, H).data; /* throws on tainted canvas */
    var N = W * H, lum = new Float32Array(N), i, x, y;
    var sum = 0, sumSat = 0, buckets = {};
    for (i = 0; i < N; i++) {
      var r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
      var L = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      lum[i] = L; sum += L;
      var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      sumSat += mx === 0 ? 0 : (mx - mn) / mx;
      var key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
      buckets[key] = (buckets[key] || 0) + 1;
    }
    var mean = sum / N, sq = 0;
    for (i = 0; i < N; i++) { var d = lum[i] - mean; sq += d * d; }
    var std = Math.sqrt(sq / N);
    var avgSat = sumSat / N;

    var edge = new Float32Array(N), edgeCount = 0, TH = 0.5;
    for (y = 1; y < H - 1; y++) {
      for (x = 1; x < W - 1; x++) {
        var i0 = y * W + x;
        var tl = lum[i0 - W - 1], tc = lum[i0 - W], tr = lum[i0 - W + 1];
        var ml = lum[i0 - 1], mr = lum[i0 + 1];
        var bl = lum[i0 + W - 1], bc = lum[i0 + W], br = lum[i0 + W + 1];
        var gx = (tr + 2 * mr + br) - (tl + 2 * ml + bl);
        var gy = (bl + 2 * bc + br) - (tl + 2 * tc + tr);
        var mag = Math.sqrt(gx * gx + gy * gy);
        if (mag > TH) { edge[i0] = mag; edgeCount++; }
      }
    }
    var edgePct = edgeCount / N * 100;
    var edgeSum = 0, cEdge = 0;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      var e = edge[y * W + x];
      if (e > 0) { edgeSum += e; if (x >= W * 0.25 && x < W * 0.75 && y >= H * 0.25 && y < H * 0.75) cEdge += e; }
    }
    var centerRatio = edgeSum > 0 ? cEdge / edgeSum : 0;

    /* mobile-size downscale (168px wide — roughly one feed card) */
    var MW = 168, MH = Math.max(1, Math.round(MW * ih / iw));
    var mc = document.createElement("canvas"); mc.width = MW; mc.height = MH;
    var mctx = mc.getContext("2d", { willReadFrequently: true });
    mctx.imageSmoothingEnabled = true;
    mctx.drawImage(img, 0, 0, MW, MH);
    var md = mctx.getImageData(0, 0, MW, MH).data;
    var MN = MW * MH, mlum = new Float32Array(MN), msum = 0;
    for (i = 0; i < MN; i++) {
      var L2 = (0.2126 * md[i * 4] + 0.7152 * md[i * 4 + 1] + 0.0722 * md[i * 4 + 2]) / 255;
      mlum[i] = L2; msum += L2;
    }
    var mmean = msum / MN, mvar = 0;
    for (i = 0; i < MN; i++) { var dd = mlum[i] - mmean; mvar += dd * dd; }
    var mstd = Math.sqrt(mvar / MN);
    var mEdgeCount = 0;
    for (y = 1; y < MH - 1; y++) for (x = 1; x < MW - 1; x++) {
      var j = y * MW + x;
      var gx2 = (mlum[j - MW + 1] + 2 * mlum[j + 1] + mlum[j + MW + 1]) - (mlum[j - MW - 1] + 2 * mlum[j - 1] + mlum[j + MW - 1]);
      var gy2 = (mlum[j + MW - 1] + 2 * mlum[j + MW] + mlum[j + MW + 1]) - (mlum[j - MW - 1] + 2 * mlum[j - MW] + mlum[j - MW + 1]);
      if (Math.sqrt(gx2 * gx2 + gy2 * gy2) > TH) mEdgeCount++;
    }
    var mEdgePct = mEdgeCount / MN * 100;
    var retention = edgePct > 0.01 ? mEdgePct / edgePct : 1;

    /* Shorts 9:16 center crop + UI overlay zones (bottom 19%, right 15%) */
    var cropW = Math.min(W, H * 9 / 16), cropH = cropW * 16 / 9;
    var cx0 = (W - cropW) / 2, cy0 = (H - cropH) / 2;
    var cropEdge = 0, zoneEdge = 0;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      var e2 = edge[y * W + x]; if (!e2) continue;
      if (x >= cx0 && x < cx0 + cropW && y >= cy0 && y < cy0 + cropH) {
        cropEdge += e2;
        var rx = (x - cx0) / cropW, ry = (y - cy0) / cropH;
        var inRight = rx >= 0.85 && ry >= 0.28 && ry <= 0.76;
        var inBottom = ry >= 0.81;
        if (inRight || inBottom) zoneEdge += e2;
      }
    }
    var zonePct = cropEdge > 0 ? zoneEdge / cropEdge * 100 : 0;

    /* palette */
    var entries = Object.keys(buckets).map(function (k) { return { k: parseInt(k, 10), n: buckets[k] }; }).sort(function (a, b) { return b.n - a.n; });
    var palette = [], picked = [];
    for (i = 0; i < entries.length && palette.length < 5; i++) {
      var kk = entries[i].k, pr = ((kk >> 8) & 15) * 17, pg = ((kk >> 4) & 15) * 17, pbv = (kk & 15) * 17;
      var tooClose = false;
      for (var p = 0; p < picked.length; p++) {
        var dr = picked[p][0] - pr, dg = picked[p][1] - pg, db = picked[p][2] - pbv;
        if (Math.sqrt(dr * dr + dg * dg + db * db) < 46) { tooClose = true; break; }
      }
      if (tooClose) continue;
      picked.push([pr, pg, pbv]);
      palette.push("#" + [pr, pg, pbv].map(function (v) { return ("0" + v.toString(16)).slice(-2); }).join(""));
    }

    var brightnessScore = clamp(100 - (mean < 0.36 ? (0.36 - mean) * 300 : mean > 0.72 ? (mean - 0.72) * 300 : 0));
    var contrastScore = clamp(std / 0.24 * 100);
    var satScore = clamp(avgSat / 0.40 * 100);
    var complexityScore = edgePct < 2 ? clamp(50 + edgePct * 20) : edgePct <= 12 ? 100 : clamp(100 - (edgePct - 12) * 4, 25, 100);
    var centerScore = clamp((centerRatio - 0.16) / 0.46 * 100);
    var mobileScore = clamp((mstd / 0.115 * 100) * 0.65 + Math.min(100, retention / 0.85 * 100) * 0.35);
    var overall = Math.round(0.24 * contrastScore + 0.14 * brightnessScore + 0.12 * satScore + 0.16 * complexityScore + 0.12 * centerScore + 0.22 * mobileScore);

    return {
      mean: mean, std: std, avgSat: avgSat, edgePct: edgePct, centerRatio: centerRatio,
      mstd: mstd, retention: retention, zonePct: zonePct,
      brightnessScore: brightnessScore, contrastScore: contrastScore, satScore: satScore,
      complexityScore: complexityScore, centerScore: centerScore, mobileScore: mobileScore,
      overall: overall, palette: palette, aspect: iw / ih, width: iw, height: ih
    };
  }

  function setThumbImage(img, meta) {
    meta = meta || {};
    thumb.img = img; thumb.title = meta.title || ""; thumb.channel = meta.channel || "";
    thumb.src = (img.tagName === "CANVAS") ? img.toDataURL("image/jpeg", 0.9) : img.src;
    applyPreview();
    try { thumb.metrics = analyzeThumb(img); }
    catch (e) { thumb.metrics = { tainted: true }; }
    renderAnalysis();
    if (thumb.metrics && thumb.metrics.tainted) setThumbStatus("th.errCors", null, true);
  }

  function captureFrame(canvas) {
    try { return canvas.captureStream ? canvas : canvas; } catch (e) { return canvas; }
  }

  function makeDemoCanvas() {
    var c = document.createElement("canvas"); c.width = 1280; c.height = 720;
    var x = c.getContext("2d");
    var g = x.createLinearGradient(0, 0, 1280, 720);
    g.addColorStop(0, "#0e1730"); g.addColorStop(0.55, "#1d3a5f"); g.addColorStop(1, "#ff7a3d");
    x.fillStyle = g; x.fillRect(0, 0, 1280, 720);
    /* soft spotlight */
    var rg = x.createRadialGradient(320, 280, 40, 320, 280, 520);
    rg.addColorStop(0, "rgba(90,160,255,.35)"); rg.addColorStop(1, "rgba(90,160,255,0)");
    x.fillStyle = rg; x.fillRect(0, 0, 1280, 720);
    /* coin */
    x.fillStyle = "rgba(0,0,0,.25)"; x.beginPath(); x.arc(1020, 436, 172, 0, Math.PI * 2); x.fill();
    x.fillStyle = "#ffd54a"; x.beginPath(); x.arc(1010, 420, 162, 0, Math.PI * 2); x.fill();
    x.strokeStyle = "#b98600"; x.lineWidth = 10; x.beginPath(); x.arc(1010, 420, 140, 0, Math.PI * 2); x.stroke();
    x.fillStyle = "#1a1400"; x.textAlign = "center"; x.textBaseline = "middle";
    x.font = '900 190px "Noto Sans KR","Apple SD Gothic Neo",sans-serif';
    x.fillText("₩", 1010, 428);
    /* text */
    x.textAlign = "left"; x.textBaseline = "alphabetic";
    x.fillStyle = "#ffffff";
    x.font = '900 94px "Noto Sans KR","Apple SD Gothic Neo",sans-serif';
    x.fillText(lang === "ko" ? "월급날 딱 1가지만" : "Change 1 thing on payday", 72, 238);
    x.fillStyle = "#ffe066";
    x.font = '900 118px "Noto Sans KR","Apple SD Gothic Neo",sans-serif';
    x.fillText(lang === "ko" ? "바꾸면 통장이" : "and your account", 72, 400);
    x.fillStyle = "#ffffff";
    x.font = '900 150px "Noto Sans KR","Apple SD Gothic Neo",sans-serif';
    x.fillText("+100만원", 72, 575);
    x.fillStyle = "#ff4b3e"; x.fillRect(72, 606, 640, 18);
    return c;
  }

  function parseYouTubeId(raw) {
    raw = (raw || "").trim();
    function valid(id) { return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? id : null; }
    try {
      var u = new URL(raw);
      var host = u.hostname.replace(/^(www|m|music)\./, "");
      if (host === "youtu.be") return valid(u.pathname.slice(1).split("/")[0]);
      if (host.indexOf("youtube.com") >= 0 || host.indexOf("youtube-nocookie.com") >= 0) {
        if (u.pathname === "/watch") return valid(u.searchParams.get("v"));
        var m = u.pathname.match(/^\/(shorts|embed|live|v)\/([^/?#]+)/);
        if (m) return valid(m[2]);
      }
    } catch (e) {}
    var m2 = raw.match(/(?:v=|youtu\.be\/|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/);
    return m2 ? m2[1] : null;
  }

  function loadFromUrl() {
    var raw = $("thUrl").value;
    var id = parseYouTubeId(raw);
    if (!id) { setThumbStatus("th.errUrl", null, true); return; }
    setThumbStatus("th.statusLoading", null, false);
    var meta = { title: "", channel: "" };
    var oembed = fetch("https://www.youtube.com/oembed?url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + id) + "&format=json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j) { meta.title = j.title || ""; meta.channel = j.author_name || ""; } })
      .catch(function () {});
    var names = ["maxresdefault", "sddefault", "hqdefault"];
    var tryNext = function (idx) {
      if (idx >= names.length) return Promise.reject(new Error("no thumb"));
      var url = "https://i.ytimg.com/vi/" + id + "/" + names[idx] + ".jpg";
      return loadImg(url, true).then(function (im) {
        if (im.naturalWidth >= 200) return im;
        return tryNext(idx + 1);
      }, function () { return tryNext(idx + 1); });
    };
    Promise.all([oembed, tryNext(0).catch(function () {
      /* CORS-less fallback for preview only */
      return loadImg("https://i.ytimg.com/vi/" + id + "/hqdefault.jpg", false).catch(function () { return null; });
    })]).then(function (pair) {
      var im = pair[1];
      if (!im) { setThumbStatus("th.errImg", null, true); return; }
      setThumbImage(im, meta);
      if (!(thumb.metrics && thumb.metrics.tainted)) {
        setThumbStatus("th.statusLoadedUrl", { w: im.naturalWidth, h: im.naturalHeight }, false);
      }
    });
  }

  function loadFile(file) {
    if (!file) return;
    if (!/^image\//.test(file.type || "")) { setThumbStatus("th.errFile", null, true); return; }
    var url = URL.createObjectURL(file);
    loadImg(url, false).then(function (im) {
      setThumbImage(im, { title: "", channel: "" });
      if (!(thumb.metrics && thumb.metrics.tainted)) {
        setThumbStatus("th.statusLoadedFile", { name: file.name, w: im.naturalWidth, h: im.naturalHeight }, false);
      }
    }, function () { setThumbStatus("th.errFile", null, true); });
  }

  function setDevice(dev) {
    thumb.device = dev;
    var mob = dev === "mobile";
    $("phoneMock").classList.toggle("hide", !mob);
    $("pcMock").classList.toggle("hide", mob);
    $("segMobile").classList.toggle("on", mob);
    $("segPc").classList.toggle("on", !mob);
  }
  function setTheme(th) {
    thumb.theme = th;
    var light = th === "light";
    $("feedCard").classList.toggle("light", light);
    $("segDark").classList.toggle("on", !light);
    $("segLight").classList.toggle("on", light);
  }
  function setZones(on) {
    thumb.zones = !!on;
    $("shortsFrame").classList.toggle("zones", thumb.zones);
    $("thZonesBtn").classList.toggle("sel", thumb.zones);
    $("thZonesBtn").setAttribute("aria-pressed", thumb.zones ? "true" : "false");
    save(LS.zones, thumb.zones);
    renderZoneWarn();
  }

  function initThumb() {
    $("thStatus").removeAttribute("data-i18n");
    var statusEl = $("thStatus");
    statusEl.textContent = t("th.statusIdle");
    $("thLoad").addEventListener("click", loadFromUrl);
    $("thUrl").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); loadFromUrl(); } });
    $("thFile").addEventListener("change", function (e) { loadFile(e.target.files && e.target.files[0]); });
    $("thDemo").addEventListener("click", function () {
      var c = makeDemoCanvas();
      setThumbImage(c, { title: t("th.demoTitle"), channel: t("th.sampleChannel") });
      if (!(thumb.metrics && thumb.metrics.tainted)) setThumbStatus("th.statusLoadedFile", { name: lang === "ko" ? "데모 이미지" : "Demo image", w: 1280, h: 720 }, false);
    });
    var drop = $("thDrop");
    ["dragenter", "dragover"].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); e.stopPropagation(); drop.classList.add("drag"); });
    });
    ["dragleave", "drop"].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); e.stopPropagation(); drop.classList.remove("drag"); });
    });
    drop.addEventListener("drop", function (e) {
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) loadFile(f);
    });
    $("segMobile").addEventListener("click", function () { setDevice("mobile"); });
    $("segPc").addEventListener("click", function () { setDevice("pc"); });
    $("segDark").addEventListener("click", function () { setTheme("dark"); });
    $("segLight").addEventListener("click", function () { setTheme("light"); });
    $("thZonesBtn").addEventListener("click", function () { setZones(!thumb.zones); });
    setDevice(thumb.device); setTheme(thumb.theme); setZones(thumb.zones);
    applyPreview();
  }

  /* =========================================================
     03 · TITLE SCANNER
     ========================================================= */
  var TS_RULES = [
    { key: "num", re: /\d|[일이삼사오육칠팔구십백천만억]+(가지|개|분|초|원|배|위|단계|년|일)/ },
    { key: "contrast", re: /(vs\.?|versus|보다|대신|반대로|달리|차이|비교|모르면|반전|instead|difference|unlike)/i },
    { key: "curiosity", re: /(비밀|이유|정체|진실|아무도|모르는|숨겨진|충격|secret|truth|nobody|hidden|reason)/i },
    { key: "loss", re: /(손해|손실|망친|망치는|하지\s?마|절대|위험|늦으면|후회|잃|lose|losing|never|warning|mistake|ruin)/i },
    { key: "howto", re: /(방법|하는\s?법|꿀팁|세팅|루틴|how to|tutorial|guide|step)/i },
    { key: "list", re: /(\d+\s*(가지|개|선|단계|ways|tips|things|steps|reasons|signs))|top\s*\d|^\s*\d+[\.\)]/i },
    { key: "question", re: /\?|？|(왜|어떻게|뭐|무엇|누가|언제|어디|how|why|what|which|who|when)/i },
    { key: "result", re: /(결국|끝에|결과|후기|해봤더니|쓰고\s?보니|before|after|i tried|result)/i },
    { key: "emoji", re: /\p{Extended_Pictographic}/u }
  ];
  var TS_BADGES = ["num", "contrast", "curiosity", "loss", "howto", "question", "list", "result", "emoji"];

  function charW(ch) {
    if (/\s/.test(ch)) return 0.4;
    if (/[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7A3]/.test(ch)) return 1.0;
    if (/\p{Extended_Pictographic}/u.test(ch)) return 1.2;
    if (/[A-Z]/.test(ch)) return 0.68;
    if (/[a-z0-9]/.test(ch)) return 0.55;
    return 0.55;
  }
  function dispWidth(s) { var w = 0, chars = Array.from(s); for (var i = 0; i < chars.length; i++) w += charW(chars[i]); return w; }
  function cutByWidth(s, maxW) {
    var chars = Array.from(s), w = 0, cut = chars.length;
    for (var i = 0; i < chars.length; i++) {
      var cw = charW(chars[i]);
      if (w + cw > maxW) { cut = i; break; }
      w += cw;
    }
    return { shown: chars.slice(0, cut).join(""), rest: chars.slice(cut).join(""), cut: cut < chars.length };
  }
  function cutHTML(s, maxW) {
    var c = cutByWidth(s, maxW);
    return esc(c.shown) + (c.cut ? '<span class="cut">' + esc(c.rest) + "</span>" : "");
  }
  function analyzeTitle(raw) {
    var s = (raw || "").trim();
    if (!s) return { empty: true };
    var width = dispWidth(s), len = Array.from(s).length;
    var badges = {};
    TS_RULES.forEach(function (r) { badges[r.key] = r.re.test(s); });
    var type = "general";
    if (badges.list) type = "list";
    else if (badges.loss) type = "loss";
    else if (badges.contrast) type = "contrast";
    else if (badges.curiosity) type = "curiosity";
    else if (badges.howto) type = "howto";
    else if (badges.question) type = "question";
    else if (badges.result) type = "result";
    var statusKey = width <= 25 ? "ts.statusOk" : width <= 30 ? "ts.statusWarn" : width <= 50 ? "ts.statusBad" : "ts.statusBadPc";
    var barClass = width <= 25 ? "" : width <= 30 ? "warn" : "bad";
    var tips = [];
    if (!badges.num) tips.push("ts.tipAddNum");
    if (!badges.loss && !badges.contrast && !badges.curiosity && !badges.question) tips.push("ts.tipAddHook");
    if (width > 50) tips.push("ts.tipShortenPc");
    else if (width > 30) tips.push("ts.tipShorten");
    if (width < 8) tips.push("ts.tipTooShort");
    var excl = (s.match(/[!！！]/g) || []).length + (s.match(/\p{Extended_Pictographic}/gu) || []).length;
    if (excl > 2) tips.push("ts.tipCalm");
    if (/[A-Z]{5,}/.test(s)) tips.push("ts.tipCaps");
    if (tips.length === 0) tips.push("ts.tipGood");
    return { empty: false, text: s, len: len, width: width, badges: badges, type: type, statusKey: statusKey, barClass: barClass, tips: tips };
  }

  function renderTitle() {
    var s = $("tsInput").value;
    var a = analyzeTitle(s);
    var bar = $("tsBar");
    if (a.empty) {
      $("tsStatusTitle").textContent = t("ts.statusEmpty");
      $("tsCount").textContent = "";
      bar.style.width = "0%"; bar.className = "";
      $("tsBadges").innerHTML = "";
      $("tsHookName").textContent = "—"; $("tsHookDesc").textContent = "";
      $("tsTips").innerHTML = "";
      $("tsPhoneTitle").textContent = t("ts.emptyPreview");
      $("tsPcTitle").textContent = t("ts.emptyPreview");
      return;
    }
    bar.style.width = Math.min(100, a.width / 60 * 100) + "%";
    bar.className = a.barClass;
    $("tsStatusTitle").textContent = t(a.statusKey);
    $("tsStatusTitle").style.color = a.barClass === "" ? "#d8f7a0" : a.barClass === "warn" ? "#ffd7a6" : "#ffb3ba";
    $("tsCount").textContent = a.len + t("ts.charUnit") + " · " + t("ts.widthUnit") + " " + a.width.toFixed(1);
    var bh = "";
    TS_BADGES.forEach(function (k) { bh += '<span class="badge ' + (a.badges[k] ? "on" : "") + '">' + esc(t("ts.b" + k.charAt(0).toUpperCase() + k.slice(1))) + "</span>"; });
    $("tsBadges").innerHTML = bh;
    $("tsHookName").textContent = t("ts.t" + a.type.charAt(0).toUpperCase() + a.type.slice(1));
    $("tsHookDesc").textContent = t("ts.d" + a.type.charAt(0).toUpperCase() + a.type.slice(1));
    $("tsTips").innerHTML = a.tips.map(function (k) { return "<li>" + esc(t(k)) + "</li>"; }).join("");
    $("tsPhoneTitle").innerHTML = cutHTML(a.text, 30);
    $("tsPcTitle").innerHTML = cutHTML(a.text, 50);
  }

  var titleCheck = load(LS.titleCheck, {});
  function renderTitleChecklist() {
    var list = t("ts.checklist"), html = "";
    list.forEach(function (it) {
      var on = !!titleCheck[it.id];
      html += '<label class="check-item ' + (on ? "done" : "") + '"><input type="checkbox" data-tscheck="' + it.id + '"' + (on ? " checked" : "") + '>' +
        "<span><b>" + esc(it.t) + "</b><small>" + esc(it.d) + "</small></span></label>";
    });
    $("tsCheckList").innerHTML = html;
    updateTitleCheckCount();
  }
  function updateTitleCheckCount() {
    var total = t("ts.checklist").length, done = 0;
    for (var k in titleCheck) if (titleCheck[k]) done++;
    $("tsCheckCount").textContent = done + " / " + total;
  }

  function initTitle() {
    $("tsInput").addEventListener("input", renderTitle);
    $("tsDemo").addEventListener("click", function () { $("tsInput").value = t("ts.demoTitle"); renderTitle(); });
    $("tsClear").addEventListener("click", function () { $("tsInput").value = ""; renderTitle(); });
    $("tsCheckList").addEventListener("change", function (e) {
      var id = e.target && e.target.getAttribute("data-tscheck");
      if (!id) return;
      titleCheck[id] = e.target.checked;
      e.target.closest(".check-item").classList.toggle("done", e.target.checked);
      save(LS.titleCheck, titleCheck);
      updateTitleCheckCount();
    });
    $("tsCheckReset").addEventListener("click", function () {
      titleCheck = {}; save(LS.titleCheck, titleCheck); renderTitleChecklist(); toast(t("toast.reset"));
    });
    renderTitleChecklist();
    renderTitle();
  }

  /* =========================================================
     04 · A-TO-Z STARTER BOT
     ========================================================= */
  var BOT_Q = [
    { id: "face", key: "q1" }, { id: "time", key: "q2" }, { id: "niche", key: "q3" },
    { id: "goal", key: "q4" }, { id: "edit", key: "q5" }
  ];
  var bot = load(LS.bot, null);
  if (!bot || typeof bot !== "object") bot = { step: 0, answers: {}, done: false };
  if (!bot.answers) bot.answers = {};
  if (typeof bot.step !== "number") bot.step = 0;
  if (typeof bot.done !== "boolean") bot.done = false;
  var botCheck = load(LS.botCheck, {});
  bot.check = botCheck;

  function saveBot() { save(LS.bot, { step: bot.step, answers: bot.answers, done: bot.done }); save(LS.botCheck, botCheck); }

  function botOptLabel(qKey, val) {
    var opts = t("bot." + qKey + "o") || [];
    for (var i = 0; i < opts.length; i++) if (opts[i].v === val) return opts[i];
    return null;
  }
  function botOrderConcepts(niche, face) {
    var order = face === "voice" ? ["voice", "faceless", "face"] : face === "faceless" ? ["faceless", "voice", "face"] : face === "unknown" ? ["face", "faceless", "voice"] : ["face", "voice", "faceless"];
    var out = [];
    order.forEach(function (f) {
      for (var i = 0; i < niche.concepts.length; i++) if (niche.concepts[i].fit === f) { out.push(niche.concepts[i]); break; }
    });
    return out;
  }

  function renderBotLog() {
    var log = $("botLog"); if (!log) return;
    var html = '<div class="msg bot">' + esc(t("bot.welcome")) + "</div>";
    var upto = bot.done ? BOT_Q.length : bot.step;
    for (var i = 0; i < upto; i++) {
      var q = BOT_Q[i], ans = bot.answers[q.id];
      var opt = ans ? botOptLabel(q.key, ans) : null;
      html += '<div class="msg bot">' + esc(t("bot." + q.key + "t")) + "</div>";
      if (opt) html += '<div class="msg user"><small>' + esc(t("bot.user")) + "</small>" + esc(opt.icon + " " + opt.label) + "</div>";
    }
    if (bot.done) html += '<div class="msg bot">' + esc(t("bot.doneMsg")) + "</div>";
    log.innerHTML = html;
    log.scrollTop = log.scrollHeight;
  }

  function renderBot() {
    /* dots */
    var dots = "";
    for (var i = 0; i < BOT_Q.length; i++) {
      var cls = bot.done || i < bot.step ? "on" : (i === bot.step ? "cur" : "");
      dots += '<i class="' + cls + '"></i>';
    }
    $("botDots").innerHTML = dots;
    renderBotLog();
    var qBox = $("botQuestion");
    qBox.classList.remove("hide");
    var back = $("botBack"), restart = $("botRestart"), chips = $("botChips");
    $("botChips").innerHTML = "";
    if (bot.done) {
      $("botQNum").textContent = t("bot.doneTitle");
      $("botQText").textContent = t("bot.doneSub");
      back.classList.add("hide");
      restart.classList.remove("hide");
    } else if (bot.step >= BOT_Q.length) {
      bot.done = true; saveBot(); renderBot(); return;
    } else {
      var q = BOT_Q[bot.step];
      $("botQNum").textContent = tpl(t("bot.qNum"), { i: bot.step + 1, n: BOT_Q.length });
      $("botQText").textContent = t("bot." + q.key + "t");
      var opts = t("bot." + q.key + "o") || [];
      var h = "";
      opts.forEach(function (o) {
        h += '<button type="button" class="q-chip" data-bot="' + o.v + '"><i>' + o.icon + '</i><span><b>' + esc(o.label) + "</b><small>" + esc(o.hint) + "</small></span></button>";
      });
      chips.innerHTML = h;
      back.classList.toggle("hide", bot.step === 0);
      restart.classList.toggle("hide", bot.step === 0);
    }
    if (bot.done) renderBotResult();
    else { $("botResult").classList.add("hide"); $("botResult").innerHTML = ""; }
  }

  function a2zItems() {
    var out = [];
    (t("bot.a2z") || []).forEach(function (g) { g.items.forEach(function (it) { out.push(it); }); });
    return out;
  }
  function updateA2ZCounts() {
    var items = a2zItems(), done = 0;
    items.forEach(function (it) { if (botCheck[it.id]) done++; });
    var el = document.querySelectorAll("[data-a2z-progress]");
    for (var i = 0; i < el.length; i++) el[i].textContent = tpl(t("bot.a2zProgress"), { done: done, total: items.length });
    var groups = t("bot.a2z") || [];
    groups.forEach(function (g, gi) {
      var gd = 0; g.items.forEach(function (it) { if (botCheck[it.id]) gd++; });
      var ge = document.querySelector('[data-a2z-group="' + gi + '"]');
      if (ge) ge.textContent = gd + " / " + g.items.length;
    });
  }

  function renderBotResult() {
    var box = $("botResult");
    if (!bot.done || !bot.answers.niche || !NICHES[bot.answers.niche]) { box.classList.add("hide"); box.innerHTML = ""; return; }
    var a = bot.answers;
    var niche = NICHES[a.niche][lang] || NICHES[a.niche].ko;
    var concepts = botOrderConcepts(niche, a.face);
    var timePlan = (t("bot.timePlan") || {})[a.time] || "";
    var timeNote = (t("bot.timeNote") || {})[a.time] || "";
    var goalNote = (t("bot.goalNote") || {})[a.goal] || "";
    var edits = (t("bot.epTipEditNone") || "");
    var faceShort = (t("bot.faceLabelShort") || {})[a.face] || a.face;

    var html = "";
    html += '<div class="bot-summary">' +
      '<span class="sum-chip"><b>' + esc(t("bot.faceLabel")) + '</b>' + esc(faceShort) + '</span>' +
      '<span class="sum-chip"><b>' + esc(t("bot.nicheLabel")) + '</b>' + esc(niche.label) + '</span>' +
      '<span class="sum-chip"><b>' + esc(t("bot.timeLabel")) + '</b>' + esc(timePlan) + '</span>' +
      '<span class="sum-chip"><b>' + esc(t("bot.goalLabel")) + '</b>' + esc((botOptLabel("q4", a.goal) || {}).label || "") + '</span>' +
      '<span class="sum-chip wide"><b>' + esc(lang === "ko" ? "한 줄 조언" : "Quick advice") + '</b>' + esc(timeNote + " " + goalNote) + '</span>' +
      '</div>';

    /* 1. concepts */
    html += '<div class="res-block"><div class="res-h"><h3>' + esc(t("bot.res1h")) + '</h3><span>' + esc(t("bot.res1s")) + '</span></div><div class="concept-grid">';
    concepts.slice(0, 3).forEach(function (c, i) {
      html += '<div class="concept' + (i === 0 ? " best" : "") + '">' + (i === 0 ? '<span class="best-tag">' + esc(t("bot.best")) + '</span>' : "") +
        '<span class="c-idx">CONCEPT 0' + (i + 1) + '</span>' +
        '<h4>' + esc(c.name) + '</h4>' +
        '<p class="c-tag">' + esc(c.tag) + '</p>' +
        '<dl><dt>' + esc(t("bot.cFmt")) + '</dt><dd>' + esc(c.format) + '</dd>' +
        '<dt>' + esc(t("bot.cWhy")) + '</dt><dd>' + esc(c.why) + '</dd>' +
        '<dt>' + esc(t("bot.cSeries")) + '</dt><dd>' + esc(c.series) + '</dd>' +
        '<dt>' + esc(t("bot.cMoney")) + '</dt><dd>' + esc(c.money) + '</dd></dl>' +
        '</div>';
    });
    html += '</div></div>';

    /* 2. episodes */
    html += '<div class="res-block"><div class="res-h"><h3>' + esc(t("bot.res2h")) + '</h3><span>' + esc(t("bot.res2s")) + '</span></div><div class="ep-list">';
    niche.episodes.forEach(function (ep, i) {
      var isLong = ep.fmt === "long";
      var tip = "";
      if (isLong && a.time === "lt2") tip = t("bot.epTipLowTime");
      else if (isLong && a.edit === "none") tip = edits;
      html += '<div class="ep"><div class="ep-no"><b>' + esc(t("bot.ep")) + " " + (i + 1) + '</b><span class="' + (isLong ? "long" : "") + '">' + esc(isLong ? t("bot.epFmtLong") : t("bot.epFmtShorts")) + '</span></div>' +
        '<div><h4>' + esc(ep.title) + '</h4>' +
        '<p class="ep-hook"><b>' + esc(t("bot.epHook")) + '</b> ' + esc(ep.hook) + '</p>' +
        '<ol>' + ep.beats.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + '</ol>' +
        '<p class="ep-cta"><b>' + esc(t("bot.epCta")) + '</b> ' + esc(ep.cta) + '</p>' +
        (tip ? '<p class="ep-tip">' + esc(tip) + '</p>' : "") +
        '</div></div>';
    });
    html += '</div></div>';

    /* 3. A-to-Z checklist */
    html += '<div class="res-block"><div class="res-h"><h3>' + esc(t("bot.res3h")) + '</h3><span>' + esc(t("bot.res3s")) + '</span><span class="sum-chip" data-a2z-progress style="margin-left:auto"></span></div>';
    (t("bot.a2z") || []).forEach(function (g, gi) {
      html += '<div class="a2z-group"><div class="a2z-ghead"><span class="gletter">' + esc(g.letter) + '</span>' + esc(g.title) + '<span class="gcount" data-a2z-group="' + gi + '"></span></div><div class="a2z-items">';
      g.items.forEach(function (it) {
        var on = !!botCheck[it.id];
        html += '<label class="a2z-item' + (on ? " done" : "") + '"><input type="checkbox" data-a2z="' + it.id + '"' + (on ? " checked" : "") + '>' +
          '<span><b>' + esc(it.t) + '</b><small>' + esc(it.d) + '</small></span></label>';
      });
      html += '</div></div>';
    });
    html += '</div>';

    /* 4. Pro unlock card */
    html += '<div class="pro-lock"><div class="pro-lock-in">' +
      '<div><span class="pill red">' + esc(t("bot.proLockTag")) + '</span>' +
      '<h3>' + esc(t("bot.proLockH")) + '</h3>' +
      '<p>' + esc(t("bot.proLockP")) + '</p>' +
      '<ul><li>' + esc(t("bot.proLock1")) + '</li><li>' + esc(t("bot.proLock2")) + '</li><li>' + esc(t("bot.proLock3")) + '</li><li>' + esc(t("bot.proLock4")) + '</li></ul>' +
      '<div class="pro-buy"><button type="button" class="btn primary" data-buy="ctee"><span class="ico">🛒</span><span>' + esc(t("pro.buyKr")) + '</span></button>' +
      '<button type="button" class="btn" data-buy="gumroad"><span class="ico">🌍</span><span>' + esc(t("pro.buyEn")) + '</span></button></div>' +
      '<div class="note" style="margin-top:8px">' + esc(t("bot.proPrice")) + '</div></div>' +
      '<div><div class="cal-mini">' +
      [["bot.calW1", "bot.calBlur1"], ["bot.calW2", "bot.calBlur2"], ["bot.calW3", "bot.calBlur3"], ["bot.calW4", "bot.calBlur4"]].map(function (pair) {
        return '<div class="cal-row"><b>' + esc(t(pair[0])) + '</b><span>' + esc(t(pair[1])) + '</span></div>';
      }).join("") +
      '</div>' +
      '<div class="bot-actions"><button type="button" class="btn small primary" data-act="copy-plan">' + esc(t("bot.planCopy")) + '</button>' +
      '<button type="button" class="btn small ghost" data-act="restart">' + esc(t("bot.planRestart")) + '</button></div>' +
      '</div></div></div>';

    box.innerHTML = html;
    box.classList.remove("hide");
    updateA2ZCounts();
  }

  function buildBotPlanText() {
    if (!bot.done || !bot.answers.niche) return "";
    var a = bot.answers, niche = NICHES[a.niche][lang] || NICHES[a.niche].ko, concepts = botOrderConcepts(niche, a.face);
    var L = [];
    L.push("CreatorKit · YouTube A-to-Z Starter Plan");
    L.push(t("bot.faceLabel") + ": " + ((t("bot.faceLabelShort") || {})[a.face] || a.face));
    L.push(t("bot.nicheLabel") + ": " + niche.label);
    L.push(t("bot.timeLabel") + ": " + ((t("bot.timePlan") || {})[a.time] || ""));
    L.push(t("bot.goalLabel") + ": " + ((botOptLabel("q4", a.goal) || {}).label || ""));
    L.push("");
    L.push("== " + t("bot.res1h") + " ==");
    concepts.slice(0, 3).forEach(function (c, i) { L.push((i + 1) + ". " + c.name + " — " + c.tag + " | " + c.series + " | " + c.money); });
    L.push("");
    L.push("== " + t("bot.res2h") + " ==");
    niche.episodes.forEach(function (ep, i) {
      L.push((t("bot.ep")) + " " + (i + 1) + " [" + (ep.fmt === "long" ? t("bot.epFmtLong") : t("bot.epFmtShorts")) + "] " + ep.title);
      L.push("  " + t("bot.epHook") + " " + ep.hook);
      ep.beats.forEach(function (b) { L.push("  - " + b); });
      L.push("  " + t("bot.epCta") + " " + ep.cta);
    });
    L.push("");
    L.push("== " + t("bot.res3h") + " ==");
    (t("bot.a2z") || []).forEach(function (g) {
      L.push("[" + g.letter + "] " + g.title);
      g.items.forEach(function (it) { L.push("  " + (botCheck[it.id] ? "[x]" : "[ ]") + " " + it.t + " — " + it.d); });
    });
    L.push("");
    L.push("Pro: " + t("bot.proLock1") + " / " + t("bot.proLock2") + " / " + t("bot.proLock3") + " / " + t("bot.proLock4"));
    return L.join("\n");
  }

  function botChoose(val) {
    var q = BOT_Q[bot.step]; if (!q) return;
    bot.answers[q.id] = val;
    bot.step++;
    if (bot.step >= BOT_Q.length) bot.done = true;
    saveBot(); renderBot();
    if (bot.done) setTimeout(function () { var r = $("botResult"); if (r && !r.classList.contains("hide")) r.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
  }
  function botBack() {
    if (bot.step <= 0) return;
    bot.step--;
    var q = BOT_Q[bot.step];
    delete bot.answers[q.id];
    bot.done = false; saveBot(); renderBot();
  }
  function botRestart() {
    bot = { step: 0, answers: {}, done: false };
    saveBot(); renderBot(); toast(t("toast.botReset"));
  }

  function initBot() {
    $("botChips").addEventListener("click", function (e) {
      var b = e.target.closest("[data-bot]"); if (!b) return; botChoose(b.getAttribute("data-bot"));
    });
    $("botBack").addEventListener("click", botBack);
    $("botRestart").addEventListener("click", botRestart);
    $("botResult").addEventListener("change", function (e) {
      var id = e.target && e.target.getAttribute("data-a2z"); if (!id) return;
      botCheck[id] = e.target.checked; save(LS.botCheck, botCheck);
      var item = e.target.closest(".a2z-item"); if (item) item.classList.toggle("done", e.target.checked);
      updateA2ZCounts();
    });
    $("botResult").addEventListener("click", function (e) {
      var act = e.target.closest("[data-act]");
      if (act) {
        if (act.getAttribute("data-act") === "copy-plan") copyText(buildBotPlanText(), t("toast.copiedPlan"));
        if (act.getAttribute("data-act") === "restart") botRestart();
      }
    });
    if (bot.step > BOT_Q.length) bot.step = BOT_Q.length;
    if (bot.step === BOT_Q.length && !bot.done) bot.done = true;
    renderBot();
  }

  /* =========================================================
     Pro purchase buttons
     ========================================================= */
  function handleBuy(kind) {
    var url = kind === "ctee" ? CONFIG.cteeUrl : CONFIG.gumroadUrl;
    if (url) window.open(url, "_blank", "noopener");
    else toast(t("toast.buySoon"));
  }
  function initBuy() {
    var kr = $("buyKr"), en = $("buyEn");
    if (kr) kr.addEventListener("click", function () { handleBuy("ctee"); });
    if (en) en.addEventListener("click", function () { handleBuy("gumroad"); });
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-buy]");
      if (b) handleBuy(b.getAttribute("data-buy"));
    });
  }

  /* =========================================================
     Language switch + init
     ========================================================= */
  function onLangChange(old) {
    /* prompt: keep manual edits; otherwise regenerate in the new UI language */
    if (pb) {
      if (pb.topic === STR[old]["pb.defaultTopic"]) pb.topic = t("pb.defaultTopic");
      if (pb.audience === STR[old]["pb.defaultAudience"]) pb.audience = t("pb.defaultAudience");
      fillPromptInputs();
      $("pbOut").placeholder = t("pb.placeholder");
      if (!pb.edited && pb.text) {
        pb.scriptLang = lang;
        $("pbScriptLang").value = lang;
        pb.text = buildPrompt(pb);
        $("pbOut").value = pb.text;
        updatePbMeta(); savePrompt();
      }
    }
    if (thumb) { applyPreview(); renderAnalysis(); }
    if (thumb) setThumbStatus(thumb.statusKey, thumb.statusVars, thumb.statusErr);
    renderTitle(); renderTitleChecklist();
    renderBot(); if (bot.done) renderBotResult();
  }

  function setLang(next) {
    if (next !== "ko" && next !== "en") return;
    if (next === lang) return;
    var old = lang; lang = next;
    try { localStorage.setItem(LS.lang, lang); } catch (e) {}
    applyI18n();
    onLangChange(old);
  }

  function init() {
    applyI18n();
    initPrompt();
    initThumb();
    initTitle();
    initBot();
    initBuy();
    $("langKo").addEventListener("click", function () { setLang("ko"); });
    $("langEn").addEventListener("click", function () { setLang("en"); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
