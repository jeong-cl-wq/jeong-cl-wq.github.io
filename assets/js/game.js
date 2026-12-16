/* ==========================================================================
   assets/js/game.js — 살림 비행기: 먼지 피하기 (Canvas 2D, 60fps)
   · PC: 방향키 / WASD · Space(발사는 자동)
   · 모바일: 화면을 누르고 드래그하면 그 자리에 조이스틱이 생깁니다.
   · 외부 라이브러리 0개. 점수는 메모리에만 저장(새로고침하면 초기화).
   ========================================================================== */
(function () {
  'use strict';

  var canvas = document.getElementById('game-canvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var stage = document.getElementById('game-stage');

  var $ = function (s) { return document.querySelector(s); };
  var readyEl = $('#game-ready');
  var pauseEl = $('#game-pause');
  var overEl = $('#game-over');
  var scoreEl = $('#hud-score');
  var bestEl = $('#hud-best');
  var livesEl = $('#hud-lives');
  var pauseBtn = $('#hud-pause');
  var hud = $('.game-hud');
  var startBtn = $('#btn-start');
  var restartBtn = $('#btn-restart');
  var resumeBtn = $('#btn-resume');
  var overScore = $('#over-score');
  var overBest = $('#over-best');

  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var W = 900, H = 540;
  var HEART_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-8-4.9-8-10.4A5 5 0 0 1 12 7a5 5 0 0 1 8 3.6C20 16.1 12 21 12 21z"/></svg>';
  var HEART_OFF = '<svg class="off" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-8-4.9-8-10.4A5 5 0 0 1 12 7a5 5 0 0 1 8 3.6C20 16.1 12 21 12 21z"/></svg>';

  var state = {
    mode: 'ready',      // ready | playing | paused | over
    score: 0,
    best: 0,
    lives: 3,
    time: 0,
    spawnT: 0,
    fireT: 0,
    invT: 0,
    shake: 0,
    last: 0
  };

  var player = { x: 0, y: 0, r: 15, tilt: 0, alive: true };
  var bullets = [], hazards = [], coins = [], parts = [], clouds = [];
  var keys = Object.create(null);
  var touch = { active: false, id: null, bx: 0, by: 0, kx: 0, ky: 0, dx: 0, dy: 0 };
  var rand = function (a, b) { return a + Math.random() * (b - a); };

  /* ---------- 화면 크기 ---------- */
  function resize() {
    var rect = canvas.parentNode.getBoundingClientRect();
    var cssW = Math.max(280, Math.round(rect.width));
    var cssH = cssW < 560 ? Math.round(cssW * 1.2) : Math.round(Math.min(cssW * 0.62, 620));
    W = cssW; H = cssH;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (state.mode === 'ready' || state.mode === 'over') {
      player.x = W / 2;
      player.y = H - Math.min(96, H * 0.18);
    }
    player.x = Math.min(Math.max(player.x, 26), W - 26);
    player.y = Math.min(Math.max(player.y, H * 0.42), H - 28);
    buildClouds();
  }

  function buildClouds() {
    clouds = [];
    for (var i = 0; i < 7; i++) {
      clouds.push({ x: rand(0, W), y: rand(0, H), r: rand(22, 66), s: rand(8, 26), a: rand(0.02, 0.07) });
    }
  }

  /* ---------- HUD ---------- */
  function paintHud() {
    if (scoreEl) scoreEl.textContent = String(state.score);
    if (bestEl) bestEl.textContent = String(Math.max(state.best, state.score));
    if (livesEl) {
      var out = '';
      for (var i = 0; i < 3; i++) out += i < state.lives ? HEART_SVG : HEART_OFF;
      livesEl.innerHTML = out;
    }
  }

  /* ---------- 게임 시작/종료 ---------- */
  function reset() {
    bullets = []; hazards = []; coins = []; parts = [];
    state.score = 0; state.lives = 3; state.time = 0;
    state.spawnT = 0.35; state.fireT = 0; state.invT = 1.2; state.shake = 0;
    player.x = W / 2; player.y = H - Math.min(96, H * 0.18);
    player.tilt = 0;
    touch.active = false; touch.dx = 0; touch.dy = 0;
    paintHud();
  }

  function show(el, on) {
    if (!el) return;
    el.classList.toggle('is-hidden', !on);
  }

  function start() {
    reset();
    state.mode = 'playing';
    show(readyEl, false); show(pauseEl, false); show(overEl, false);
    if (hud) hud.classList.remove('is-hidden');
    if (pauseBtn) pauseBtn.setAttribute('aria-label', '일시정지');
    canvas.focus();
  }

  function gameOver() {
    state.mode = 'over';
    state.best = Math.max(state.best, state.score);
    if (overScore) overScore.textContent = String(state.score);
    if (overBest) overBest.textContent = String(state.best);
    show(overEl, true);
    if (hud) hud.classList.add('is-hidden');
    paintHud();
  }

  function togglePause(force) {
    if (state.mode === 'playing' || force === true) {
      state.mode = 'paused';
      show(pauseEl, true);
      if (pauseBtn) pauseBtn.setAttribute('aria-label', '계속하기');
      touch.active = false; touch.dx = 0; touch.dy = 0;
    } else if (state.mode === 'paused') {
      state.mode = 'playing';
      show(pauseEl, false);
      if (pauseBtn) pauseBtn.setAttribute('aria-label', '일시정지');
      state.last = performance.now();
      canvas.focus();
    }
  }

  if (startBtn) startBtn.addEventListener('click', start);
  if (restartBtn) restartBtn.addEventListener('click', start);
  if (resumeBtn) resumeBtn.addEventListener('click', function () { togglePause(); });
  if (pauseBtn) pauseBtn.addEventListener('click', function () { togglePause(); });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden && state.mode === 'playing') togglePause(true);
  });

  /* ---------- 입력 ---------- */
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' ', 'a', 'd', 'w', 's'].indexOf(k) > -1) {
      if (state.mode === 'playing') e.preventDefault();
      keys[k] = true;
    }
    if (k === ' ' || k === 'enter') {
      if (state.mode === 'ready' || state.mode === 'over') { e.preventDefault(); start(); }
      else if (state.mode === 'paused') { e.preventDefault(); togglePause(); }
    }
    if (k === 'escape' && state.mode === 'playing') togglePause(true);
    if (k === 'p' && (state.mode === 'playing' || state.mode === 'paused')) togglePause();
  });
  window.addEventListener('keyup', function (e) { keys[e.key.toLowerCase()] = false; });
  window.addEventListener('blur', function () {
    keys = Object.create(null);
    if (state.mode === 'playing') togglePause(true);
  });

  function localPoint(clientX, clientY) {
    var r = canvas.getBoundingClientRect();
    return { x: (clientX - r.left) * (W / r.width), y: (clientY - r.top) * (H / r.height) };
  }

  canvas.addEventListener('pointerdown', function (e) {
    if (state.mode !== 'playing') return;
    e.preventDefault();
    var p = localPoint(e.clientX, e.clientY);
    touch.active = true; touch.id = e.pointerId;
    touch.bx = p.x; touch.by = p.y; touch.kx = p.x; touch.ky = p.y;
    touch.dx = 0; touch.dy = 0;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
  });
  canvas.addEventListener('pointermove', function (e) {
    if (!touch.active || e.pointerId !== touch.id) return;
    var p = localPoint(e.clientX, e.clientY);
    var dx = p.x - touch.bx, dy = p.y - touch.by;
    var len = Math.hypot(dx, dy);
    var max = 46;
    if (len > max) { dx = dx / len * max; dy = dy / len * max; len = max; }
    touch.kx = touch.bx + dx; touch.ky = touch.by + dy;
    var dead = 5;
    touch.dx = Math.abs(dx) < dead ? 0 : dx / max;
    touch.dy = Math.abs(dy) < dead ? 0 : dy / max;
    e.preventDefault();
  });
  function endTouch(e) {
    if (e.pointerId !== undefined && e.pointerId !== touch.id) return;
    touch.active = false; touch.dx = 0; touch.dy = 0;
  }
  canvas.addEventListener('pointerup', endTouch);
  canvas.addEventListener('pointercancel', endTouch);
  canvas.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') endTouch(e); });

  /* ---------- 스폰 ---------- */
  function spawn() {
    var roll = Math.random();
    var x = rand(34, W - 34);
    var speedBase = 1 + state.time * 0.012;
    if (roll < 0.16) {
      coins.push({ x: x, y: -24, r: 13, vy: rand(95, 135) * speedBase, ph: rand(0, 6.28) });
    } else if (roll < 0.46) {
      hazards.push({ x: x, y: -34, r: rand(16, 25), vy: rand(105, 165) * speedBase, ph: rand(0, 6.28), amp: rand(6, 22), bulbs: dustShape() });
    } else {
      var kinds = ['#D9502A', '#6047E0', '#2C6E52', '#C9893A'];
      hazards.push({
        type: 'stain',
        x: x, y: -30, r: rand(18, 26),
        vy: rand(85, 150) * speedBase,
        ph: rand(0, 6.28), amp: rand(4, 16),
        color: kinds[Math.floor(Math.random() * kinds.length)],
        rot: rand(0, 6.28), hp: 1,
        shape: blobShape()
      });
    }
  }

  function dustShape() {
    var arr = [];
    for (var i = 0; i < 4; i++) arr.push({ a: rand(0, 6.28), d: rand(0.2, 0.9), r: rand(0.35, 0.62) });
    return arr;
  }
  function blobShape() {
    var pts = [];
    for (var i = 0; i < 7; i++) pts.push(rand(0.78, 1.18));
    return pts;
  }

  function boom(x, y, color, n) {
    for (var i = 0; i < n; i++) {
      var a = rand(0, 6.28), sp = rand(40, 220);
      parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: rand(0.3, 0.8), max: 0.8, r: rand(1.5, 4), color: color });
    }
    if (parts.length > 240) parts.splice(0, parts.length - 240);
  }

  /* ---------- 업데이트 ---------- */
  function update(dt) {
    // 구름은 항상 흐른다
    clouds.forEach(function (c) {
      c.y += c.s * dt;
      if (c.y - c.r > H) { c.y = -c.r; c.x = rand(0, W); }
    });
    parts.forEach(function (p) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 220 * dt; p.life -= dt;
    });
    parts = parts.filter(function (p) { return p.life > 0; });

    if (state.mode !== 'playing') return;

    state.time += dt;
    if (state.invT > 0) state.invT -= dt;
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 26);

    // 이동
    var ax = 0, ay = 0;
    if (keys.arrowleft || keys.a) ax -= 1;
    if (keys.arrowright || keys.d) ax += 1;
    if (keys.arrowup || keys.w) ay -= 1;
    if (keys.arrowdown || keys.s) ay += 1;
    ax += touch.dx; ay += touch.dy;
    var len = Math.hypot(ax, ay);
    if (len > 1) { ax /= len; ay /= len; }
    var speed = 400;
    player.x += ax * speed * dt;
    player.y += ay * speed * dt;
    var pad = 30;
    player.x = Math.min(Math.max(player.x, pad), W - pad);
    player.y = Math.min(Math.max(player.y, H * 0.34), H - pad - 6);
    player.tilt += ((ax * 0.32) - player.tilt) * Math.min(1, dt * 10);

    // 자동 발사
    state.fireT -= dt;
    if (state.fireT <= 0) {
      state.fireT = 0.165;
      bullets.push({ x: player.x - 5, y: player.y - 26, vy: -720, r: 3.4 });
      bullets.push({ x: player.x + 5, y: player.y - 26, vy: -720, r: 3.4 });
    }
    bullets.forEach(function (b) { b.y += b.vy * dt; });
    bullets = bullets.filter(function (b) { return b.y > -20; });

    // 스폰
    state.spawnT -= dt;
    if (state.spawnT <= 0) {
      state.spawnT = Math.max(0.34, 0.92 - state.time * 0.0075) * rand(0.85, 1.15);
      spawn();
    }

    // 장애물
    hazards.forEach(function (h) {
      h.y += h.vy * dt;
      h.ph += dt * 2.4;
      if (h.type === 'stain') h.rot += dt * 0.8;
    });
    coins.forEach(function (c) { c.y += c.vy * dt; c.ph += dt * 3; });

    // 총알 vs 얼룩
    for (var i = hazards.length - 1; i >= 0; i--) {
      var h = hazards[i];
      if (h.type !== 'stain') continue;
      for (var j = bullets.length - 1; j >= 0; j--) {
        var b = bullets[j];
        if (Math.hypot(b.x - h.x, b.y - h.y) < h.r + b.r) {
          bullets.splice(j, 1);
          h.hp -= 1;
          boom(h.x, h.y, h.color, 10);
          state.score += 10;
          paintHud();
          if (h.hp <= 0) {
            hazards.splice(i, 1);
            boom(h.x, h.y, h.color, 16);
          }
          break;
        }
      }
    }

    // 플레이어 충돌
    for (var k = hazards.length - 1; k >= 0; k--) {
      var o = hazards[k];
      if (Math.hypot(o.x - player.x, o.y - player.y) < o.r + player.r - 3) {
        if (state.invT <= 0) {
          state.lives -= 1;
          state.invT = 1.6;
          state.shake = 14;
          boom(player.x, player.y, o.type === 'stain' ? o.color : '#9AA6B4', 22);
          paintHud();
          if (state.lives <= 0) { gameOver(); return; }
        }
        hazards.splice(k, 1);
      } else if (o.y - o.r > H + 20) {
        hazards.splice(k, 1);
      }
    }
    for (var m = coins.length - 1; m >= 0; m--) {
      var c = coins[m];
      if (Math.hypot(c.x - player.x, c.y - player.y) < c.r + player.r + 2) {
        state.score += 50;
        boom(c.x, c.y, '#F1C45B', 14);
        coins.splice(m, 1);
        paintHud();
      } else if (c.y - c.r > H + 20) {
        coins.splice(m, 1);
      }
    }
  }

  /* ---------- 그리기 ---------- */
  function drawBg() {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0A1120');
    g.addColorStop(0.55, '#101D31');
    g.addColorStop(1, '#16273F');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // 은은한 격자 (속도감)
    ctx.strokeStyle = 'rgba(122,168,224,.06)';
    ctx.lineWidth = 1;
    var step = 54;
    var off = (state.time * 30) % step;
    for (var y = -step + off; y < H; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    clouds.forEach(function (c) {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, 6.2832);
      ctx.fillStyle = 'rgba(160,200,240,' + c.a + ')';
      ctx.fill();
    });
  }

  function drawPlane() {
    var blink = state.invT > 0 && Math.floor(state.invT * 12) % 2 === 0;
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.rotate(player.tilt);
    if (blink) ctx.globalAlpha = 0.42;

    // 그림자
    ctx.beginPath();
    ctx.ellipse(0, 26, 18, 5, 0, 0, 6.2832);
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    ctx.fill();

    // 꼬리 날개
    ctx.beginPath();
    ctx.moveTo(-18, 6); ctx.lineTo(18, 6); ctx.lineTo(12, 15); ctx.lineTo(-12, 15);
    ctx.closePath();
    ctx.fillStyle = '#D9502A';
    ctx.fill();

    // 주 날개
    ctx.beginPath();
    ctx.moveTo(-27, 2); ctx.quadraticCurveTo(0, -8, 27, 2);
    ctx.quadraticCurveTo(0, 12, -27, 2);
    ctx.closePath();
    ctx.fillStyle = '#F6EFE2';
    ctx.fill();

    // 동체
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.quadraticCurveTo(11, -6, 10, 14);
    ctx.lineTo(-10, 14);
    ctx.quadraticCurveTo(-11, -6, 0, -26);
    ctx.closePath();
    ctx.fillStyle = '#FFFBF3';
    ctx.fill();
    ctx.strokeStyle = 'rgba(26,23,19,.14)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // 조종석
    ctx.beginPath();
    ctx.ellipse(0, -8, 5, 7.5, 0, 0, 6.2832);
    ctx.fillStyle = '#4C9BEA';
    ctx.fill();

    // 프로펠러
    var spin = Math.sin(performance.now() / 28) * 12;
    ctx.beginPath();
    ctx.moveTo(-13, -24); ctx.lineTo(13, -24);
    ctx.strokeStyle = 'rgba(203,222,244,.75)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -26); ctx.lineTo(0, -20);
    ctx.strokeStyle = '#9DB4CF';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(spin, -24, 1.6, 0, 6.2832);
    ctx.fillStyle = 'rgba(255,255,255,.8)';
    ctx.fill();

    ctx.restore();
  }

  function drawStain(h) {
    var r = h.r;
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.rotate(h.rot);
    ctx.beginPath();
    for (var i = 0; i < h.shape.length; i++) {
      var a = (i / h.shape.length) * 6.2832;
      var rr = r * h.shape[i];
      var px = Math.cos(a) * rr, py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    var g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.2, 0, 0, r);
    g.addColorStop(0, h.color);
    g.addColorStop(1, 'rgba(0,0,0,.32)');
    ctx.fillStyle = g;
    ctx.globalAlpha = 0.94;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(-r * 0.26, -r * 0.3, r * 0.16, 0, 6.2832);
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(r * 0.2, r * 0.22, r * 0.12, 0, 6.2832);
    ctx.fillStyle = 'rgba(255,255,255,.18)';
    ctx.fill();
    ctx.restore();
  }

  function drawDust(h) {
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.fillStyle = 'rgba(150,163,181,.42)';
    ctx.beginPath();
    ctx.arc(0, 0, h.r * 0.92, 0, 6.2832);
    ctx.fill();
    h.bulbs.forEach(function (b) {
      ctx.beginPath();
      ctx.arc(Math.cos(b.a) * h.r * b.d, Math.sin(b.a) * h.r * b.d, h.r * b.r, 0, 6.2832);
      ctx.fillStyle = 'rgba(178,190,205,.36)';
      ctx.fill();
    });
    ctx.beginPath();
    ctx.arc(-h.r * 0.2, -h.r * 0.25, h.r * 0.3, 0, 6.2832);
    ctx.fillStyle = 'rgba(226,234,246,.28)';
    ctx.fill();
    ctx.restore();
  }

  function drawCoin(c) {
    var bob = Math.sin(c.ph) * 2;
    ctx.save();
    ctx.translate(c.x, c.y + bob);
    ctx.beginPath();
    ctx.arc(0, 0, c.r, 0, 6.2832);
    var g = ctx.createLinearGradient(-c.r, -c.r, c.r, c.r);
    g.addColorStop(0, '#FFE7A8');
    g.addColorStop(1, '#E2A63C');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, c.r * 0.62, 0, 6.2832);
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    ctx.fill();
    ctx.fillStyle = '#8A5B13';
    ctx.font = '900 ' + Math.round(c.r * 0.95) + 'px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('+', 0, 0.5);
    ctx.restore();
  }

  function draw() {
    ctx.save();
    if (state.shake > 0) {
      ctx.translate(rand(-state.shake, state.shake) * 0.4, rand(-state.shake, state.shake) * 0.4);
    }
    drawBg();

    // 총알
    bullets.forEach(function (b) {
      ctx.beginPath();
      ctx.ellipse(b.x, b.y, 2.6, 7, 0, 0, 6.2832);
      var g = ctx.createLinearGradient(b.x, b.y - 8, b.x, b.y + 8);
      g.addColorStop(0, 'rgba(180,224,255,.95)');
      g.addColorStop(1, 'rgba(76,155,234,.35)');
      ctx.fillStyle = g;
      ctx.fill();
    });

    coins.forEach(drawCoin);
    hazards.forEach(function (h) {
      if (h.type === 'stain') drawStain(h); else drawDust(h);
    });

    if (state.mode !== 'over') drawPlane();

    parts.forEach(function (p) {
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.2832);
      ctx.fillStyle = p.color;
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // 조이스틱
    if (touch.active && state.mode === 'playing') {
      ctx.beginPath();
      ctx.arc(touch.bx, touch.by, 46, 0, 6.2832);
      ctx.strokeStyle = 'rgba(255,255,255,.24)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(touch.bx, touch.by, 46, 0, 6.2832);
      ctx.fillStyle = 'rgba(120,170,230,.08)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(touch.kx, touch.ky, 19, 0, 6.2832);
      ctx.fillStyle = 'rgba(180,214,250,.42)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.5)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    ctx.restore();
  }

  /* ---------- 루프 ---------- */
  function loop(now) {
    var dt = Math.min((now - state.last) / 1000 || 0, 0.05);
    state.last = now;
    if (state.mode !== 'paused') update(dt);
    draw();
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', function () {
    clearTimeout(window.__hubGameResize);
    window.__hubGameResize = setTimeout(resize, 120);
  });

  resize();
  paintHud();
  if (hud) hud.classList.add('is-hidden');
  state.last = performance.now();
  requestAnimationFrame(loop);
})();
