/* =============================================================
   FITROOM — 샘플 상품 카탈로그 (위탁 판매용 예시 데이터)
   -------------------------------------------------------------
   새 위탁 상품을 추가하려면 이 배열에 객체 하나만 더 넣으면 됩니다.
   필수 값: id, cat, name, price, colors, kind, worn, moods, styles
   cat  : 'outer' | 'top' | 'bottom' | 'shoes' | 'point'
   kind : 아래 garments.js 가 알고 있는 옷 종류 이름
   worn : 마네킹에 입혔을 때의 실루엣 설정
   moods / styles : 코디봇 추천 점수 (0~3)
   ============================================================= */
window.FASHION_ITEMS = [
  /* ---------------- 아우터 4종 ---------------- */
  {
    id: 'outer-coat',
    cat: 'outer',
    name: '에센셜 울 블렌드 싱글 코트',
    en: 'Wool Blend Single Coat',
    price: 128000,
    fit: '오버핏 · 무릎 아래',
    material: '울 60 · 폴리에스터 40',
    short: '오버핏 울 코트',
    kind: 'coat',
    colors: [
      { name: '카멜', hex: '#b8895e' },
      { name: '차콜', hex: '#3f3d3a' },
      { name: '아이보리', hex: '#ded4c3' }
    ],
    worn: { sleeve: 'long', hem: 'thigh', collar: 'lapel', open: true, belt: true },
    moods: { office: 3, date: 2, cafe: 1, daily: 1 },
    styles: { minimal: 3, casual: 1, cozy: 2 },
    proportion: '어깨선이 살짝 넓게 떨어져 상체가 안정적이고, 무릎 아래로 떨어지는 기장이 다리 라인을 길게 만들어요.',
    tip: '벨트를 묶으면 허리가 살아나고, 풀면 더 여유 있는 실루엣이 돼요.'
  },
  {
    id: 'outer-trench',
    cat: 'outer',
    name: '라이트 클래식 트렌치 재킷',
    en: 'Light Classic Trench',
    price: 89000,
    fit: '레귤러 · 미디',
    material: '코튼 65 · 나일론 35',
    short: '미디 트렌치',
    kind: 'trench',
    colors: [
      { name: '베이지', hex: '#c9b394' },
      { name: '올리브', hex: '#6e7158' }
    ],
    worn: { sleeve: 'long', hem: 'mid', collar: 'lapel', open: true, belt: true },
    moods: { office: 3, date: 3, cafe: 2, daily: 1 },
    styles: { minimal: 3, casual: 1, cozy: 2 },
    proportion: '어깨에 힘을 주지 않는 레귤러 핏이라 단정하고, 미디 기장이 걸을 때 흐르듯 떨어져요.',
    tip: '소매를 한 번 접으면 손목이 드러나 더 가벼워 보여요.'
  },
  {
    id: 'outer-trucker',
    cat: 'outer',
    name: '워시드 데님 트러커 재킷',
    en: 'Washed Denim Trucker',
    price: 62000,
    fit: '크롭 · 레귤러',
    material: '코튼 100',
    short: '데님 트러커',
    kind: 'trucker',
    colors: [
      { name: '인디고', hex: '#4b6079' },
      { name: '워시드 블루', hex: '#8195a8' }
    ],
    worn: { sleeve: 'long', hem: 'waist', collar: 'collar', open: true },
    moods: { office: 1, date: 2, cafe: 3, daily: 2 },
    styles: { minimal: 1, casual: 3, cozy: 1 },
    proportion: '허리 위에서 끊기는 짧은 기장이라 하의의 허리선이 살아나고 다리가 길어 보여요.',
    tip: '안쪽에 얇은 니트를 넣으면 겨울까지 입을 수 있어요.'
  },
  {
    id: 'outer-wind',
    cat: 'outer',
    name: '데일리 나일론 바람막이',
    en: 'Daily Nylon Windbreaker',
    price: 39000,
    fit: '릴랙스 · 힙',
    material: '나일론 100',
    short: '바람막이',
    kind: 'windbreaker',
    colors: [
      { name: '세이지', hex: '#9aa790' },
      { name: '블랙', hex: '#2f3134' }
    ],
    worn: { sleeve: 'long', hem: 'hip', collar: 'hood', open: false },
    moods: { office: 0, date: 1, cafe: 2, daily: 3 },
    styles: { minimal: 1, casual: 3, cozy: 0 },
    proportion: '가볍게 떨어지는 힙 기장이라 몸에 붙지 않고, 어깨가 편하게 움직여요.',
    tip: '가방을 크로스로 메면 캐주얼한 균형이 맞아요.'
  },

  /* ---------------- 상의 5종 ---------------- */
  {
    id: 'top-tee',
    cat: 'top',
    name: '베이직 코튼 크루 티셔츠',
    en: 'Basic Cotton Crew Tee',
    price: 12900,
    fit: '레귤러',
    material: '코튼 100 (20수)',
    short: '코튼 티셔츠',
    kind: 'tee',
    colors: [
      { name: '화이트', hex: '#f2eee6' },
      { name: '블랙', hex: '#2c2c2e' },
      { name: '오트밀', hex: '#d8cbb8' }
    ],
    worn: { sleeve: 'short', hem: 'hip', collar: 'crew' },
    moods: { office: 1, date: 1, cafe: 2, daily: 3 },
    styles: { minimal: 2, casual: 3, cozy: 1 },
    proportion: '몸에 붙지 않는 레귤러 핏이라 어떤 아우터 안에 넣어도 부해 보이지 않아요.',
    tip: '아우터 안에 넣을 땐 밝은 색을 고르면 얼굴이 화사해 보여요.'
  },
  {
    id: 'top-knit',
    cat: 'top',
    name: '소프트 울 니트 스웨터',
    en: 'Soft Wool Knit',
    price: 34000,
    fit: '세미 오버핏',
    material: '울 35 · 아크릴 65',
    short: '울 니트',
    kind: 'knit',
    colors: [
      { name: '네이비', hex: '#37415a' },
      { name: '오트밀', hex: '#d5c3a6' },
      { name: '버터', hex: '#e0c98d' }
    ],
    worn: { sleeve: 'long', hem: 'hip', collar: 'crew' },
    moods: { office: 2, date: 3, cafe: 2, daily: 1 },
    styles: { minimal: 2, casual: 1, cozy: 3 },
    proportion: '어깨가 살짝 떨어지는 니트라 목선이 가늘어 보이고, 도톰한 짜임이 상체를 따뜻하게 감싸요.',
    tip: '코트 안에 입을 땐 얇은 니트를, 단독으로 입을 땐 도톰한 니트를 추천해요.'
  },
  {
    id: 'top-shirt',
    cat: 'top',
    name: '옥스퍼드 코튼 셔츠',
    en: 'Oxford Cotton Shirt',
    price: 29000,
    fit: '레귤러 · 셔츠',
    material: '코튼 100',
    short: '옥스퍼드 셔츠',
    kind: 'shirt',
    colors: [
      { name: '화이트', hex: '#f4f1e9' },
      { name: '스카이', hex: '#b7c6d6' }
    ],
    worn: { sleeve: 'long', hem: 'hip', collar: 'shirt' },
    moods: { office: 3, date: 2, cafe: 1, daily: 1 },
    styles: { minimal: 3, casual: 1, cozy: 2 },
    proportion: '단추를 끝까지 잠그면 각이 살고, 두 개 풀면 목선이 길어 보여요.',
    tip: '아우터 안에 받쳐 입으면 가장 단정한 인상이 나요.'
  },
  {
    id: 'top-hoodie',
    cat: 'top',
    name: '오버핏 후드 스웨트셔츠',
    en: 'Oversized Hoodie',
    price: 39000,
    fit: '오버핏',
    material: '코튼 80 · 폴리에스터 20',
    short: '오버핏 후드',
    kind: 'hoodie',
    colors: [
      { name: '그레이', hex: '#a9a5a0' },
      { name: '블랙', hex: '#2c2c2e' }
    ],
    worn: { sleeve: 'long', hem: 'hip', collar: 'hood' },
    moods: { office: 0, date: 1, cafe: 3, daily: 3 },
    styles: { minimal: 0, casual: 3, cozy: 2 },
    proportion: '어깨가 크게 떨어지는 오버핏이라 편하고, 밑단 시보리가 실루엣을 잡아줘요.',
    tip: '코트 안에 넣으면 후드가 목을 받쳐 줘 따뜻해 보여요.'
  },
  {
    id: 'top-blouse',
    cat: 'top',
    name: '실크 터치 블라우스',
    en: 'Silk-touch Blouse',
    price: 46000,
    fit: '소프트 · 루즈',
    material: '폴리에스터 100 (실크 터치)',
    short: '실크 블라우스',
    kind: 'blouse',
    colors: [
      { name: '아이보리', hex: '#eee5d8' },
      { name: '더스티핑크', hex: '#d3a79f' }
    ],
    worn: { sleeve: 'long', hem: 'hip', collar: 'v' },
    moods: { office: 3, date: 3, cafe: 2, daily: 1 },
    styles: { minimal: 2, casual: 0, cozy: 2 },
    proportion: '목선이 V로 떨어져 얼굴선이 부드러워지고, 소매 끝이 힘없이 흘러 손목이 가늘어 보여요.',
    tip: '하의를 슬랙스로 묶으면 격식 있는 자리까지 커버돼요.'
  },

  /* ---------------- 하의 4종 ---------------- */
  {
    id: 'bottom-jeans',
    cat: 'bottom',
    name: '스트레이트 데님 팬츠',
    en: 'Straight Denim Pants',
    price: 39000,
    fit: '스트레이트',
    material: '코튼 99 · 스판 1',
    short: '데님 팬츠',
    kind: 'jeans',
    colors: [
      { name: '미디엄 인디고', hex: '#4f6480' },
      { name: '라이트 블루', hex: '#9aaec2' }
    ],
    worn: { kind: 'pants', length: 'ankle', fit: 'straight' },
    moods: { office: 1, date: 2, cafe: 3, daily: 3 },
    styles: { minimal: 1, casual: 3, cozy: 1 },
    proportion: '일자로 곧게 떨어지는 다리 라인이라 오버핏 상의와도 균형이 맞아요.',
    tip: '기장은 발등에 살짝 닿는 정도가 가장 자연스러워요.'
  },
  {
    id: 'bottom-slacks',
    cat: 'bottom',
    name: '테이퍼드 슬랙스',
    en: 'Tapered Slacks',
    price: 46000,
    fit: '테이퍼드',
    material: '폴리에스터 70 · 레이온 30',
    short: '테이퍼드 슬랙스',
    kind: 'slacks',
    colors: [
      { name: '차콜', hex: '#414140' },
      { name: '베이지', hex: '#c6b49b' }
    ],
    worn: { kind: 'pants', length: 'ankle', fit: 'tapered' },
    moods: { office: 3, date: 3, cafe: 1, daily: 1 },
    styles: { minimal: 3, casual: 1, cozy: 2 },
    proportion: '허리에서 발목으로 좁아지는 핏이라 다리 라인이 길고 단정하게 정리돼요.',
    tip: '구두 대신 로퍼를 신으면 무게가 덜해 보여요.'
  },
  {
    id: 'bottom-skirt',
    cat: 'bottom',
    name: '플리츠 미디 스커트',
    en: 'Pleated Midi Skirt',
    price: 39000,
    fit: 'A라인 · 미디',
    material: '폴리에스터 100',
    short: '플리츠 스커트',
    kind: 'skirt',
    colors: [
      { name: '네이비', hex: '#38425a' },
      { name: '카멜', hex: '#bd9468' }
    ],
    worn: { kind: 'skirt', length: 'midi' },
    femaleOnly: true,
    moods: { office: 2, date: 3, cafe: 3, daily: 1 },
    styles: { minimal: 2, casual: 1, cozy: 2 },
    proportion: '허리에서 부드럽게 퍼지는 A라인이라 걸을 때마다 주름이 흔들려 분위기가 살아나요.',
    tip: '상의는 몸에 붙는 쪽으로 골라야 전체가 부해 보이지 않아요.'
  },
  {
    id: 'bottom-shorts',
    cat: 'bottom',
    name: '코튼 와이드 쇼츠',
    en: 'Cotton Wide Shorts',
    price: 19900,
    fit: '와이드 · 무릎 위',
    material: '코튼 100',
    short: '와이드 쇼츠',
    kind: 'shorts',
    colors: [
      { name: '샌드', hex: '#cabb9f' },
      { name: '블랙', hex: '#333232' }
    ],
    worn: { kind: 'shorts', length: 'aboveKnee' },
    moods: { office: 0, date: 1, cafe: 3, daily: 3 },
    styles: { minimal: 1, casual: 3, cozy: 0 },
    proportion: '무릎 위에서 넓게 떨어져 다리가 가늘어 보이고, 편하게 움직일 수 있어요.',
    tip: '신발은 발목이 드러나는 낮은 것을 고르면 키가 커 보여요.'
  },

  /* ---------------- 신발 4종 ---------------- */
  {
    id: 'shoes-sneaker',
    cat: 'shoes',
    name: '레더 미니멀 스니커즈',
    en: 'Leather Minimal Sneakers',
    price: 25900,
    fit: '스탠다드',
    material: '합성가죽 · 러버솔',
    short: '미니멀 스니커즈',
    kind: 'sneaker',
    colors: [
      { name: '화이트', hex: '#eeeae2' },
      { name: '블랙', hex: '#2b2b2c' }
    ],
    worn: { kind: 'sneaker' },
    moods: { office: 1, date: 1, cafe: 3, daily: 3 },
    styles: { minimal: 2, casual: 3, cozy: 1 },
    proportion: '낮고 둥근 코라 발이 작고 가볍게 보이고, 어떤 하의와도 부딪히지 않아요.',
    tip: '가장 무난한 선택이 필요할 때 이 신발을 고르면 실패가 적어요.'
  },
  {
    id: 'shoes-loafer',
    cat: 'shoes',
    name: '클래식 페니 로퍼',
    en: 'Classic Penny Loafers',
    price: 54000,
    fit: '정사이즈',
    material: '소가죽 · 가죽솔',
    short: '페니 로퍼',
    kind: 'loafer',
    colors: [
      { name: '브라운', hex: '#6a4a35' },
      { name: '블랙', hex: '#2a2a2a' }
    ],
    worn: { kind: 'loafer' },
    moods: { office: 3, date: 3, cafe: 2, daily: 1 },
    styles: { minimal: 3, casual: 1, cozy: 3 },
    proportion: '발등을 낮게 감싸는 로퍼라 발끝이 길고 다리 라인이 단정해 보여요.',
    tip: '슬랙스 기장은 발목이 보이도록 해야 로퍼가 잘 어울려요.'
  },
  {
    id: 'shoes-boots',
    cat: 'shoes',
    name: '첼시 앵클 부츠',
    en: 'Chelsea Ankle Boots',
    price: 79000,
    fit: '정사이즈',
    material: '소가죽 · 고무솔',
    short: '앵클 부츠',
    kind: 'boots',
    colors: [
      { name: '블랙', hex: '#2d2b29' },
      { name: '브라운', hex: '#5d4130' }
    ],
    worn: { kind: 'boots' },
    moods: { office: 2, date: 3, cafe: 2, daily: 1 },
    styles: { minimal: 2, casual: 1, cozy: 3 },
    proportion: '발목을 감싸는 기장이라 다리 라인이 끊기지 않고, 무게감이 있어 전체가 안정돼 보여요.',
    tip: '코트나 스커트와 함께 신으면 겨울 분위기가 완성돼요.'
  },
  {
    id: 'shoes-running',
    cat: 'shoes',
    name: '청키 러닝 스니커즈',
    en: 'Chunky Running Sneakers',
    price: 39000,
    fit: '스탠다드',
    material: '메쉬 · 폼솔',
    short: '러닝 스니커즈',
    kind: 'running',
    colors: [
      { name: '그레이', hex: '#b9b6b1' },
      { name: '네이비', hex: '#3c4a5e' }
    ],
    worn: { kind: 'running' },
    moods: { office: 1, date: 1, cafe: 3, daily: 3 },
    styles: { minimal: 1, casual: 3, cozy: 0 },
    proportion: '도톰한 폼솔이 발목을 들어 올려 다리가 길어 보이고, 캐주얼한 코디에 힘을 줘요.',
    tip: '와이드 하의와 함께 신으면 실루엣이 가장 자연스러워요.'
  },

  /* ---------------- 가방·포인트 3종 ---------------- */
  {
    id: 'point-tote',
    cat: 'point',
    name: '캔버스 데일리 토트백',
    en: 'Canvas Daily Tote',
    price: 12900,
    fit: '와이드 · 숄더',
    material: '코튼 캔버스',
    short: '캔버스 토트',
    kind: 'tote',
    colors: [
      { name: '에크루', hex: '#e2d7c2' },
      { name: '차콜', hex: '#46443f' }
    ],
    worn: { kind: 'tote' },
    moods: { office: 2, date: 1, cafe: 3, daily: 3 },
    styles: { minimal: 3, casual: 3, cozy: 1 },
    proportion: '큰 사각형 몸체가 코디에 여유를 더하고, 어깨에 걸면 상체가 편해 보여요.',
    tip: '노트북이나 아기 물건까지 들어가 넉넉해요.'
  },
  {
    id: 'point-crossbody',
    cat: 'point',
    name: '미니 레더 크로스백',
    en: 'Mini Leather Crossbody',
    price: 29000,
    fit: '미니 · 크로스',
    material: '소가죽',
    short: '크로스백',
    kind: 'crossbody',
    colors: [
      { name: '탄', hex: '#8b5e42' },
      { name: '블랙', hex: '#2b2a28' }
    ],
    worn: { kind: 'crossbody' },
    moods: { office: 2, date: 3, cafe: 2, daily: 2 },
    styles: { minimal: 3, casual: 1, cozy: 1 },
    proportion: '허리선에 걸리는 작은 크기라 상체가 길어 보이고, 스트랩이 세로선을 만들어 줘요.',
    tip: '스트랩을 짧게 조절하면 허리가 높아 보여요.'
  },
  {
    id: 'point-scarf',
    cat: 'point',
    name: '니트 머플러',
    en: 'Knit Muffler',
    price: 23000,
    fit: '롱 · 도톰',
    material: '울 30 · 아크릴 70',
    short: '니트 머플러',
    kind: 'scarf',
    colors: [
      { name: '오트밀', hex: '#d6c6ae' },
      { name: '버건디', hex: '#6d3a3f' }
    ],
    worn: { kind: 'scarf' },
    moods: { office: 1, date: 2, cafe: 1, daily: 1 },
    styles: { minimal: 2, casual: 1, cozy: 3 },
    proportion: '목을 한 번 감아 올리면 얼굴이 작아 보이고, 어두운 아우터에 밝은 색을 얹으면 분위기가 살아요.',
    tip: '한 번만 감고 양 끝을 앞으로 떨어뜨리면 답답하지 않아요.'
  }
];

/* 코디봇이 쓰는 상황 · 취향 · 예산 선택지 */
window.FITROOM_OPTIONS = {
  situations: [
    { key: 'office', label: '출근 · 미팅', desc: '단정한 인상이 필요한 날', line: '출근·미팅에서는 어깨선과 색 대비가 또렷한 쪽이 인상이 좋아요.' },
    { key: 'date', label: '데이트 · 모임', desc: '가까이서 보여지는 자리', line: '데이트와 모임에서는 소재의 결이 살아 있는 아이템이 가까이서 좋아 보여요.' },
    { key: 'cafe', label: '주말 카페', desc: '가볍게 나들이하는 날', line: '주말 카페에서는 힘을 뺀 핏이 사진에도 자연스럽게 나와요.' },
    { key: 'daily', label: '편안한 일상', desc: '오래 걸어도 편한 날', line: '오래 움직이는 날엔 신발과 하의의 편안함이 전체 만족도를 좌우해요.' }
  ],
  styles: [
    { key: 'minimal', label: '미니멀 · 깔끔', desc: '장식보다 선과 색', line: '장식이 적은 아이템끼리 묶어 색은 {colors} 세 가지로 정리했어요.' },
    { key: 'casual', label: '캐주얼 · 편안', desc: '힘 빼고 편하게', line: '핏을 한 사이즈 여유 있게 잡아 움직임이 편하고, 색은 {colors}로 맞췄어요.' },
    { key: 'cozy', label: '포근 · 클래식', desc: '도톰하고 따뜻하게', line: '도톰한 소재를 겹쳐 포근하게 입히고, 색은 {colors}로 따뜻한 톤을 살렸어요.' }
  ],
  budgets: [
    { key: 'b100', label: '10만 원 이하', max: 100000, line: '10만 원 안에서 네 가지를 모두 갖춘 조합이에요.' },
    { key: 'b150', label: '15만 원 이하', max: 150000, line: '15만 원 안에서 소재를 한 단계 올린 조합이에요.' },
    { key: 'any', label: '상관없음', max: Infinity, line: '예산 제한 없이 가장 잘 어울리는 조합으로 골랐어요.' }
  ]
};
