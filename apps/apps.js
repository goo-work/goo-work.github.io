/* tools/build.mjs가 만든 공개용 목록. 원본은 apps/apps.js */
window.SITE = {
 "name": "앱·웹",
 "tagline": "직접 만든 앱과 웹",
 "unit": "앱·웹",
 "about": "무엇을 하나",
 "go": {
  "web": "바로 열기"
 },
 "labels": {
  "device": "쓰는 기기",
  "genre": "분류",
  "players": "누구를 위해",
  "live": "바로 써 보기"
 },
 "look": "light",
 "contact": "goowork40@gmail.com",
 "featured": "manse"
};
window.GAMES = [
 {
  "id": "manse",
  "live": true,
  "title": "홍연 만세력",
  "kind": "web",
  "url": "run/manse/index.html",
  "state": "사용 가능",
  "genre": "사주, 궁합, 길일",
  "players": "사주가 궁금한 누구나",
  "device": "PC, 휴대폰",
  "pitch": "생년월일만 넣으면 내 사주와 궁합, 좋은 날을 바로 풀어 줍니다.",
  "color": "#a8321b",
  "ground": "#fbe3d8",
  "wide": "img/manse/wide.webp",
  "card": "img/manse/card.webp",
  "tall": "img/manse/tall.webp",
  "icon": "img/manse/icon.webp",
  "about": [
   "내 사주, 궁합 보기, 길일 찾기 세 가지를 합니다. 사주팔자와 오행은 물론 오늘과 이번 달, 올해의 흐름까지 쉬운 말로 풀어 줍니다.",
   "계산은 전부 지금 쓰는 기기 안에서 끝납니다. 넣은 생년월일은 저장하거나 보내지 않습니다."
  ],
  "features": [
   [
    "절기로 나누는 달과 해",
    "달력이 아니라 절입일과 입춘을 기준으로 계산합니다."
   ],
   [
    "둘이 좋은 날 찾기",
    "두 사람의 일진이 함께 좋은 날을 골라 줍니다."
   ],
   [
    "공유 카드",
    "생년월일 없이 결과만 담은 이미지로 저장합니다."
   ]
  ],
  "shots": [
   [
    "img/manse/a.webp",
    "내 사주 결과 (예시 생일)"
   ],
   [
    "img/manse/b.webp",
    "올해의 흐름과 오행 분포"
   ]
  ],
  "note": "화면의 사주는 예시로 넣은 1990년 1월 1일의 결과입니다.",
  "updates": [
   [
    "2026-08-11",
    "마지막 빌드"
   ],
   [
    "2026-08-07",
    "첫 버전 완성"
   ]
  ]
 },
 {
  "id": "hongyeon",
  "title": "홍연",
  "kind": "android",
  "url": "",
  "state": "출시 준비 중",
  "genre": "사주 소개팅",
  "players": "사주로 인연을 찾는 사람",
  "device": "안드로이드 휴대폰",
  "pitch": "사주가 맞는 사람을 소개받고, 대화하고, 실제로 만나는 소개팅 앱.",
  "color": "#a8321b",
  "ground": "#f4ead9",
  "wide": "img/hongyeon/wide.webp",
  "card": "img/hongyeon/card.webp",
  "tall": "img/hongyeon/tall.webp",
  "icon": "img/hongyeon/icon.webp",
  "about": [
   "매일 오늘의 인연을 소개합니다. 궁합 점수만 보여 주지 않고, 어디가 맞고 어디를 조심할지 항목별로 알려 줍니다.",
   "마음이 통하면 채팅으로 이어집니다. 첫마디를 제안하고, 두 사람에게 좋은 날을 찾아 만남까지 거듭니다."
  ],
  "features": [
   [
    "항목별 궁합",
    "오행, 일간, 일지, 띠를 나눠서 봅니다."
   ],
   [
    "데이트 길일",
    "채팅방에서 두 사람에게 좋은 날을 알려 줍니다."
   ],
   [
    "안심 장치",
    "신고와 차단, 매칭 전 사진 흐림을 넣었습니다."
   ]
  ],
  "shots": [
   [
    "img/hongyeon/deck.webp",
    "오늘의 인연"
   ],
   [
    "img/hongyeon/chat.webp",
    "채팅"
   ]
  ],
  "note": "화면 속 인물은 시험용 가상 인물입니다.",
  "updates": [
   [
    "2026-08-07",
    "데이트 길일, 첫마디 제안, 사진 흐림 추가"
   ]
  ]
 },
 {
  "id": "hanguksa",
  "title": "한국사 암기 꿀팁",
  "kind": "android",
  "url": "",
  "state": "개발 중",
  "genre": "한국사 공부",
  "players": "한국사 시험을 준비하는 사람",
  "device": "안드로이드 휴대폰",
  "pitch": "한국사를 시대별 암기 코드로 외우고, 직접 써서 확인하는 공부 앱.",
  "color": "#2f5a48",
  "ground": "#dfe6dc",
  "wide": "img/hanguksa/wide.webp",
  "tall": "img/hanguksa/tall.webp",
  "icon": "img/hanguksa/icon.webp",
  "about": [
   "선사 시대부터 현대까지 시대별로 나눠 외웁니다. 카드를 넘기며 익히고, 외운 것은 빼고 남은 것만 다시 볼 수 있습니다.",
   "퀴즈는 보기에서 고르지 않습니다. 외우는 법과 키워드를 직접 쓰면 앱이 채점합니다."
  ],
  "features": [
   [
    "써서 푸는 퀴즈",
    "틀린 문제만 모아 다시 풉니다."
   ],
   [
    "시대별 진도",
    "어느 시대를 얼마나 외웠는지 보여 줍니다."
   ],
   [
    "시대를 닮은 유물",
    "첨성대, 청자, 달항아리가 시대를 안내합니다."
   ]
  ],
  "shots": [
   [
    "img/hanguksa/card.webp",
    "암기 카드 뒷면 (디자인 개편 전 화면)"
   ]
  ],
  "note": "큰 그림은 앱에 쓰는 유물 그림을 모은 것입니다.",
  "updates": [
   [
    "2026-10-26",
    "박물관 도록 느낌으로 디자인 개편, 직접 쓰는 퀴즈로 변경"
   ],
   [
    "2026-10-25",
    "암기 카드, 시대별 진도, 검색 추가"
   ]
  ]
 }
];
