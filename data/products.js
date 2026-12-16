/* ==========================================================================
   data/products.js — 위탁·생활용품 샘플 큐레이션 6종
   이 파일의 항목만 추가/수정하면 index.html 그리드가 자동으로 갱신됩니다.
   ※ 모든 상품은 예시(샘플)이며, 실제 판매·가격은 주문 전 이메일로 확정합니다.
   ========================================================================== */

window.HUB_PRODUCTS = [
  {
    id: 'kettle',
    cat: 'kitchen',
    catLabel: '주방·살림',
    brand: '리빙픽',
    name: '스테인리스 무선 전기포트 1.7L',
    opt: '용량 1.7L · 220V · 자동 전원 차단',
    price: 32900,
    orig: 45000,
    badge: { type: 'best', label: 'BEST' },
    flags: ['무선 360°', '이중 안전장치'],
    short: '물때가 덜 끼는 스테인리스 내부, 1.7L 대용량으로 4인 가구 아침 물 한 번에.',
    desc: '내부가 스테인리스라 플라스틱 냄새 걱정이 적고, 1.7L 대용량이라 국물 요리·분유물 준비까지 한 번에 끝납니다. 바닥이 넓은 무선 베이스라 어느 각도로 올려도 충전됩니다.',
    spec: [
      ['용량', '1.7L'],
      ['소재', 'STS304 내부 / 외부 무광 코팅'],
      ['소비전력', '1,800W'],
      ['특징', '자동 전원 차단 · 과열 방지 · 무선 베이스']
    ],
    points: ['1.7L 대용량 — 4인 가족 아침 물·분유물 한 번에', '스테인리스 내부로 냄새·물때 부담 적음', '무선 베이스라 정수기 옆 어디든 놓기 편함'],
    tint: 'linear-gradient(155deg,#EEF3F7 0%,#E1E8EF 100%)',
    artAlt: '스테인리스 전기포트 일러스트',
    art: `<svg viewBox="0 0 220 176" role="img" aria-label="스테인리스 전기포트">
      <ellipse cx="110" cy="150" rx="62" ry="10" fill="#1A1713" opacity=".08"/>
      <path d="M74 62h72l-7 74a12 12 0 0 1-12 11H93a12 12 0 0 1-12-11z" fill="#E9EEF3"/>
      <path d="M74 62h72l-1.4 15H75.4z" fill="#D3DCE5"/>
      <rect x="70" y="52" width="80" height="12" rx="6" fill="#B9C4CF"/>
      <rect x="100" y="42" width="20" height="12" rx="5" fill="#8E9AA6"/>
      <path d="M150 74c14 0 22 10 22 24s-8 26-22 26" fill="none" stroke="#B9C4CF" stroke-width="9" stroke-linecap="round"/>
      <path d="M86 92h10v42H86z" fill="#F7FAFD" opacity=".75"/>
      <rect x="93" y="146" width="34" height="9" rx="4" fill="#7C8794"/>
      <ellipse cx="110" cy="146" rx="42" ry="7" fill="#C3CDD7"/>
      <path d="M126 36c6-8 2-14 6-20" fill="none" stroke="#C9D3DD" stroke-width="3.4" stroke-linecap="round" opacity=".9"/>
      <path d="M136 40c7-7 4-14 9-19" fill="none" stroke="#D7E0E8" stroke-width="3" stroke-linecap="round"/>
      <circle cx="110" cy="87" r="3" fill="#E2603A"/>
    </svg>`
  },
  {
    id: 'glassset',
    cat: 'kitchen',
    catLabel: '주방·살림',
    brand: '리빙픽',
    name: '밀폐 유리 반찬용기 3종 세트',
    opt: '3종(350·700·1200ml) · 뚜껑 4면 잠금',
    price: 18900,
    orig: 26000,
    badge: { type: 'new', label: 'NEW' },
    flags: ['전자레인지 OK', '냄비째 데우기'],
    short: '냄비에서 바로 담아 전자레인지로. 남은 반찬 냄새가 냉장고에 배지 않는 세트.',
    desc: '강화유리 본체에 4면 잠금 뚜껑이라 국물이 새지 않습니다. 밀폐가 확실해서 반찬 냄새가 다른 식재료에 배지 않고, 그대로 전자레인지에 돌려도 됩니다.',
    spec: [
      ['구성', '350ml · 700ml · 1200ml (3개)'],
      ['소재', '강화유리 · PP 뚜껑 · 실리콘 패킹'],
      ['특징', '4면 잠금 · 전자레인지·냉동 가능'],
      ['관리', '뚜껑은 손세탁 권장']
    ],
    points: ['3단 사이즈로 반찬·국·과일까지 두루 사용', '4면 잠금으로 가방에 넣어도 국물 누수 적음', '유리라 기름때가 밀리지 않고 설거지가 쉬움'],
    tint: 'linear-gradient(155deg,#F8F3E9 0%,#EFE6D4 100%)',
    artAlt: '유리 반찬용기 3종 일러스트',
    art: `<svg viewBox="0 0 220 176" role="img" aria-label="유리 밀폐용기 3종">
      <ellipse cx="110" cy="152" rx="72" ry="9" fill="#1A1713" opacity=".08"/>
      <g>
        <rect x="26" y="104" width="58" height="42" rx="7" fill="#E7EFEA"/>
        <rect x="22" y="98" width="66" height="12" rx="6" fill="#B96A45"/>
        <rect x="31" y="112" width="10" height="26" rx="4" fill="#FFF" opacity=".7"/>
        <path d="M26 104h58" stroke="#C9D8CF" stroke-width="2"/>
      </g>
      <g>
        <rect x="92" y="88" width="50" height="58" rx="8" fill="#DDE9E2"/>
        <rect x="88" y="80" width="58" height="13" rx="6" fill="#C17A50"/>
        <rect x="97" y="99" width="9" height="38" rx="4" fill="#FFF" opacity=".7"/>
        <rect x="98" y="112" width="38" height="4" rx="2" fill="#8FB39C" opacity=".7"/>
      </g>
      <g>
        <rect x="150" y="96" width="52" height="50" rx="8" fill="#E4EDE7"/>
        <rect x="146" y="88" width="60" height="13" rx="6" fill="#A85E3F"/>
        <rect x="155" y="107" width="9" height="32" rx="4" fill="#FFF" opacity=".7"/>
      </g>
      <g opacity=".9">
        <circle cx="120" cy="60" r="4" fill="#D8CBB4"/>
        <circle cx="150" cy="52" r="3" fill="#E2D6C1"/>
        <circle cx="72" cy="58" r="2.6" fill="#DCCFB8"/>
      </g>
    </svg>`
  },
  {
    id: 'dryersheet',
    cat: 'laundry',
    catLabel: '세탁·의류관리',
    brand: '세탁정석',
    name: '의류 건조기 시트 240매 (무향)',
    opt: '240매 · 무향 · 정전기 방지',
    price: 9900,
    orig: 15000,
    badge: { type: 'best', label: 'BEST' },
    flags: ['무향', '보풀·정전기'],
    short: '건조기 돌릴 때 한 장. 정전기·보풀·털을 한 번에 잡는 무향 시트 240매.',
    desc: '향이 없는 타입이라 아기 옷·속옷과 함께 돌려도 부담이 없습니다. 건조기 필터에 붙는 보풀과 옷끼리 붙는 정전기를 줄여주고, 240매라 1년 가까이 사용합니다.',
    spec: [
      ['구성', '240매 (1회 1~2매)'],
      ['향', '무향'],
      ['사용', '건조기 1회당 1~2매 투입'],
      ['주의', '수건·극세사는 흡수력이 줄 수 있어 2~3회에 1번 권장']
    ],
    points: ['무향이라 아기·민감 피부 옷과 함께 사용 가능', '정전기·보풀·털을 한 장으로 정리', '240매 대용량으로 낱개 구매보다 저렴'],
    tint: 'linear-gradient(155deg,#EFF4F7 0%,#E0E9EF 100%)',
    artAlt: '건조기 시트 상자 일러스트',
    art: `<svg viewBox="0 0 220 176" role="img" aria-label="건조기 시트 240매 상자">
      <ellipse cx="110" cy="150" rx="64" ry="9" fill="#1A1713" opacity=".08"/>
      <path d="M62 66l48-12 48 12v66l-48 12-48-12z" fill="#6E93AF"/>
      <path d="M62 66l48 12v66L62 132z" fill="#5A7E99"/>
      <path d="M158 66l-48 12v66l48-12z" fill="#86A8C1"/>
      <path d="M110 40c8 0 14 6 14 13v13l-14 4-14-4V53c0-7 6-13 14-13z" fill="#F7F2E7"/>
      <path d="M104 44c4-3 8-3 12 0l-6 20z" fill="#E9E1D1"/>
      <rect x="72" y="88" width="26" height="5" rx="2.5" fill="#DCE9F2" opacity=".85"/>
      <rect x="72" y="99" width="34" height="4" rx="2" fill="#DCE9F2" opacity=".55"/>
      <text x="72" y="124" font-family="system-ui,sans-serif" font-size="15" font-weight="800" fill="#FFFFFF">240</text>
      <g stroke="#C9DCEA" stroke-width="2.4" stroke-linecap="round" opacity=".8">
        <path d="M172 44c6-4 8-10 5-16"/><path d="M182 52c7-4 10-11 7-18"/>
      </g>
    </svg>`
  },
  {
    id: 'steamer',
    cat: 'laundry',
    catLabel: '세탁·의류관리',
    brand: '세탁정석',
    name: '핸디형 스팀 다리미 20초 예열',
    opt: '20초 예열 · 150ml · 접이식',
    price: 39800,
    orig: 59000,
    badge: { type: 'new', label: 'NEW' },
    flags: ['20초 예열', '살균 스팀'],
    short: '외출 5분 전 셔츠 주름·냄새 한 번에. 세탁 없이 옷을 살리는 핸디 스팀.',
    desc: '20초면 예열이 끝나 셔츠·니트 주름과 옷에 밴 냄새를 바로 정리할 수 있습니다. 접이식 손잡이라 서랍에 넣어두고 꺼내 쓰기 좋고, 150ml 물탱크로 셔츠 2~3장은 거뜬합니다.',
    spec: [
      ['예열', '약 20초'],
      ['물탱크', '150ml (분리형)'],
      ['무게', '약 780g'],
      ['특징', '접이식 핸들 · 자동 전원 차단']
    ],
    points: ['세탁 없이 주름·냄새 정리 — 셔츠·니트·커튼에', '20초 예열로 아침 준비 시간 단축', '접이식이라 좁은 살림집 수납에 유리'],
    tint: 'linear-gradient(155deg,#F9EFE9 0%,#F0DED4 100%)',
    artAlt: '핸디형 스팀 다리미 일러스트',
    art: `<svg viewBox="0 0 220 176" role="img" aria-label="핸디형 스팀 다리미">
      <ellipse cx="110" cy="152" rx="52" ry="9" fill="#1A1713" opacity=".08"/>
      <g transform="rotate(-14 118 100)">
        <rect x="96" y="36" width="44" height="30" rx="10" fill="#F0A38A"/>
        <rect x="100" y="62" width="36" height="62" rx="14" fill="#F7F2EA"/>
        <path d="M100 74h36v26h-36z" fill="#E8DFD2" opacity=".7"/>
        <rect x="112" y="80" width="12" height="8" rx="4" fill="#D9502A"/>
        <path d="M100 118h36l-8 22a10 10 0 0 1-9 6h-2a10 10 0 0 1-9-6z" fill="#D8CDBE"/>
        <rect x="116" y="28" width="6" height="10" rx="3" fill="#C9BFB0"/>
      </g>
      <g fill="none" stroke="#CBB9A9" stroke-width="3.4" stroke-linecap="round" opacity=".85">
        <path d="M76 64c-8-6-8-14-2-20"/>
        <path d="M64 78c-9-7-10-17-3-24"/>
        <path d="M84 48c-6-5-6-12-1-17"/>
      </g>
      <circle cx="58" cy="40" r="3" fill="#E2D3C2"/>
    </svg>`
  },
  {
    id: 'babycloth',
    cat: 'baby',
    catLabel: '육아·생활',
    brand: '꼬물살림',
    name: '아기 무형광 손수건 10장 세트',
    opt: '10장 · 30수 순면 · 무형광',
    price: 12900,
    orig: 18000,
    badge: null,
    flags: ['무형광', '30수 순면'],
    short: '분유·침·이유식까지. 세탁할수록 부드러워지는 30수 순면 손수건 10장.',
    desc: '30수 순면에 형광증백제를 쓰지 않아 아기 얼굴·입가에 닿아도 부담이 적습니다. 크기가 넉넉해 턱받이·목욕 수건·외출용으로 겸용할 수 있고, 세탁할수록 부드러워집니다.',
    spec: [
      ['구성', '10장 (30×30cm)'],
      ['소재', '30수 순면 100% (무형광)'],
      ['세탁', '찬물 단독 세탁 · 건조기 저온'],
      ['인증', 'KC 인증 여부는 주문 전 안내']
    ],
    points: ['무형광 순면으로 신생아 얼굴·입가에 사용', '10장이라 빨래 돌리는 날까지 넉넉', '턱받이·손수건·목욕타월 겸용'],
    tint: 'linear-gradient(155deg,#FCF4EF 0%,#F5E7DD 100%)',
    artAlt: '아기 손수건 10장 세트 일러스트',
    art: `<svg viewBox="0 0 220 176" role="img" aria-label="아기 순면 손수건 세트">
      <ellipse cx="110" cy="148" rx="66" ry="9" fill="#1A1713" opacity=".08"/>
      <g>
        <rect x="40" y="96" width="90" height="46" rx="8" fill="#FFF8F1" stroke="#EADCCB" stroke-width="1.6"/>
        <rect x="48" y="82" width="90" height="46" rx="8" fill="#FFFBF6" stroke="#E6D6C4" stroke-width="1.6"/>
        <rect x="58" y="68" width="88" height="44" rx="8" fill="#FFFFFF" stroke="#E2D2BE" stroke-width="1.6"/>
        <g fill="#E9A98B" opacity=".85">
          <circle cx="76" cy="82" r="2.6"/><circle cx="120" cy="76" r="2.6"/><circle cx="132" cy="94" r="2.6"/>
          <circle cx="92" cy="98" r="2.6"/><circle cx="108" cy="86" r="2"/>
        </g>
        <path d="M58 68h88" stroke="#F2E4D4" stroke-width="6"/>
      </g>
      <g transform="translate(152 74)">
        <path d="M0 40c0-16 12-28 28-28s28 12 28 28z" fill="#F5B7A0"/>
        <path d="M8 40c0-11 9-20 20-20s20 9 20 20z" fill="#FBD3C4"/>
        <circle cx="20" cy="34" r="2.4" fill="#B4573A"/><circle cx="36" cy="34" r="2.4" fill="#B4573A"/>
        <path d="M24 40c3 3 5 3 8 0" stroke="#B4573A" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>
      <path d="M60 54c4-8 12-10 18-6" stroke="#EADCCB" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'collagen',
    cat: 'wellness',
    catLabel: '건강·웰니스',
    brand: '데일리핏',
    name: '저분자 콜라겐 스틱 30포',
    opt: '30포 · 1일 1포 · 무첨가',
    price: 24900,
    orig: 39000,
    badge: null,
    flags: ['저분자', '휴대 편함'],
    short: '물 없이 한 포. 가방에 넣고 다니며 챙기는 저분자 콜라겐 30포.',
    desc: '가루 타입이라 물 없이 입에 털어 넣거나 요거트에 섞어 먹을 수 있습니다. 1일 1포 기준 한 달 분량이고, 개별 포장이라 외출·출근 가방에 넣고 다니기 좋습니다.',
    spec: [
      ['구성', '2g × 30포'],
      ['섭취', '1일 1포'],
      ['특징', '저분자 콜라겐 · 개별 스틱 포장'],
      ['유의', '건강기능식품 여부·원재료는 주문 전 안내 · 임산부·복용 중인 약이 있으면 전문가 상담']
    ],
    points: ['물 없이 한 포 — 바쁜 아침에도 챙기기 쉬움', '개별 포장이라 가방·차 안에 보관 가능', '30포 한 달 분량'],
    tint: 'linear-gradient(155deg,#F3F2EA 0%,#E7E8DC 100%)',
    artAlt: '콜라겐 스틱 30포 상자 일러스트',
    art: `<svg viewBox="0 0 220 176" role="img" aria-label="콜라겐 스틱 30포">
      <ellipse cx="110" cy="150" rx="62" ry="9" fill="#1A1713" opacity=".08"/>
      <path d="M74 58h74a6 6 0 0 1 6 6v68a6 6 0 0 1-6 6H74a6 6 0 0 1-6-6V64a6 6 0 0 1 6-6z" fill="#FFFFFF" stroke="#DED8C9" stroke-width="1.6"/>
      <path d="M68 58h86v18H68z" fill="#8FA98C" opacity=".9"/>
      <path d="M68 76h86v6H68z" fill="#7C9679"/>
      <circle cx="110" cy="104" r="17" fill="#EDF2E7"/>
      <path d="M110 93c6 5 6 12 0 20-6-8-6-15 0-20z" fill="#8FA98C"/>
      <rect x="88" y="126" width="44" height="4" rx="2" fill="#D9D3C4"/>
      <rect x="96" y="134" width="28" height="3.4" rx="1.7" fill="#E3DECF"/>
      <g transform="rotate(24 168 118)">
        <rect x="150" y="96" width="16" height="54" rx="7" fill="#F6EFE2" stroke="#E2D6C2" stroke-width="1.4"/>
        <rect x="150" y="96" width="16" height="8" rx="4" fill="#C98F6B"/>
      </g>
      <g transform="rotate(-16 46 118)">
        <rect x="36" y="98" width="16" height="50" rx="7" fill="#F8F2E6" stroke="#E2D6C2" stroke-width="1.4"/>
        <rect x="36" y="98" width="16" height="8" rx="4" fill="#C98F6B"/>
      </g>
    </svg>`
  }
];

/* 표시용 가격 포맷 (예: 32900 -> 32,900) */
window.HUB_WON = function (n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
