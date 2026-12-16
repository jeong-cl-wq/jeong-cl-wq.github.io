/* =============================================================
   FITROOM — SVG 의류 그래픽 엔진
   - window.drawFigure(state)  : 마네킹 위에 코디를 입힌 SVG 문자열
   - window.flatGarment(item, colorIndex) : 상품 카드용 평면 의류 SVG
   외부 이미지 없이 모든 그림을 도형으로 그립니다.
   ============================================================= */
(function () {
  'use strict';

  /* ---------------- 색 계산 ---------------- */
  let uidSeq = 0;
  const nextId = (p) => p + '-' + (++uidSeq);
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));

  function hexToRgb(hex) {
    const h = String(hex).replace('#', '');
    const n = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
    const v = parseInt(n, 16);
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  }
  function toHex(rgb) {
    return '#' + rgb.map((v) => clamp(v).toString(16).padStart(2, '0')).join('');
  }
  function shade(hex, amt) {
    const [r, g, b] = hexToRgb(hex);
    const t = amt < 0 ? 0 : 255;
    const a = Math.abs(amt);
    return toHex([r + (t - r) * a, g + (t - g) * a, b + (t - b) * a]);
  }
  function alpha(hex, a) {
    const [r, g, b] = hexToRgb(hex);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }
  function palette(hex) {
    return {
      base: hex,
      light: shade(hex, 0.16),
      lite2: shade(hex, 0.3),
      dark: shade(hex, -0.14),
      deep: shade(hex, -0.3),
      ink: alpha(shade(hex, -0.55), 0.55)
    };
  }
  const isPale = (hex) => {
    const [r, g, b] = hexToRgb(hex);
    return (r * 0.299 + g * 0.587 + b * 0.114) > 200;
  };

  /* ---------------- 공통 도형 헬퍼 ---------------- */
  const CX = 160; // 마네킹 중심축
  const FCX = 120; // 평면 상품 중심축

  function limbPath(pts, halfW) {
    const L = [], R = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const q = pts[Math.min(i + 1, pts.length - 1)];
      const r = pts[Math.max(i - 1, 0)];
      let dx = q[0] - r[0], dy = q[1] - r[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      const w = halfW[i];
      L.push([p[0] + nx * w, p[1] + ny * w]);
      R.push([p[0] - nx * w, p[1] - ny * w]);
    }
    const f = (p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
    return 'M ' + L.map(f).join(' L ') + ' L ' + R.reverse().map(f).join(' L ') + ' Z';
  }

  /* 몸통 실루엣(어깨 → 허리 → 힙 → 밑단) 대칭 패스 */
  function shellPath(cx, shHalf, shY, neckHalf, waistY, waistHalf, hipY, hipHalf, hemY, hemHalf) {
    const dip = Math.max(0, (hemY - waistY) * 0.06);
    const down = (s) => [
      `C ${(cx + s * (shHalf - 14)).toFixed(1)} ${shY - 8} ${(cx + s * shHalf).toFixed(1)} ${shY + 2} ${(cx + s * shHalf).toFixed(1)} ${(shY + 18).toFixed(1)}`,
      `C ${(cx + s * (shHalf + 2)).toFixed(1)} ${shY + 58} ${(cx + s * (waistHalf + 7)).toFixed(1)} ${waistY - 18} ${(cx + s * (waistHalf + 6)).toFixed(1)} ${waistY + 6}`,
      `C ${(cx + s * (hemHalf + 3)).toFixed(1)} ${Math.min(hemY - 16, waistY + 82)} ${(cx + s * (hemHalf + 1)).toFixed(1)} ${hemY - 14} ${(cx + s * hemHalf).toFixed(1)} ${hemY}`
    ].join(' ');
    const up = (s) => [
      `C ${(cx + s * (hemHalf + 1)).toFixed(1)} ${hemY - 14} ${(cx + s * (hemHalf + 3)).toFixed(1)} ${Math.min(hemY - 16, waistY + 82)} ${(cx + s * (waistHalf + 6)).toFixed(1)} ${waistY + 6}`,
      `C ${(cx + s * (waistHalf + 7)).toFixed(1)} ${waistY - 18} ${(cx + s * (shHalf + 2)).toFixed(1)} ${shY + 58} ${(cx + s * shHalf).toFixed(1)} ${shY + 18}`,
      `C ${(cx + s * shHalf).toFixed(1)} ${shY + 2} ${(cx + s * (shHalf - 14)).toFixed(1)} ${shY - 8} ${(cx + s * neckHalf).toFixed(1)} ${shY - 8}`
    ].join(' ');
    return `M ${cx - neckHalf} ${shY - 8} ${down(-1)} Q ${cx} ${(hemY + dip).toFixed(1)} ${cx + hemHalf} ${hemY} ${up(1)} Z`;
  }

  /* ---------------- 체형 ---------------- */
  const BODIES = {
    female: {
      head: { cy: 84, rx: 24, ry: 29 },
      neck: { half: 11, y1: 108, y2: 134 },
      shY: 142, shHalf: 48,
      chestY: 198, chestHalf: 43,
      waistY: 250, waistHalf: 31,
      hipY: 300, hipHalf: 46,
      crotchY: 336, kneeY: 436, ankleY: 544,
      legOffset: 20, legHipW: 16, legKneeW: 12, legAnkW: 8.5,
      armW: 9.5, armElbowW: 7.2, armWristW: 5.8,
      wristY: 442, armOut: 7,
      hair: 'bob', footW: 11
    },
    male: {
      head: { cy: 82, rx: 26, ry: 30 },
      neck: { half: 13, y1: 106, y2: 136 },
      shY: 144, shHalf: 57,
      chestY: 200, chestHalf: 51,
      waistY: 252, waistHalf: 42,
      hipY: 302, hipHalf: 45,
      crotchY: 338, kneeY: 438, ankleY: 546,
      legOffset: 20, legHipW: 18, legKneeW: 14, legAnkW: 10.5,
      armW: 11.5, armElbowW: 9, armWristW: 7,
      wristY: 446, armOut: 8,
      hair: 'crop', footW: 12.5
    }
  };

  const SKIN = '#c3b5a2';

  function mannequin(m) {
    const cx = CX;
    const tone = SKIN;
    const toneDark = shade(tone, -0.1);
    const toneLight = shade(tone, 0.16);
    let out = '';

    /* 다리 */
    const legs = [-1, 1].map((s) => {
      const pts = [
        [cx + s * m.legOffset * 0.94, m.hipY - 10],
        [cx + s * m.legOffset * 1.02, m.kneeY],
        [cx + s * m.legOffset * 1.05, m.ankleY]
      ];
      return `<path d="${limbPath(pts, [m.legHipW, m.legKneeW, m.legAnkW])}" fill="${tone}"/>`;
    }).join('');

    /* 발 */
    const feet = [-1, 1].map((s) => {
      const x = cx + s * m.legOffset * 1.05;
      const y = m.ankleY;
      const w = m.footW;
      return `<path d="M ${x - w} ${y - 6} C ${x - w - 1} ${y + 12} ${x - w + 2} ${y + 22} ${x - 4} ${y + 23}
        L ${x + 4} ${y + 23} C ${x + w - 2} ${y + 22} ${x + w + 1} ${y + 12} ${x + w} ${y - 6} Z" fill="${tone}"/>`;
    }).join('');

    /* 팔 */
    const arms = [-1, 1].map((s) => {
      const pts = [
        [cx + s * (m.shHalf - 6), m.shY + 18],
        [cx + s * (m.shHalf + m.armOut), m.shY + 118],
        [cx + s * (m.shHalf + m.armOut - 3), m.wristY]
      ];
      const hand = `<ellipse cx="${pts[2][0]}" cy="${m.wristY + 2}" rx="${m.armWristW + 0.8}" ry="${m.armWristW + 1.6}" fill="${tone}"/>`;
      return `<path d="${limbPath(pts, [m.armW, m.armElbowW, m.armWristW])}" fill="${tone}"/>` + hand;
    }).join('');

    /* 몸통 */
    const torso = `<path d="${shellPath(cx, m.shHalf, m.shY, m.neck.half, m.waistY, m.waistHalf, m.hipY, m.hipHalf, m.crotchY + 6, m.hipHalf - 8)}" fill="${tone}" stroke="${alpha(toneDark, 0.45)}" stroke-width="1.2"/>`;

    /* 목 */
    const neck = `<path d="M ${cx - m.neck.half} ${m.neck.y1 - 6} L ${cx + m.neck.half} ${m.neck.y1 - 6} L ${cx + m.neck.half} ${m.neck.y2} L ${cx - m.neck.half} ${m.neck.y2} Z" fill="${toneDark}"/>`;

    /* 머리 */
    const head = `<ellipse cx="${cx}" cy="${m.head.cy}" rx="${m.head.rx}" ry="${m.head.ry}" fill="${tone}"/>
      <path d="M ${cx + 4} ${m.head.cy - m.head.ry + 3} A ${m.head.rx - 1} ${m.head.ry - 1} 0 0 1 ${cx + 4} ${m.head.cy + m.head.ry - 3} Q ${cx + m.head.rx * 0.62} ${m.head.cy} ${cx + 4} ${m.head.cy - m.head.ry + 3} Z" fill="${alpha(toneDark, 0.28)}"/>`;

    /* 헤어 */
    let hair = '';
    if (m.hair === 'bob') {
      hair = `<path d="M ${cx - 24} ${m.head.cy - 4} C ${cx - 27} ${m.head.cy - 34} ${cx + 27} ${m.head.cy - 34} ${cx + 24} ${m.head.cy - 4}
        L ${cx + 26} ${m.head.cy + 26} C ${cx + 20} ${m.head.cy + 16} ${cx + 17} ${m.head.cy + 2} ${cx + 15} ${m.head.cy - 8}
        C ${cx + 8} ${m.head.cy - 16} ${cx - 8} ${m.head.cy - 16} ${cx - 15} ${m.head.cy - 8}
        C ${cx - 17} ${m.head.cy + 2} ${cx - 20} ${m.head.cy + 16} ${cx - 26} ${m.head.cy + 26} Z" fill="${toneDark}"/>`;
    } else {
      hair = `<path d="M ${cx - 25} ${m.head.cy - 6} C ${cx - 27} ${m.head.cy - 36} ${cx + 27} ${m.head.cy - 36} ${cx + 25} ${m.head.cy - 6}
        C ${cx + 21} ${m.head.cy - 18} ${cx + 10} ${m.head.cy - 24} ${cx} ${m.head.cy - 24}
        C ${cx - 10} ${m.head.cy - 24} ${cx - 21} ${m.head.cy - 18} ${cx - 25} ${m.head.cy - 6} Z" fill="${toneDark}"/>`;
    }

    out += legs + feet + torso + arms + neck;
    out += `<g stroke="${alpha(toneDark, 0.55)}" stroke-width="1" fill="none">
      <path d="M ${cx - m.legOffset * 0.94} ${m.hipY - 8} C ${cx - m.legOffset * 1.1} ${m.kneeY} ${cx - m.legOffset * 1.12} ${m.ankleY - 40} ${cx - m.legOffset * 1.12} ${m.ankleY}"/>
      <path d="M ${cx + m.legOffset * 0.94} ${m.hipY - 8} C ${cx + m.legOffset * 1.1} ${m.kneeY} ${cx + m.legOffset * 1.12} ${m.ankleY - 40} ${cx + m.legOffset * 1.12} ${m.ankleY}"/>
    </g>`;
    out += `<path d="M ${cx - 6} ${m.shY + 40} C ${cx - 14} ${m.shY + 90} ${cx - 12} ${m.waistY} ${cx - 4} ${m.hipY + 10}" stroke="${alpha(toneDark, 0.5)}" stroke-width="1.2" fill="none"/>
      <path d="M ${cx + 6} ${m.shY + 40} C ${cx + 14} ${m.shY + 90} ${cx + 12} ${m.waistY} ${cx + 4} ${m.hipY + 10}" stroke="${alpha(toneDark, 0.5)}" stroke-width="1.2" fill="none"/>`;
    out += head + hair;
    out += `<path d="M ${cx - 12} ${m.shY - 2} C ${cx - 6} ${m.shY + 8} ${cx + 6} ${m.shY + 8} ${cx + 12} ${m.shY - 2}" stroke="${alpha(toneDark, 0.45)}" stroke-width="1.4" fill="none"/>`;
    return { body: out, skin: tone, skinDark: toneDark, skinLight: toneLight };
  }

  /* ---------------- 배경 무드 ---------------- */
  function moodLayer(key) {
    const cx = CX;
    if (key === 'street') {
      return `<rect width="320" height="660" fill="url(#m-street)"/>
        <rect x="0" y="0" width="320" height="660" fill="url(#m-street-veil)"/>
        <g opacity="0.22" fill="#6d5a49">
          <rect x="-10" y="470" width="90" height="130"/>
          <rect x="74" y="430" width="46" height="170"/>
          <rect x="212" y="452" width="120" height="148"/>
        </g>
        <g opacity="0.35" fill="#f5e7d2">
          <rect x="90" y="452" width="10" height="14"/>
          <rect x="106" y="452" width="10" height="14"/>
          <rect x="230" y="474" width="12" height="16"/>
          <rect x="250" y="474" width="12" height="16"/>
          <rect x="230" y="504" width="12" height="16"/>
        </g>
        <rect x="0" y="596" width="320" height="64" fill="#8d7767" opacity="0.28"/>`;
    }
    if (key === 'cafe') {
      return `<rect width="320" height="660" fill="url(#m-cafe)"/>
        <g opacity="0.4">
          <rect x="24" y="60" width="112" height="196" rx="4" fill="#f7ecd9"/>
          <rect x="24" y="60" width="112" height="196" rx="4" fill="none" stroke="#9b7c5f" stroke-width="5"/>
          <path d="M80 60 V256 M24 158 H136" stroke="#9b7c5f" stroke-width="4"/>
        </g>
        <g opacity="0.5" fill="#5d6b4c">
          <path d="M268 470 C 246 430 250 392 276 366 C 292 404 292 442 268 470 Z"/>
          <path d="M262 468 C 238 458 226 430 232 400 C 256 408 268 436 262 468 Z" opacity="0.8"/>
          <rect x="264" y="466" width="9" height="46" fill="#7a6549"/>
        </g>
        <rect x="0" y="512" width="320" height="10" rx="5" fill="#8b6b4e" opacity="0.35"/>
        <rect x="0" y="602" width="320" height="58" fill="#7b5c42" opacity="0.16"/>`;
    }
    if (key === 'night') {
      return `<rect width="320" height="660" fill="url(#m-night)"/>
        <g fill="#f0e4c8" opacity="0.5">
          <circle cx="58" cy="96" r="13" opacity="0.5"/>
          <circle cx="250" cy="150" r="9" opacity="0.4"/>
          <circle cx="284" cy="286" r="15" opacity="0.25"/>
          <circle cx="44" cy="330" r="8" opacity="0.3"/>
          <circle cx="216" cy="70" r="6" opacity="0.35"/>
        </g>
        <rect x="0" y="590" width="320" height="70" fill="#0b0e14" opacity="0.7"/>`;
    }
    return `<rect width="320" height="660" fill="url(#m-studio)"/>
      <circle cx="112" cy="150" r="180" fill="#ffffff" opacity="0.42"/>
      <rect x="0" y="588" width="320" height="72" fill="url(#m-floor)"/>`;
  }

  function moodDefs() {
    return `<defs>
      <linearGradient id="m-studio" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stop-color="#f6f1e8"/><stop offset="1" stop-color="#e2d8c9"/>
      </linearGradient>
      <linearGradient id="m-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#cbbda9" stop-opacity="0.55"/><stop offset="1" stop-color="#cbbda9" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="m-street" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#efe2d2"/><stop offset="1" stop-color="#c2ad97"/>
      </linearGradient>
      <linearGradient id="m-street-veil" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff6e6" stop-opacity="0.5"/><stop offset="1" stop-color="#8b7360" stop-opacity="0.18"/>
      </linearGradient>
      <linearGradient id="m-cafe" x1="0" y1="0" x2="0.5" y2="1">
        <stop offset="0" stop-color="#efdcc6"/><stop offset="1" stop-color="#c8a684"/>
      </linearGradient>
      <linearGradient id="m-night" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#2c3547"/><stop offset="1" stop-color="#121620"/>
      </linearGradient>
      <radialGradient id="m-shadow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#40342a" stop-opacity="0.38"/><stop offset="1" stop-color="#40342a" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="skin-g" x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0" stop-color="#e2d8cb"/><stop offset="1" stop-color="#cabdb0"/>
      </linearGradient>
    </defs>`;
  }

  /* =============================================================
     착용(마네킹 위) 레이어
     ============================================================= */
  const HEM = (m, key) => {
    switch (key) {
      case 'waist': return m.waistY + 6;
      case 'hip': return m.hipY + 10;
      case 'mid': return (m.hipY + m.kneeY) / 2 + 6;
      case 'thigh': return m.kneeY - 6;
      case 'calf': return m.kneeY + 26;
      case 'knee': return m.kneeY;
      case 'ankle': return m.ankleY;
      default: return m.hipY + 10;
    }
  };

  function sleeve(m, s, p, length, cuff) {
    const cx = CX;
    const sh = [cx + s * (m.shHalf - 13), m.shY + 20];
    const elbow = [cx + s * (m.shHalf + m.armOut + 3), m.shY + 118];
    const wrist = [cx + s * (m.shHalf + m.armOut - 2), m.wristY];
    let pts, widths;
    if (length === 'short') {
      pts = [sh, [cx + s * (m.shHalf + m.armOut + 1), m.shY + 74]];
      widths = [m.armW + p.sleeveExtra + 1, m.armW + p.sleeveExtra + 1];
    } else if (length === 'sleeveless') {
      return '';
    } else {
      pts = [sh, elbow, wrist];
      widths = [m.armW + p.sleeveExtra + 2, m.armElbowW + p.sleeveExtra + 1, m.armWristW + p.sleeveExtra];
    }
    let out = `<path d="${limbPath(pts, widths)}" fill="${p.base}" stroke="${alpha(p.deep, 0.45)}" stroke-width="1.4" stroke-linejoin="round"/>`;
    if (cuff && length !== 'short') {
      const w = pts[pts.length - 1];
      out += `<ellipse cx="${w[0]}" cy="${w[1] - 3}" rx="${widths[widths.length - 1]}" ry="4.4" fill="${p.dark}"/>`;
    }
    return out;
  }

  function wornTop(item, m, col) {
    const p = palette(col);
    const o = item.worn || {};
    const sleeveLen = o.sleeve || 'long';
    const hemKey = o.hem || 'hip';
    const hemY = HEM(m, hemKey);
    const neckHalf = m.neck.half + 6;
    const shHalf = m.shHalf + 1;
    const hemHalf = hemY > m.hipY ? m.hipHalf + 7 : Math.max(m.waistHalf + 9, 26);
    const body = shellPath(CX, shHalf, m.shY, neckHalf, m.waistY, m.waistHalf + 4, m.hipY, m.hipHalf + 3, hemY, hemHalf);
    const extra = Object.assign({}, p, { sleeveExtra: 1.5 });
    let out = '';

    /* 목선 뒤쪽 그림자 */
    out += `<ellipse cx="${CX}" cy="${m.shY - 4}" rx="${neckHalf}" ry="11" fill="${alpha(p.deep, 0.55)}"/>`;
    out += `<path d="${body}" fill="${p.base}" stroke="${p.base}" stroke-width="1.4"/>`;
    /* 옷자락·옆선 음영 */
    out += `<path d="M ${CX - neckHalf} ${m.shY - 8} ${shellHalfShadow(m, shHalf, neckHalf, m.waistY, m.hipY, hemY, hemHalf, -1)}" fill="${alpha(p.dark, 0.28)}"/>`;
    out += `<path d="M ${CX + neckHalf} ${m.shY - 8} ${shellHalfShadow(m, shHalf, neckHalf, m.waistY, m.hipY, hemY, hemHalf, 1)}" fill="${alpha(p.dark, 0.18)}"/>`;
    out += sleeve(m, -1, extra, sleeveLen, true) + sleeve(m, 1, extra, sleeveLen, true);

    /* 넥라인 */
    if (o.collar === 'v') {
      out += `<path d="M ${CX - neckHalf} ${m.shY - 8} L ${CX} ${m.shY + 30} L ${CX + neckHalf} ${m.shY - 8} Q ${CX} ${m.shY + 6} ${CX - neckHalf} ${m.shY - 8} Z" fill="${alpha(p.deep, 0.85)}"/>`;
      out += `<path d="M ${CX - neckHalf} ${m.shY - 8} L ${CX} ${m.shY + 30} L ${CX + neckHalf} ${m.shY - 8}" fill="none" stroke="${p.dark}" stroke-width="2"/>`;
      out += `<path d="M ${CX - 8} ${m.shY + 40} C ${CX - 14} ${m.shY + 52} ${CX - 4} ${m.shY + 56} ${CX} ${m.shY + 46}" fill="none" stroke="${p.light}" stroke-width="3" stroke-linecap="round"/>`;
    } else if (o.collar === 'shirt') {
      out += `<path d="M ${CX - 9} ${m.shY - 12} L ${CX - 26} ${m.shY - 8} L ${CX - 20} ${m.shY + 22} L ${CX - 4} ${m.shY - 2} Z" fill="${p.light}" stroke="${p.dark}" stroke-width="1"/>`;
      out += `<path d="M ${CX + 9} ${m.shY - 12} L ${CX + 26} ${m.shY - 8} L ${CX + 20} ${m.shY + 22} L ${CX + 4} ${m.shY - 2} Z" fill="${p.light}" stroke="${p.dark}" stroke-width="1"/>`;
      out += `<path d="M ${CX} ${m.shY + 4} L ${CX} ${hemY - 4}" stroke="${p.dark}" stroke-width="2"/>`;
      for (let y = m.shY + 34; y < hemY - 12; y += 34) out += `<circle cx="${CX}" cy="${y}" r="2.4" fill="${p.lite2}"/>`;
    } else if (o.collar === 'hood') {
      out += `<path d="M ${CX - 34} ${m.shY + 4} C ${CX - 40} ${m.shY - 30} ${CX - 20} ${m.shY - 44} ${CX - 6} ${m.shY - 34} L ${CX - 10} ${m.shY - 8} C ${CX - 24} ${m.shY - 6} ${CX - 26} ${m.shY + 12} ${CX - 28} ${m.shY + 22} Z" fill="${p.dark}"/>`;
      out += `<path d="M ${CX + 34} ${m.shY + 4} C ${CX + 40} ${m.shY - 30} ${CX + 20} ${m.shY - 44} ${CX + 6} ${m.shY - 34} L ${CX + 10} ${m.shY - 8} C ${CX + 24} ${m.shY - 6} ${CX + 26} ${m.shY + 12} ${CX + 28} ${m.shY + 22} Z" fill="${p.dark}"/>`;
      out += `<path d="M ${CX - 28} ${m.shY - 2} C ${CX - 22} ${m.shY + 12} ${CX + 22} ${m.shY + 12} ${CX + 28} ${m.shY - 2}" fill="none" stroke="${p.deep}" stroke-width="7" stroke-linecap="round"/>`;
      out += `<path d="M ${CX - 10} ${m.shY + 2} L ${CX - 12} ${m.shY + 46} M ${CX + 10} ${m.shY + 2} L ${CX + 12} ${m.shY + 46}" stroke="${p.lite2}" stroke-width="2.4" stroke-linecap="round"/>`;
      out += `<path d="M ${CX - 34} ${hemY - 74} L ${CX + 34} ${hemY - 74} L ${CX + 30} ${hemY - 26} L ${CX - 30} ${hemY - 26} Z" fill="${p.dark}" opacity="0.55"/>`;
    } else {
      out += `<path d="M ${CX - neckHalf} ${m.shY - 8} Q ${CX} ${m.shY + 16} ${CX + neckHalf} ${m.shY - 8}" fill="none" stroke="${p.dark}" stroke-width="4"/>`;
      out += `<path d="M ${CX - neckHalf + 2} ${m.shY - 8} Q ${CX} ${m.shY + 10} ${CX + neckHalf - 2} ${m.shY - 8}" fill="none" stroke="${p.light}" stroke-width="1.6"/>`;
    }

    /* 니트·후드 시보리 */
    if (item.kind === 'knit' || item.kind === 'hoodie') {
      out += `<path d="M ${CX - hemHalf} ${hemY - 11} Q ${CX} ${hemY - 3} ${CX + hemHalf} ${hemY - 11}" fill="none" stroke="${p.dark}" stroke-width="8" opacity="0.65"/>`;
      if (item.kind === 'knit') {
        for (let x = -hemHalf + 8; x < hemHalf - 6; x += 9) {
          out += `<path d="M ${CX + x} ${hemY - 14} L ${CX + x + 1} ${hemY - 1}" stroke="${alpha(p.deep, 0.25)}" stroke-width="1.2"/>`;
        }
      }
    }
    /* 셔츠 밑단 */
    if (item.kind === 'shirt') out += `<path d="M ${CX - hemHalf} ${hemY} Q ${CX} ${hemY + 8} ${CX + hemHalf} ${hemY}" fill="none" stroke="${p.dark}" stroke-width="2"/>`;
    /* 블라우스 소매 흐름 */
    if (item.kind === 'blouse') out += `<path d="M ${CX - shHalf - 4} ${m.shY + 100} C ${CX - shHalf - 10} ${m.shY + 130} ${CX - shHalf - 6} ${m.shY + 160} ${CX - shHalf - 1} ${m.wristY}" stroke="${alpha(p.light, 0.5)}" stroke-width="2" fill="none"/>`;

    return out;
  }

  /* 몸통 좌/우 절반 음영 패스 */
  function shellHalfShadow(m, shHalf, neckHalf, waistY, hipY, hemY, hemHalf, s) {
    const cx = CX;
    return `C ${cx + s * (shHalf - 10)} ${m.shY - 6} ${cx + s * shHalf} ${m.shY + 6} ${cx + s * shHalf} ${m.shY + 20}
      C ${cx + s * (shHalf + 2)} ${m.shY + 70} ${cx + s * (m.waistHalf + 7)} ${waistY - 18} ${cx + s * (m.waistHalf + 6)} ${waistY + 6}
      C ${cx + s * (hemHalf + 3)} ${Math.min(hemY - 16, waistY + 82)} ${cx + s * (hemHalf + 1)} ${hemY - 14} ${cx + s * hemHalf} ${hemY}
      L ${cx + s * (hemHalf - 12)} ${hemY} C ${cx + s * (hemHalf - 8)} ${hemY - 40} ${cx + s * (m.waistHalf - 2)} ${waistY} ${cx + s * (neckHalf + 6)} ${m.shY + 12} Z`;
  }

  function wornOuter(item, m, col) {
    const p = palette(col);
    const o = item.worn || {};
    const hemY = HEM(m, o.hem || 'hip');
    const shHalf = m.shHalf + 4;
    const neckHalf = m.neck.half + 9;
    const hemHalf = hemY > m.hipY ? m.hipHalf + 12 : Math.max(m.waistHalf + 14, 32);
    const extra = Object.assign({}, p, { sleeveExtra: item.kind === 'windbreaker' ? 6 : 7 });
    const leftSleeve = sleeve(m, -1, extra, o.sleeve || 'long', true);
    const rightSleeve = sleeve(m, 1, extra, o.sleeve || 'long', true);
    const sleeves = leftSleeve + rightSleeve;
    let out = '';

    if (o.open) {
      /* 앞이 열린 아우터: 좌우 패널 + 안감 그림자 */
      const panel = (s) => {
        const outer = s * hemHalf, sh = s * shHalf;
        return `M ${CX + s * 16} ${m.shY - 10}
          L ${CX + sh} ${m.shY - 2}
          C ${CX + sh + 2} ${m.shY + 40} ${CX + s * (m.waistHalf + 12)} ${m.waistY - 20} ${CX + s * (m.waistHalf + 13)} ${m.waistY + 8}
          C ${CX + outer + 2} ${Math.min(hemY - 20, m.waistY + 90)} ${CX + outer} ${hemY - 16} ${CX + outer} ${hemY}
          Q ${CX + s * (hemHalf * 0.46)} ${hemY + 4} ${CX + s * 19} ${hemY - 3}
          L ${CX + s * 15} ${m.shY + 26} Z`;
      };
      out += `<path d="${panel(-1)}" fill="${p.base}"/>
      <path d="${panel(1)}" fill="${p.base}"/>`;
      out += `<path d="M ${CX - hemHalf - 1} ${m.shY} C ${CX - hemHalf + 4} ${m.waistY} ${CX - hemHalf} ${hemY - 30} ${CX - hemHalf} ${hemY} L ${CX - hemHalf + 26} ${hemY} C ${CX - hemHalf + 24} ${hemY - 60} ${CX - shHalf + 6} ${m.shY + 50} ${CX - shHalf + 12} ${m.shY + 6} Z" fill="${alpha(p.deep, 0.22)}"/>`;
      /* 안쪽 여밈 그림자 */
      out += `<path d="M ${CX - 10} ${m.shY - 2} L ${CX - 6} ${hemY - 6} L ${CX + 4} ${hemY - 6} L ${CX + 2} ${m.shY - 2} Z" fill="${alpha(p.deep, 0.35)}"/>`;
      out += sleeves;

      /* 라펠 */
      if (o.collar === 'lapel') {
        out += `<path d="M ${CX - 4} ${m.shY - 10} L ${CX - 30} ${m.shY - 4} L ${CX - 20} ${m.shY + 62} L ${CX - 3} ${m.shY + 30} Z" fill="${p.light}" stroke="${alpha(p.deep, 0.5)}" stroke-width="1"/>`;
        out += `<path d="M ${CX + 4} ${m.shY - 10} L ${CX + 30} ${m.shY - 4} L ${CX + 20} ${m.shY + 62} L ${CX + 3} ${m.shY + 30} Z" fill="${p.light}" stroke="${alpha(p.deep, 0.5)}" stroke-width="1"/>`;
        out += `<path d="M ${CX - 34} ${m.shY - 12} L ${CX - 6} ${m.shY - 20} L ${CX + 6} ${m.shY - 20} L ${CX + 34} ${m.shY - 12} L ${CX + 30} ${m.shY - 2} L ${CX - 30} ${m.shY - 2} Z" fill="${p.dark}"/>`;
      } else if (o.collar === 'collar') {
        out += `<path d="M ${CX - 6} ${m.shY - 10} L ${CX - 28} ${m.shY - 6} L ${CX - 22} ${m.shY + 16} L ${CX - 2} ${m.shY - 2} Z" fill="${p.light}"/>`;
        out += `<path d="M ${CX + 6} ${m.shY - 10} L ${CX + 28} ${m.shY - 6} L ${CX + 22} ${m.shY + 16} L ${CX + 2} ${m.shY - 2} Z" fill="${p.light}"/>`;
      } else if (o.collar === 'hood') {
        out += `<path d="M ${CX - 40} ${m.shY + 6} C ${CX - 46} ${m.shY - 40} ${CX - 16} ${m.shY - 54} ${CX} ${m.shY - 40} C ${CX + 16} ${m.shY - 54} ${CX + 46} ${m.shY - 40} ${CX + 40} ${m.shY + 6} C ${CX + 30} ${m.shY - 10} ${CX - 30} ${m.shY - 10} ${CX - 40} ${m.shY + 6} Z" fill="${p.dark}"/>`;
      }
      /* 벨트 (열린 상태에서는 생략) */
      /* 단추 */
      const btnX = CX + 24;
      for (let y = m.shY + 74; y < hemY - 18; y += 46) {
        out += `<circle cx="${btnX}" cy="${y}" r="2.6" fill="${p.lite2}" stroke="${alpha(p.deep, 0.5)}" stroke-width="0.6"/>`;
      }
      /* 포켓 */
      out += `<path d="M ${CX - hemHalf + 12} ${m.waistY + 36} L ${CX - hemHalf + 42} ${m.waistY + 38}" stroke="${alpha(p.deep, 0.55)}" stroke-width="2.4" stroke-linecap="round"/>`;
      out += `<path d="M ${CX + hemHalf - 12} ${m.waistY + 36} L ${CX + hemHalf - 42} ${m.waistY + 38}" stroke="${alpha(p.deep, 0.55)}" stroke-width="2.4" stroke-linecap="round"/>`;
      /* 트러커 주머니 */
      if (item.kind === 'trucker') {
        out += `<rect x="${CX - 40}" y="${m.shY + 66}" width="28" height="26" rx="2" fill="${alpha(p.deep, 0.12)}" stroke="${alpha(p.deep, 0.4)}" stroke-width="1"/>`;
        out += `<rect x="${CX + 12}" y="${m.shY + 66}" width="28" height="26" rx="2" fill="${alpha(p.deep, 0.12)}" stroke="${alpha(p.deep, 0.4)}" stroke-width="1"/>`;
      }
    } else {
      /* 지퍼형(바람막이) */
      const body = shellPath(CX, shHalf, m.shY, neckHalf, m.waistY, m.waistHalf + 6, m.hipY, m.hipHalf + 5, hemY, hemHalf);
      out += `<path d="${body}" fill="${p.base}" stroke="${p.base}" stroke-width="1.4"/>`;
      out += `<path d="M ${CX} ${m.shY - 4} L ${CX} ${hemY - 2}" stroke="${p.deep}" stroke-width="2.4"/>`;
      out += `<circle cx="${CX}" cy="${m.shY + 26}" r="4" fill="${p.lite2}" stroke="${p.deep}" stroke-width="1"/>`;
      out += `<path d="M ${CX + 3} ${m.shY + 26} L ${CX + 10} ${m.shY + 44}" stroke="${p.lite2}" stroke-width="2" stroke-linecap="round"/>`;
      out += `<path d="M ${CX - hemHalf} ${hemY - 10} Q ${CX} ${hemY - 2} ${CX + hemHalf} ${hemY - 10}" stroke="${p.dark}" stroke-width="7" fill="none" opacity="0.6"/>`;
      /* 후드 */
      out += `<path d="M ${CX - 40} ${m.shY + 4} C ${CX - 48} ${m.shY - 44} ${CX - 14} ${m.shY - 58} ${CX} ${m.shY - 42} C ${CX + 14} ${m.shY - 58} ${CX + 48} ${m.shY - 44} ${CX + 40} ${m.shY + 4} C ${CX + 28} ${m.shY - 12} ${CX - 28} ${m.shY - 12} ${CX - 40} ${m.shY + 4} Z" fill="${p.dark}"/>`;
      out += `<path d="M ${CX - 26} ${m.shY - 4} C ${CX - 18} ${m.shY + 12} ${CX + 18} ${m.shY + 12} ${CX + 26} ${m.shY - 4}" fill="none" stroke="${p.deep}" stroke-width="8" stroke-linecap="round"/>`;
      out += sleeves;
    }
    return out;
  }

  function wornBottom(item, m, col) {
    const p = palette(col);
    const o = item.worn || {};
    const cx = CX;
    const hipHalf = m.hipHalf + 3;
    const waistTop = m.waistY + 4;

    if (o.kind === 'skirt') {
      const hemY = o.length === 'midi' ? m.kneeY + 14 : m.kneeY - 34;
      const hemHalf = o.length === 'midi' ? m.hipHalf + 20 : m.hipHalf + 6;
      let out = `<path d="M ${cx - hipHalf} ${waistTop} L ${cx + hipHalf} ${waistTop}
        L ${cx + hemHalf} ${hemY} Q ${cx} ${hemY + 12} ${cx - hemHalf} ${hemY} Z" fill="${p.base}" stroke="${p.base}" stroke-width="1.2"/>`;
      for (let i = -3; i <= 3; i++) {
        const xTop = cx + i * 8, xBot = cx + i * (hemHalf / 3.4);
        out += `<path d="M ${xTop} ${waistTop + 4} L ${xBot} ${hemY - 4}" stroke="${alpha(p.dark, 0.35)}" stroke-width="1.6"/>`;
      }
      out += `<rect x="${cx - hipHalf}" y="${waistTop - 8}" width="${hipHalf * 2}" height="12" fill="${p.dark}" rx="2"/>`;
      return out;
    }

    const isShorts = o.kind === 'shorts';
    const hemY = isShorts ? m.kneeY - 18 : m.ankleY + 2;
    const wide = o.fit === 'straight';
    const halfTop = isShorts ? m.hipHalf * 0.5 : (wide ? m.hipHalf * 0.46 : m.hipHalf * 0.4);
    const halfBot = isShorts ? halfTop * 0.96 : (o.fit === 'tapered' ? halfTop * 0.66 : halfTop * 0.9);
    const legX = m.legOffset;
    const crotchTop = m.crotchY - 10;

    const seat = `M ${cx - hipHalf} ${waistTop - 8} L ${cx + hipHalf} ${waistTop - 8} L ${cx + hipHalf} ${crotchTop} Q ${cx} ${m.crotchY + 8} ${cx - hipHalf} ${crotchTop} Z`;
    const leg = (s) => `M ${cx + s * (hipHalf - 1)} ${crotchTop - 2} L ${cx + s * 2} ${crotchTop - 2} Q ${cx + s * 5} ${m.crotchY + 6} ${cx + s * (legX - halfBot)} ${hemY} L ${cx + s * (legX + halfBot)} ${hemY} Z`;

    let out = `<path d="${leg(-1)}" fill="${p.base}"/><path d="${leg(1)}" fill="${p.base}"/>`;
    out += `<path d="${seat}" fill="${p.base}"/>`;
    out += `<path d="${leg(-1)}" fill="${alpha(p.deep, 0.06)}"/>`;
    out += `<path d="${leg(1)}" fill="${alpha(p.deep, 0.02)}"/>`;
    out += `<rect x="${cx - hipHalf}" y="${waistTop - 8}" width="${hipHalf * 2}" height="16" fill="${p.dark}" rx="2"/>`;
    out += `<path d="M ${cx} ${waistTop + 8} L ${cx} ${crotchTop + 2}" stroke="${alpha(p.deep, 0.5)}" stroke-width="1.6"/>`;
    out += `<path d="M ${cx - 2} ${m.crotchY + 2} Q ${cx} ${m.crotchY + 8} ${cx + 2} ${m.crotchY + 2}" fill="none" stroke="${alpha(p.deep, 0.45)}" stroke-width="1.4"/>`;
    /* 다리 이음새 */
    out += `<path d="M ${cx + (legX - halfBot * 0.35)} ${hemY - 2} L ${cx + 3} ${m.crotchY + 2}" stroke="${alpha(p.deep, 0.28)}" stroke-width="1.3"/>`;
    out += `<path d="M ${cx - (legX - halfBot * 0.35)} ${hemY - 2} L ${cx - 3} ${m.crotchY + 2}" stroke="${alpha(p.deep, 0.28)}" stroke-width="1.3"/>`;
    /* 밑단 */
    out += `<path d="M ${cx - legX - halfBot} ${hemY - 3} Q ${cx - legX} ${hemY + 3} ${cx - legX + halfBot} ${hemY - 3}" fill="none" stroke="${alpha(p.deep, 0.4)}" stroke-width="2"/>`;
    out += `<path d="M ${cx + legX - halfBot} ${hemY - 3} Q ${cx + legX} ${hemY + 3} ${cx + legX + halfBot} ${hemY - 3}" fill="none" stroke="${alpha(p.deep, 0.4)}" stroke-width="2"/>`;
    if (item.kind === 'jeans') {
      out += `<path d="M ${cx - hipHalf + 8} ${waistTop + 14} C ${cx - hipHalf + 20} ${waistTop + 22} ${cx - 16} ${waistTop + 20} ${cx - 8} ${waistTop + 14}" fill="none" stroke="${alpha('#f6e9c8', 0.5)}" stroke-width="1.4"/>`;
      out += `<path d="M ${cx + hipHalf - 8} ${waistTop + 14} C ${cx + hipHalf - 20} ${waistTop + 22} ${cx + 16} ${waistTop + 20} ${cx + 8} ${waistTop + 14}" fill="none" stroke="${alpha('#f6e9c8', 0.5)}" stroke-width="1.4"/>`;
    }
    return out;
  }

  function wornShoes(item, m, col) {
    const p = palette(col);
    const cx = CX;
    const out = [];
    [-1, 1].forEach((s) => {
      const x = cx + s * m.legOffset * 1.05;
      const y = m.ankleY;
      const w = m.footW + 2;
      if (item.kind === 'boots') {
        out.push(`<path d="M ${x - w - 1} ${y - 34} L ${x + w + 1} ${y - 34} L ${x + w + 1} ${y + 8} Q ${x + w} ${y + 22} ${x + 6} ${y + 23} L ${x - 6} ${y + 23} Q ${x - w} ${y + 22} ${x - w - 1} ${y + 8} Z" fill="${p.base}"/>`);
        out.push(`<path d="M ${x - w - 1} ${y - 34} L ${x + w + 1} ${y - 34} L ${x + w + 1} ${y - 26} L ${x - w - 1} ${y - 26} Z" fill="${p.dark}"/>`);
        out.push(`<path d="M ${x - w - 2} ${y + 16} L ${x + w + 2} ${y + 16} L ${x + w + 1} ${y + 24} L ${x - w - 1} ${y + 24} Z" fill="${shade('#2b2118', 0.1)}"/>`);
        out.push(`<path d="M ${x - w} ${y - 6} L ${x - w + 2} ${y + 14}" stroke="${alpha(p.light, 0.6)}" stroke-width="1.6"/>`);
      } else if (item.kind === 'loafer') {
        out.push(`<path d="M ${x - w - 2} ${y + 2} C ${x - w - 3} ${y + 14} ${x - w + 2} ${y + 22} ${x - 4} ${y + 23} L ${x + 5} ${y + 23} C ${x + w} ${y + 21} ${x + w + 2} ${y + 12} ${x + w} ${y + 2} Z" fill="${p.base}"/>`);
        out.push(`<path d="M ${x - w - 2} ${y + 17} L ${x + w + 2} ${y + 17} C ${x + w + 1} ${y + 23} ${x - w - 1} ${y + 23} ${x - w - 2} ${y + 17} Z" fill="${p.deep}"/>`);
        out.push(`<path d="M ${x - w + 1} ${y + 6} L ${x + w - 1} ${y + 6}" stroke="${alpha(p.light, 0.75)}" stroke-width="2.6"/>`);
      } else if (item.kind === 'running') {
        out.push(`<path d="M ${x - w - 3} ${y - 2} C ${x - w - 4} ${y + 10} ${x - w} ${y + 20} ${x - 2} ${y + 21} L ${x + 6} ${y + 21} C ${x + w + 2} ${y + 19} ${x + w + 3} ${y + 6} ${x + w + 2} ${y - 2} Z" fill="${p.base}"/>`);
        out.push(`<path d="M ${x - w - 4} ${y + 14} Q ${x} ${y + 22} ${x + w + 4} ${y + 14} L ${x + w + 3} ${y + 26} Q ${x} ${y + 31} ${x - w - 3} ${y + 26} Z" fill="${p.light}"/>`);
        out.push(`<path d="M ${x - 10} ${y + 2} L ${x + 8} ${y + 8}" stroke="${alpha(p.deep, 0.5)}" stroke-width="2.2"/>`);
        out.push(`<path d="M ${x - 8} ${y + 8} L ${x + 9} ${y + 13}" stroke="${alpha(p.deep, 0.4)}" stroke-width="2"/>`);
      } else {
        out.push(`<path d="M ${x - w - 2} ${y + 1} C ${x - w - 3} ${y + 13} ${x - w + 1} ${y + 21} ${x - 4} ${y + 22} L ${x + 6} ${y + 22} C ${x + w} ${y + 20} ${x + w + 2} ${y + 10} ${x + w} ${y + 1} Z" fill="${p.base}"/>`);
        out.push(`<path d="M ${x - w - 3} ${y + 16} L ${x + w + 3} ${y + 16} C ${x + w + 2} ${y + 23} ${x - w - 2} ${y + 23} ${x - w - 3} ${y + 16} Z" fill="#f4f0e8"/>`);
        out.push(`<path d="M ${x - 9} ${y + 4} L ${x + 7} ${y + 7} M ${x - 9} ${y + 9} L ${x + 7} ${y + 12}" stroke="${alpha(p.deep, 0.45)}" stroke-width="1.6"/>`);
        out.push(`<circle cx="${x + 4}" cy="${y + 12}" r="1.8" fill="${alpha(p.deep, 0.5)}"/>`);
      }
    });
    return out.join('');
  }

  function wornPoint(item, m, col) {
    const p = palette(col);
    const cx = CX;
    const handX = cx + m.shHalf + m.armOut;
    const handY = m.wristY + 8;
    if (item.kind === 'tote') {
      const w = 44, h = 46, top = handY + 8;
      return `<g>
        <path d="M ${handX - 14} ${top} Q ${handX - 4} ${handY - 8} ${handX + 10} ${top}" fill="none" stroke="${p.dark}" stroke-width="4"/>
        <path d="M ${handX + 14} ${top} Q ${handX + 12} ${handY - 10} ${handX + 26} ${top}" fill="none" stroke="${p.dark}" stroke-width="4"/>
        <path d="M ${handX - 6} ${top} L ${handX + w} ${top} L ${handX + w - 2} ${top + h} Q ${handX + w / 2} ${top + h + 5} ${handX - 4} ${top + h} Z" fill="${p.base}" stroke="${p.dark}" stroke-width="1"/>
        <path d="M ${handX - 6} ${top + 6} L ${handX + w} ${top + 6}" stroke="${alpha(p.deep, 0.3)}" stroke-width="1.4"/>
        <rect x="${handX + 12}" y="${top + 20}" width="16" height="12" rx="2" fill="${alpha(p.deep, 0.15)}"/>
      </g>`;
    }
    if (item.kind === 'crossbody') {
      return `<g>
        <path d="M ${cx - m.shHalf + 6} ${m.shY + 6} L ${cx + m.hipHalf - 6} ${m.hipY + 12}" stroke="${p.dark}" stroke-width="6" stroke-linecap="round"/>
        <path d="M ${cx + m.hipHalf - 22} ${m.hipY + 2} L ${cx + m.hipHalf + 18} ${m.hipY + 2} L ${cx + m.hipHalf + 16} ${m.hipY + 40} L ${cx + m.hipHalf - 20} ${m.hipY + 40} Z" fill="${p.base}" stroke="${p.deep}" stroke-width="1"/>
        <path d="M ${cx + m.hipHalf - 22} ${m.hipY + 2} L ${cx + m.hipHalf + 18} ${m.hipY + 2} L ${cx + m.hipHalf + 17} ${m.hipY + 16} L ${cx + m.hipHalf - 21} ${m.hipY + 16} Z" fill="${p.light}"/>
        <circle cx="${cx + m.hipHalf - 2}" cy="${m.hipY + 18}" r="2.4" fill="${shade(col, 0.5)}"/>
      </g>`;
    }
    /* scarf */
    return `<g>
      <path d="M ${cx - 30} ${m.shY - 4} Q ${cx} ${m.shY + 20} ${cx + 30} ${m.shY - 4}" fill="none" stroke="${p.base}" stroke-width="19" stroke-linecap="round"/>
      <path d="M ${cx - 30} ${m.shY - 4} Q ${cx} ${m.shY + 20} ${cx + 30} ${m.shY - 4}" fill="none" stroke="${alpha(p.dark, 0.5)}" stroke-width="2" stroke-dasharray="4 5"/>
      <path d="M ${cx - 18} ${m.shY + 8} L ${cx - 22} ${m.shY + 74} L ${cx - 4} ${m.shY + 74} L ${cx - 6} ${m.shY + 10} Z" fill="${p.base}"/>
      <path d="M ${cx - 22} ${m.shY + 74} L ${cx - 22} ${m.shY + 84} M ${cx - 18} ${m.shY + 74} L ${cx - 18} ${m.shY + 84} M ${cx - 14} ${m.shY + 74} L ${cx - 14} ${m.shY + 84} M ${cx - 10} ${m.shY + 74} L ${cx - 10} ${m.shY + 84}" stroke="${p.dark}" stroke-width="1.6"/>
    </g>`;
  }

  /* ---------------- 마네킹 + 코디 조합 ---------------- */
  function drawFigure(state) {
    const m = BODIES[state.body] || BODIES.female;
    const mood = state.mood || 'studio';
    const outfit = state.outfit || {};
    const colors = state.colors || {};
    const getItem = (slot) => window.FASHION_ITEMS.find((i) => i.id === outfit[slot]);
    const colOf = (item) => {
      if (!item) return '#ccc';
      const idx = colors[item.id] || 0;
      return (item.colors[idx] || item.colors[0]).hex;
    };
    const mm = mannequin(m);
    const layers = {};
    ['bottom', 'top', 'outer', 'shoes', 'point'].forEach((slot) => {
      const item = getItem(slot);
      if (!item) { layers[slot] = ''; return; }
      const c = colOf(item);
      if      (slot === 'bottom') layers[slot] = wornBottom(item, m, c);
      else if (slot === 'shoes')  layers[slot] = wornShoes(item, m, c);
      else if (slot === 'top')    layers[slot] = wornTop(item, m, c);
      else if (slot === 'outer')  layers[slot] = wornOuter(item, m, c);
      else if (slot === 'point')  layers[slot] = wornPoint(item, m, c);
    });

    return `<svg viewBox="0 0 320 660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="마네킹 코디 미리보기" class="figure-svg"${state.bare ? ' preserveAspectRatio="xMidYMax meet"' : ''}>
      ${moodDefs()}
      <defs>
        <filter id="fig-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#2a2018" flood-opacity="0.16"/>
        </filter>
      </defs>
      ${state.bare ? '' : moodLayer(mood)}
      <ellipse cx="160" cy="578" rx="86" ry="22" fill="url(#m-shadow)"/>
      <g class="fig-body">${mm.body}</g>
      <g class="fig-bottom">${layers.bottom}</g>
      <g class="fig-shoes">${layers.shoes}</g>
      <g class="fig-top">${layers.top}</g>
      <g class="fig-outer">${layers.outer}</g>
      <g class="fig-point">${layers.point}</g>
    </svg>`;
  }

  /* =============================================================
     상품 카드용 평면 그래픽 (240 x 280)
     ============================================================= */
  function flatShadow() {
    return `<ellipse cx="120" cy="258" rx="70" ry="9" fill="#3b2f24" opacity="0.12"/>`;
  }

  function flatSleeve(s, shHalf, shY, wristY, widths, opts) {
    const o = opts || {};
    const pts = o.short
      ? [[FCX + s * (shHalf - 16), shY + 22], [FCX + s * (shHalf + 10), shY + 48], [FCX + s * (shHalf + 21), shY + 62]]
      : [[FCX + s * (shHalf - 16), shY + 22], [FCX + s * (shHalf + 12), (shY + wristY) / 2], [FCX + s * (shHalf + 23), wristY]];
    let out = `<path d="${limbPath(pts, widths)}" fill="var(--g-base)" stroke="var(--g-line)" stroke-width="1.2" stroke-linejoin="round"/>`;
    if (o.cuff && !o.short) {
      const w = pts[pts.length - 1];
      out += `<ellipse cx="${w[0]}" cy="${w[1] - 3}" rx="${widths[widths.length - 1] + 0.5}" ry="3.4" fill="${alpha(o.palette.deep, 0.4)}"/>`;
    }
    return out;
  }

  function flatTop(item, hex) {
    const p = palette(hex);
    const kind = item.kind;
    const shY = 64, shHalf = 45, neckHalf = 14;
    const hemY = kind === 'blouse' ? 208 : 214;
    const hemHalf = 52;
    const body = shellPath(FCX, shHalf, shY, neckHalf, 132, 42, 176, 46, hemY, hemHalf);
    const longSleeve = kind !== 'tee';
    const sleeveW = [18, 16, 13];
    let out = `<g style="--g-base:${p.base};--g-line:${alpha(p.deep, 0.4)}">`;
    out += flatSleeve(-1, shHalf, shY, 192, sleeveW, { short: kind === 'tee', cuff: true, palette: p });
    out += flatSleeve(1, shHalf, shY, 192, sleeveW, { short: kind === 'tee', cuff: true, palette: p });
    out += `</g>`;
    out += `<path d="${body}" fill="${p.base}" stroke="${alpha(p.deep, 0.4)}" stroke-width="1.2"/>`;
    /* 암홀 솔기 */
    out += `<path d="M ${FCX - 41} ${shY + 2} C ${FCX - 46} ${shY + 34} ${FCX - 44} ${shY + 52} ${FCX - 40} ${shY + 62}" fill="none" stroke="${alpha(p.deep, 0.25)}" stroke-width="1.4"/>`;
    out += `<path d="M ${FCX + 41} ${shY + 2} C ${FCX + 46} ${shY + 34} ${FCX + 44} ${shY + 52} ${FCX + 40} ${shY + 62}" fill="none" stroke="${alpha(p.deep, 0.25)}" stroke-width="1.4"/>`;
    /* 옷 전체 음영 */
    out += `<path d="M 74 ${shY + 4} C 68 ${shY + 60} 70 140 68 ${hemY - 8}" stroke="${alpha(p.dark, 0.35)}" stroke-width="7" fill="none"/>`;
    out += `<path d="M 166 ${shY + 4} C 172 ${shY + 60} 170 140 172 ${hemY - 8}" stroke="${alpha(p.dark, 0.22)}" stroke-width="6" fill="none"/>`;

    if (kind === 'tee') {
      out += `<path d="M ${FCX - neckHalf} ${shY - 8} Q ${FCX} ${shY + 14} ${FCX + neckHalf} ${shY - 8}" fill="${alpha(p.deep, 0.55)}"/>`;
      out += `<path d="M ${FCX - neckHalf} ${shY - 8} Q ${FCX} ${shY + 12} ${FCX + neckHalf} ${shY - 8}" fill="none" stroke="${p.dark}" stroke-width="4"/>`;
      out += `<path d="M ${FCX - 38} ${shY + 52} L ${FCX - 38} ${shY + 68} M ${FCX + 38} ${shY + 52} L ${FCX + 38} ${shY + 68}" stroke="${alpha(p.deep, 0.25)}" stroke-width="1.4"/>`;
      out += `<path d="M 68 ${hemY} Q 120 ${hemY + 8} 172 ${hemY}" fill="none" stroke="${p.dark}" stroke-width="2"/>`;
    } else if (kind === 'knit') {
      out += `<path d="M ${FCX - neckHalf} ${shY - 8} Q ${FCX} ${shY + 14} ${FCX + neckHalf} ${shY - 8}" fill="${alpha(p.deep, 0.5)}"/>`;
      out += `<path d="M ${FCX - neckHalf} ${shY - 8} Q ${FCX} ${shY + 12} ${FCX + neckHalf} ${shY - 8}" fill="none" stroke="${p.dark}" stroke-width="5"/>`;
      /* 짜임 텍스처 */
      const tp = nextId('knit');
      out += `<defs><pattern id="${tp}" width="9" height="13" patternUnits="userSpaceOnUse">
        <path d="M 4.5 0 L 4.5 13" stroke="${alpha(p.deep, 0.13)}" stroke-width="1.6"/>
        <path d="M 1.5 4 L 4.5 7 L 7.5 4" fill="none" stroke="${alpha(p.light, 0.22)}" stroke-width="1"/></pattern></defs>`;
      out += `<path d="${body}" fill="url(#${tp})" opacity="0.9"/>`;
      out += `<path d="M 68 ${hemY - 14} Q 120 ${hemY - 4} 172 ${hemY - 14}" fill="none" stroke="${p.dark}" stroke-width="9" opacity="0.5"/>`;
      for (let x = -40; x < 42; x += 8) out += `<path d="M ${FCX + x} ${hemY - 17} L ${FCX + x} ${hemY - 1}" stroke="${alpha(p.deep, 0.3)}" stroke-width="1.2"/>`;
      out += `<ellipse cx="${FCX - 70}" cy="190" rx="13" ry="6" fill="${p.dark}"/>`;
      out += `<ellipse cx="${FCX + 70}" cy="190" rx="13" ry="6" fill="${p.dark}"/>`;
    } else if (kind === 'shirt') {
      /* 카라 */
      out += `<path d="M ${FCX - 8} ${shY - 12} L ${FCX - 30} ${shY - 10} L ${FCX - 22} ${shY + 22} L ${FCX - 2} ${shY + 6} Z" fill="${p.light}" stroke="${p.dark}" stroke-width="0.8"/>`;
      out += `<path d="M ${FCX + 8} ${shY - 12} L ${FCX + 30} ${shY - 10} L ${FCX + 22} ${shY + 22} L ${FCX + 2} ${shY + 6} Z" fill="${p.light}" stroke="${p.dark}" stroke-width="0.8"/>`;
      out += `<path d="M ${FCX - 30} ${shY - 10} L ${FCX - 8} ${shY - 12} L ${FCX - 8} ${shY - 4} L ${FCX - 26} ${shY - 2} Z" fill="${p.base}" stroke="${p.dark}" stroke-width="0.6"/>`;
      out += `<path d="M ${FCX + 30} ${shY - 10} L ${FCX + 8} ${shY - 12} L ${FCX + 8} ${shY - 4} L ${FCX + 26} ${shY - 2} Z" fill="${p.base}" stroke="${p.dark}" stroke-width="0.6"/>`;
      out += `<path d="M ${FCX} ${shY + 4} L ${FCX} ${hemY - 4}" stroke="${p.dark}" stroke-width="2.4"/>`;
      for (let y = shY + 26; y < hemY - 12; y += 28) out += `<circle cx="${FCX}" cy="${y}" r="2.6" fill="${p.lite2}" stroke="${alpha(p.deep, 0.4)}" stroke-width="0.6"/>`;
      out += `<rect x="${FCX + 18}" y="${shY + 44}" width="22" height="20" rx="2" fill="none" stroke="${alpha(p.deep, 0.35)}" stroke-width="1.2"/>`;
      out += `<path d="M ${FCX + 18} ${shY + 52} L ${FCX + 40} ${shY + 52}" stroke="${alpha(p.deep, 0.3)}" stroke-width="1"/>`;
      /* 소매 커프스 */
      out += `<path d="M ${FCX - 96} 186 L ${FCX - 72} 192 L ${FCX - 74} 200 L ${FCX - 98} 194 Z" fill="${p.dark}"/>`;
      out += `<path d="M ${FCX + 96} 186 L ${FCX + 72} 192 L ${FCX + 74} 200 L ${FCX + 98} 194 Z" fill="${p.dark}"/>`;
      out += `<path d="M 68 ${hemY} Q 120 ${hemY + 7} 172 ${hemY}" fill="none" stroke="${alpha(p.dark, 0.6)}" stroke-width="2"/>`;
    } else if (kind === 'hoodie') {
      /* 후드 */
      out += `<path d="M ${FCX - 44} ${shY + 4} C ${FCX - 52} ${shY - 44} ${FCX - 18} ${shY - 62} ${FCX} ${shY - 46} C ${FCX + 18} ${shY - 62} ${FCX + 52} ${shY - 44} ${FCX + 44} ${shY + 4} C ${FCX + 30} ${shY - 12} ${FCX - 30} ${shY - 12} ${FCX - 44} ${shY + 4} Z" fill="${p.dark}"/>`;
      out += `<path d="M ${FCX - 28} ${shY - 6} C ${FCX - 18} ${shY + 12} ${FCX + 18} ${shY + 12} ${FCX + 28} ${shY - 6}" fill="none" stroke="${p.deep}" stroke-width="9" stroke-linecap="round"/>`;
      out += `<path d="M ${FCX - 10} ${shY + 2} L ${FCX - 13} ${shY + 52} M ${FCX + 10} ${shY + 2} L ${FCX + 13} ${shY + 52}" stroke="${p.lite2}" stroke-width="3" stroke-linecap="round"/>`;
      /* 캥거루 포켓 */
      out += `<path d="M ${FCX - 34} ${hemY - 58} L ${FCX + 34} ${hemY - 58} L ${FCX + 28} ${hemY - 22} L ${FCX - 28} ${hemY - 22} Z" fill="${alpha(p.deep, 0.16)}" stroke="${alpha(p.deep, 0.3)}" stroke-width="1"/>`;
      out += `<path d="M ${FCX - 40} ${hemY - 14} Q ${FCX} ${hemY - 4} ${FCX + 40} ${hemY - 14}" fill="none" stroke="${p.dark}" stroke-width="10" opacity="0.55"/>`;
      out += `<ellipse cx="${FCX - 70}" cy="186" rx="14" ry="6" fill="${p.dark}"/>`;
      out += `<ellipse cx="${FCX + 70}" cy="186" rx="14" ry="6" fill="${p.dark}"/>`;
    } else if (kind === 'blouse') {
      /* 부드러운 V 넥 */
      out += `<path d="M ${FCX - neckHalf} ${shY - 9} L ${FCX} ${shY + 26} L ${FCX + neckHalf} ${shY - 9} Q ${FCX} ${shY + 4} ${FCX - neckHalf} ${shY - 9} Z" fill="${alpha(p.deep, 0.28)}"/>`;
      out += `<path d="M ${FCX - neckHalf} ${shY - 9} L ${FCX} ${shY + 26} L ${FCX + neckHalf} ${shY - 9}" fill="none" stroke="${p.dark}" stroke-width="1.6"/>`;
      out += `<path d="M ${FCX - neckHalf} ${shY - 9} Q ${FCX} ${shY - 2} ${FCX + neckHalf} ${shY - 9}" fill="none" stroke="${alpha(p.light, 0.7)}" stroke-width="1.4"/>`;
      /* 목 리본 */
      out += `<path d="M ${FCX - 2} ${shY + 28} C ${FCX - 24} ${shY + 22} ${FCX - 28} ${shY + 42} ${FCX - 5} ${shY + 38} Z" fill="${p.dark}"/>`;
      out += `<path d="M ${FCX + 2} ${shY + 28} C ${FCX + 24} ${shY + 22} ${FCX + 28} ${shY + 42} ${FCX + 5} ${shY + 38} Z" fill="${p.dark}"/>`;
      out += `<path d="M ${FCX - 1} ${shY + 32} C ${FCX - 18} ${shY + 30} ${FCX - 20} ${shY + 40} ${FCX - 6} ${shY + 37}" fill="none" stroke="${alpha(p.light, 0.45)}" stroke-width="1.2"/>`;
      out += `<path d="M ${FCX + 1} ${shY + 32} C ${FCX + 18} ${shY + 30} ${FCX + 20} ${shY + 40} ${FCX + 6} ${shY + 37}" fill="none" stroke="${alpha(p.light, 0.45)}" stroke-width="1.2"/>`;
      out += `<circle cx="${FCX}" cy="${shY + 32}" r="4.5" fill="${p.light}" stroke="${alpha(p.deep, 0.3)}" stroke-width="0.8"/>`;
      out += `<path d="M ${FCX} ${shY + 4} L ${FCX} ${shY + 26}" stroke="${alpha(p.light, 0.5)}" stroke-width="1.2"/>`;
      /* 소매 끝 흐름 */
      out += `<path d="M ${FCX - 92} 178 C ${FCX - 86} 192 ${FCX - 76} 198 ${FCX - 70} 194" fill="none" stroke="${alpha(p.light, 0.55)}" stroke-width="2.4"/>`;
      out += `<path d="M ${FCX + 92} 178 C ${FCX + 86} 192 ${FCX + 76} 198 ${FCX + 70} 194" fill="none" stroke="${alpha(p.light, 0.55)}" stroke-width="2.4"/>`;
      out += `<path d="M 68 ${hemY} Q 120 ${hemY + 10} 172 ${hemY}" fill="none" stroke="${alpha(p.dark, 0.45)}" stroke-width="1.8"/>`;
    }
    /* 공통 밑단 그림자 */
    out += `<path d="M ${FCX - hemHalf} ${hemY - 2} Q ${FCX} ${hemY + 6} ${FCX + hemHalf} ${hemY - 2}" fill="none" stroke="${alpha(p.deep, 0.3)}" stroke-width="2"/>`;
    return out;
  }

  function flatCoatBody(cx, shY, shHalf, neckHalf, hemY, hemHalf) {
    return `M ${cx - neckHalf} ${shY - 10}
      C ${cx - 30} ${shY - 4} ${cx - 44} ${shY + 2} ${cx - shHalf} ${shY + 12}
      C ${cx - shHalf - 8} ${shY + 40} ${cx - shHalf - 9} ${shY + 70} ${cx - shHalf - 9} ${shY + 96}
      C ${cx - hemHalf - 2} ${hemY - 80} ${cx - hemHalf} ${hemY - 26} ${cx - hemHalf} ${hemY}
      Q ${cx} ${hemY + 9} ${cx + hemHalf} ${hemY}
      C ${cx + hemHalf} ${hemY - 26} ${cx + hemHalf + 2} ${hemY - 80} ${cx + shHalf + 9} ${shY + 96}
      C ${cx + shHalf + 9} ${shY + 70} ${cx + shHalf + 8} ${shY + 40} ${cx + shHalf} ${shY + 12}
      C ${cx + 44} ${shY + 2} ${cx + 30} ${shY - 4} ${cx + neckHalf} ${shY - 10}
      Q ${cx} ${shY + 6} ${cx - neckHalf} ${shY - 10} Z`;
  }

  function flatCoat(item, hex) {
    const p = palette(hex);
    const kind = item.kind;
    const cx = 120, shY = 58, shHalf = 52, neckHalf = 16;
    const hemY = kind === 'trench' ? 244 : 240;
    const hemHalf = kind === 'trench' ? 64 : 62;
    const sleeveW = [20, 18, 16];
    const sleevePts = (s) => [[cx + s * (shHalf - 2), shY + 14], [cx + s * (shHalf + 13), 130], [cx + s * (shHalf + 18), 200]];
    let out = `<g style="--g-base:${p.base};--g-line:${alpha(p.deep, 0.4)}">`;
    [-1, 1].forEach((s) => {
      out += `<path d="${limbPath(sleevePts(s), sleeveW)}" fill="${p.base}" stroke="${alpha(p.deep, 0.4)}" stroke-width="1.2"/>`;
      out += `<ellipse cx="${cx + s * (shHalf + 18)}" cy="196" rx="16.5" ry="3.4" fill="${alpha(p.deep, 0.35)}"/>`;
    });
    out += `</g>`;
    out += `<path d="${flatCoatBody(cx, shY, shHalf, neckHalf, hemY, hemHalf)}" fill="${p.base}" stroke="${alpha(p.deep, 0.42)}" stroke-width="1.3"/>`;
    /* 앞여밈 */
    out += `<path d="M ${cx} ${shY + 6} L ${cx} ${hemY - 2}" stroke="${alpha(p.deep, 0.35)}" stroke-width="1.6"/>`;
    /* 칼라 밴드 */
    out += `<path d="M ${cx - 25} ${shY + 10} Q ${cx - 17} ${shY - 13} ${cx} ${shY - 14} Q ${cx + 17} ${shY - 13} ${cx + 25} ${shY + 10} L ${cx + 16} ${shY + 2} Q ${cx} ${shY - 8} ${cx - 16} ${shY + 2} Z" fill="${p.dark}"/>`;
    /* 노치 라펠 */
    out += `<path d="M ${cx - 6} ${shY - 8} L ${cx - 26} ${shY + 10} L ${cx - 13} ${shY + 84} L ${cx - 1} ${shY + 44} Z" fill="${shade(hex, -0.07)}" stroke="${alpha(p.deep, 0.45)}" stroke-width="0.9"/>`;
    out += `<path d="M ${cx + 6} ${shY - 8} L ${cx + 26} ${shY + 10} L ${cx + 13} ${shY + 84} L ${cx + 1} ${shY + 44} Z" fill="${shade(hex, -0.07)}" stroke="${alpha(p.deep, 0.45)}" stroke-width="0.9"/>`;
    /* 벨트 */
    out += `<rect x="${cx - hemHalf}" y="160" width="${hemHalf * 2}" height="18" fill="${p.dark}"/>`;
    out += `<rect x="${cx - 24}" y="157" width="28" height="24" rx="3" fill="${p.base}" stroke="${shade(hex, 0.45)}" stroke-width="2.2"/>`;
    out += `<path d="M ${cx - 24} 169 L ${cx + 4} 169" stroke="${shade(hex, -0.2)}" stroke-width="1.4"/>`;
    /* 단추 */
    const cols = kind === 'trench' ? [-14, 12] : [11];
    cols.forEach((dx) => {
      [140, 196, 220].forEach((y) => {
        if (y === 196 && kind !== 'trench') return;
        out += `<circle cx="${cx + dx}" cy="${y}" r="2.8" fill="${p.lite2}" stroke="${alpha(p.deep, 0.45)}" stroke-width="0.7"/>`;
      });
    });
    /* 포켓 */
    out += `<path d="M ${cx - hemHalf + 12} 192 L ${cx - hemHalf + 42} 194" stroke="${alpha(p.deep, 0.55)}" stroke-width="2.4" stroke-linecap="round"/>`;
    out += `<path d="M ${cx + hemHalf - 12} 192 L ${cx + hemHalf - 42} 194" stroke="${alpha(p.deep, 0.55)}" stroke-width="2.4" stroke-linecap="round"/>`;
    if (kind === 'trench') {
      out += `<path d="M ${cx + 8} ${shY - 6} L ${cx + 50} ${shY + 4} L ${cx + 48} ${shY + 26} L ${cx + 6} ${shY + 14} Z" fill="${alpha(p.light, 0.55)}" stroke="${alpha(p.deep, 0.25)}" stroke-width="0.8"/>`;
      out += `<path d="M ${cx - 58} ${shY + 58} L ${cx - 30} ${shY + 60} L ${cx - 30} ${shY + 68} L ${cx - 58} ${shY + 66} Z" fill="${p.dark}"/>`;
      out += `<path d="M ${cx - 60} ${shY + 24} L ${cx - 40} ${shY + 26}" stroke="${alpha(p.deep, 0.35)}" stroke-width="2"/>`;
    }
    out += `<path d="M ${cx - hemHalf} ${hemY - 2} Q ${cx} ${hemY + 7} ${cx + hemHalf} ${hemY - 2}" fill="none" stroke="${alpha(p.deep, 0.3)}" stroke-width="2"/>`;
    return out;
  }

  function flatOuter(item, hex) {
    const p = palette(hex);
    const kind = item.kind;
    if (kind === 'coat' || kind === 'trench') return flatCoat(item, hex);
    const shY = 58, shHalf = 52, neckHalf = 15;
    const hemY = kind === 'trucker' ? 196 : kind === 'windbreaker' ? 204 : kind === 'trench' ? 244 : 242;
    const hemHalf = 62;
    let out = `<g style="--g-base:${p.base};--g-line:${alpha(p.deep, 0.42)}">`;
    out += flatSleeve(-1, shHalf, shY, 204, [22, 19, 16], { cuff: true, palette: p });
    out += flatSleeve(1, shHalf, shY, 204, [22, 19, 16], { cuff: true, palette: p });
    out += `</g>`;

    if (kind === 'windbreaker') {
      const body = shellPath(FCX, shHalf, shY, neckHalf + 2, 128, 50, 172, 55, hemY, hemHalf);
      out += `<path d="${body}" fill="${p.base}" stroke="${p.base}" stroke-width="1.2"/>`;
      out += `<path d="M ${FCX} ${shY - 2} L ${FCX} ${hemY - 2}" stroke="${p.deep}" stroke-width="2.6"/>`;
      out += `<circle cx="${FCX}" cy="${shY + 30}" r="4.5" fill="${p.lite2}" stroke="${p.deep}" stroke-width="1"/>`;
      out += `<path d="M ${FCX + 3} ${shY + 30} L ${FCX + 12} ${shY + 52}" stroke="${p.lite2}" stroke-width="2.2" stroke-linecap="round"/>`;
      out += `<path d="M ${FCX - 50} ${shY + 74} L ${FCX - 50} ${shY + 96} M ${FCX + 50} ${shY + 74} L ${FCX + 50} ${shY + 96}" stroke="${alpha(p.deep, 0.3)}" stroke-width="1.4"/>`;
      out += `<path d="M ${FCX - hemHalf} ${hemY - 12} Q ${FCX} ${hemY - 2} ${FCX + hemHalf} ${hemY - 12}" fill="none" stroke="${p.dark}" stroke-width="9" opacity="0.55"/>`;
      out += `<path d="M ${FCX - 46} ${shY + 6} C ${FCX - 54} ${shY - 46} ${FCX - 14} ${shY - 64} ${FCX} ${shY - 46} C ${FCX + 14} ${shY - 64} ${FCX + 54} ${shY - 46} ${FCX + 46} ${shY + 6} C ${FCX + 30} ${shY - 12} ${FCX - 30} ${shY - 12} ${FCX - 46} ${shY + 6} Z" fill="${p.dark}"/>`;
      out += `<path d="M ${FCX - 30} ${shY - 6} C ${FCX - 20} ${shY + 12} ${FCX + 20} ${shY + 12} ${FCX + 30} ${shY - 6}" fill="none" stroke="${p.deep}" stroke-width="10" stroke-linecap="round"/>`;
      return out;
    }

    /* 앞이 열린 재킷 형태 */
    const panel = (s) => {
      const outer = s * hemHalf, sh = s * shHalf;
      return `M ${FCX + s * 10} ${shY - 8}
        L ${FCX + sh} ${shY - 2}
        C ${FCX + sh + 2} ${shY + 40} ${FCX + s * 52} 110 ${FCX + s * 54} 128
        C ${FCX + outer + 2} ${hemY - 70} ${FCX + outer} ${hemY - 18} ${FCX + outer} ${hemY}
        Q ${FCX + s * 34} ${hemY + 5} ${FCX + s * 3} ${hemY - 4}
        L ${FCX + s * 2} ${shY + 56} Z`;
    };
    out += `<path d="${panel(-1)}" fill="${p.base}" stroke="${alpha(p.deep, 0.4)}" stroke-width="1.2"/>`;
    out += `<path d="${panel(1)}" fill="${p.base}" stroke="${alpha(p.deep, 0.4)}" stroke-width="1.2"/>`;
    out += `<path d="M ${FCX - 8} ${shY - 2} L ${FCX - 5} ${hemY - 4} L ${FCX + 3} ${hemY - 4} L ${FCX + 1} ${shY - 2} Z" fill="${alpha(p.deep, 0.32)}"/>`;
    out += `<path d="M ${FCX} ${shY + 14} L ${FCX} ${hemY - 6}" stroke="${alpha(p.deep, 0.35)}" stroke-width="1.6"/>`;

    if (kind === 'trucker') {
      out += `<path d="M ${FCX - 6} ${shY - 12} L ${FCX - 32} ${shY - 8} L ${FCX - 24} ${shY + 16} L ${FCX - 2} ${shY - 2} Z" fill="${p.light}" stroke="${p.dark}" stroke-width="0.8"/>`;
      out += `<path d="M ${FCX + 6} ${shY - 12} L ${FCX + 32} ${shY - 8} L ${FCX + 24} ${shY + 16} L ${FCX + 2} ${shY - 2} Z" fill="${p.light}" stroke="${p.dark}" stroke-width="0.8"/>`;
      out += `<path d="M ${FCX - 32} ${shY - 8} L ${FCX - 6} ${shY - 12} L ${FCX - 6} ${shY - 2} L ${FCX - 28} ${shY} Z" fill="${p.base}" stroke="${p.dark}" stroke-width="0.6"/>`;
      out += `<path d="M ${FCX + 32} ${shY - 8} L ${FCX + 6} ${shY - 12} L ${FCX + 6} ${shY - 2} L ${FCX + 28} ${shY} Z" fill="${p.base}" stroke="${p.dark}" stroke-width="0.6"/>`;
      /* 가슴 포켓 */
      [-1, 1].forEach((s) => {
        out += `<rect x="${FCX + (s < 0 ? -46 : 18)}" y="${shY + 40}" width="28" height="24" rx="2" fill="${alpha(p.deep, 0.1)}" stroke="${alpha(p.deep, 0.35)}" stroke-width="1"/>`;
        out += `<path d="M ${FCX + (s < 0 ? -46 : 18)} ${shY + 46} L ${FCX + (s < 0 ? -18 : 46)} ${shY + 46}" stroke="${alpha(p.deep, 0.35)}" stroke-width="1"/>`;
      });
      for (let y = shY + 30; y < hemY - 10; y += 26) out += `<circle cx="${FCX + 10}" cy="${y}" r="2.6" fill="${p.lite2}" stroke="${alpha(p.deep, 0.45)}" stroke-width="0.6"/>`;
      out += `<rect x="${FCX - hemHalf}" y="${hemY - 14}" width="${hemHalf * 2}" height="14" fill="${p.dark}"/>`;
      out += `<path d="M ${FCX - 44} ${shY + 78} C ${FCX - 34} ${shY + 84} ${FCX - 22} ${shY + 84} ${FCX - 14} ${shY + 78}" fill="none" stroke="${alpha(p.deep, 0.3)}" stroke-width="1.4"/>`;
    } else if (kind === 'coat' || kind === 'trench') {
      /* 라펠 */
      out += `<path d="M ${FCX - 4} ${shY - 12} L ${FCX - 34} ${shY - 6} L ${FCX - 24} ${shY + 54} L ${FCX - 2} ${shY + 24} Z" fill="${p.light}" stroke="${alpha(p.deep, 0.45)}" stroke-width="0.8"/>`;
      out += `<path d="M ${FCX + 4} ${shY - 12} L ${FCX + 34} ${shY - 6} L ${FCX + 24} ${shY + 54} L ${FCX + 2} ${shY + 24} Z" fill="${p.light}" stroke="${alpha(p.deep, 0.45)}" stroke-width="0.8"/>`;
      out += `<path d="M ${FCX - 40} ${shY - 14} L ${FCX - 6} ${shY - 22} L ${FCX + 6} ${shY - 22} L ${FCX + 40} ${shY - 14} L ${FCX + 34} ${shY - 4} L ${FCX - 34} ${shY - 4} Z" fill="${p.dark}"/>`;
      /* 벨트 */
      out += `<rect x="${FCX - hemHalf}" y="152" width="${hemHalf * 2}" height="18" fill="${p.dark}"/>`;
      out += `<rect x="${FCX - 13}" y="148" width="26" height="26" rx="3" fill="none" stroke="${shade(hex, 0.5)}" stroke-width="2.6"/>`;
      /* 단추 */
      const bx = kind === 'trench' ? [FCX - 12, FCX + 12] : [FCX + 10];
      bx.forEach((x) => { for (let y = shY + 78; y < hemY - 14; y += 34) out += `<circle cx="${x}" cy="${y}" r="3" fill="${p.lite2}" stroke="${alpha(p.deep, 0.5)}" stroke-width="0.6"/>`; });
      /* 포켓 */
      out += `<path d="M ${FCX - hemHalf + 10} ${196} L ${FCX - hemHalf + 40} ${198}" stroke="${alpha(p.deep, 0.5)}" stroke-width="2.4" stroke-linecap="round"/>`;
      out += `<path d="M ${FCX + hemHalf - 10} ${196} L ${FCX + hemHalf - 40} ${198}" stroke="${alpha(p.deep, 0.5)}" stroke-width="2.4" stroke-linecap="round"/>`;
      /* 어깨 스톰플랩(트렌치) */
      if (kind === 'trench') {
        out += `<path d="M ${FCX + 6} ${shY - 6} L ${FCX + 46} ${shY + 2} L ${FCX + 44} ${shY + 22} L ${FCX + 4} ${shY + 12} Z" fill="${alpha(p.light, 0.6)}"/>`;
        out += `<path d="M ${FCX - 56} ${shY + 60} L ${FCX - 30} ${shY + 62} L ${FCX - 30} ${shY + 70} L ${FCX - 56} ${shY + 68} Z" fill="${p.dark}"/>`;
      }
      for (let i = 0; i < 3; i++) {
        const x = FCX - 58 + i * 4;
        out += `<path d="M ${x} ${shY + 40} L ${x} ${shY + 52}" stroke="${alpha(p.light, 0.5)}" stroke-width="1.6"/>`;
      }
    }
    out += `<path d="M ${FCX - hemHalf} ${hemY - 2} Q ${FCX} ${hemY + 6} ${FCX + hemHalf} ${hemY - 2}" fill="none" stroke="${alpha(p.deep, 0.3)}" stroke-width="2"/>`;
    return out;
  }

  function flatBottom(item, hex) {
    const p = palette(hex);
    const kind = item.kind;
    if (kind === 'skirt') {
      let out = `<path d="M 84 46 L 156 46 L 190 244 Q 120 256 50 244 Z" fill="${p.base}" stroke="${p.base}" stroke-width="1"/>`;
      for (let i = -4; i <= 4; i++) {
        out += `<path d="M ${120 + i * 8} 50 L ${120 + i * 15} 246" stroke="${alpha(p.dark, 0.32)}" stroke-width="1.8"/>`;
      }
      out += `<rect x="84" y="40" width="72" height="14" rx="2" fill="${p.dark}"/>`;
      out += `<path d="M 50 244 Q 120 256 190 244" fill="none" stroke="${alpha(p.deep, 0.35)}" stroke-width="2"/>`;
      out += `<path d="M 84 46 C 74 120 64 190 50 244" fill="none" stroke="${alpha(p.light, 0.35)}" stroke-width="3"/>`;
      return out;
    }
    const isShorts = kind === 'shorts';
    const hemY = isShorts ? 180 : 250;
    const hipHalf = 40, legX = 23, crotchTop = 114;
    const halfBot = kind === 'jeans' ? 21 : kind === 'slacks' ? 15 : 25;
    const seat = `M ${120 - hipHalf} 44 L ${120 + hipHalf} 44 L ${120 + hipHalf} ${crotchTop} Q 120 128 ${120 - hipHalf} ${crotchTop} Z`;
    const leg = (s) => `M ${120 + s * (hipHalf - 1)} ${crotchTop - 2} L ${120 + s * 1} ${crotchTop - 2} Q ${120 + s * 2} 124 ${120 + s * 1} ${hemY} L ${120 + s * (legX + halfBot)} ${hemY} Z`;
    let out = `<path d="${leg(-1)}" fill="${p.base}"/><path d="${leg(1)}" fill="${p.base}"/>`;
    out += `<path d="${seat}" fill="${p.base}"/>`;
    out += `<path d="${leg(-1)}" fill="${alpha(p.deep, 0.07)}"/>`;
    out += `<rect x="${120 - hipHalf}" y="40" width="${hipHalf * 2}" height="16" rx="2" fill="${p.dark}"/>`;
    out += `<path d="M 120 56 L 120 120" stroke="${alpha(p.deep, 0.5)}" stroke-width="1.6"/>`;
    out += `<path d="M 118 122 Q 120 128 122 122" fill="none" stroke="${alpha(p.deep, 0.45)}" stroke-width="1.4"/>`;
    /* 주머니 */
    [-1, 1].forEach((s) => {
      out += `<path d="M ${120 + s * 34} 58 C ${120 + s * 26} 70 ${120 + s * 14} 74 ${120 + s * 9} 74" fill="none" stroke="${alpha(p.deep, 0.4)}" stroke-width="1.4"/>`;
    });
    /* 다리 안쪽·바깥 이음새 */
    out += `<path d="M ${120 + (legX - halfBot * 0.35)} ${hemY - 2} L 122 ${122}" stroke="${alpha(p.deep, 0.28)}" stroke-width="1.3"/>`;
    out += `<path d="M ${120 - (legX - halfBot * 0.35)} ${hemY - 2} L 118 ${122}" stroke="${alpha(p.deep, 0.28)}" stroke-width="1.3"/>`;

    if (kind === 'jeans') {
      out += `<path d="M 86 62 L 86 52 M 154 62 L 154 52" stroke="${alpha(p.deep, 0.4)}" stroke-width="2.6"/>`;
      out += `<path d="M 84 62 C 96 74 110 78 116 76" fill="none" stroke="${alpha('#f8ecc9', 0.5)}" stroke-width="1.3"/>`;
      out += `<path d="M 156 62 C 144 74 130 78 124 76" fill="none" stroke="${alpha('#f8ecc9', 0.5)}" stroke-width="1.3"/>`;
      out += `<path d="M 122 82 L 126 84 M 124 90 L 128 92" stroke="${alpha(p.deep, 0.45)}" stroke-width="1.2"/>`;
    } else if (kind === 'slacks') {
      out += `<path d="M 106 58 L 100 104 M 134 58 L 140 104" stroke="${alpha(p.light, 0.5)}" stroke-width="2"/>`;
      out += `<path d="M ${120 - legX} 130 L ${120 - legX} ${hemY - 8} M ${120 + legX} 130 L ${120 + legX} ${hemY - 8}" stroke="${alpha(p.light, 0.32)}" stroke-width="2"/>`;
      out += `<path d="M 80 52 L 110 52" stroke="${alpha(p.deep, 0.3)}" stroke-width="1.2"/>`;
    } else if (kind === 'shorts') {
      [-1, 1].forEach((s) => {
        out += `<path d="M ${120 + s * legX - 25} ${hemY - 14} L ${120 + s * legX + 25} ${hemY - 14} L ${120 + s * legX + 24} ${hemY} L ${120 + s * legX - 24} ${hemY} Z" fill="${alpha(p.light, 0.45)}"/>`;
      });
      out += `<path d="M 80 60 L 160 60" stroke="${alpha(p.deep, 0.3)}" stroke-width="1.4"/>`;
    }
    /* 밑단 */
    out += `<path d="M ${120 - legX - halfBot} ${hemY - 3} Q ${120 - legX} ${hemY + 4} ${120 - legX + halfBot} ${hemY - 3}" fill="none" stroke="${alpha(p.deep, 0.4)}" stroke-width="1.8"/>`;
    out += `<path d="M ${120 + legX - halfBot} ${hemY - 3} Q ${120 + legX} ${hemY + 4} ${120 + legX + halfBot} ${hemY - 3}" fill="none" stroke="${alpha(p.deep, 0.4)}" stroke-width="1.8"/>`;
    return out;
  }

  function flatShoes(item, hex) {
    const p = palette(hex);
    const kind = item.kind;
    let out = '';
    if (kind === 'boots') {
      /* 첼시 앵클 부츠 — 사이드 프로필 */
      out += `<path d="M 44 208 C 44 196 58 186 80 182 C 102 178 118 172 130 164 L 130 108 C 130 102 136 98 142 98 L 186 98 C 192 98 196 102 196 108 L 196 208 Z" fill="${p.base}"/>`;
      out += `<path d="M 130 108 C 130 102 136 98 142 98 L 186 98 C 192 98 196 102 196 108 L 196 118 L 130 118 Z" fill="${alpha(p.deep, 0.55)}"/>`;
      out += `<path d="M 150 128 L 184 128 L 184 176 L 150 176 Z" fill="${alpha(p.deep, 0.28)}" stroke="${alpha(p.deep, 0.3)}" stroke-width="1"/>`;
      for (let i = 0; i < 5; i++) out += `<path d="M ${152 + i * 6.5} 130 L ${152 + i * 6.5} 174" stroke="${alpha(p.deep, 0.25)}" stroke-width="1.2"/>`;
      out += `<path d="M 40 204 L 200 204 C 206 204 206 216 200 218 L 46 220 C 40 220 38 210 40 204 Z" fill="${p.deep}"/>`;
      out += `<path d="M 46 206 L 198 206" stroke="${alpha(p.light, 0.35)}" stroke-width="2"/>`;
      out += `<path d="M 62 200 C 80 190 104 182 128 174" fill="none" stroke="${alpha(p.light, 0.4)}" stroke-width="3"/>`;
    } else if (kind === 'loafer') {
      /* 페니 로퍼 */
      out += `<path d="M 44 208 C 44 198 56 188 76 184 C 100 178 126 170 146 164 C 166 158 184 164 192 180 C 196 188 196 198 196 208 Z" fill="${p.base}"/>`;
      out += `<path d="M 44 208 C 44 200 52 192 68 188 C 60 196 54 202 52 208 Z" fill="${alpha(p.light, 0.45)}"/>`;
      out += `<path d="M 112 172 C 124 166 140 160 152 160 L 154 170 C 140 172 126 178 118 184 Z" fill="${p.dark}"/>`;
      out += `<path d="M 118 176 L 146 166" stroke="${alpha(p.light, 0.55)}" stroke-width="1.6"/>`;
      out += `<path d="M 48 204 L 198 204 C 204 204 204 212 198 213 L 52 213 C 46 213 46 208 48 204 Z" fill="${p.deep}"/>`;
      out += `<path d="M 74 196 C 92 190 112 184 132 178" fill="none" stroke="${alpha(p.light, 0.3)}" stroke-width="2" stroke-dasharray="4 4"/>`;
    } else if (kind === 'running') {
      /* 청키 러닝 스니커즈 */
      out += `<path d="M 44 196 C 44 180 58 166 80 160 C 104 154 124 146 142 136 C 152 130 164 130 174 138 C 190 152 198 176 198 200 L 44 200 Z" fill="${p.base}"/>`;
      out += `<path d="M 174 138 C 188 150 196 172 197 196 L 186 196 C 184 170 178 150 168 140 Z" fill="${alpha(p.deep, 0.35)}"/>`;
      out += `<path d="M 40 196 Q 120 210 200 194 L 202 216 Q 120 234 40 216 Z" fill="${p.light}"/>`;
      out += `<path d="M 42 216 Q 120 234 200 214 L 200 224 Q 120 242 42 224 Z" fill="${alpha(p.deep, 0.45)}"/>`;
      for (let i = 0; i < 4; i++) {
        const x = 96 + i * 19;
        out += `<path d="M ${x} ${172 + i * 2} L ${x + 11} ${188 + i * 2}" stroke="${alpha(p.deep, 0.32)}" stroke-width="2" stroke-linecap="round"/>`;
      }
      out += `<path d="M 150 140 C 160 134 170 136 176 144" fill="none" stroke="${p.deep}" stroke-width="5" stroke-linecap="round"/>`;
      out += `<path d="M 182 150 C 192 162 196 178 196 192" fill="none" stroke="${p.dark}" stroke-width="5"/>`;
      out += `<path d="M 58 192 C 82 182 106 170 128 158" fill="none" stroke="${alpha(p.light, 0.5)}" stroke-width="3"/>`;
    } else {
      /* 레더 미니멀 스니커즈 */
      out += `<path d="M 44 202 C 44 190 56 178 72 172 C 88 166 96 164 108 162 C 122 158 134 150 146 142 C 152 138 162 138 170 144 C 182 152 194 172 196 202 Z" fill="${p.base}"/>`;
      out += `<path d="M 44 202 C 44 192 52 184 64 178 C 58 186 52 194 50 202 Z" fill="${alpha(p.light, 0.5)}"/>`;
      out += `<ellipse cx="158" cy="146" rx="19" ry="9" transform="rotate(-12 158 146)" fill="${p.dark}"/>`;
      out += `<path d="M 108 166 L 118 182 M 118 160 L 128 176 M 128 153 L 138 169" stroke="${alpha(p.deep, 0.55)}" stroke-width="2.2" stroke-linecap="round"/>`;
      out += `<path d="M 96 194 C 118 186 138 172 152 158" fill="none" stroke="${alpha(p.light, 0.5)}" stroke-width="3"/>`;
      out += `<path d="M 40 198 L 200 198 C 208 198 208 212 200 214 L 48 216 C 40 214 38 204 40 198 Z" fill="#f7f3ea"/>`;
      out += `<path d="M 42 210 L 202 208 C 202 214 198 216 190 217 L 52 218 C 45 217 42 214 42 210 Z" fill="${alpha('#8d8577', 0.35)}"/>`;
      out += `<path d="M 104 196 L 194 196" stroke="${alpha(p.deep, 0.22)}" stroke-width="1.4"/>`;
    }
    return out;
  }

  function flatPoint(item, hex) {
    const p = palette(hex);
    if (item.kind === 'tote') {
      let out = `<path d="M 74 122 L 166 122 L 178 234 Q 120 244 62 234 Z" fill="${p.base}" stroke="${p.dark}" stroke-width="1.2"/>`;
      out += `<path d="M 74 122 L 166 122 L 167 136 L 73 136 Z" fill="${p.dark}"/>`;
      out += `<path d="M 92 124 C 92 82 118 82 120 82 C 122 82 148 82 148 124" fill="none" stroke="${p.dark}" stroke-width="7"/>`;
      out += `<path d="M 92 124 C 92 86 112 86 120 86" fill="none" stroke="${p.light}" stroke-width="2"/>`;
      out += `<rect x="104" y="166" width="32" height="22" rx="2" fill="${alpha(p.deep, 0.16)}" stroke="${alpha(p.deep, 0.3)}" stroke-width="1"/>`;
      out += `<path d="M 66 226 Q 120 236 174 226" fill="none" stroke="${alpha(p.deep, 0.3)}" stroke-width="2" stroke-dasharray="4 4"/>`;
      out += `<path d="M 78 130 L 76 220 M 162 130 L 164 220" stroke="${alpha(p.light, 0.4)}" stroke-width="1.6"/>`;
      return out;
    }
    if (item.kind === 'crossbody') {
      let out = `<path d="M 84 148 C 74 100 96 62 120 62 C 144 62 166 100 156 148" fill="none" stroke="${p.dark}" stroke-width="6"/>`;
      out += `<path d="M 86 142 L 154 142 L 158 220 Q 120 228 82 220 Z" fill="${p.base}" stroke="${p.dark}" stroke-width="1.2"/>`;
      out += `<path d="M 86 142 L 154 142 L 155 176 Q 120 184 85 176 Z" fill="${p.light}"/>`;
      out += `<circle cx="120" cy="180" r="4" fill="${shade(hex, 0.45)}" stroke="${alpha(p.deep, 0.5)}" stroke-width="1"/>`;
      out += `<path d="M 84 158 L 156 158" stroke="${alpha(p.deep, 0.25)}" stroke-width="1.2"/>`;
      out += `<path d="M 96 200 L 144 200" stroke="${alpha(p.deep, 0.2)}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
      return out;
    }
    /* scarf — 목에 두르는 U자 형태로 접힌 머플러 */
    let out = `<path d="M 82 82 C 80 148 92 190 120 202 C 148 190 160 148 158 82" fill="none" stroke="${p.base}" stroke-width="23" stroke-linecap="round"/>`;
    out += `<path d="M 82 82 C 80 148 92 190 120 202 C 148 190 160 148 158 82" fill="none" stroke="${alpha(p.light, 0.45)}" stroke-width="7" stroke-linecap="round"/>`;
    out += `<path d="M 82 82 C 80 148 92 190 120 202 C 148 190 160 148 158 82" fill="none" stroke="${alpha(p.dark, 0.35)}" stroke-width="1.6" stroke-dasharray="5 6"/>`;
    for (let i = 0; i < 4; i++) {
      out += `<path d="M ${71 + i * 6} 78 L ${69 + i * 6} 58" stroke="${p.dark}" stroke-width="3" stroke-linecap="round"/>`;
      out += `<path d="M ${146 + i * 6} 78 L ${148 + i * 6} 58" stroke="${p.dark}" stroke-width="3" stroke-linecap="round"/>`;
    }
    out += `<path d="M 68 84 L 96 84 M 144 84 L 172 84" stroke="${alpha(p.deep, 0.25)}" stroke-width="2"/>`;
    return out;
  }

  function flatGarment(item, colorIndex) {
    const col = (item.colors[colorIndex || 0] || item.colors[0]).hex;
    let art = '';
    if (item.cat === 'outer') art = flatOuter(item, col);
    else if (item.cat === 'top') art = flatTop(item, col);
    else if (item.cat === 'bottom') art = flatBottom(item, col);
    else if (item.cat === 'shoes') art = flatShoes(item, col);
    else art = flatPoint(item, col);
    const pale = isPale(col);
    return `<svg class="garment-svg" viewBox="0 0 240 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.name}">
      ${flatShadow()}
      <g${pale ? ' style="filter:drop-shadow(0 2px 2px rgba(60,45,30,.28))"' : ''}>${art}</g>
    </svg>`;
  }

  window.FITROOM_SVG = {
    drawFigure,
    flatGarment,
    shade,
    alpha,
    palette
  };
})();
