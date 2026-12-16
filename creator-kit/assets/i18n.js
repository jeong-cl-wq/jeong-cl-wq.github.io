/* CreatorKit — UI strings (KO/EN) + A-to-Z starter bot knowledge packs */
(function () {
  'use strict';

  var STR = {
    ko: {
      metaTitle: "CreatorKit — 무료 유튜브 제목·썸네일·대본·A-to-Z 도구",
      "nav.prompt": "대본 프롬프트", "nav.thumb": "썸네일·쇼츠", "nav.title": "제목 스캐너", "nav.bot": "A-to-Z 봇", "nav.pro": "Pro 팩",

      "hero.eyebrow": "FREE CREATOR TOOLS · NO SIGN-UP",
      "hero.h1": "업로드 전 30초,<br><span>제목 · 썸네일 · 대본</span>을 점검하세요.",
      "hero.lead": "유튜브를 시작하는 한국·글로벌 크리에이터를 위한 무료 웹툴 4종. 아무것도 모르는 분도 질문 5개로 채널 컨셉과 첫 영상 3편을 받는 A-to-Z 스타터 봇부터, 제목·썸네일·대본 도구까지. 가입도, 서버 전송도 없습니다.",
      "hero.cta1": "A-to-Z 스타터 봇 시작하기", "hero.cta2": "Pro 팩 미리보기 · ₩9,900 / $9.99", "hero.cta3": "무료 도구 4종 보기",
      "hero.s1": "무료 도구", "hero.s2": "서버 전송 · 가입 없음", "hero.s3": "한·영 동시 지원", "hero.s4": "브라우저에서 동작",

      "pb.h2": "만능 떡상 대본 프롬프트 빌더",
      "pb.p": "채널 주제·타깃·길이·훅 스타일을 고르면, ChatGPT·Claude·Gemini 등 어떤 AI에 붙여 넣어도 바로 롱폼·숏폼 대본이 나오는 완성형 프롬프트를 만듭니다. 생성 후 자유롭게 수정하고 복사하세요.",
      "pb.pill": "100% 브라우저 · 무료", "pb.inTitle": "영상 조건 고르기",
      "pb.topic": "채널 주제", "pb.topicPh": "예: 30대 직장인 재테크",
      "pb.audience": "타깃 시청자", "pb.audiencePh": "예: 월급은 벌지만 모으는 법을 모르는 사회초년생",
      "pb.format": "영상 길이", "pb.fmtShorts": "숏폼 · 쇼츠 45~60초", "pb.fmtLong": "롱폼 · 5~10분", "pb.fmtBoth": "둘 다 (숏폼 + 롱폼)",
      "pb.scriptLang": "대본 언어", "pb.slKo": "한국어 대본", "pb.slEn": "English script",
      "pb.hook": "훅 스타일 (첫 3초)",
      "pb.hkLoss": "손실회피", "pb.hkLossD": "지금 이대로면 잃는 것을 먼저 보여주기",
      "pb.hkNum": "숫자대비", "pb.hkNumD": "구체적 숫자로 규모와 격차를 강조",
      "pb.hkTwist": "반전", "pb.hkTwistD": "통념을 소개한 뒤 “근데 사실은…”",
      "pb.hkSecret": "비밀폭로", "pb.hkSecretD": "아무도 말해주지 않는 정보로 호기심 열기",
      "pb.tone": "말투", "pb.tnFriendly": "친근한 반말", "pb.tnPro": "신뢰감 있는 존댓말", "pb.tnFast": "빠른 템포 정보형", "pb.tnStory": "스토리텔링",
      "pb.cta": "영상 끝 CTA", "pb.ctaSub": "구독 유도", "pb.ctaSave": "저장(나중에 보기)", "pb.ctaComment": "댓글 참여", "pb.ctaLink": "프로필 링크 클릭", "pb.ctaNone": "없음 (여운형 마무리)",
      "pb.extra": "꼭 담을 내용 (선택)", "pb.extraPh": "예: 2027년 달라지는 연말정산",
      "pb.gen": "프롬프트 생성", "pb.reset": "초기화", "pb.hint": "생성된 프롬프트는 오른쪽에서 직접 고칠 수 있습니다.",
      "pb.note": "<b>떡상 = 클릭과 시청 지속.</b> 프롬프트에는 첫 3초 훅, 열린 고리, 패턴 인터럽트, 구체적 행동, CTA까지 요청하도록 설계되어 있습니다. 조회수를 보장하지는 않습니다.",
      "pb.outTitle": "완성형 프롬프트 (수정 가능)", "pb.copy": "원클릭 복사",
      "pb.defaultTopic": "30대 직장인 재테크", "pb.defaultAudience": "월급은 벌지만 모으는 법을 모르는 사회초년생",
      "pb.needInput": "채널 주제와 타깃 시청자를 먼저 입력해 주세요.",
      "pb.placeholder": "왼쪽에서 조건을 고르고 [프롬프트 생성]을 누르면 여기에 완성형 프롬프트가 나옵니다.",

      "th.h2": "썸네일 가독성 · 쇼츠 가림영역 · 피드 시뮬레이터",
      "th.p": "이미지 파일을 올리거나 유튜브 링크를 붙여 넣으면 모바일/PC 피드 미리보기와 쇼츠 하단·우측 가림영역을 실제 좌표로 보여주고, 밝기·대비·모바일 축소 시 시인성을 픽셀 단위로 측정합니다.",
      "th.pill": "이미지 서버 전송 없음", "th.url": "유튜브 영상 URL", "th.urlPh": "https://www.youtube.com/watch?v=… 또는 https://youtu.be/…",
      "th.load": "불러오기", "th.urlNote": "oEmbed로 제목·채널명을, i.ytimg.com에서 썸네일을 불러옵니다. 조회수는 공개 경로로 제공되지 않아 표시하지 않습니다.",
      "th.file": "이미지 파일", "th.pick": "파일 선택", "th.dropText": "여기로 이미지를 끌어다 놓아도 됩니다 (JPG·PNG·WebP)", "th.demo": "데모 이미지",
      "th.statusIdle": "아직 이미지가 없습니다. 파일 선택 · URL · 데모 이미지 중 하나로 시작하세요.",
      "th.analysis": "가독성 분석", "th.empty": "이미지를 불러오면 여기에 점수와 측정값이 표시됩니다.",
      "th.disc": "점수는 픽셀 밝기·대비·채도·엣지 밀도 기반의 가독성 휴리스틱입니다. 클릭률(CTR)이나 조회수를 예측하지 않습니다.",
      "th.mobile": "모바일", "th.pc": "PC 홈", "th.dark": "다크", "th.light": "라이트", "th.zones": "쇼츠 가림영역 표시",
      "th.sampleTitle": "내 영상 제목이 여기에 두 줄까지 표시됩니다", "th.sampleChannel": "내 채널", "th.sampleViews": "조회수 1.2만회 · 3시간 전",
      "th.otherTitle": "다른 추천 영상", "th.otherChannel": "다른 채널",
      "th.zoneRight": "우측 UI 가림", "th.zoneBottom": "하단 가림 — 제목·채널·설명",
      "th.sound": "♫ 원본 오디오 · Shorts",
      "th.shortsNote": "쇼츠는 세로 9:16 중앙 크롭으로 표시됩니다. 핵심 텍스트·얼굴은 하단 19%·우측 15%를 피하세요.",
      "th.simNote": "모바일 피드는 실제 앱과 비슷한 비율의 시뮬레이션이며, 기기·버전에 따라 여백이 조금 다를 수 있습니다.",
      "th.demoTitle": "월급날 딱 1가지만 바꾸면 통장이 +100만원",
      "th.statusLoading": "썸네일을 불러오는 중…",
      "th.statusLoadedFile": "{name} · {w}×{h}px 분석 완료",
      "th.statusLoadedUrl": "유튜브 썸네일 {w}×{h}px 분석 완료",
      "th.errUrl": "유튜브 영상 URL을 인식하지 못했어요. watch?v= · youtu.be · shorts 링크를 붙여 넣어 보세요.",
      "th.errImg": "썸네일 이미지를 불러오지 못했어요. 다른 영상으로 시도해 보세요.",
      "th.errFile": "이미지 파일이 아니에요. JPG·PNG·WebP 파일을 선택해 주세요.",
      "th.errCors": "이 이미지는 보안(CORS) 제한으로 픽셀 분석을 할 수 없어 미리보기만 표시합니다.",
      "th.gradeA": "매우 강한 썸네일", "th.gradeB": "양호한 편", "th.gradeC": "보완 필요", "th.gradeD": "약한 편",
      "th.gradeSubA": "모바일 축소에서도 핵심이 살아 있습니다.", "th.gradeSubB": "한두 가지만 다듬으면 충분합니다.",
      "th.gradeSubC": "대비·피사체 집중을 먼저 손보세요.", "th.gradeSubD": "밝기·대비·복잡도를 크게 바꿔 보세요.",
      "th.mBrightness": "평균 밝기", "th.mContrast": "명암 대비", "th.mSaturation": "평균 채도", "th.mComplexity": "복잡도(엣지)", "th.mCenter": "중심 집중도", "th.mMobile": "모바일 시인성",
      "th.wTooDark": "너무 어두워요 — 모바일에서 뭉개질 수 있습니다. 피사체 밝기를 올려 보세요.",
      "th.wTooBright": "너무 밝아요 — 흰 배경·라이트 모드에서 묻힐 수 있습니다.",
      "th.wLowContrast": "명암 대비가 낮아요 — 피사체와 배경의 밝기 차이를 키워 보세요.",
      "th.wBusy": "요소가 너무 많아 복잡해요 — 텍스트·로고를 덜어내 보세요.",
      "th.wSimple": "요소가 너무 적어 밋밋할 수 있어요 — 핵심 피사체를 크게 넣어 보세요.",
      "th.wLowMobile": "모바일 축소 시 디테일이 사라져요 — 굵은 글씨·큰 피사체로 바꿔 보세요.",
      "th.wLowCenter": "시선이 중심에 모이지 않아요 — 주인공을 중앙·좌상단에 크게 배치해 보세요.",
      "th.wOk": "핵심 지표가 모두 양호한 편입니다.",
      "th.zoneHigh": "⚠ 가림영역에 디테일의 {p}%가 걸립니다 — 핵심 텍스트를 중앙·왼쪽 위로 옮기세요.",
      "th.zoneLow": "✓ 가림영역에 걸리는 디테일이 적습니다 ({p}%).",
      "th.palette": "주요 색상",

      "ts.h2": "제목 구조 스캐너",
      "ts.p": "한글·영문 제목을 넣으면 모바일에서 잘리는 지점(25~30자 / 50자)을 눈으로 보여주고, 숫자·대비·호기심·손실 같은 후킹 요소가 들어 있는지 규칙 기반으로 점검합니다.",
      "ts.pill": "규칙 기반 · CTR 예측 아님", "ts.label": "영상 제목", "ts.ph": "예: 월급 300만원인데 0원 모으는 사람이 놓치는 3가지",
      "ts.mark25": "25 안전", "ts.mark30": "30 모바일 잘림", "ts.hookType": "감지된 제목 유형",
      "ts.preview": "피드에서 보이는 모습", "ts.mobileFeed": "모바일 홈 피드", "ts.pcFeed": "PC 홈 피드 제목 (약 50자까지)",
      "ts.widthNote": "한글 1자 = 표시폭 1.0, 영문·숫자는 그보다 좁게 계산합니다. 모바일은 표시폭 25~30 초과부터 두 줄 잘림이 시작되고, 50을 넘으면 PC에서도 잘릴 수 있습니다.",
      "ts.demo": "예시 제목 넣기", "ts.clear": "지우기",
      "ts.checkTitle": "업로드 전 체크리스트 12", "ts.checkProg": "완료", "ts.checkReset": "체크 초기화",
      "ts.checkSave": "체크 상태는 이 브라우저(localStorage)에만 저장됩니다.",
      "ts.statusEmpty": "제목을 입력해 보세요", "ts.statusOk": "모바일에서 잘리지 않아요", "ts.statusWarn": "모바일 2줄 경계 — 기기에 따라 잘릴 수 있어요",
      "ts.statusBad": "모바일에서 잘립니다", "ts.statusBadPc": "모바일·PC에서도 잘릴 수 있어요",
      "ts.charUnit": "자", "ts.widthUnit": "표시폭", "ts.emptyPreview": "제목을 입력하면 여기에 표시됩니다",
      "ts.bNum": "숫자", "ts.bContrast": "대비·비교", "ts.bCuriosity": "호기심", "ts.bLoss": "손실·경고", "ts.bHowto": "방법·How-to",
      "ts.bQuestion": "질문", "ts.bList": "리스트", "ts.bResult": "결과 선공개", "ts.bEmoji": "이모지",
      "ts.tList": "리스트형", "ts.dList": "숫자 + 항목 나열로 기대치를 구체적으로 보여줍니다.",
      "ts.tLoss": "경고·손실형", "ts.dLoss": "잃거나 망치는 상황을 먼저 보여줘 클릭 동기를 만듭니다.",
      "ts.tContrast": "대비·비교형", "ts.dContrast": "A와 B의 차이를 강조해 호기심을 만듭니다.",
      "ts.tCuriosity": "호기심·비밀형", "ts.dCuriosity": "비밀·이유·정체 같은 단어로 정보 공백을 만듭니다.",
      "ts.tHowto": "How-to형", "ts.dHowto": "방법을 알려줘 검색·저장 수요에 강합니다.",
      "ts.tQuestion": "질문형", "ts.dQuestion": "질문으로 시청자의 상황을 직접 건드립니다.",
      "ts.tResult": "결과 선공개형", "ts.dResult": "결과·후기를 먼저 보여줘 궁금증을 만듭니다.",
      "ts.tGeneral": "일반 설명형", "ts.dGeneral": "구체적인 후킹 장치가 적어 썸네일 의존도가 높아질 수 있어요.",
      "ts.tipAddNum": "숫자(기간·금액·개수)를 넣으면 구체성이 올라갑니다.",
      "ts.tipAddHook": "호기심·손실·대비·질문 중 하나를 앞쪽에 배치해 보세요.",
      "ts.tipShorten": "표시폭 30을 넘어 모바일에서 잘립니다 — 핵심 단어만 남겨 30 안으로 줄여 보세요.",
      "ts.tipShortenPc": "표시폭 50을 넘어 PC에서도 잘릴 수 있습니다 — 제목을 두 문장으로 나누거나 줄이세요.",
      "ts.tipTooShort": "제목이 너무 짧아 검색 키워드가 부족할 수 있습니다.",
      "ts.tipCalm": "느낌표·이모지는 1~2개가 적당합니다. 과하면 피로해 보여요.",
      "ts.tipCaps": "대문자 남발은 가독성을 떨어뜨립니다 — 강조할 단어만 대문자로.",
      "ts.tipGood": "후킹 요소가 고루 들어갔습니다 — 썸네일 문구와 겹치는 단어만 덜어내 보세요.",
      "ts.demoTitle": "월급 300만원인데 0원 모으는 사람이 놓치는 3가지",
      "ts.checklist": [
        { "id": "c1", "t": "제목만 봐도 내용이 예상되는가", "d": "제목과 썸네일이 같은 말을 반복하면 클릭 이유가 사라집니다. 서로 다른 정보를 주세요." },
        { "id": "c2", "t": "누구를 위한 영상인지 드러나는가", "d": "타깃 시청자가 '이거 내 얘긴데'라고 느껴야 클릭합니다." },
        { "id": "c3", "t": "핵심 단어가 앞쪽(모바일 잘림 전)에 있는가", "d": "모바일에서 잘리는 부분에 핵심이 있으면 보이지 않습니다." },
        { "id": "c4", "t": "숫자·구체적 결과가 들어 있는가", "d": "기간·금액·개수 같은 숫자는 기대치를 구체적으로 만듭니다." },
        { "id": "c5", "t": "제목과 썸네일 문구가 똑같지 않은가", "d": "두 요소가 서로를 보완해야 클릭할 이유가 생깁니다." },
        { "id": "c6", "t": "썸네일 문구가 5단어 이내인가", "d": "모바일 축소에서도 읽히려면 짧고 굵어야 합니다." },
        { "id": "c7", "t": "모바일 168px 축소에서도 썸네일이 읽히는가", "d": "가독성 시뮬레이터로 모바일 카드 크기를 확인하세요." },
        { "id": "c8", "t": "우하단 재생시간 배지·쇼츠 UI 가림영역을 피했는가", "d": "쇼츠는 하단 19%·우측 15%가 UI에 가립니다." },
        { "id": "c9", "t": "얼굴·주제가 1초 안에 보이는가", "d": "첫 장면에서 무슨 영상인지 인식되어야 멈춥니다." },
        { "id": "c10", "t": "제목이 50자 이내(모바일 2줄)인가", "d": "50자를 넘으면 검색 결과에서도 잘립니다." },
        { "id": "c11", "t": "과장·낚시성 표현이 없는가", "d": "낚시는 클릭은 받아도 시청 지속을 깎아 알고리즘에 불리합니다." },
        { "id": "c12", "t": "설명 첫 2줄·고정댓글에 다음 행동이 있는가", "d": "구독·저장·다음 영상으로 이어지는 한 문장을 준비하세요." }
      ],

      "pro.h2": "무료로 점검했다면, 이제<br>진짜 숫자로 진단하세요.",
      "pro.p": "구독 없이 1회 결제. 내 유튜브 스튜디오 CSV의 실제 노출·CTR로 “썸네일 문제 vs 내용 문제”를 갈라내는 오프라인 진단기와, 롱폼·숏폼 대본·제목 100선, 첫 30일 캘린더·수익화 퍼널까지 한 번에 받습니다.",
      "pro.was": "정가 ₩19,900", "pro.price": "₩9,900", "pro.unit": "1회 결제 · 구독 없음 · 평생 소장",
      "pro.buyKr": "CTEE에서 구매 · ₩9,900", "pro.buyEn": "Gumroad · $9.99", "pro.lock": "Pro 포함",
      "pro.p1h": "유튜브 스튜디오 CSV 진짜 노출·CTR 정밀 진단기",
      "pro.p1p": "스튜디오에서 내려받은 CSV를 끌어다 놓으면, 실제 노출수·클릭률·평균 조회율로 영상을 4가지 유형으로 자동 분류하고 우선 고칠 영상을 뽑아 줍니다.",
      "pro.q1": "잘됨 · 확장", "pro.q1d": "CTR↑ 유지율↑", "pro.q2": "썸네일·제목 문제", "pro.q2d": "CTR↓ 유지율↑",
      "pro.q3": "내용·전개 문제", "pro.q3d": "CTR↑ 유지율↓", "pro.q4": "둘 다 약함", "pro.q4d": "CTR↓ 유지율↓",
      "pro.p1b1": "노출수·노출 클릭률·평균 시청 지속시간·평균 조회율을 자동 인식 (한국어·영어 스튜디오 CSV)",
      "pro.p1b2": "“썸네일 문제 vs 내용 문제” 자동 분류 + 우선순위 Top 5",
      "pro.p1b3": "내 CSV는 서버로 가지 않고 브라우저에서만 분석 — 오프라인 HTML로 영구 사용",
      "pro.p1b4": "진단 결과 CSV 저장 · 인쇄/PDF 리포트",
      "pro.p2h": "떡상(Outlier) 패턴 DB & 롱폼·숏폼 대본·제목 100선",
      "pro.p2p": "2026-12-16 공개 RSS로 직접 수집한 스냅샷(채널 30곳·영상 450개)으로 “채널 평균 대비 몇 배 터졌는지”를 역설계한 패턴과, 바로 써먹는 제목 50 + 대본 설계도 50.",
      "pro.p2b1": "공개 RSS 스냅샷(30채널·450영상·2026-12-16 수집): 영상별 아웃라이어 배수(조회수 ÷ 채널 중위)",
      "pro.p2b2": "롱폼 제목 25 + 쇼츠 제목 25 (한국어·영어, 구조 태그 포함)",
      "pro.p2b3": "롱폼 대본 설계도 25 + 숏폼 대본 25 (훅·전개·CTA·썸네일 아이디어)",
      "pro.p2b4": "노션에 바로 붙여넣는 마크다운 + 인쇄용 PDF",
      "pro.p3h": "첫 30일 풀 캘린더 + 0명 수익화 퍼널 설계표",
      "pro.p3p": "A-to-Z 봇 결과에 이어지는 실행 로드맵. 구독자 0명에서 시작해도 첫 영상 → 30일 업로드 → 첫 구독자·첫 수익화 접점까지 무엇을 며칠에 할지 표로 정리했습니다.",
      "pro.p3b1": "Day 1~30 일별 체크 캘린더 (채널 세팅·업로드·피드백 루프)",
      "pro.p3b2": "조회 → 클릭 → 시청 → 구독 → 신뢰 → 전환 6단계 수익화 퍼널 설계표",
      "pro.p3b3": "주간 KPI 표와 “0명일 때 할 수 있는 것 / 하지 말아야 할 것”",
      "pro.p3b4": "노션용 마크다운 + 인쇄용 PDF",
      "pro.t1": "1회 결제 · 구독 없음", "pro.t2": "유튜브 계정 연동 없음", "pro.t3": "실시간·비공개 데이터 약속 안 함", "pro.t4": "KR · EN 동시 제공",
      "pro.linkNote": "결제는 Gumroad에서 바로 가능합니다 · 국내 크티 등록 준비 중",

      "trust.t1b": "서버 전송 없음", "trust.t1p": "업로드한 이미지와 CSV는 브라우저 밖으로 나가지 않습니다. 가입·로그인·쿠키 추적도 없습니다.",
      "trust.t2b": "예측이 아니라 측정", "trust.t2p": "점수는 규칙과 픽셀 계산입니다. “CTR 예측”, “조회수 보장” 같은 말은 쓰지 않습니다. Pro 진단은 내 CSV의 실제 숫자만 사용합니다.",
      "trust.t3b": "유튜브 공식 아님", "trust.t3p": "YouTube와 제휴·후원 관계가 없습니다. 공개 썸네일(oEmbed·i.ytimg.com)과 사용자가 내려받은 CSV만 사용합니다.",

      "foot.tag": "유튜버를 위한 무료 브라우저 툴",
      "foot.disc": "YouTube는 Google LLC의 상표입니다. 이 도구는 YouTube와 제휴하거나 YouTube의 승인을 받은 것이 아닙니다. 표시되는 점수·진단은 참고용 가이드이며 조회수나 수익을 보장하지 않습니다. © 2026 CreatorKit",

      "toast.copied": "프롬프트를 복사했어요", "toast.copiedPlan": "기획안을 복사했어요", "toast.reset": "초기화했어요",
      "toast.copyFail": "복사에 실패했어요 — 직접 선택해서 복사해 주세요", "toast.buySoon": "결제 링크는 상품 등록 후 연결됩니다. 곧 열려요!",
      "toast.botReset": "처음부터 다시 시작할게요",

      "bot.h2": "아무것도 모르는 사람을 위한<br>유튜브 A-to-Z 스타터 봇",
      "bot.p": "질문 5개에 고르기만 하면, 내 상황에 맞는 채널 컨셉 3가지 · 첫 영상 3편 기획안 · 채널 개설부터 전화 인증·첫 업로드까지 A-to-Z 체크리스트를 만들어 줍니다. 정답은 없으니 지금 상태 그대로 골라도 됩니다.",
      "bot.pill": "무료 · 질문 5개 · 가입 없음",
      "bot.name": "CreatorKit 스타터 봇", "bot.role": "질문 5개로 채널 시작 플랜을 만들어 드려요",
      "bot.back": "← 이전 질문", "bot.restart": "↺ 처음부터 다시",
      "bot.freeTag": "FREE · 무료로 받는 것", "bot.getH": "답변을 마치면 이렇게 나와요",
      "bot.get1b": "맞춤 채널 컨셉 3가지", "bot.get1s": "얼굴·목소리 공개 여부와 관심 분야에 맞춘 포지셔닝, 시그니처 시리즈, 수익화 각도",
      "bot.get2b": "첫 영상 3편 기획안", "bot.get2s": "제목 · 첫 3초 훅 · 3단 구성 · CTA까지 바로 촬영할 수 있는 초안",
      "bot.get3b": "채널 개설 · 전화 인증 · 업로드 A-to-Z", "bot.get3s": "Google 계정·2단계 인증, youtube.com/verify 전화 인증, 첫 업로드 설정 18단계 체크리스트",
      "bot.proTag": "PRO에서 이어지는 것",
      "bot.pro1": "첫 30일 풀 캘린더", "bot.pro2": "0명 수익화 퍼널 설계표", "bot.pro3": "스튜디오 CSV 정밀 진단기", "bot.pro4": "떡상 대본·제목 100선",
      "bot.user": "나", "bot.qNum": "질문 {i} / {n}",
      "bot.doneTitle": "맞춤 플랜이 준비됐어요!", "bot.doneSub": "아래에서 채널 컨셉 · 첫 영상 3편 · A-to-Z 체크리스트를 확인하세요.",
      "bot.doneMsg": "완료! 답변을 바탕으로 맞춤 플랜을 만들었어요. 아래로 내려서 확인하세요 ↓",
      "bot.welcome": "👋 안녕하세요! 유튜브를 처음 시작해도 괜찮아요. 질문 5개에 고르기만 하면 채널 컨셉 3가지, 첫 영상 3편, A-to-Z 체크리스트를 만들어 드릴게요.",
      "bot.sumLabel": "내 답변",
      "bot.res1h": "① 맞춤 채널 컨셉 3가지", "bot.res1s": "가장 잘 맞는 컨셉을 첫 번째에 두었어요. 하나만 골라도 되고, 섞어도 됩니다.",
      "bot.best": "가장 잘 맞아요",
      "bot.cPos": "한 줄 포지셔닝", "bot.cFmt": "추천 형식", "bot.cWhy": "왜 맞나요", "bot.cSeries": "시그니처 시리즈", "bot.cMoney": "수익화 각도",
      "bot.res2h": "② 첫 영상 3편 기획안", "bot.res2s": "1편은 채널의 대표작, 2편은 핵심 정보, 3편은 꿀팁으로 구성했습니다.",
      "bot.ep": "EP", "bot.epFmtShorts": "숏폼 45~60초", "bot.epFmtLong": "롱폼 5~8분",
      "bot.epHook": "첫 3초 훅", "bot.epCta": "마무리 CTA",
      "bot.epTipLowTime": "주당 시간이 적다면 이 영상은 3분 요약본으로 줄여 보세요.",
      "bot.epTipEditNone": "편집이 처음이면 컷 편집 + 자막만 넣는 버전으로 먼저 올려 보세요.",
      "bot.res3h": "③ 채널 개설 · 전화 인증 · 업로드 A-to-Z 체크리스트", "bot.res3s": "위에서부터 순서대로 체크하세요. 체크 상태는 이 브라우저에 저장됩니다.",
      "bot.a2zProgress": "완료 {done} / {total}",
      "bot.planCopy": "플랜 텍스트 복사", "bot.planRestart": "다시 진단하기",
      "bot.timeLabel": "주당 투입 시간", "bot.faceLabel": "얼굴·목소리", "bot.nicheLabel": "관심 분야", "bot.goalLabel": "수익 목표", "bot.editLabel": "편집 경험",
      "bot.proLockTag": "PRO · 잠금 해제", "bot.proLockH": "이 플랜의 다음 30일은 Pro에서 이어집니다",
      "bot.proLockP": "무료 플랜은 ‘무엇을 만들지’까지, Pro는 ‘30일 동안 무엇을 며칠에 할지’와 ‘돈이 되는 구조’까지 알려줍니다. 1회 결제, 구독 없습니다.",
      "bot.calW1": "Day 1–7 · 채널 세팅 + 첫 영상 공개", "bot.calW2": "Day 8–14 · 2~3편 업로드 + 제목·썸네일 교체 실험", "bot.calW3": "Day 15–21 · 잘 된 영상 복제 + 수익화 접점 설치", "bot.calW4": "Day 22–30 · 데이터 점검 + 다음 달 캘린더",
      "bot.calBlur1": "채널 세팅 · 첫 업로드 · 고정댓글 · 예약 발행 체크", "bot.calBlur2": "유지율 보고 두 번째 영상 주제 바꾸기", "bot.calBlur3": "무료 자료·제휴 링크·프로필 링크 연결", "bot.calBlur4": "주간 KPI 점검 · 잘된 패턴 다음 달에 반복",
      "bot.proLock1": "첫 30일 풀 캘린더 — Day 1~30 체크리스트", "bot.proLock2": "0명 수익화 퍼널 설계표 — 조회→구독→전환 6단계", "bot.proLock3": "유튜브 스튜디오 CSV 정밀 진단기 (오프라인 HTML)", "bot.proLock4": "떡상 대본·제목 100선 PDF + 노션용 마크다운",
      "bot.proPrice": "₩9,900 / $9.99 · 1회 결제 · 구독 없음",
      "bot.q1t": "얼굴과 목소리, 어디까지 공개할 수 있나요?", "bot.q1h": "부담 없는 쪽을 고르세요. 얼굴 공개가 무조건 유리한 건 아닙니다.",
      "bot.q2t": "일주일에 유튜브에 쓸 수 있는 시간은?", "bot.q2h": "촬영·편집·업로드를 모두 합친 시간이에요. 솔직하게 고르세요.",
      "bot.q3t": "가장 관심 있는 분야는 무엇인가요?", "bot.q3h": "좋아하는 것보다 ‘남에게 설명할 수 있는 것’이면 충분합니다.",
      "bot.q4t": "유튜브로 이루고 싶은 목표는?", "bot.q4h": "처음부터 수익만 생각하지 않아도 괜찮아요.",
      "bot.q5t": "영상 편집 경험은 어느 정도인가요?", "bot.q5h": "도구는 나중에 배우면 됩니다. 지금 수준에 맞춰 제안할게요.",
      "bot.q1o": [
        { "v": "face", "icon": "🙂", "label": "얼굴 + 목소리 모두 공개", "hint": "신뢰·공감에 강함 · 촬영 부담 있음" },
        { "v": "voice", "icon": "🎙", "label": "얼굴 없이 목소리만", "hint": "화면 녹화·손·자료 중심" },
        { "v": "faceless", "icon": "🎭", "label": "얼굴·목소리 모두 숨김", "hint": "자막·AI 음성·화면녹화 중심" },
        { "v": "unknown", "icon": "🤔", "label": "잘 모르겠어요", "hint": "무난한 추천으로 시작할게요" }
      ],
      "bot.q2o": [
        { "v": "lt2", "icon": "⏱", "label": "주 2시간 미만", "hint": "하루 20분 안팎, 틈틈이" },
        { "v": "h35", "icon": "📅", "label": "주 3~5시간", "hint": "퇴근 후·주말 반나절" },
        { "v": "h610", "icon": "🗓", "label": "주 6~10시간", "hint": "주 2~3회 업로드 가능" },
        { "v": "h10p", "icon": "🔥", "label": "주 10시간 이상", "hint": "본격적으로 달릴 수 있음" }
      ],
      "bot.q3o": [
        { "v": "money", "icon": "₩", "label": "돈·재테크", "hint": "월급 관리 · 가계부 · 절약 · 투자 기초" },
        { "v": "growth", "icon": "🌱", "label": "자기계발·생산성", "hint": "습관 · 공부법 · 집중력 · 목표" },
        { "v": "home", "icon": "🏠", "label": "육아·살림", "hint": "아기 · 집안일 · 정리 · 생활 팁" },
        { "v": "health", "icon": "💪", "label": "건강·다이어트", "hint": "식단 · 습관 · 걷기 · 체중 관리" },
        { "v": "tech", "icon": "🤖", "label": "테크·AI", "hint": "AI 도구 · 엑셀 · 업무 자동화" },
        { "v": "cooking", "icon": "🍳", "label": "요리·홈카페", "hint": "간단 레시피 · 카페 음료 · 밀프렙" },
        { "v": "career", "icon": "💼", "label": "직장·커리어", "hint": "이직 · 면접 · 보고 · 업무 스킬" },
        { "v": "life", "icon": "🧳", "label": "여행·일상", "hint": "근교 여행 · 주말 나들이 · 브이로그" }
      ],
      "bot.q4o": [
        { "v": "subs", "icon": "🌱", "label": "첫 100명 구독자", "hint": "수익화보다 채널 자리 잡기 먼저" },
        { "v": "side", "icon": "💰", "label": "월 30만원 부수입", "hint": "작은 제휴·템플릿부터" },
        { "v": "main", "icon": "🚀", "label": "월 100만원 이상", "hint": "시리즈 + 상품을 함께 설계" },
        { "v": "biz", "icon": "🏷", "label": "내 사업·브랜드 홍보", "hint": "조회수보다 문의·유입이 목표" }
      ],
      "bot.q5o": [
        { "v": "none", "icon": "🐣", "label": "처음이에요", "hint": "컷 편집·자막부터 시작" },
        { "v": "basic", "icon": "✂️", "label": "컷 편집 정도는 해봤어요", "hint": "CapCut·편집 앱 경험 있음" },
        { "v": "good", "icon": "🎬", "label": "자막·효과도 할 수 있어요", "hint": "프리미어·다빈치 등 가능" }
      ],
      "bot.timePlan": {
        "lt2": "주 2시간 미만 · 숏폼 2~3편/주, 롱폼은 격주 또는 3분 요약",
        "h35": "주 3~5시간 · 숏폼 2편 + 롱폼 1편(격주)",
        "h610": "주 6~10시간 · 숏폼 3편 + 롱폼 1편/주",
        "h10p": "주 10시간 이상 · 숏폼 4편 + 롱폼 1~2편/주"
      },
      "bot.timeNote": {
        "lt2": "시간이 적으니 촬영·편집이 짧은 숏폼부터. 한 편을 잘 만들어 다음 주에 변형해 재활용하세요.",
        "h35": "숏폼으로 유입을 만들고 격주 롱폼으로 신뢰를 쌓는 조합이 효율적입니다.",
        "h610": "매주 숏폼 3편과 롱폼 1편을 같은 주제로 엮으면 제작 시간을 아낄 수 있습니다.",
        "h10p": "업로드 양보다 ‘어떤 영상이 터졌는지’ 기록하는 시간을 꼭 확보하세요."
      },
      "bot.goalNote": {
        "subs": "첫 100명 구독자까지는 조회수보다 ‘정확한 타깃의 저장·구독’이 중요합니다. 한 영상의 훅에 집중하세요.",
        "side": "월 30만원 부수입은 조회수보다 ‘전환되는 소수의 영상’이 만듭니다. 제휴·템플릿 등 작은 상품 1개를 미리 정해 두세요.",
        "main": "월 100만원 이상은 반복 시리즈와 상품(디지털 굿즈·제휴)이 함께 가야 합니다. 30일 뒤 데이터로 방향을 정하세요.",
        "biz": "사업·브랜드 홍보는 조회수보다 ‘문의로 이어지는 영상’이 중요합니다. 프로필 링크와 고정댓글을 먼저 세팅하세요."
      },
      "bot.faceLabelShort": { "face": "얼굴+목소리", "voice": "목소리만", "faceless": "얼굴·목소리 숨김", "unknown": "미정" },
      "bot.a2z": [
        {
          "letter": "A", "title": "채널 개설 (Channel setup)",
          "items": [
            { "id": "a1", "t": "유튜브 전용 Google 계정 만들기", "d": "개인 계정과 섞지 말고 채널 전용 Google 계정을 만드세요. 나중에 채널을 넘기거나 브랜드 계정으로 바꾸기 쉬워집니다." },
            { "id": "a2", "t": "채널 이름·핸들 정하기", "d": "관심 분야 단어가 들어가면 검색에 유리합니다. 유튜브 앱 → 프로필 → 채널 만들기 → 이름 입력 후 핸들(@…)을 정하세요." },
            { "id": "a3", "t": "프로필 사진·배너 넣기", "d": "프로필 사진은 정사각형, 배너는 2048×1152px 권장. 배너의 중요한 글자는 가운데 안전영역 안에 두세요." },
            { "id": "a4", "t": "채널 설명 첫 2줄 쓰기", "d": "‘누구에게 무엇을 주는 채널인지’ + 핵심 키워드 1~2개를 첫 2줄에 넣으세요. 설명은 채널 정보 → 맞춤설정에서 바꿉니다." },
            { "id": "a5", "t": "채널 기본 설정 확인", "d": "YouTube Studio → 설정 → 채널에서 국가·언어·채널 키워드를 설정하세요. 국가를 바꾸면 일부 기능(멤버십 등)이 제한될 수 있습니다." },
            { "id": "a6", "t": "첫 재생목록(시리즈) 이름 정하기", "d": "‘시리즈 이름’을 하나 만들고 앞으로 올리는 영상을 모두 넣으세요. 다음 영상으로 이어지는 동선이 생깁니다." }
          ]
        },
        {
          "letter": "B", "title": "전화 인증·계정 보안 (Phone verification)",
          "items": [
            { "id": "b1", "t": "Google 계정 2단계 인증 켜기", "d": "내 채널을 지키는 첫 단계입니다. myaccount.google.com/security → 2단계 인증에서 휴대폰 또는 인증 앱을 등록하세요." },
            { "id": "b2", "t": "YouTube 고급 기능 전화 인증하기", "d": "youtube.com/verify 접속 → 국가(+82 등) 선택 → 휴대폰 번호 입력 → 문자·음성으로 받은 인증번호 입력. 15분 초과 영상·맞춤 썸네일·라이브 등이 열립니다." },
            { "id": "b3", "t": "인증 결과 확인하기", "d": "YouTube Studio → 설정 → 채널 → 기능 자격 요건에서 사용 가능한 기능을 확인하세요. 화면에 다른 인증 방법이 안내되면 그 방법을 따르세요." },
            { "id": "b4", "t": "알림·비즈니스 문의 이메일 넣기", "d": "Studio → 설정 → 업로드 기본값·커뮤니티에서 비즈니스 문의 이메일을 설정하고, 새 댓글 알림을 켜 두세요." }
          ]
        },
        {
          "letter": "C", "title": "첫 업로드 (First upload)",
          "items": [
            { "id": "c1", "t": "영상 규격 맞추기", "d": "가로 영상은 1920×1080(1080p), 쇼츠는 세로 1080×1920(9:16) · 60초 이내를 권장합니다. 휴대폰 촬영이면 가로/세로 방향만 통일하세요." },
            { "id": "c2", "t": "제목 넣고 스캐너로 점검하기", "d": "핵심 단어를 앞쪽에, 30자 안팎으로. 이 페이지의 ‘제목 구조 스캐너’에 넣어 모바일 잘림을 확인하세요." },
            { "id": "c3", "t": "썸네일 올리기", "d": "맞춤 썸네일은 1280×720px(JPG·PNG, 2MB 이하). 쇼츠는 세로 9:16 커버가 따로 표시됩니다. ‘썸네일 시뮬레이터’로 모바일 가독성을 먼저 확인하세요." },
            { "id": "c4", "t": "설명란 첫 2줄 + 타임스탬프", "d": "첫 2줄에 영상 요약과 검색 키워드를 넣고, 롱폼은 챕터(00:00 형식)를 넣어 시청자가 원하는 부분으로 바로 가게 하세요." },
            { "id": "c5", "t": "태그·언어 설정", "d": "태그는 3~5개면 충분합니다. Studio의 ‘언어’에서 영상 언어를 한국어/영어로 맞추세요." },
            { "id": "c6", "t": "재생목록에 추가하기", "d": "만들어 둔 시리즈 재생목록에 영상을 넣어, 다음 영상으로 이어지는 시청 흐름을 만드세요." },
            { "id": "c7", "t": "시청자 설정·댓글 관리", "d": "Studio에서 ‘아동용 아님/아동용’을 콘텐츠에 맞게 선택하고, 댓글 금지어를 3~5개 등록하세요." },
            { "id": "c8", "t": "공개 전 최종 확인 + 고정댓글 예약", "d": "첫 3초 훅 · 자막 가독성 · 쇼츠 가림영역을 확인하고, 고정댓글(다음 영상 링크·질문)을 미리 써 두세요. 첫 공개는 ‘공개’ 또는 ‘예약’으로." }
          ]
        }
      ],

      "meta.botNoNiche": "관심 분야를 먼저 선택해 주세요."
    },

    en: {
      metaTitle: "CreatorKit — Free YouTube title, thumbnail, script & A-to-Z tools",
      "nav.prompt": "Script prompt", "nav.thumb": "Thumbnail · Shorts", "nav.title": "Title scanner", "nav.bot": "A-to-Z Bot", "nav.pro": "Pro pack",

      "hero.eyebrow": "FREE CREATOR TOOLS · NO SIGN-UP",
      "hero.h1": "30 seconds before you upload —<br>check your <span>title, thumbnail & script</span>.",
      "hero.lead": "Four free web tools for Korean and global creators. Start with the A-to-Z Starter Bot that turns 5 questions into channel concepts and your first 3 videos, then sharpen titles, thumbnails and scripts. No sign-up, no server uploads — everything runs in your browser.",
      "hero.cta1": "Start the A-to-Z Starter Bot", "hero.cta2": "Preview the Pro pack · ₩9,900 / $9.99", "hero.cta3": "See all 4 free tools",
      "hero.s1": "free tools", "hero.s2": "no uploads · no sign-up", "hero.s3": "Korean & English", "hero.s4": "runs in your browser",

      "pb.h2": "All-purpose Viral Script Prompt Builder",
      "pb.p": "Pick your niche, target viewer, video length and hook style, and get a complete prompt you can paste into ChatGPT, Claude, Gemini or any AI to get a ready-to-shoot long-form or Shorts script. Edit the prompt freely and copy it in one click.",
      "pb.pill": "100% browser · free", "pb.inTitle": "Choose your video conditions",
      "pb.topic": "Channel topic", "pb.topicPh": "e.g. Personal finance for office workers",
      "pb.audience": "Target viewer", "pb.audiencePh": "e.g. Young professionals who earn a salary but never save",
      "pb.format": "Video length", "pb.fmtShorts": "Shorts · 45–60 sec", "pb.fmtLong": "Long-form · 5–10 min", "pb.fmtBoth": "Both (Shorts + long-form)",
      "pb.scriptLang": "Script language", "pb.slKo": "Korean script", "pb.slEn": "English script",
      "pb.hook": "Hook style (first 3 seconds)",
      "pb.hkLoss": "Loss aversion", "pb.hkLossD": "Show what they lose by staying as they are",
      "pb.hkNum": "Number contrast", "pb.hkNumD": "Use concrete numbers to show scale and gaps",
      "pb.hkTwist": "Twist", "pb.hkTwistD": "State the common belief, then “but actually…”",
      "pb.hkSecret": "Secret reveal", "pb.hkSecretD": "Open curiosity with what nobody tells you",
      "pb.tone": "Tone", "pb.tnFriendly": "Friendly & casual", "pb.tnPro": "Trustworthy & professional", "pb.tnFast": "Fast-paced info", "pb.tnStory": "Storytelling",
      "pb.cta": "End CTA", "pb.ctaSub": "Subscribe", "pb.ctaSave": "Save for later", "pb.ctaComment": "Comment prompt", "pb.ctaLink": "Profile link click", "pb.ctaNone": "None (quiet ending)",
      "pb.extra": "Must include (optional)", "pb.extraPh": "e.g. 2027 tax changes to cover",
      "pb.gen": "Generate prompt", "pb.reset": "Reset", "pb.hint": "You can edit the generated prompt directly on the right.",
      "pb.note": "<b>Viral = clicks + watch time.</b> The prompt asks for a 3-second hook, open loops, pattern interrupts, concrete actions and a CTA. It does not guarantee views.",
      "pb.outTitle": "Ready-to-use prompt (editable)", "pb.copy": "Copy",
      "pb.defaultTopic": "Personal finance for office workers", "pb.defaultAudience": "Young professionals who earn a salary but never manage to save",
      "pb.needInput": "Please enter a channel topic and target viewer first.",
      "pb.placeholder": "Pick your conditions on the left and press [Generate prompt] to see your prompt here.",

      "th.h2": "Thumbnail readability · Shorts overlay · Feed simulator",
      "th.p": "Upload an image or paste a YouTube link to see mobile/PC feed previews, the exact Shorts bottom/right overlay zones, and pixel-level brightness, contrast and mobile legibility measurements.",
      "th.pill": "images never leave your browser", "th.url": "YouTube video URL", "th.urlPh": "https://www.youtube.com/watch?v=… or https://youtu.be/…",
      "th.load": "Load", "th.urlNote": "We use oEmbed for the title/channel and i.ytimg.com for the thumbnail. View counts aren't available from public endpoints, so we don't show them.",
      "th.file": "Image file", "th.pick": "Choose file", "th.dropText": "Or drag & drop an image here (JPG · PNG · WebP)", "th.demo": "Demo image",
      "th.statusIdle": "No image yet. Start with a file, a URL, or the demo image.",
      "th.analysis": "Readability analysis", "th.empty": "Load an image to see the score and measurements here.",
      "th.disc": "The score is a legibility heuristic based on brightness, contrast, saturation and edge density. It does not predict CTR or views.",
      "th.mobile": "Mobile", "th.pc": "PC home", "th.dark": "Dark", "th.light": "Light", "th.zones": "Show Shorts UI zones",
      "th.sampleTitle": "Your video title will appear here on up to two lines", "th.sampleChannel": "Your channel", "th.sampleViews": "12K views · 3 hours ago",
      "th.otherTitle": "Another recommended video", "th.otherChannel": "Another channel",
      "th.zoneRight": "Right UI covers this", "th.zoneBottom": "Bottom UI — title, channel, caption",
      "th.sound": "♫ Original audio · Shorts",
      "th.shortsNote": "Shorts are shown as a center 9:16 crop. Keep key text and faces out of the bottom 19% and right 15%.",
      "th.simNote": "The mobile feed is a proportion-matched simulation; spacing can vary slightly by device and app version.",
      "th.demoTitle": "Change one thing on payday → +$1,000 in your account",
      "th.statusLoading": "Loading thumbnail…",
      "th.statusLoadedFile": "{name} · {w}×{h}px analyzed",
      "th.statusLoadedUrl": "YouTube thumbnail {w}×{h}px analyzed",
      "th.errUrl": "Couldn't recognize that YouTube URL. Try a watch?v=, youtu.be or /shorts/ link.",
      "th.errImg": "Couldn't load the thumbnail image. Try another video.",
      "th.errFile": "That's not an image file. Choose a JPG, PNG or WebP file.",
      "th.errCors": "This image blocks pixel analysis (CORS), so only the preview is shown.",
      "th.gradeA": "Very strong thumbnail", "th.gradeB": "Good as it is", "th.gradeC": "Needs work", "th.gradeD": "Weak",
      "th.gradeSubA": "The core still reads at mobile size.", "th.gradeSubB": "One or two tweaks and it's ready.",
      "th.gradeSubC": "Fix contrast and subject focus first.", "th.gradeSubD": "Rework brightness, contrast and clutter.",
      "th.mBrightness": "Mean brightness", "th.mContrast": "Contrast (RMS)", "th.mSaturation": "Mean saturation", "th.mComplexity": "Complexity (edges)", "th.mCenter": "Center focus", "th.mMobile": "Mobile legibility",
      "th.wTooDark": "Too dark — detail can smear on mobile. Brighten the subject.",
      "th.wTooBright": "Too bright — it can wash out on white backgrounds and light mode.",
      "th.wLowContrast": "Low contrast — increase the brightness gap between subject and background.",
      "th.wBusy": "Too busy — remove text or logos.",
      "th.wSimple": "A bit plain — make the main subject bigger.",
      "th.wLowMobile": "Detail disappears when shrunk on mobile — use bolder text and larger subjects.",
      "th.wLowCenter": "The eye isn't drawn to the center — place the hero large in the center/top-left.",
      "th.wOk": "All key metrics look healthy.",
      "th.zoneHigh": "⚠ {p}% of the detail falls in the covered zones — move key text to the center/top-left.",
      "th.zoneLow": "✓ Little detail falls in the covered zones ({p}%).",
      "th.palette": "Dominant colors",

      "ts.h2": "Title Structure Scanner",
      "ts.p": "Enter a Korean or English title to see exactly where it gets cut on mobile (25–30 / 50 display units) and a rules-based check for numbers, contrast, curiosity, loss and other hook devices.",
      "ts.pill": "rules-based · not a CTR prediction", "ts.label": "Video title", "ts.ph": "e.g. 3 things people earning $3,000 miss while saving $0",
      "ts.mark25": "25 safe", "ts.mark30": "30 mobile cut", "ts.hookType": "Detected title type",
      "ts.preview": "How it looks in the feed", "ts.mobileFeed": "Mobile home feed", "ts.pcFeed": "PC home feed title (up to ~50 units)",
      "ts.widthNote": "1 Korean character = 1.0 display unit; Latin letters and digits are narrower. Mobile titles start getting clipped around 25–30 units; past 50 they can clip on PC too.",
      "ts.demo": "Insert example title", "ts.clear": "Clear",
      "ts.checkTitle": "Pre-upload checklist (12)", "ts.checkProg": "Done", "ts.checkReset": "Reset checks",
      "ts.checkSave": "Checks are stored only in this browser (localStorage).",
      "ts.statusEmpty": "Type a title to begin", "ts.statusOk": "Fits on mobile without clipping", "ts.statusWarn": "Mobile 2-line edge — may clip on some devices",
      "ts.statusBad": "Clipped on mobile", "ts.statusBadPc": "May clip on both mobile and PC",
      "ts.charUnit": "chars", "ts.widthUnit": "width", "ts.emptyPreview": "Your title preview appears here",
      "ts.bNum": "Number", "ts.bContrast": "Contrast", "ts.bCuriosity": "Curiosity", "ts.bLoss": "Loss / warning", "ts.bHowto": "How-to",
      "ts.bQuestion": "Question", "ts.bList": "List", "ts.bResult": "Result first", "ts.bEmoji": "Emoji",
      "ts.tList": "List type", "ts.dList": "Numbers + items set a concrete expectation.",
      "ts.tLoss": "Warning / loss type", "ts.dLoss": "Shows what they lose or ruin to create a click reason.",
      "ts.tContrast": "Contrast / comparison type", "ts.dContrast": "Highlights the gap between A and B.",
      "ts.tCuriosity": "Curiosity / secret type", "ts.dCuriosity": "Words like secret, reason or identity open an information gap.",
      "ts.tHowto": "How-to type", "ts.dHowto": "Promises a method — strong for search and saves.",
      "ts.tQuestion": "Question type", "ts.dQuestion": "A question speaks directly to the viewer's situation.",
      "ts.tResult": "Result-first type", "ts.dResult": "Leads with an outcome or review to spark curiosity.",
      "ts.tGeneral": "Plain description", "ts.dGeneral": "Few concrete hook devices — it may rely too much on the thumbnail.",
      "ts.tipAddNum": "Add a number (time, money, count) for concreteness.",
      "ts.tipAddHook": "Put curiosity, loss, contrast or a question near the front.",
      "ts.tipShorten": "Past 30 display units, mobile will clip it — keep only the core words within 30.",
      "ts.tipShortenPc": "Past 50 display units it can clip on PC — shorten or split the idea.",
      "ts.tipTooShort": "Very short titles may lack search keywords.",
      "ts.tipCalm": "One or two exclamation marks or emoji is enough — more feels tiring.",
      "ts.tipCaps": "Too much ALL CAPS hurts readability — capitalize only the key word.",
      "ts.tipGood": "Hook devices are well balanced — just drop words that repeat the thumbnail text.",
      "ts.demoTitle": "3 things people earning $3,000 miss while saving $0",
      "ts.checklist": [
        { "id": "c1", "t": "Can you guess the content from the title alone?", "d": "If title and thumbnail say the same thing, there is no reason to click. Make them add different info." },
        { "id": "c2", "t": "Does it show who the video is for?", "d": "The target viewer must feel 'this is about me' to click." },
        { "id": "c3", "t": "Is the key word before the mobile cut-off?", "d": "If the core is in the clipped part on mobile, nobody sees it." },
        { "id": "c4", "t": "Does it contain a number or concrete outcome?", "d": "Numbers like time, money and counts make the promise specific." },
        { "id": "c5", "t": "Is the thumbnail text different from the title?", "d": "The two should complement each other to create a click reason." },
        { "id": "c6", "t": "Is the thumbnail text within 5 words?", "d": "It has to read at mobile size, so keep it short and bold." },
        { "id": "c7", "t": "Does the thumbnail read at 168px mobile size?", "d": "Check the mobile card in the readability simulator." },
        { "id": "c8", "t": "Did you avoid the duration badge and Shorts UI zones?", "d": "Shorts cover the bottom 19% and right 15% with UI." },
        { "id": "c9", "t": "Are the face or topic visible within 1 second?", "d": "Viewers must recognize the video in the first frame to stop." },
        { "id": "c10", "t": "Is the title within 50 chars (2 mobile lines)?", "d": "Past 50 it can clip in search results too." },
        { "id": "c11", "t": "Is it free of exaggerated clickbait?", "d": "Clickbait may win clicks but kills watch time, which hurts the algorithm." },
        { "id": "c12", "t": "Do the first 2 description lines / pinned comment give a next step?", "d": "Prepare one sentence leading to subscribe, save or the next video." }
      ],

      "pro.h2": "You checked it for free.<br>Now diagnose with real numbers.",
      "pro.p": "One-time payment, no subscription. Get an offline diagnostic that reads your YouTube Studio CSV to separate “thumbnail problem vs content problem”, 100 long-form & Shorts titles and scripts, plus a first-30-day calendar and monetization funnel.",
      "pro.was": "Regular $19.99", "pro.price": "$9.99", "pro.unit": "One-time · no subscription · yours forever",
      "pro.buyKr": "Buy on CTEE · ₩9,900", "pro.buyEn": "Gumroad · $9.99", "pro.lock": "In Pro",
      "pro.p1h": "YouTube Studio CSV impressions & CTR diagnostic",
      "pro.p1p": "Drop in a CSV exported from YouTube Studio and it auto-classifies each video into 4 types using real impressions, click-through rate and average view percentage — then picks the videos to fix first.",
      "pro.q1": "Strong · scale it", "pro.q1d": "CTR↑ retention↑", "pro.q2": "Thumbnail / title issue", "pro.q2d": "CTR↓ retention↑",
      "pro.q3": "Content / pacing issue", "pro.q3d": "CTR↑ retention↓", "pro.q4": "Both weak", "pro.q4d": "CTR↓ retention↓",
      "pro.p1b1": "Auto-detects impressions, CTR, average view duration and average percentage viewed (Korean & English Studio CSV)",
      "pro.p1b2": "“Thumbnail problem vs content problem” classification + top 5 priorities",
      "pro.p1b3": "Your CSV never leaves the browser — a single offline HTML you keep forever",
      "pro.p1b4": "Export results as CSV · print/PDF report",
      "pro.p2h": "Outlier pattern snapshot & 100 long-form/Shorts scripts and titles",
      "pro.p2p": "A public-RSS snapshot collected on 2026-12-16 (30 channels, 450 videos) reverse-engineering what made videos break out (views ÷ channel median), plus 50 titles and 50 script blueprints you can use today.",
      "pro.p2b1": "Public RSS snapshot (30 channels · 450 videos · collected 2026-12-16): outlier multiple per video (views ÷ channel median)",
      "pro.p2b2": "25 long-form titles + 25 Shorts titles (Korean & English, with structure tags)",
      "pro.p2b3": "25 long-form script blueprints + 25 Shorts scripts (hook, beats, CTA, thumbnail idea)",
      "pro.p2b4": "Notion-ready Markdown + print-ready PDF",
      "pro.p3h": "First 30-day full calendar + zero-subscriber monetization funnel",
      "pro.p3p": "The execution roadmap that continues from your A-to-Z bot result. From subscriber 0 to your first upload, 30 days of publishing, and your first monetization touchpoint — mapped day by day.",
      "pro.p3b1": "Day 1–30 daily check calendar (setup, publishing, feedback loop)",
      "pro.p3b2": "6-stage monetization funnel table: impression → click → watch → subscribe → trust → conversion",
      "pro.p3b3": "Weekly KPI table and “what to do / not do at 0 subscribers”",
      "pro.p3b4": "Notion Markdown + print-ready PDF",
      "pro.t1": "One-time · no subscription", "pro.t2": "No YouTube account access", "pro.t3": "No real-time or private-data promises", "pro.t4": "Korean & English included",
      "pro.linkNote": "Checkout is live on Gumroad · Korean CTEE listing coming soon",

      "trust.t1b": "Nothing is uploaded", "trust.t1p": "Images and CSVs you load never leave your browser. No sign-up, login or tracking cookies.",
      "trust.t2b": "Measurement, not prediction", "trust.t2p": "Scores are rules and pixel math. We never say “CTR prediction” or “guaranteed views”. The Pro diagnostic uses only the real numbers in your CSV.",
      "trust.t3b": "Not affiliated with YouTube", "trust.t3p": "No partnership or sponsorship with YouTube. We only use public thumbnails (oEmbed, i.ytimg.com) and a CSV you export yourself.",

      "foot.tag": "Free browser tools for YouTubers",
      "foot.disc": "YouTube is a trademark of Google LLC. This tool is not affiliated with or endorsed by YouTube. Scores and diagnostics are reference guides and do not guarantee views or revenue. © 2026 CreatorKit",

      "toast.copied": "Prompt copied", "toast.copiedPlan": "Plan copied", "toast.reset": "Reset done",
      "toast.copyFail": "Copy failed — please select and copy manually", "toast.buySoon": "Checkout links will be connected after listing. Coming soon!",
      "toast.botReset": "Starting over from the top",

      "bot.h2": "A YouTube A-to-Z Starter Bot<br>for absolute beginners",
      "bot.p": "Answer 5 quick questions and get 3 channel concepts tailored to your situation, a plan for your first 3 videos, and an A-to-Z checklist from channel setup and phone verification to your first upload. There are no wrong answers — go with where you are now.",
      "bot.pill": "free · 5 questions · no sign-up",
      "bot.name": "CreatorKit Starter Bot", "bot.role": "5 questions → your channel launch plan",
      "bot.back": "← Previous question", "bot.restart": "↺ Start over",
      "bot.freeTag": "FREE · what you get", "bot.getH": "Here's what you'll get when you finish",
      "bot.get1b": "3 tailored channel concepts", "bot.get1s": "Positioning, signature series and monetization angle matched to your face/voice preference and niche",
      "bot.get2b": "Plan for your first 3 videos", "bot.get2s": "Title, 3-second hook, 3-beat outline and CTA you can shoot right away",
      "bot.get3b": "Setup · phone verification · upload A-to-Z", "bot.get3s": "Google account & 2-step verification, youtube.com/verify phone verification, 18-step first-upload checklist",
      "bot.proTag": "continues in PRO",
      "bot.pro1": "First 30-day full calendar", "bot.pro2": "Zero-subscriber monetization funnel", "bot.pro3": "Studio CSV diagnostic tool", "bot.pro4": "100 viral scripts & titles",
      "bot.user": "You", "bot.qNum": "Question {i} / {n}",
      "bot.doneTitle": "Your tailored plan is ready!", "bot.doneSub": "Scroll down for channel concepts, 3 video plans and the A-to-Z checklist.",
      "bot.doneMsg": "Done! I built a tailored plan from your answers. Scroll down to see it ↓",
      "bot.welcome": "👋 Hi! Starting YouTube from zero is totally fine. Answer 5 quick questions and I'll build 3 channel concepts, your first 3 video plans and an A-to-Z checklist.",
      "bot.sumLabel": "Your answers",
      "bot.res1h": "① 3 tailored channel concepts", "bot.res1s": "Your best-fit concept is first. Pick one, or mix them.",
      "bot.best": "Best match",
      "bot.cPos": "One-line positioning", "bot.cFmt": "Suggested format", "bot.cWhy": "Why it fits", "bot.cSeries": "Signature series", "bot.cMoney": "Monetization angle",
      "bot.res2h": "② Plan for your first 3 videos", "bot.res2s": "Video 1 is your flagship, video 2 is the core how-to, video 3 is a quick-win tip.",
      "bot.ep": "EP", "bot.epFmtShorts": "Shorts 45–60 sec", "bot.epFmtLong": "Long-form 5–8 min",
      "bot.epHook": "3-second hook", "bot.epCta": "Closing CTA",
      "bot.epTipLowTime": "With limited weekly time, trim this one to a 3-minute summary.",
      "bot.epTipEditNone": "If editing is new, publish a cut + subtitles version first.",
      "bot.res3h": "③ Channel setup · phone verification · upload A-to-Z checklist", "bot.res3s": "Check items from top to bottom. Progress is saved in this browser.",
      "bot.a2zProgress": "Done {done} / {total}",
      "bot.planCopy": "Copy plan as text", "bot.planRestart": "Start over",
      "bot.timeLabel": "Weekly time", "bot.faceLabel": "Face & voice", "bot.nicheLabel": "Niche", "bot.goalLabel": "Goal", "bot.editLabel": "Editing skill",
      "bot.proLockTag": "PRO · UNLOCK", "bot.proLockH": "The next 30 days of this plan continue in Pro",
      "bot.proLockP": "The free plan tells you what to make. Pro tells you what to do on which day for 30 days — and the structure that turns attention into money. One-time payment, no subscription.",
      "bot.calW1": "Day 1–7 · Channel setup + publish video 1", "bot.calW2": "Day 8–14 · 2–3 uploads + title/thumbnail swap test", "bot.calW3": "Day 15–21 · Clone what worked + add monetization touchpoints", "bot.calW4": "Day 22–30 · Review data + next month's calendar",
      "bot.calBlur1": "Channel setup · first upload · pinned comment · scheduled publish check", "bot.calBlur2": "Read retention, adjust the second video topic", "bot.calBlur3": "Connect free resource · affiliate link · profile link", "bot.calBlur4": "Weekly KPI review · repeat winning patterns next month",
      "bot.proLock1": "First 30-day full calendar — Day 1–30 checklist", "bot.proLock2": "Zero-subscriber monetization funnel — 6 stages from view to conversion", "bot.proLock3": "YouTube Studio CSV diagnostic (offline HTML)", "bot.proLock4": "100 viral scripts & titles — PDF + Notion Markdown",
      "bot.proPrice": "₩9,900 / $9.99 · one-time · no subscription",
      "bot.q1t": "How much of your face and voice are you comfortable showing?", "bot.q1h": "Pick what feels easy. Showing your face isn't always better.",
      "bot.q2t": "How many hours a week can you give to YouTube?", "bot.q2h": "Include filming, editing and uploading. Be honest.",
      "bot.q3t": "Which topic interests you most?", "bot.q3h": "It doesn't have to be your #1 hobby — something you can explain to others is enough.",
      "bot.q4t": "What do you want YouTube to do for you?", "bot.q4h": "It's fine not to think about money at the start.",
      "bot.q5t": "How much video editing experience do you have?", "bot.q5h": "You can learn tools later — I'll match suggestions to your level now.",
      "bot.q1o": [
        { "v": "face", "icon": "🙂", "label": "Face + voice on camera", "hint": "Strong trust & connection · more filming effort" },
        { "v": "voice", "icon": "🎙", "label": "Voice only, no face", "hint": "Screen recordings, hands, visuals" },
        { "v": "faceless", "icon": "🎭", "label": "Hide face and voice", "hint": "Captions, AI voice, screen recordings" },
        { "v": "unknown", "icon": "🤔", "label": "Not sure yet", "hint": "I'll start with a safe recommendation" }
      ],
      "bot.q2o": [
        { "v": "lt2", "icon": "⏱", "label": "Under 2 hours", "hint": "~20 min a day, in gaps" },
        { "v": "h35", "icon": "📅", "label": "3–5 hours", "hint": "After work or half a weekend day" },
        { "v": "h610", "icon": "🗓", "label": "6–10 hours", "hint": "Can publish 2–3 times a week" },
        { "v": "h10p", "icon": "🔥", "label": "10+ hours", "hint": "Ready to go serious" }
      ],
      "bot.q3o": [
        { "v": "money", "icon": "₩", "label": "Money & personal finance", "hint": "Salary, budget, saving, investing basics" },
        { "v": "growth", "icon": "🌱", "label": "Self-growth & productivity", "hint": "Habits, study, focus, goals" },
        { "v": "home", "icon": "🏠", "label": "Parenting & home", "hint": "Baby, chores, organizing, life tips" },
        { "v": "health", "icon": "💪", "label": "Health & fitness", "hint": "Meals, habits, walking, weight" },
        { "v": "tech", "icon": "🤖", "label": "Tech & AI", "hint": "AI tools, spreadsheets, automation" },
        { "v": "cooking", "icon": "🍳", "label": "Cooking & home café", "hint": "Quick recipes, café drinks, meal prep" },
        { "v": "career", "icon": "💼", "label": "Career & work", "hint": "Job change, interviews, reporting, skills" },
        { "v": "life", "icon": "🧳", "label": "Travel & daily life", "hint": "Weekend trips, outings, vlogs" }
      ],
      "bot.q4o": [
        { "v": "subs", "icon": "🌱", "label": "First 100 subscribers", "hint": "Find your footing before monetizing" },
        { "v": "side", "icon": "💰", "label": "$200/month side income", "hint": "Start with small affiliate or templates" },
        { "v": "main", "icon": "🚀", "label": "$1,000+/month", "hint": "Design series + products together" },
        { "v": "biz", "icon": "🏷", "label": "Promote my business/brand", "hint": "Inquiries matter more than views" }
      ],
      "bot.q5o": [
        { "v": "none", "icon": "🐣", "label": "Complete beginner", "hint": "Start with cuts and subtitles" },
        { "v": "basic", "icon": "✂️", "label": "Done some cut editing", "hint": "Have used CapCut or similar" },
        { "v": "good", "icon": "🎬", "label": "Comfortable with captions & effects", "hint": "Premiere, DaVinci, etc." }
      ],
      "bot.timePlan": {
        "lt2": "Under 2h/week · 2–3 Shorts a week, long-form biweekly or a 3-min cut",
        "h35": "3–5h/week · 2 Shorts + 1 long-form (biweekly)",
        "h610": "6–10h/week · 3 Shorts + 1 long-form a week",
        "h10p": "10+h/week · 4 Shorts + 1–2 long-form a week"
      },
      "bot.timeNote": {
        "lt2": "With limited time start with Shorts. Make one episode well and repurpose variations the next week.",
        "h35": "Shorts bring people in; a biweekly long-form builds trust. That mix is efficient.",
        "h610": "Wrap 3 Shorts and 1 long-form around the same topic each week to save production time.",
        "h10p": "Prioritize time to review which video broke out over simply uploading more."
      },
      "bot.goalNote": {
        "subs": "Until your first 100 subscribers, precise saves and subscribes matter more than raw views. Focus on the hook of one video.",
        "side": "A $200/month side income comes from a few videos that convert, not raw views. Pick one small product (affiliate or template) early.",
        "main": "$1,000+/month needs repeatable series plus products (digital goods, affiliates). Decide direction from 30 days of data.",
        "biz": "For business promotion, videos that lead to inquiries matter more than views. Set up your profile link and pinned comment first."
      },
      "bot.faceLabelShort": { "face": "Face + voice", "voice": "Voice only", "faceless": "Faceless", "unknown": "Undecided" },
      "bot.a2z": [
        {
          "letter": "A", "title": "Channel setup",
          "items": [
            { "id": "a1", "t": "Create a dedicated Google account for YouTube", "d": "Don't mix it with your personal account. A dedicated account makes it easier to hand over or switch to a Brand Account later." },
            { "id": "a2", "t": "Choose a channel name & handle", "d": "Include a niche word if possible. In the YouTube app: profile → Create a channel → enter a name → pick a handle (@…)." },
            { "id": "a3", "t": "Add a profile photo & banner", "d": "Profile photo square; banner 2048×1152px recommended. Keep important banner text inside the center safe area." },
            { "id": "a4", "t": "Write the first 2 lines of your channel description", "d": "Put 'who this channel helps and what they get' + 1–2 search keywords in the first 2 lines. Edit via channel customization." },
            { "id": "a5", "t": "Check basic channel settings", "d": "YouTube Studio → Settings → Channel: set country, language and channel keywords. Changing country can limit some features (e.g. memberships)." },
            { "id": "a6", "t": "Name your first playlist (series)", "d": "Create one series name and add every upload to it. That builds a path to the next video." }
          ]
        },
        {
          "letter": "B", "title": "Phone verification & account security",
          "items": [
            { "id": "b1", "t": "Turn on 2-Step Verification for your Google account", "d": "The first layer of protection. myaccount.google.com/security → 2-Step Verification → register your phone or an authenticator app." },
            { "id": "b2", "t": "Verify your phone for YouTube advanced features", "d": "Go to youtube.com/verify → choose country (+82 etc.) → enter phone number → type the code received by text or call. Unlocks videos over 15 minutes, custom thumbnails, live streaming and more." },
            { "id": "b3", "t": "Confirm the verification result", "d": "YouTube Studio → Settings → Channel → Feature eligibility to see unlocked features. If another verification method is shown, follow that prompt." },
            { "id": "b4", "t": "Add notification & business contact email", "d": "Studio → Settings → Upload defaults / Community: set a business inquiry email and turn on new-comment notifications." }
          ]
        },
        {
          "letter": "C", "title": "First upload",
          "items": [
            { "id": "c1", "t": "Match the video specs", "d": "Landscape 1920×1080 (1080p); Shorts vertical 1080×1920 (9:16), under 60 seconds recommended. Keep orientation consistent if filming on a phone." },
            { "id": "c2", "t": "Write the title and check it with the scanner", "d": "Put the core words first, around 30 units. Paste it into the Title Structure Scanner above to see the mobile cut." },
            { "id": "c3", "t": "Upload a thumbnail", "d": "Custom thumbnails are 1280×720px (JPG/PNG, under 2MB). Shorts show a separate vertical 9:16 cover. Check mobile legibility in the simulator first." },
            { "id": "c4", "t": "First 2 description lines + timestamps", "d": "Put a summary and search keywords in the first 2 lines; add chapters (00:00 format) on long-form so viewers can jump in." },
            { "id": "c5", "t": "Tags & language", "d": "3–5 tags is plenty. Set the video language to Korean/English in Studio." },
            { "id": "c6", "t": "Add it to a playlist", "d": "Put the video in your series playlist so viewers flow into the next video." },
            { "id": "c7", "t": "Audience & comment settings", "d": "Choose 'Not made for kids / Made for kids' as appropriate in Studio, and add 3–5 blocked words for comments." },
            { "id": "c8", "t": "Final check before publishing + pinned comment", "d": "Check the 3-second hook, subtitle legibility and Shorts overlay zones. Pre-write a pinned comment (next video link, question). Publish or schedule." }
          ]
        }
      ],

      "meta.botNoNiche": "Please select a niche first."
    }
  };

  /* ---------------- A-to-Z bot niche knowledge packs ---------------- */
  var NICHES = {
    money: {
      ko: {
        label: "돈·재테크",
        concepts: [
          { "fit": "face", "name": "월급 실험실", "tag": "월급날마다 실제로 해본 돈 관리 실험을 얼굴로 보여주는 채널", "format": "숏폼 1~2분 + 롱폼 6~8분", "why": "얼굴 공개가 신뢰를 만들어 금융·제휴 상품 전환에 유리합니다. 거창한 전문가가 아니라 ‘직접 해본 기록’으로 승부하세요.", "series": "월급날 10분 점검 루틴", "money": "제휴 카드·적금 비교, 전자책(가계부·예산표). 금융 상품은 광고·제휴 표시를 꼭 넣으세요." },
          { "fit": "voice", "name": "숫자로 읽는 돈", "tag": "얼굴 없이 차트·표·계좌 캡처와 목소리만으로 설명하는 재테크 채널", "format": "롱폼 5~8분 + 숏폼 요약", "why": "얼굴 부담 없이 자료 화면으로 신뢰를 쌓고, 촬영 시간을 크게 줄일 수 있습니다.", "series": "월급쟁이 3분 재테크", "money": "비교표·예산 템플릿 판매, 제휴 링크, 뉴스레터." },
          { "fit": "faceless", "name": "머니 체크리스트", "tag": "자막·화면녹화·표로만 끝내는 1분 재테크 쇼츠", "format": "숏폼 45~60초 중심, 주 3~4회", "why": "얼굴·목소리 없이도 자막과 표만으로 제작할 수 있어 주 2시간 미만도 가능합니다.", "series": "오늘의 돈 습관 1가지", "money": "제휴 링크, 디지털 템플릿(가계부·예산표)." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "월급 받자마자 이 순서로 나누면 100만원이 남습니다", "hook": "“월급 들어오면 제일 먼저 이걸 빼세요.”", "beats": ["통장 4개로 쪼개기: 생활비·고정비·비상금·투자", "월급날 자동이체로 순서를 고정", "첫 달은 10%만 떼어도 성공"], "cta": "저장해 두고 월급날 따라 하세요" },
          { "fmt": "long", "title": "월급 300만원으로 1년에 300만원 모은 실제 순서 (초보용)", "hook": "“모으는 법을 몰라서가 아니라, 순서를 몰라서 못 모읍니다.”", "beats": ["통장 쪼개기 세팅 (월급날 자동화)", "고정비 점검: 새는 돈 3곳 찾기", "3개월 비상금 → 1년 목돈 플랜"], "cta": "댓글에 월급날을 적으면 다음 편에서 투자 시작 순서로 이어집니다" },
          { "fmt": "shorts", "title": "적금보다 먼저 해야 할 1가지", "hook": "“적금 들기 전에 이 통장부터 만드세요.”", "beats": ["비상금 100만원 vs 적금 100만원의 차이", "중도 해지하면 이자가 거의 0원", "비상금 통장 분리 → 그다음 적금"], "cta": "프로필 링크에서 예산표 받아 가세요" }
        ]
      },
      en: {
        label: "Money & finance",
        concepts: [
          { "fit": "face", "name": "Payday Lab", "tag": "A channel where I test money habits on my own paycheck every month — on camera", "format": "Shorts 1–2 min + long-form 6–8 min", "why": "Showing your face builds trust, which helps with finance and affiliate conversions. You don't need to be an expert — 'I actually tried it' is your edge.", "series": "10-minute payday check routine", "money": "Affiliate comparisons for cards/savings, ebook (budget planner). Always label ads and affiliate links for finance products." },
          { "fit": "voice", "name": "Money in Numbers", "tag": "Personal finance explained with charts, tables and screen captures — voice only", "format": "Long-form 5–8 min + Shorts recaps", "why": "Slides carry the trust, so you don't need to show your face and filming time drops sharply.", "series": "3-minute payday finance", "money": "Comparison tables, budget templates, affiliate links, newsletter." },
          { "fit": "faceless", "name": "Money Checklist", "tag": "1-minute finance Shorts made only from captions, screen recordings and tables", "format": "Shorts 45–60 sec, 3–4 a week", "why": "No face or voice needed — captions and tables are enough, so under 2 hours a week works.", "series": "One money habit a day", "money": "Affiliate links, digital templates (budget planner)." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "Split your paycheck in this order and $1,000 stays in your account", "hook": "\"The moment your paycheck lands, take this out first.\"", "beats": ["Split into 4 accounts: living, fixed, emergency, investing", "Automate transfers on payday so the order is fixed", "Even 10% in month one counts as a win"], "cta": "Save this and follow it on payday" },
          { "fmt": "long", "title": "How I saved $3,000 in a year on a $3,000 salary (beginner order)", "hook": "\"People don't fail to save because they don't know how — they don't know the order.\"", "beats": ["Set up the account split (automated on payday)", "Audit fixed costs: find 3 money leaks", "3-month emergency fund → 1-year savings plan"], "cta": "Comment your payday and next episode covers how to start investing" },
          { "fmt": "shorts", "title": "Do this before opening a savings account", "hook": "\"Before you open a savings account, create this account first.\"", "beats": ["$1,000 emergency fund vs $1,000 in savings", "Early withdrawal earns almost zero interest", "Separate emergency account → then savings"], "cta": "Grab the budget sheet from the link in my profile" }
        ]
      }
    },

    growth: {
      ko: {
        label: "자기계발·생산성",
        concepts: [
          { "fit": "face", "name": "아침 30분 실험실", "tag": "작심삼일이었던 내가 실제로 유지한 습관만 기록하는 채널", "format": "숏폼 + 롱폼 6~8분", "why": "솔직한 시행착오가 얼굴과 함께 공감을 만들어 댓글·구독 전환이 높습니다.", "series": "30일 습관 실험", "money": "플래너·노션 템플릿, 독서 노트." },
          { "fit": "voice", "name": "몰입 설계자", "tag": "화면 녹화와 목소리만으로 집중법·공부법을 설계해 주는 채널", "format": "롱폼 5~7분 + 숏폼 요약", "why": "방법론과 자료 화면이 중심이라 얼굴 없이도 전문성이 살고 준비 부담이 적습니다.", "series": "집중력이 돌아오는 3단계", "money": "노션 템플릿·전자책(30일 체크표)." },
          { "fit": "faceless", "name": "오늘의 1픽셀", "tag": "자막·타이머·책상 화면만으로 만드는 1분 생산성 쇼츠", "format": "숏폼 45~60초, 주 3회", "why": "촬영·편집이 단순해 퇴근 후 1시간으로 가능합니다.", "series": "지금 바로 쓰는 생산성 한 줄", "money": "템플릿 판매·제휴 도서." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "아침에 30분 일찍 일어나는 데 성공한 유일한 방법", "hook": "“알람을 당기는 게 아니라, 이걸 밤에 바꿔야 합니다.”", "beats": ["밤에 내일 할 일 3개만 메모하기", "알람은 침대에서 멀리 두기", "첫 3일은 일찍 ‘자기’만 해도 성공"], "cta": "저장하고 오늘 밤부터" },
          { "fmt": "long", "title": "작심삼일 탈출: 30일 동안 해본 습관 중 실제로 남은 것만 정리", "hook": "“작심삼일이 의지 문제가 아니라는 걸, 30일 해보고 알았습니다.”", "beats": ["실패한 습관 3개와 공통점", "남은 습관의 규칙: 2분 시작·고정 시간·기록", "내가 쓰는 30일 체크표"], "cta": "댓글에 바꾸고 싶은 습관 1개를 남겨주세요" },
          { "fmt": "shorts", "title": "공부 자리에 앉기까지 5분이 아까운 이유", "hook": "“공부가 안 될 때는 재능이 아니라 ‘시작 비용’이 문제입니다.”", "beats": ["폰을 다른 방에 두기", "책 펴고 1줄만 읽는 규칙", "5분 타이머 → 자연스럽게 몰입"], "cta": "저장해 두고 시험 기간에 꺼내 보세요" }
        ]
      },
      en: {
        label: "Self-growth & productivity",
        concepts: [
          { "fit": "face", "name": "The 30-Minute Morning Lab", "tag": "I only document habits that actually stuck — failures included", "format": "Shorts + long-form 6–8 min", "why": "Honest trial and error on camera builds relatability, driving comments and subscribes.", "series": "30-day habit experiment", "money": "Planners, Notion templates, reading notes." },
          { "fit": "voice", "name": "Focus Architect", "tag": "Focus and study techniques designed with screen recordings and voice only", "format": "Long-form 5–7 min + Shorts recaps", "why": "Method and slides carry the channel, so you get authority without showing your face and prep is light.", "series": "3 steps to get your focus back", "money": "Notion templates, ebook (30-day tracker)." },
          { "fit": "faceless", "name": "One Pixel Today", "tag": "1-minute productivity Shorts made from captions, timers and desk footage only", "format": "Shorts 45–60 sec, 3 a week", "why": "Filming and editing are simple enough to do in an hour after work.", "series": "One productivity line to use right now", "money": "Template sales, affiliate books." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "The only method that got me waking up 30 minutes earlier", "hook": "\"Don't set the alarm earlier — change this the night before.\"", "beats": ["Write just 3 tasks for tomorrow before bed", "Put the alarm far from the bed", "For the first 3 days, just going back to bed earlier counts"], "cta": "Save it and start tonight" },
          { "fmt": "long", "title": "Escaping the 3-day quit: only the habits that survived 30 days", "hook": "\"30 days in, I learned quitting isn't a willpower problem.\"", "beats": ["3 failed habits and what they had in common", "Rules of the survivors: 2-minute start, fixed time, track it", "The 30-day tracker I use"], "cta": "Comment one habit you want to change" },
          { "fmt": "shorts", "title": "Why the first 5 minutes before studying feel so hard", "hook": "\"When studying won't start, it's not talent — it's the startup cost.\"", "beats": ["Leave your phone in another room", "Rule: open the book and read one line", "Set a 5-minute timer → focus follows"], "cta": "Save for exam season" }
        ]
      }
    },

    home: {
      ko: {
        label: "육아·살림",
        concepts: [
          { "fit": "face", "name": "살림 5분 컷", "tag": "아기 재우고 5분 만에 찍는 현실 살림·육아 꿀팁", "format": "숏폼 45~60초 + 롱폼 6~8분", "why": "육아 중에도 짧게 촬영할 수 있고, 같은 처지의 부모 댓글 반응이 높습니다.", "series": "아기 낮잠 10분 살림", "money": "생활용품 제휴·구매평, 살림 체크리스트." },
          { "fit": "voice", "name": "살림연구소 라디오", "tag": "얼굴 없이 집안 소리·손 클로즈업과 목소리로 전하는 살림 노하우", "format": "롱폼 5~8분 + 숏폼", "why": "얼굴·대본 부담이 적고 손과 도구만 보여줘도 정보 전달이 됩니다.", "series": "이것 하나로 집안일 줄이기", "money": "생활용품 제휴, 체크리스트 배포." },
          { "fit": "faceless", "name": "집안일 체크리스트", "tag": "자막·사진·짧은 영상으로만 만드는 1분 살림 팁", "format": "숏폼 45~60초, 주 2~3회", "why": "아이 재우는 시간에 편집할 수 있고, 촬영은 사진+자막으로 최소화합니다.", "series": "오늘의 살림 꿀팁 1가지", "money": "제휴 링크, 체크리스트 PDF." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "아기 있는 집에서 저녁 30분 아끼는 순서", "hook": "“저녁 준비 전에 이거 하나만 먼저 하면 30분이 남습니다.”", "beats": ["장보기 전에 냉장고 ‘칸’부터 정하기", "조리 전에 채소 한 번에 손질", "설거지는 ‘지금’이 아니라 ‘한 번에’"], "cta": "저장해 두고 오늘 저녁에 해보세요" },
          { "fmt": "long", "title": "아기 낮잠 시간에 끝내는 집안일 동선 정리 (현실편)", "hook": "“낮잠 30분에 청소를 다 하는 게 아니라, 순서를 바꾸는 겁니다.”", "beats": ["매일·주 2회·월 1회로 나누기", "아이가 깨도 멈출 필요 없는 루틴 설계", "정리보다 ‘되돌리기 쉬운 자리’ 만들기"], "cta": "댓글에 가장 힘든 집안일을 적으면 다음 편에서 다룹니다" },
          { "fmt": "shorts", "title": "아이 장난감 5분 정리법 (버리지 말고)", "hook": "“장난감이 많은 게 아니라, 자리가 없는 겁니다.”", "beats": ["바구니 3개: 매일·가끔·보관", "한 번에 꺼내는 양 제한", "정리는 아이와 함께 5분만"], "cta": "프로필 링크에서 정리 체크리스트 받기" }
        ]
      },
      en: {
        label: "Parenting & home",
        concepts: [
          { "fit": "face", "name": "5-Minute Home Cuts", "tag": "Real-life home and parenting tips filmed in 5 minutes after the baby falls asleep", "format": "Shorts 45–60 sec + long-form 6–8 min", "why": "Short shoots fit around childcare, and parents in the same situation comment and relate.", "series": "10-minute chores during baby's nap", "money": "Home product affiliates & reviews, home checklists." },
          { "fit": "voice", "name": "Home Lab Radio", "tag": "Home know-how with household sounds, close-ups of hands and voice — no face", "format": "Long-form 5–8 min + Shorts", "why": "Low pressure on face and script; hands and tools alone communicate the tip.", "series": "Cut chores with this one thing", "money": "Home product affiliates, checklist downloads." },
          { "fit": "faceless", "name": "Chore Checklist", "tag": "1-minute home tips made from captions, photos and short clips only", "format": "Shorts 45–60 sec, 2–3 a week", "why": "Edit while the baby sleeps; filming is minimized to photos + captions.", "series": "One home tip a day", "money": "Affiliate links, checklist PDF." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "The order that saves 30 minutes on dinner in a house with a baby", "hook": "\"Do this one thing first before dinner prep and you get 30 minutes back.\"", "beats": ["Before shopping, assign 'zones' in the fridge", "Prep vegetables all at once", "Wash dishes 'together', not 'right now'"], "cta": "Save it and try it at dinner tonight" },
          { "fmt": "long", "title": "Organizing chores around baby's nap (realistic edition)", "hook": "\"You're not cleaning the whole house in 30 minutes — you're reordering it.\"", "beats": ["Split into daily / twice-weekly / monthly", "Design a routine you can pause when the baby wakes", "Prefer 'easy to reset' spots over perfect organization"], "cta": "Comment the chore you hate most and it becomes the next episode" },
          { "fmt": "shorts", "title": "The 5-minute toy reset (without throwing anything away)", "hook": "\"You don't have too many toys — they just have no home.\"", "beats": ["3 baskets: daily / sometimes / storage", "Limit how many come out at once", "Reset together with the kid for 5 minutes"], "cta": "Get the organizing checklist from my profile link" }
        ]
      }
    },

    health: {
      ko: {
        label: "건강·다이어트",
        concepts: [
          { "fit": "face", "name": "현실 다이어트 기록", "tag": "거창한 루틴 없이 식단·걸음 수를 매일 기록하는 얼굴 공개 채널", "format": "숏폼 + 롱폼 6~8분", "why": "얼굴·몸의 변화가 곧 콘텐츠라 신뢰와 구독 전환이 자연스럽습니다.", "series": "30일 현실 다이어트", "money": "식단 템플릿, 제휴 영양제(광고 표시 필수). 의료·효능 주장은 하지 마세요." },
          { "fit": "voice", "name": "몸 습관 처방전", "tag": "얼굴 없이 표·그림·화면으로 전하는 1분 건강 습관", "format": "숏폼 중심 + 롱폼", "why": "촬영 없이 자료와 목소리만으로 제작할 수 있습니다.", "series": "직접 해본 건강 습관", "money": "습관 체크표, 제휴 링크." },
          { "fit": "faceless", "name": "습관 1분 처방", "tag": "자막과 간단한 그림으로만 만드는 1분 건강 쇼츠", "format": "숏폼 45~60초", "why": "주당 2시간 미만도 가능한 가장 가벼운 시작입니다.", "series": "오늘의 1분 건강 습관", "money": "체크리스트 PDF, 제휴." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "물만 마셔도 1kg 빠진다는 말의 진실", "hook": "“물을 많이 마시면 살이 빠진다는 말, 절반만 맞습니다.”", "beats": ["식사 전 물 1컵 = 과식 방지", "단 음료를 물로 바꾸는 것만으로 하루 300kcal 차이", "하루 1.5~2L, 한 번에 몰아 마시지 않기"], "cta": "저장하고 오늘 물 한 컵부터" },
          { "fmt": "long", "title": "운동 없이 4주 동안 체중을 줄인 현실 식단 (아침·점심·저녁)", "hook": "“굶지 않았습니다. 바꾼 건 딱 세 가지입니다.”", "beats": ["먹는 순서: 채소 → 단백질 → 탄수", "배달·간식 대신 집에서 만드는 대체 3가지", "주 3회 10분 걷기로 시작"], "cta": "댓글에 키·몸무게를 적으면 다음 편에 예시로 보여드려요" },
          { "fmt": "shorts", "title": "저녁 6시 이후 금식, 해보고 알게 된 것", "hook": "“간헐적 단식, 시간만 맞추면 되는 게 아니었습니다.”", "beats": ["아침을 건너뛰는 게 아니라 저녁을 당기기", "배고플 때 물·단백질 간식", "무리하면 다음 날 폭식 — 12시간부터 시작"], "cta": "저장해 두고 2주만 시도해 보세요" }
        ]
      },
      en: {
        label: "Health & fitness",
        concepts: [
          { "fit": "face", "name": "Real Diet Log", "tag": "Daily meals and step counts with no fancy routine — on camera", "format": "Shorts + long-form 6–8 min", "why": "Visible change is the content, so trust and subscribes follow naturally.", "series": "30-day realistic diet", "money": "Meal templates, supplement affiliates (always label ads). Avoid medical or cure claims." },
          { "fit": "voice", "name": "Body Habit Prescription", "tag": "1-minute health habits explained with tables, drawings and screen captures — no face", "format": "Shorts-first + long-form", "why": "You can produce it with visuals and voice only — no filming needed.", "series": "Health habits I actually tried", "money": "Habit tracker, affiliate links." },
          { "fit": "faceless", "name": "1-Minute Habit Rx", "tag": "1-minute health Shorts made only from captions and simple drawings", "format": "Shorts 45–60 sec", "why": "The lightest start — works even under 2 hours a week.", "series": "Today's 1-minute health habit", "money": "Checklist PDF, affiliates." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "The truth about \"drinking water alone makes you lose 1kg\"", "hook": "\"Drinking lots of water makes you lose weight — that's only half true.\"", "beats": ["A glass of water before meals prevents overeating", "Replacing sugary drinks with water saves ~300 kcal a day", "1.5–2L a day, spread out — not all at once"], "cta": "Save it and start with one glass today" },
          { "fmt": "long", "title": "The realistic meals that cut my weight in 4 weeks without exercise", "hook": "\"I didn't starve. I changed exactly three things.\"", "beats": ["Eating order: veggies → protein → carbs", "3 home replacements for delivery and snacks", "Start with 10-minute walks, 3 times a week"], "cta": "Comment your height & weight and I'll show an example next episode" },
          { "fmt": "shorts", "title": "What I learned eating nothing after 6pm", "hook": "\"Intermittent fasting isn't just about matching the clock.\"", "beats": ["Don't skip breakfast — move dinner earlier", "When hungry: water or a protein snack", "Push too hard and you binge — start at 12 hours"], "cta": "Save it and try it for just 2 weeks" }
        ]
      }
    },

    tech: {
      ko: {
        label: "테크·AI",
        concepts: [
          { "fit": "face", "name": "AI 실무 도구실", "tag": "직장인·1인 사업자가 바로 쓰는 AI 도구만 얼굴로 시연하는 채널", "format": "숏폼 + 롱폼 6~8분", "why": "화면 시연 + 얼굴 반응이 신뢰와 제휴 전환에 좋습니다.", "series": "오늘 바로 쓰는 AI 한 가지", "money": "제휴(구독 링크), 템플릿·프롬프트팩 판매." },
          { "fit": "voice", "name": "화면으로 배우는 AI", "tag": "얼굴 없이 화면 녹화와 목소리만으로 AI 활용법을 따라 하게 하는 채널", "format": "롱폼 5~8분 + 숏폼", "why": "화면 녹화 중심이라 얼굴이 불필요하고, 재현성이 높아 저장·구독이 붙습니다.", "series": "3분 AI 튜토리얼", "money": "프롬프트팩·제휴 링크." },
          { "fit": "faceless", "name": "프롬프트 한 줄", "tag": "자막·화면녹화만으로 만드는 1분 AI 팁", "format": "숏폼 45~60초, 주 3회", "why": "AI 화면 녹화만 있으면 제작이 끝나 시간이 적어도 가능합니다.", "series": "오늘의 프롬프트 1개", "money": "프롬프트팩·제휴." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "엑셀에서 이 한 줄만 바꿔도 칼퇴합니다", "hook": "“엑셀 작업 2시간을 5분으로 줄이는 AI 사용법, 이걸로 끝냅니다.”", "beats": ["표 정리: AI에게 ‘열 이름과 목적’을 먼저 알려주기", "수식은 결과 예시 2개를 주면 정확도 상승", "반복 작업은 매크로 대신 프롬프트로 요청"], "cta": "저장해 두고 오늘 퇴근 전에 써보세요" },
          { "fmt": "long", "title": "AI로 1시간 걸리는 회의록·보고서 초안을 10분에 끝내는 실제 순서", "hook": "“AI를 잘 쓰는 사람은 질문을 잘하는 게 아니라, 순서를 지킵니다.”", "beats": ["자료 정리: 원문 → 요약 → 표 순서", "프롬프트 3단계: 역할·맥락·출력 형식", "검토 체크: 숫자·날짜·사실 확인"], "cta": "댓글에 업무 하나를 올려주시면 다음 편에서 실제 예시로" },
          { "fmt": "shorts", "title": "AI가 헛소리할 때 바로 잡는 3가지 질문", "hook": "“AI 답이 이상할 때 다시 물어보는 게 아닙니다. 이렇게 묻습니다.”", "beats": ["‘출처를 표시해’ 요청", "‘확실하지 않으면 모른다고 해’ 규칙", "숫자·날짜는 원문 대조 후 사용"], "cta": "프로필 링크에서 프롬프트 체크리스트 받기" }
        ]
      },
      en: {
        label: "Tech & AI",
        concepts: [
          { "fit": "face", "name": "AI Workbench", "tag": "Only the AI tools office workers and solo business owners actually use — demoed on camera", "format": "Shorts + long-form 6–8 min", "why": "Screen demos plus your reactions build trust and affiliate conversions.", "series": "One AI tool to use today", "money": "Affiliates (subscription links), template & prompt pack sales." },
          { "fit": "voice", "name": "Learn AI on Screen", "tag": "AI tutorials that make you follow along — screen recording and voice only", "format": "Long-form 5–8 min + Shorts", "why": "Screen recordings do the work; no face needed, and high reproducibility drives saves.", "series": "3-minute AI tutorial", "money": "Prompt packs, affiliate links." },
          { "fit": "faceless", "name": "One-Line Prompt", "tag": "1-minute AI tips made only from captions and screen recordings", "format": "Shorts 45–60 sec, 3 a week", "why": "An AI screen recording is enough to finish — works even with little time.", "series": "One prompt a day", "money": "Prompt packs, affiliates." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "Change this one thing in Excel and leave work on time", "hook": "\"This AI trick cuts 2 hours of spreadsheet work to 5 minutes.\"", "beats": ["Clean tables: tell the AI the column names and purpose first", "Give 2 example outputs for formulas to raise accuracy", "Ask for prompts instead of macros for repeat work"], "cta": "Save it and use it before you clock out today" },
          { "fmt": "long", "title": "Turn 1-hour meeting notes and report drafts into 10 minutes with AI", "hook": "\"People good at AI don't write better questions — they follow a sequence.\"", "beats": ["Organize: raw text → summary → table", "3-step prompt: role, context, output format", "Review check: numbers, dates, facts"], "cta": "Comment one task you do and I'll use it next episode" },
          { "fmt": "shorts", "title": "3 questions that fix AI hallucinations instantly", "hook": "\"When the AI answer looks off, don't just ask again. Ask this.\"", "beats": ["Ask it to 'show sources'", "Rule: 'if unsure, say you don't know'", "Cross-check numbers and dates against the source"], "cta": "Get the prompt checklist from my profile link" }
        ]
      }
    },

    cooking: {
      ko: {
        label: "요리·홈카페",
        concepts: [
          { "fit": "face", "name": "퇴근 후 10분 한 접시", "tag": "재료 5개 이하, 설거지 적은 현실 저녁 레시피를 얼굴로 보여주는 채널", "format": "숏폼 + 롱폼 6~8분", "why": "손과 얼굴이 함께 나와 과정이 쉽게 이해되고 저장률이 높은 카테고리입니다.", "series": "10분 저녁 한 접시", "money": "제휴 주방용품, 레시피 전자책." },
          { "fit": "voice", "name": "소리로 듣는 레시피", "tag": "얼굴 없이 조리 소리·손 클로즈업·목소리로 따라 하는 레시피", "format": "롱폼 5~8분 + 숏폼", "why": "얼굴 없이 손과 재료만으로 충분히 정보를 전달할 수 있습니다.", "series": "3가지 재료로 만드는 한 그릇", "money": "레시피 PDF, 제휴." },
          { "fit": "faceless", "name": "한 줄 레시피", "tag": "자막과 짧은 조리 영상만으로 만드는 1분 레시피", "format": "숏폼 45~60초", "why": "주 2시간 미만도 가능, 재료 사진 + 조리 클립으로 완성합니다.", "series": "오늘의 한 줄 레시피", "money": "레시피 카드 PDF, 제휴." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "계란 3개로 만드는 10분 저녁 (재료 3개)", "hook": "“퇴근 후 10분, 설거지 하나로 끝내는 저녁입니다.”", "beats": ["재료: 계란 3개·대파·간장", "약불에서 계란을 반만 익히기", "밥 위에 올리고 간장 1스푼"], "cta": "저장해 두고 오늘 저녁에 해먹으세요" },
          { "fmt": "long", "title": "냉장고 재료로 5일 저녁 돌려 먹는 준비 순서", "hook": "“장 보기 전에 이 순서로 손질해 두면, 5일 저녁이 해결됩니다.”", "beats": ["채소 손질 후 용도별로 나눠 담기", "단백질(닭·두부·계란) 기본 양념 해두기", "5일 메뉴 조합표와 변형 3가지"], "cta": "댓글에 냉장고에 있는 재료 하나만 적어주세요" },
          { "fmt": "shorts", "title": "커피 1잔 가격으로 만드는 카페 음료 3잔", "hook": "“카페 음료 한 잔 값이면 이 3잔이 나옵니다.”", "beats": ["우유 + 연유 = 연유 라테", "탄산수 + 에스프레소 = 스파클링 커피", "홍차 티백 + 우유 = 밀크티"], "cta": "프로필 링크에서 레시피 카드 받기" }
        ]
      },
      en: {
        label: "Cooking & home café",
        concepts: [
          { "fit": "face", "name": "10-Minute Dinner Plate", "tag": "Realistic weeknight recipes with 5 ingredients or fewer and less washing up — on camera", "format": "Shorts + long-form 6–8 min", "why": "Hands and face together make the process easy to follow — a category with high save rates.", "series": "10-minute dinner plate", "money": "Kitchenware affiliates, recipe ebook." },
          { "fit": "voice", "name": "Recipes You Hear", "tag": "Follow-along recipes with cooking sounds, hand close-ups and voice — no face", "format": "Long-form 5–8 min + Shorts", "why": "Hands and ingredients alone carry the information; no face required.", "series": "One bowl from 3 ingredients", "money": "Recipe PDF, affiliates." },
          { "fit": "faceless", "name": "One-Line Recipe", "tag": "1-minute recipes made from captions and short cooking clips only", "format": "Shorts 45–60 sec", "why": "Possible under 2 hours a week — ingredient photos plus cooking clips are enough.", "series": "Today's one-line recipe", "money": "Recipe card PDF, affiliates." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "A 10-minute dinner from 3 eggs (3 ingredients)", "hook": "\"10 minutes after work, one pan to wash — that's dinner.\"", "beats": ["Ingredients: 3 eggs, green onion, soy sauce", "Half-cook the eggs on low heat", "Put over rice, add a spoon of soy sauce"], "cta": "Save it and cook it tonight" },
          { "fmt": "long", "title": "Prep order to eat dinner 5 days from fridge ingredients", "hook": "\"Prep in this order before you shop and 5 dinners are solved.\"", "beats": ["Prep veggies and sort by use", "Pre-season protein (chicken, tofu, eggs)", "5-day menu combination chart + 3 variations"], "cta": "Comment one ingredient in your fridge" },
          { "fmt": "shorts", "title": "3 café drinks for the price of one", "hook": "\"One café drink's price gets you all three.\"", "beats": ["Milk + condensed milk = condensed milk latte", "Sparkling water + espresso = sparkling coffee", "Black tea bag + milk = milk tea"], "cta": "Get the recipe cards from my profile link" }
        ]
      }
    },

    career: {
      ko: {
        label: "직장·커리어",
        concepts: [
          { "fit": "face", "name": "퇴근 후 커리어 노트", "tag": "이직·면접·상사 고민을 실제 경험으로 풀어주는 얼굴 공개 채널", "format": "숏폼 + 롱폼 6~8분", "why": "경험담과 표정이 신뢰를 만들어 댓글 상담 수요가 큽니다.", "series": "직장인 3분 고민 상담", "money": "이력서·면접 템플릿, 제휴 강의." },
          { "fit": "voice", "name": "이력서 읽어주는 사람", "tag": "얼굴 없이 목소리와 문서 화면으로 이력서·면접을 코치하는 채널", "format": "롱폼 5~8분 + 숏폼", "why": "문서 화면 중심이라 얼굴 부담 없이 전문성을 표현할 수 있습니다.", "series": "면접관이 보는 한 줄", "money": "템플릿·디지털 상품 판매 (1:1 첨삭은 시간 소모가 크니 신중히)." },
          { "fit": "faceless", "name": "오늘의 커리어 한 줄", "tag": "자막·문서 화면으로만 만드는 1분 직장 팁", "format": "숏폼 45~60초", "why": "퇴근 후 1시간, 화면 녹화만으로 제작할 수 있습니다.", "series": "직장에서 바로 쓰는 한 마디", "money": "템플릿·전자책·제휴." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "면접에서 ‘강점이 뭐예요?’ 나왔을 때 30초 답변", "hook": "“강점을 형용사로 말하면, 면접관 기억에 남지 않습니다.”", "beats": ["강점 1개를 고른다", "상황 → 행동 → 결과 순서로 말한다", "숫자를 하나 붙인다"], "cta": "저장해 두고 면접 전날 다시 보세요" },
          { "fmt": "long", "title": "경력 1~3년 이직 준비 4주 순서 (이력서·포트폴리오·면접)", "hook": "“이직은 많이 지원하는 사람이 아니라, 순서대로 준비한 사람이 됩니다.”", "beats": ["1주차: 하고 싶은 일 3개와 현재 경력 연결", "2~3주차: 이력서 문장을 ‘행동+숫자’로 바꾸기", "4주차: 예상 질문 10개와 30초 답변 연습"], "cta": "댓글에 준비 중인 직무를 적으면 다음 편에" },
          { "fmt": "shorts", "title": "상사가 ‘알아서 해’라고 했을 때 확인할 3가지", "hook": "“‘알아서 해’는 자유가 아니라 범위를 정하라는 신호입니다.”", "beats": ["기한·결과물 형태 확인", "판단 기준 1개 합의", "중간 보고 시점 정하기"], "cta": "프로필 링크에서 보고 체크리스트 받기" }
        ]
      },
      en: {
        label: "Career & work",
        concepts: [
          { "fit": "face", "name": "After-Work Career Notes", "tag": "Job changes, interviews and boss problems explained from real experience — on camera", "format": "Shorts + long-form 6–8 min", "why": "Stories and expressions build trust, and comment questions come in steadily.", "series": "3-minute office advice", "money": "Resume/interview templates, affiliate courses." },
          { "fit": "voice", "name": "The Resume Reader", "tag": "Resume and interview coaching with voice and document screens — no face", "format": "Long-form 5–8 min + Shorts", "why": "Document screens carry the authority without showing your face.", "series": "One line the interviewer sees", "money": "Templates and digital products (be careful with 1:1 edits — they cost time)." },
          { "fit": "faceless", "name": "One Career Line Today", "tag": "1-minute workplace tips made only from captions and document screens", "format": "Shorts 45–60 sec", "why": "One hour after work and a screen recording is all it takes.", "series": "One sentence to use at work today", "money": "Templates, ebooks, affiliates." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "The 30-second answer to \"What's your strength?\" in an interview", "hook": "\"If you answer with adjectives, the interviewer won't remember you.\"", "beats": ["Pick one strength", "Answer in order: situation → action → result", "Attach one number"], "cta": "Save it and rewatch the night before your interview" },
          { "fmt": "long", "title": "4-week job change plan for 1–3 years of experience (resume, portfolio, interview)", "hook": "\"Job changers aren't the ones who apply the most — they're the ones who prepare in order.\"", "beats": ["Week 1: connect 3 target roles to your current experience", "Weeks 2–3: rewrite resume lines as action + number", "Week 4: practice 10 likely questions with 30-second answers"], "cta": "Comment the role you're preparing for" },
          { "fmt": "shorts", "title": "3 things to confirm when your boss says \"just handle it\"", "hook": "\"'Handle it yourself' isn't freedom — it's a signal to define the scope.\"", "beats": ["Confirm deadline and deliverable format", "Agree on one decision criterion", "Set a mid-point check-in"], "cta": "Get the reporting checklist from my profile link" }
        ]
      }
    },

    life: {
      ko: {
        label: "여행·일상",
        concepts: [
          { "fit": "face", "name": "주말 1박 여행 기록", "tag": "멀리 못 가도 주말에 다녀온 근교 여행을 현실 예산으로 보여주는 브이로그", "format": "숏폼 + 롱폼 6~10분", "why": "얼굴과 현장감이 여행 콘텐츠의 핵심입니다.", "series": "5만원 주말 여행", "money": "숙소·투어 제휴, 여행 일정표." },
          { "fit": "voice", "name": "낭만 없는 여행 플래너", "tag": "얼굴 없이 지도·일정표·목소리로 알려주는 실속 여행", "format": "롱폼 6~8분 + 숏폼", "why": "지도와 일정표 화면으로 충분하고 촬영 부담이 적습니다.", "series": "당일치기 동선 설계", "money": "일정표 템플릿·제휴." },
          { "fit": "faceless", "name": "1분 여행 지도", "tag": "자막과 풍경 클립·지도만으로 만드는 1분 여행 팁", "format": "숏폼 45~60초", "why": "직접 찍은 짧은 클립과 지도만으로 제작할 수 있습니다.", "series": "가성비 여행 한 줄", "money": "일정표 PDF·제휴." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "서울 근교 당일치기, 5만원으로 다녀오는 동선", "hook": "“주말에 5만원으로 성수기보다 한적하게 다녀오는 코스입니다.”", "beats": ["왕복 기차·버스 요금 확인 (2만원)", "점심 한 끼 + 카페 (2만원)", "걷기 코스 2곳 (1만원 이하)"], "cta": "저장해 두고 이번 주말에" },
          { "fmt": "long", "title": "1박 2일 근교 여행 일정표: 교통·숙소·식비 총정리", "hook": "“여행 준비에서 가장 오래 걸리는 건 예약이 아니라, ‘무엇을 뺄지’ 정하는 일입니다.”", "beats": ["이동 동선 먼저 정하고 숙소는 마지막", "예약 전 체크: 환불 규정·체크인 시간", "당일 지출표로 예산 관리"], "cta": "댓글에 출발지를 적으면 다음 편에 맞춤 코스로" },
          { "fmt": "shorts", "title": "여행 가서 절대 하지 말아야 할 3가지", "hook": "“여행에서 후회하는 건 돈이 아니라, 시간을 쓴 겁니다.”", "beats": ["첫날 일정 욕심내기", "인기 맛집만 줄 서기", "숙소를 관광지와 멀게 잡기"], "cta": "프로필 링크에서 여행 체크리스트 받기" }
        ]
      },
      en: {
        label: "Travel & daily life",
        concepts: [
          { "fit": "face", "name": "Weekend 1-Night Trips", "tag": "Realistic-budget weekend trips near you, even when you can't go far", "format": "Shorts + long-form 6–10 min", "why": "Your face and on-location presence are the heart of travel content.", "series": "$50 weekend trip", "money": "Stay/tour affiliates, itinerary planner." },
          { "fit": "voice", "name": "No-Romance Travel Planner", "tag": "Practical travel tips with maps, itineraries and voice — no face", "format": "Long-form 6–8 min + Shorts", "why": "Maps and itinerary screens are enough, and filming pressure is low.", "series": "Day-trip route design", "money": "Itinerary templates, affiliates." },
          { "fit": "faceless", "name": "1-Minute Travel Map", "tag": "1-minute travel tips made from captions, scenery clips and maps only", "format": "Shorts 45–60 sec", "why": "Short clips you filmed plus a map are all the footage you need.", "series": "Budget travel in one line", "money": "Itinerary PDF, affiliates." }
        ],
        episodes: [
          { "fmt": "shorts", "title": "A $50 day trip near the city (quieter than peak season)", "hook": "\"A weekend route that costs $50 and is quieter than peak season.\"", "beats": ["Round-trip train/bus fare (~$20)", "Lunch + café (~$20)", "2 walking stops (under $10)"], "cta": "Save it for this weekend" },
          { "fmt": "long", "title": "1-night 2-day near-city itinerary: transport, stay and food costs", "hook": "\"The slowest part of trip prep isn't booking — it's deciding what to leave out.\"", "beats": ["Fix the route first, book the stay last", "Check before booking: refund policy, check-in time", "Track the day's spending with a budget sheet"], "cta": "Comment your departure city and I'll build a route next episode" },
          { "fmt": "shorts", "title": "3 things never to do on a trip", "hook": "\"What you regret on a trip isn't money — it's time.\"", "beats": ["Overloading day one", "Queueing only for famous restaurants", "Booking a stay far from the sights"], "cta": "Get the travel checklist from my profile link" }
        ]
      }
    }
  };

  window.CK_STR = STR;
  window.CK_NICHES = NICHES;
})();
