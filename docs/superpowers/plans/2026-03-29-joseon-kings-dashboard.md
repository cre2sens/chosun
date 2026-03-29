# 조선왕조 연대기 대시보드 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 조선 27대 왕 타임라인 대시보드 — 왕 클릭 시 인라인 확장, 업적 태그 클릭 시 Wikipedia API 정보 표시

**Architecture:** 프레임워크 없는 순수 HTML/CSS/JS 정적 사이트. `kings.json`에서 데이터를 fetch해 타임라인을 렌더링하고, Wikipedia REST API로 업적 정보를 가져온다. 로컬 실행에는 `npx serve` 또는 VS Code Live Server가 필요하다.

**Tech Stack:** HTML5, CSS3 (CSS Variables, Flexbox, Grid), Vanilla JS (ES6+), Wikipedia REST API (`ko.wikipedia.org/api/rest_v1`)

---

## 파일 구조

```
c:/coding/chosun/
├── index.html       ← HTML 뼈대 (헤더, 필터바, 타임라인 컨테이너, 푸터)
├── style.css        ← 전체 스타일 (CSS 변수 → 헤더 → 타임라인 → 카드 → Wikipedia 패널 → 반응형)
├── app.js           ← 데이터 로드 → 렌더링 → 토글 → Wikipedia API → 필터/검색
└── data/
    └── kings.json   ← 조선 27대 왕 전체 데이터
```

---

### Task 1: 프로젝트 뼈대 생성

**Files:**
- Create: `c:/coding/chosun/index.html`
- Create: `c:/coding/chosun/style.css` (빈 파일)
- Create: `c:/coding/chosun/app.js` (빈 파일)
- Create: `c:/coding/chosun/data/` (디렉토리)

- [ ] **Step 1: 파일 및 디렉토리 생성**

```bash
cd c:/coding/chosun
mkdir -p data
touch style.css app.js
```

- [ ] **Step 2: index.html 작성**

`c:/coding/chosun/index.html`:
```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>조선왕조 연대기</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <header class="site-header">
    <div class="header-left">
      <h1>🏯 조선왕조 연대기</h1>
      <p class="header-subtitle">1392 ~ 1897 · 27대 왕 · 505년</p>
    </div>
    <div class="header-stats">
      <div class="stat"><span class="stat-value">27</span><span class="stat-label">왕</span></div>
      <div class="stat"><span class="stat-value">505</span><span class="stat-label">년</span></div>
      <div class="stat"><span class="stat-value">1392</span><span class="stat-label">건국</span></div>
    </div>
  </header>

  <div class="filter-bar">
    <span class="filter-label">필터:</span>
    <button class="filter-btn active" data-era="전체">전체</button>
    <button class="filter-btn" data-era="초기">초기 (1~9대)</button>
    <button class="filter-btn" data-era="중기">중기 (10~18대)</button>
    <button class="filter-btn" data-era="후기">후기 (19~27대)</button>
    <input type="text" id="search-input" class="search-input" placeholder="🔍 왕 이름 검색">
  </div>

  <main class="timeline-container">
    <div class="timeline-line"></div>
    <div id="timeline" class="timeline"></div>
  </main>

  <footer class="site-footer">
    <p>조선왕조 연대기 · 데이터 출처: 국사편찬위원회</p>
  </footer>

  <script src="app.js"></script>
</body>
</html>
```

- [ ] **Step 3: 브라우저에서 확인**

```bash
npx serve c:/coding/chosun
```
`http://localhost:3000` 접속 → 빈 페이지에 에러 없이 로드되면 정상.

- [ ] **Step 4: 커밋**

```bash
git init
git add index.html style.css app.js
git commit -m "feat: project scaffold"
```

---

### Task 2: kings.json — 조선 27대 왕 전체 데이터

**Files:**
- Create: `c:/coding/chosun/data/kings.json`

- [ ] **Step 1: kings.json 작성**

`c:/coding/chosun/data/kings.json`:
```json
[
  {
    "id": 1, "name": "태조", "title": "태조 이성계", "era": "초기",
    "reignStart": 1392, "reignEnd": 1398,
    "birthName": "이성계(李成桂)", "queen": "신덕왕후 강씨",
    "evaluation": "개국", "description": "고려를 무너뜨리고 조선을 건국한 초대 왕. 한양으로 도읍을 옮겨 500년 왕조의 기틀을 세웠다.",
    "achievements": [
      { "label": "조선 건국", "category": "정치", "wikiTitle": "조선" },
      { "label": "한양 천도", "category": "정치", "wikiTitle": "한양" },
      { "label": "과전법 시행", "category": "경제", "wikiTitle": "과전법" },
      { "label": "유교 국가 이념 채택", "category": "문화", "wikiTitle": "유교" }
    ],
    "categoryScores": { "정치": 95, "경제": 70, "문화": 60, "군사": 85 }
  },
  {
    "id": 2, "name": "정종", "title": "정종", "era": "초기",
    "reignStart": 1398, "reignEnd": 1400,
    "birthName": "이방과(李芳果)", "queen": "정안왕후 김씨",
    "evaluation": "과도기", "description": "왕자의 난 이후 왕위에 올랐으나 실권은 태종에게 있었다. 개경으로 잠시 환도하였다.",
    "achievements": [
      { "label": "2차 왕자의 난 수습", "category": "정치", "wikiTitle": "제2차 왕자의 난" },
      { "label": "개경 환도", "category": "정치", "wikiTitle": "개경" }
    ],
    "categoryScores": { "정치": 40, "경제": 30, "문화": 30, "군사": 35 }
  },
  {
    "id": 3, "name": "태종", "title": "태종", "era": "초기",
    "reignStart": 1400, "reignEnd": 1418,
    "birthName": "이방원(李芳遠)", "queen": "원경왕후 민씨",
    "evaluation": "정비", "description": "왕권 강화를 위해 사병을 혁파하고 6조 직계제를 실시. 조선의 행정·제도적 기반을 완성하였다.",
    "achievements": [
      { "label": "6조 직계제 실시", "category": "정치", "wikiTitle": "육조 직계제" },
      { "label": "사병 폐지", "category": "군사", "wikiTitle": "조선의 군사 제도" },
      { "label": "호패법 실시", "category": "정치", "wikiTitle": "호패" },
      { "label": "신문고 설치", "category": "정치", "wikiTitle": "신문고" }
    ],
    "categoryScores": { "정치": 90, "경제": 65, "문화": 50, "군사": 75 }
  },
  {
    "id": 4, "name": "세종", "title": "세종대왕", "era": "초기",
    "reignStart": 1418, "reignEnd": 1450,
    "birthName": "이도(李祹)", "queen": "소헌왕후 심씨",
    "evaluation": "성군", "description": "조선의 황금기를 이끈 성군. 한글 창제, 과학기술 발전, 음악 정비 등 문화·과학 전반에 걸쳐 탁월한 업적을 남겼다.",
    "achievements": [
      { "label": "훈민정음 창제", "category": "문화", "wikiTitle": "훈민정음" },
      { "label": "집현전 설치", "category": "문화", "wikiTitle": "집현전" },
      { "label": "측우기 발명", "category": "과학", "wikiTitle": "측우기" },
      { "label": "자격루 제작", "category": "과학", "wikiTitle": "자격루" },
      { "label": "4군 6진 개척", "category": "군사", "wikiTitle": "사군육진" },
      { "label": "아악 정비", "category": "문화", "wikiTitle": "아악" }
    ],
    "categoryScores": { "문화": 100, "과학": 95, "정치": 85, "군사": 75 }
  },
  {
    "id": 5, "name": "문종", "title": "문종", "era": "초기",
    "reignStart": 1450, "reignEnd": 1452,
    "birthName": "이향(李珦)", "queen": "현덕왕후 권씨",
    "evaluation": "단명", "description": "세종의 맏아들로 학문에 뛰어났으나 재위 2년 만에 병으로 세상을 떠났다.",
    "achievements": [
      { "label": "《고려사》 완성", "category": "문화", "wikiTitle": "고려사" },
      { "label": "화차 개발", "category": "과학", "wikiTitle": "화차 (무기)" }
    ],
    "categoryScores": { "문화": 70, "과학": 65, "정치": 55, "군사": 50 }
  },
  {
    "id": 6, "name": "단종", "title": "단종", "era": "초기",
    "reignStart": 1452, "reignEnd": 1455,
    "birthName": "이홍위(李弘暐)", "queen": "정순왕후 송씨",
    "evaluation": "비운", "description": "12세에 즉위했으나 숙부 수양대군(세조)의 계유정난으로 폐위되어 영월로 유배, 17세에 사사되었다.",
    "achievements": [
      { "label": "계유정난 (폐위)", "category": "정치", "wikiTitle": "계유정난" }
    ],
    "categoryScores": { "정치": 20, "문화": 30, "경제": 20, "군사": 10 }
  },
  {
    "id": 7, "name": "세조", "title": "세조", "era": "초기",
    "reignStart": 1455, "reignEnd": 1468,
    "birthName": "이유(李瑈)", "queen": "정희왕후 윤씨",
    "evaluation": "강권", "description": "단종을 폐위하고 왕위를 찬탈. 강력한 왕권을 바탕으로 《경국대전》 편찬을 시작하였다.",
    "achievements": [
      { "label": "《경국대전》 편찬 시작", "category": "정치", "wikiTitle": "경국대전" },
      { "label": "직전법 실시", "category": "경제", "wikiTitle": "직전법" },
      { "label": "불교 진흥", "category": "문화", "wikiTitle": "원각사 (서울)" }
    ],
    "categoryScores": { "정치": 80, "경제": 65, "문화": 55, "군사": 70 }
  },
  {
    "id": 8, "name": "예종", "title": "예종", "era": "초기",
    "reignStart": 1468, "reignEnd": 1469,
    "birthName": "이황(李晄)", "queen": "안순왕후 한씨",
    "evaluation": "단명", "description": "재위 1년 2개월로 짧은 생을 마감하였다. 《경국대전》 개정에 착수하였다.",
    "achievements": [
      { "label": "《경국대전》 개정", "category": "정치", "wikiTitle": "경국대전" },
      { "label": "남이의 옥", "category": "정치", "wikiTitle": "남이 (장군)" }
    ],
    "categoryScores": { "정치": 40, "경제": 35, "문화": 35, "군사": 30 }
  },
  {
    "id": 9, "name": "성종", "title": "성종", "era": "초기",
    "reignStart": 1469, "reignEnd": 1494,
    "birthName": "이혈(李娎)", "queen": "공혜왕후 한씨",
    "evaluation": "중흥", "description": "《경국대전》을 완성·반포하여 조선의 통치 체계를 확립하였다. 문화와 학문이 크게 꽃핀 시대.",
    "achievements": [
      { "label": "《경국대전》 완성·반포", "category": "정치", "wikiTitle": "경국대전" },
      { "label": "홍문관 설치", "category": "문화", "wikiTitle": "홍문관" },
      { "label": "《동국여지승람》 편찬", "category": "문화", "wikiTitle": "동국여지승람" }
    ],
    "categoryScores": { "정치": 85, "문화": 80, "경제": 70, "군사": 50 }
  },
  {
    "id": 10, "name": "연산군", "title": "연산군", "era": "중기",
    "reignStart": 1494, "reignEnd": 1506,
    "birthName": "이융(李㦕)", "queen": "거창 신씨",
    "evaluation": "폭군", "description": "사화를 일으켜 신하들을 숙청하고 폭정을 일삼다가 중종반정으로 폐위된 조선 최초의 폐주.",
    "achievements": [
      { "label": "무오사화", "category": "정치", "wikiTitle": "무오사화" },
      { "label": "갑자사화", "category": "정치", "wikiTitle": "갑자사화" },
      { "label": "중종반정으로 폐위", "category": "정치", "wikiTitle": "중종반정" }
    ],
    "categoryScores": { "정치": 10, "문화": 20, "경제": 15, "군사": 20 }
  },
  {
    "id": 11, "name": "중종", "title": "중종", "era": "중기",
    "reignStart": 1506, "reignEnd": 1544,
    "birthName": "이역(李懌)", "queen": "장경왕후 윤씨",
    "evaluation": "개혁", "description": "반정으로 즉위 후 조광조를 등용해 개혁을 추진하였으나 기묘사화로 혁파. 삼포왜란 등 외침도 있었다.",
    "achievements": [
      { "label": "조광조 등용과 개혁", "category": "정치", "wikiTitle": "조광조" },
      { "label": "기묘사화", "category": "정치", "wikiTitle": "기묘사화" },
      { "label": "삼포왜란", "category": "군사", "wikiTitle": "삼포왜란" }
    ],
    "categoryScores": { "정치": 60, "문화": 55, "경제": 50, "군사": 45 }
  },
  {
    "id": 12, "name": "인종", "title": "인종", "era": "중기",
    "reignStart": 1544, "reignEnd": 1545,
    "birthName": "이호(李峼)", "queen": "인성왕후 박씨",
    "evaluation": "단명", "description": "조선 역사상 가장 짧은 재위(9개월)로 즉위 직후 세상을 떠났다.",
    "achievements": [
      { "label": "재위 최단 기록 (9개월)", "category": "정치", "wikiTitle": "인종 (조선)" }
    ],
    "categoryScores": { "정치": 25, "문화": 40, "경제": 20, "군사": 10 }
  },
  {
    "id": 13, "name": "명종", "title": "명종", "era": "중기",
    "reignStart": 1545, "reignEnd": 1567,
    "birthName": "이환(李峘)", "queen": "인순왕후 심씨",
    "evaluation": "외척", "description": "어린 나이에 즉위하여 모후 문정왕후의 수렴청정 아래 을사사화가 일어났다. 임꺽정의 난이 발생하였다.",
    "achievements": [
      { "label": "을사사화", "category": "정치", "wikiTitle": "을사사화" },
      { "label": "임꺽정의 난", "category": "사회", "wikiTitle": "임꺽정" },
      { "label": "을묘왜변", "category": "군사", "wikiTitle": "을묘왜변" }
    ],
    "categoryScores": { "정치": 35, "문화": 40, "경제": 30, "군사": 35 }
  },
  {
    "id": 14, "name": "선조", "title": "선조", "era": "중기",
    "reignStart": 1567, "reignEnd": 1608,
    "birthName": "이연(李昖)", "queen": "의인왕후 박씨",
    "evaluation": "임란", "description": "임진왜란이라는 미증유의 국난을 맞았다. 이순신, 권율 등 명장을 등용해 왜군을 물리쳤으나 붕당 정치가 심화되었다.",
    "achievements": [
      { "label": "임진왜란", "category": "군사", "wikiTitle": "임진왜란" },
      { "label": "이순신 등용", "category": "군사", "wikiTitle": "이순신" },
      { "label": "붕당 정치 심화", "category": "정치", "wikiTitle": "붕당" }
    ],
    "categoryScores": { "정치": 40, "문화": 50, "경제": 30, "군사": 60 }
  },
  {
    "id": 15, "name": "광해군", "title": "광해군", "era": "중기",
    "reignStart": 1608, "reignEnd": 1623,
    "birthName": "이혼(李琿)", "queen": "문성군부인 류씨",
    "evaluation": "중립", "description": "임진왜란 후 복구에 힘쓰고 명·후금 사이에서 실용적 중립 외교를 펼쳤다. 인조반정으로 폐위된 두 번째 폐주.",
    "achievements": [
      { "label": "중립 외교", "category": "외교", "wikiTitle": "광해군" },
      { "label": "《동의보감》 완성", "category": "과학", "wikiTitle": "동의보감" },
      { "label": "대동법 실시 (경기)", "category": "경제", "wikiTitle": "대동법" },
      { "label": "인조반정으로 폐위", "category": "정치", "wikiTitle": "인조반정" }
    ],
    "categoryScores": { "정치": 50, "문화": 70, "경제": 65, "외교": 85 }
  },
  {
    "id": 16, "name": "인조", "title": "인조", "era": "중기",
    "reignStart": 1623, "reignEnd": 1649,
    "birthName": "이종(李倧)", "queen": "인열왕후 한씨",
    "evaluation": "굴욕", "description": "정묘호란과 병자호란을 겪으며 청에 굴복, 삼전도에서 치욕적인 항복 의식을 거행하였다.",
    "achievements": [
      { "label": "정묘호란", "category": "군사", "wikiTitle": "정묘호란" },
      { "label": "병자호란", "category": "군사", "wikiTitle": "병자호란" },
      { "label": "삼전도의 굴욕", "category": "외교", "wikiTitle": "삼전도의 굴욕" }
    ],
    "categoryScores": { "정치": 45, "문화": 40, "경제": 35, "군사": 30 }
  },
  {
    "id": 17, "name": "효종", "title": "효종", "era": "중기",
    "reignStart": 1649, "reignEnd": 1659,
    "birthName": "이호(李淏)", "queen": "인선왕후 장씨",
    "evaluation": "북벌", "description": "청에 볼모로 잡혀갔던 경험을 바탕으로 북벌 정책을 추진하였으나 실현하지 못하고 세상을 떠났다.",
    "achievements": [
      { "label": "북벌 정책 추진", "category": "군사", "wikiTitle": "북벌론" },
      { "label": "나선정벌", "category": "군사", "wikiTitle": "나선정벌" }
    ],
    "categoryScores": { "정치": 60, "문화": 50, "경제": 55, "군사": 70 }
  },
  {
    "id": 18, "name": "현종", "title": "현종", "era": "중기",
    "reignStart": 1659, "reignEnd": 1674,
    "birthName": "이연(李棩)", "queen": "명성왕후 김씨",
    "evaluation": "예송", "description": "효종의 상복 문제를 둘러싼 예송논쟁으로 남인·서인의 당쟁이 격화되었다. 대동법을 전국으로 확대하였다.",
    "achievements": [
      { "label": "대동법 전국 확대", "category": "경제", "wikiTitle": "대동법" },
      { "label": "예송논쟁", "category": "정치", "wikiTitle": "예송" }
    ],
    "categoryScores": { "정치": 55, "문화": 50, "경제": 70, "군사": 40 }
  },
  {
    "id": 19, "name": "숙종", "title": "숙종", "era": "후기",
    "reignStart": 1674, "reignEnd": 1720,
    "birthName": "이순(李焞)", "queen": "인경왕후 김씨",
    "evaluation": "환국", "description": "강력한 왕권을 바탕으로 환국을 통해 당파를 바꾸며 정치를 주도하였다. 상평통보를 전국 유통시켰다.",
    "achievements": [
      { "label": "환국 정치", "category": "정치", "wikiTitle": "환국" },
      { "label": "상평통보 전국 유통", "category": "경제", "wikiTitle": "상평통보" },
      { "label": "백두산정계비 건립", "category": "외교", "wikiTitle": "백두산정계비" },
      { "label": "대동법 완성", "category": "경제", "wikiTitle": "대동법" }
    ],
    "categoryScores": { "정치": 85, "경제": 80, "외교": 70, "군사": 60 }
  },
  {
    "id": 20, "name": "경종", "title": "경종", "era": "후기",
    "reignStart": 1720, "reignEnd": 1724,
    "birthName": "이윤(李昀)", "queen": "단의왕후 심씨",
    "evaluation": "병약", "description": "병약하여 재위 4년 만에 세상을 떠났다. 노론·소론의 신임사화가 일어났다.",
    "achievements": [
      { "label": "신임사화", "category": "정치", "wikiTitle": "신임사화" }
    ],
    "categoryScores": { "정치": 25, "문화": 30, "경제": 25, "군사": 20 }
  },
  {
    "id": 21, "name": "영조", "title": "영조", "era": "후기",
    "reignStart": 1724, "reignEnd": 1776,
    "birthName": "이금(李昑)", "queen": "정성왕후 서씨",
    "evaluation": "탕평", "description": "재위 52년의 최장기 집권 왕. 탕평책으로 붕당의 폐해를 억제하고 균역법을 실시하여 민생을 안정시켰다.",
    "achievements": [
      { "label": "탕평책 실시", "category": "정치", "wikiTitle": "탕평책" },
      { "label": "균역법 실시", "category": "경제", "wikiTitle": "균역법" },
      { "label": "《속대전》 편찬", "category": "정치", "wikiTitle": "속대전" },
      { "label": "사도세자 사건", "category": "정치", "wikiTitle": "사도세자" }
    ],
    "categoryScores": { "정치": 85, "경제": 80, "문화": 70, "군사": 55 }
  },
  {
    "id": 22, "name": "정조", "title": "정조", "era": "후기",
    "reignStart": 1776, "reignEnd": 1800,
    "birthName": "이산(李祘)", "queen": "효의왕후 김씨",
    "evaluation": "개혁", "description": "조선 후기 문예 부흥을 이끈 계몽 군주. 수원 화성 건설, 규장각 설치 등 문화·개혁 정치를 추진하였다.",
    "achievements": [
      { "label": "수원 화성 건설", "category": "문화", "wikiTitle": "수원 화성" },
      { "label": "규장각 설치", "category": "문화", "wikiTitle": "규장각" },
      { "label": "장용영 설치", "category": "군사", "wikiTitle": "장용영" },
      { "label": "신해통공 실시", "category": "경제", "wikiTitle": "신해통공" }
    ],
    "categoryScores": { "정치": 90, "문화": 95, "경제": 75, "군사": 70 }
  },
  {
    "id": 23, "name": "순조", "title": "순조", "era": "후기",
    "reignStart": 1800, "reignEnd": 1834,
    "birthName": "이공(李玜)", "queen": "순원왕후 김씨",
    "evaluation": "세도", "description": "11세에 즉위하여 안동 김씨의 세도정치가 시작되었다. 신유박해로 천주교 신자들이 처형되었다.",
    "achievements": [
      { "label": "세도정치 시작", "category": "정치", "wikiTitle": "세도정치" },
      { "label": "신유박해", "category": "정치", "wikiTitle": "신유박해" },
      { "label": "홍경래의 난", "category": "사회", "wikiTitle": "홍경래의 난" }
    ],
    "categoryScores": { "정치": 30, "문화": 40, "경제": 30, "군사": 25 }
  },
  {
    "id": 24, "name": "헌종", "title": "헌종", "era": "후기",
    "reignStart": 1834, "reignEnd": 1849,
    "birthName": "이환(李烉)", "queen": "효현왕후 김씨",
    "evaluation": "세도", "description": "8세에 즉위하여 세도정치가 지속되었다. 기해박해로 프랑스 신부를 포함한 천주교인들이 처형되었다.",
    "achievements": [
      { "label": "기해박해", "category": "정치", "wikiTitle": "기해박해" }
    ],
    "categoryScores": { "정치": 25, "문화": 35, "경제": 25, "군사": 20 }
  },
  {
    "id": 25, "name": "철종", "title": "철종", "era": "후기",
    "reignStart": 1849, "reignEnd": 1863,
    "birthName": "이원범(李元範)", "queen": "철인왕후 김씨",
    "evaluation": "강화도령", "description": "강화도에서 농사짓던 평범한 생활을 하다가 갑자기 왕위에 올랐다. 임술농민봉기 등 민란이 잇따랐다.",
    "achievements": [
      { "label": "임술농민봉기", "category": "사회", "wikiTitle": "임술농민봉기" }
    ],
    "categoryScores": { "정치": 20, "문화": 25, "경제": 20, "군사": 15 }
  },
  {
    "id": 26, "name": "고종", "title": "고종", "era": "후기",
    "reignStart": 1863, "reignEnd": 1907,
    "birthName": "이희(李㷩)", "queen": "명성황후 민씨",
    "evaluation": "근대", "description": "흥선대원군의 섭정 아래 개국하고 근대화를 추진하였으나 열강의 침탈 속에 대한제국을 선포하였다.",
    "achievements": [
      { "label": "흥선대원군 섭정", "category": "정치", "wikiTitle": "흥선대원군" },
      { "label": "강화도조약", "category": "외교", "wikiTitle": "강화도조약" },
      { "label": "갑신정변", "category": "정치", "wikiTitle": "갑신정변" },
      { "label": "동학농민운동", "category": "사회", "wikiTitle": "동학 농민 혁명" },
      { "label": "대한제국 선포", "category": "정치", "wikiTitle": "대한제국" }
    ],
    "categoryScores": { "정치": 55, "외교": 50, "문화": 60, "군사": 35 }
  },
  {
    "id": 27, "name": "순종", "title": "순종", "era": "후기",
    "reignStart": 1907, "reignEnd": 1910,
    "birthName": "이척(李坧)", "queen": "순명황후 민씨",
    "evaluation": "마지막", "description": "조선왕조 마지막 왕. 재위 3년 만에 한일병합조약으로 조선 왕조 518년의 역사가 막을 내렸다.",
    "achievements": [
      { "label": "한일병합조약", "category": "외교", "wikiTitle": "한일 병합 조약" },
      { "label": "조선 왕조 종말", "category": "정치", "wikiTitle": "대한제국" }
    ],
    "categoryScores": { "정치": 10, "외교": 5, "문화": 20, "군사": 5 }
  }
]
```

- [ ] **Step 2: 브라우저 콘솔에서 JSON 유효성 확인**

```bash
node -e "const d = require('./data/kings.json'); console.log('왕 수:', d.length, '/ 첫 번째:', d[0].name, '/ 마지막:', d[d.length-1].name)"
```
Expected 출력:
```
왕 수: 27 / 첫 번째: 태조 / 마지막: 순종
```

- [ ] **Step 3: 커밋**

```bash
git add data/kings.json
git commit -m "feat: add kings.json with all 27 Joseon kings data"
```

---

### Task 3: style.css — CSS 변수 + 헤더 + 필터바 + 푸터

**Files:**
- Modify: `c:/coding/chosun/style.css`

- [ ] **Step 1: style.css 전반부 작성 (변수, 리셋, 헤더, 필터바, 푸터)**

`c:/coding/chosun/style.css`:
```css
/* ===== CSS 변수 ===== */
:root {
  --bg: #f8f5f0;
  --surface: #ffffff;
  --border: #e2d9c9;
  --border-active: #c5a468;
  --gold: #c5a468;
  --gold-light: #e8c87a;
  --text-dark: #2d3748;
  --text-mid: #718096;
  --text-light: #a0aec0;
  --text-label: #9f8060;
  --header-bg: #2d3748;
  --tag-culture-bg: #fef9ee; --tag-culture-text: #9f6000; --tag-culture-border: #f0d080;
  --tag-science-bg: #f0f7ff; --tag-science-text: #2563eb; --tag-science-border: #bfdbfe;
  --tag-military-bg: #fff1f2; --tag-military-text: #be123c; --tag-military-border: #fecdd3;
  --tag-diplomacy-bg: #f0fdf4; --tag-diplomacy-text: #16a34a; --tag-diplomacy-border: #bbf7d0;
  --tag-politics-bg: #f5f3ff; --tag-politics-text: #7c3aed; --tag-politics-border: #ddd6fe;
  --tag-economy-bg: #fff7ed; --tag-economy-text: #c2410c; --tag-economy-border: #fed7aa;
  --tag-society-bg: #f0fdfa; --tag-society-text: #0f766e; --tag-society-border: #99f6e4;
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.1);
  --shadow-gold: 0 4px 12px rgba(197,164,104,0.25);
  --radius: 8px;
  --transition: 0.25s ease;
}

/* ===== 리셋 ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { background: var(--bg); color: var(--text-dark); font-family: 'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif; line-height: 1.6; }
button { cursor: pointer; border: none; background: none; font-family: inherit; }

/* ===== 헤더 ===== */
.site-header {
  background: var(--header-bg);
  color: #fff;
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.site-header h1 { font-size: 22px; font-weight: 700; }
.header-subtitle { font-size: 13px; color: var(--text-light); margin-top: 4px; }
.header-stats { display: flex; gap: 28px; }
.stat { text-align: center; }
.stat-value { display: block; font-size: 24px; font-weight: 700; color: var(--gold); line-height: 1; }
.stat-label { font-size: 12px; color: var(--text-light); }

/* ===== 필터바 ===== */
.filter-bar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 10px 40px;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.filter-label { font-size: 13px; color: var(--text-label); margin-right: 4px; }
.filter-btn {
  padding: 4px 14px;
  border-radius: 16px;
  font-size: 13px;
  border: 1px solid var(--border);
  color: var(--text-mid);
  background: var(--bg);
  transition: all var(--transition);
}
.filter-btn:hover { border-color: var(--gold); color: var(--gold); }
.filter-btn.active {
  background: var(--gold);
  border-color: var(--gold);
  color: #fff;
  font-weight: 600;
}
.search-input {
  margin-left: auto;
  padding: 5px 14px;
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 13px;
  outline: none;
  background: var(--bg);
  color: var(--text-dark);
  transition: border-color var(--transition);
  width: 180px;
}
.search-input:focus { border-color: var(--gold); }

/* ===== 푸터 ===== */
.site-footer {
  background: var(--header-bg);
  color: var(--text-light);
  text-align: center;
  padding: 14px;
  font-size: 12px;
  margin-top: 60px;
}
```

- [ ] **Step 2: 브라우저에서 확인**

`npx serve c:/coding/chosun` 후 `http://localhost:3000` 접속.
헤더(어두운 배경에 흰 글씨 + 금색 통계), 필터 버튼, 입력창, 푸터가 스타일대로 보이면 정상.

- [ ] **Step 3: 커밋**

```bash
git add style.css
git commit -m "feat: add header, filter bar, footer styles"
```

---

### Task 4: style.css — 타임라인 레이아웃 + 왕 카드 (접힘 상태)

**Files:**
- Modify: `c:/coding/chosun/style.css`

- [ ] **Step 1: 타임라인 + 왕 카드 CSS 추가** (style.css 하단에 추가)

```css
/* ===== 타임라인 컨테이너 ===== */
.timeline-container {
  position: relative;
  max-width: 900px;
  margin: 40px auto;
  padding: 0 20px;
}
.timeline-line {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--border);
  transform: translateX(-50%);
}
.timeline { display: flex; flex-direction: column; gap: 0; }

/* ===== 타임라인 행 ===== */
.timeline-row {
  display: flex;
  align-items: flex-start;
  position: relative;
  min-height: 60px;
  margin-bottom: 8px;
}
.timeline-row.left  { flex-direction: row; }
.timeline-row.right { flex-direction: row-reverse; }

/* 왕 카드를 감싸는 셀 (왼쪽 또는 오른쪽) */
.timeline-cell {
  flex: 1;
  display: flex;
  justify-content: flex-end;
  padding-right: 32px;
}
.timeline-row.right .timeline-cell {
  justify-content: flex-start;
  padding-right: 0;
  padding-left: 32px;
}
.timeline-empty { flex: 1; } /* 반대쪽 빈 공간 */

/* 중앙 노드 */
.timeline-node {
  width: 14px;
  height: 14px;
  background: var(--gold);
  border-radius: 50%;
  border: 3px solid var(--surface);
  box-shadow: 0 0 0 2px var(--gold);
  flex-shrink: 0;
  z-index: 1;
  margin-top: 18px;
  position: relative;
}

/* ===== 왕 카드 — 접힘 상태 ===== */
.king-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 12px 16px;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: border-color var(--transition), box-shadow var(--transition);
  width: 200px;
  user-select: none;
}
.king-card:hover {
  border-color: var(--gold);
  box-shadow: var(--shadow-gold);
}
.king-card.expanded {
  border-color: var(--gold);
  border-width: 2px;
  box-shadow: var(--shadow-gold);
  width: 320px;
}
.king-era-label  { font-size: 11px; color: var(--text-label); margin-bottom: 2px; }
.king-name       { font-size: 16px; font-weight: 700; color: var(--text-dark); }
.king-reign      { font-size: 12px; color: var(--text-light); margin-top: 2px; }
```

- [ ] **Step 2: 브라우저 확인**

타임라인은 아직 JS가 없으므로 빈 상태. 스타일 파일에 CSS 오류가 없으면 정상.

- [ ] **Step 3: 커밋**

```bash
git add style.css
git commit -m "feat: add timeline layout and collapsed king card styles"
```

---

### Task 5: style.css — 확장 카드 + 업적 태그 + Wikipedia 패널 + 반응형

**Files:**
- Modify: `c:/coding/chosun/style.css`

- [ ] **Step 1: 확장 카드, 태그, Wikipedia, 반응형 CSS 추가** (style.css 하단에 추가)

```css
/* ===== 확장 카드 내부 ===== */
.king-expanded-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.king-expanded-title { display: flex; align-items: center; gap: 8px; }
.king-crown  { font-size: 20px; }
.king-full-name { font-size: 15px; font-weight: 700; color: var(--text-dark); }
.king-full-info { font-size: 11px; color: var(--text-label); }
.king-collapse-btn { font-size: 13px; color: var(--text-light); background: none; border: none; cursor: pointer; padding: 2px 6px; }
.king-collapse-btn:hover { color: var(--gold); }

/* 통계 3종 */
.king-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 14px;
}
.king-stat-item {
  background: var(--bg);
  border-radius: 6px;
  padding: 8px 6px;
  text-align: center;
}
.king-stat-value { font-size: 20px; font-weight: 700; color: var(--gold); line-height: 1; display: block; }
.king-stat-label { font-size: 10px; color: var(--text-label); margin-top: 3px; display: block; }

/* 업적 섹션 제목 */
.section-title { font-size: 11px; color: var(--text-mid); margin-bottom: 8px; font-weight: 600; }

/* 업적 태그 */
.achievements-list { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
.achievement-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all var(--transition);
}
.achievement-tag:hover { opacity: 0.85; transform: translateY(-1px); }
.achievement-tag.active { border-width: 2px; font-weight: 700; }
.achievement-tag .tag-arrow { font-size: 9px; }

/* 카테고리별 태그 색상 */
.tag-문화     { background: var(--tag-culture-bg);   color: var(--tag-culture-text);   border-color: var(--tag-culture-border);   }
.tag-과학     { background: var(--tag-science-bg);   color: var(--tag-science-text);   border-color: var(--tag-science-border);   }
.tag-군사     { background: var(--tag-military-bg);  color: var(--tag-military-text);  border-color: var(--tag-military-border);  }
.tag-외교     { background: var(--tag-diplomacy-bg); color: var(--tag-diplomacy-text); border-color: var(--tag-diplomacy-border); }
.tag-정치     { background: var(--tag-politics-bg);  color: var(--tag-politics-text);  border-color: var(--tag-politics-border);  }
.tag-경제     { background: var(--tag-economy-bg);   color: var(--tag-economy-text);   border-color: var(--tag-economy-border);   }
.tag-사회     { background: var(--tag-society-bg);   color: var(--tag-society-text);   border-color: var(--tag-society-border);   }

/* Wikipedia 인라인 패널 */
.wiki-panel {
  background: var(--surface);
  border: 1px solid var(--border-active);
  border-left: 3px solid var(--gold);
  border-radius: 0 6px 6px 0;
  padding: 10px 12px;
  margin-top: 4px;
  margin-bottom: 8px;
  font-size: 12px;
  animation: slideDown 0.2s ease;
}
@keyframes slideDown {
  from { opacity: 0; transform: translateY(-6px); }
  to   { opacity: 1; transform: translateY(0); }
}
.wiki-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}
.wiki-panel-title { font-weight: 700; color: var(--text-dark); font-size: 13px; }
.wiki-badge {
  font-size: 9px;
  background: #f0f7ff;
  color: #2563eb;
  border-radius: 4px;
  padding: 1px 6px;
}
.wiki-extract {
  color: var(--text-mid);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
  max-height: calc(1.6em * 4);
  margin-bottom: 6px;
}
.wiki-link { font-size: 11px; color: var(--gold); text-decoration: none; font-weight: 600; }
.wiki-link:hover { text-decoration: underline; }
.wiki-loading { color: var(--text-light); font-style: italic; }
.wiki-error   { color: #be123c; }

/* 카테고리 점수 바 */
.category-bars { display: flex; flex-direction: column; gap: 6px; }
.category-bar-row { display: flex; align-items: center; gap: 8px; }
.category-bar-label { font-size: 11px; color: var(--text-label); width: 32px; flex-shrink: 0; }
.category-bar-track {
  flex: 1;
  height: 6px;
  background: var(--border);
  border-radius: 3px;
  overflow: hidden;
}
.category-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--gold), var(--gold-light));
  border-radius: 3px;
  transition: width 0.6s ease;
}
.category-bar-pct { font-size: 10px; color: var(--text-light); width: 28px; text-align: right; }

/* ===== 반응형 — 모바일 768px 이하 ===== */
@media (max-width: 768px) {
  .site-header { padding: 16px 20px; flex-wrap: wrap; gap: 12px; }
  .header-stats { gap: 16px; }
  .filter-bar { padding: 8px 16px; }
  .search-input { margin-left: 0; width: 100%; }
  .timeline-container { margin: 20px auto; padding: 0 16px; }
  .timeline-line { left: 16px; transform: none; }
  .timeline-row, .timeline-row.right { flex-direction: column; align-items: flex-start; padding-left: 40px; }
  .timeline-cell, .timeline-row.right .timeline-cell { justify-content: flex-start; padding: 0; }
  .timeline-node { position: absolute; left: -32px; top: 14px; }
  .timeline-empty { display: none; }
  .king-card { width: 100%; }
  .king-card.expanded { width: 100%; }
}
```

- [ ] **Step 2: 커밋**

```bash
git add style.css
git commit -m "feat: add expanded card, tags, wiki panel, responsive styles"
```

---

### Task 6: app.js — 렌더링 함수 (buildCollapsedHTML, renderKingCard, renderTimeline, loadKings)

**Files:**
- Modify: `c:/coding/chosun/app.js`

- [ ] **Step 1: app.js 작성**

`c:/coding/chosun/app.js`:
```javascript
// ===== 전역 상태 =====
let allKings = [];
let activeEra = '전체';
let searchQuery = '';
const wikiCache = {};

// ===== 카테고리 → CSS 클래스 매핑 =====
const CATEGORY_CLASS = {
  '문화': 'tag-문화', '과학': 'tag-과학', '군사': 'tag-군사',
  '외교': 'tag-외교', '정치': 'tag-정치', '경제': 'tag-경제', '사회': 'tag-사회'
};

// ===== 접힘 상태 HTML =====
function buildCollapsedHTML(king) {
  return `
    <div class="king-era-label">${king.id}대</div>
    <div class="king-name">${king.title || king.name}</div>
    <div class="king-reign">${king.reignStart} ~ ${king.reignEnd}</div>
  `;
}

// ===== 왕 카드 요소 생성 =====
// 카드 click 리스너는 한 번만 등록. toggleKingCard가 확장/접힘 상태를 직접 관리.
function renderKingCard(king) {
  const card = document.createElement('div');
  card.className = 'king-card';
  card.id = `king-card-${king.id}`;
  card._king = king;
  card.innerHTML = buildCollapsedHTML(king);
  card.addEventListener('click', () => toggleKingCard(king));
  return card;
}

// ===== 왕 행(row) 생성 =====
function renderKingRow(king, side) {
  const row = document.createElement('div');
  row.className = `timeline-row ${side}`;
  row.dataset.kingId = king.id;

  const cell = document.createElement('div');
  cell.className = 'timeline-cell';
  cell.appendChild(renderKingCard(king));

  const node = document.createElement('div');
  node.className = 'timeline-node';

  const empty = document.createElement('div');
  empty.className = 'timeline-empty';

  row.appendChild(cell);
  row.appendChild(node);
  row.appendChild(empty);
  return row;
}

// ===== 타임라인 전체 렌더링 =====
function renderTimeline(kings) {
  const container = document.getElementById('timeline');
  container.innerHTML = '';
  kings.forEach((king, idx) => {
    const side = idx % 2 === 0 ? 'left' : 'right';
    container.appendChild(renderKingRow(king, side));
  });
}

// ===== 데이터 로드 =====
async function loadKings() {
  const res = await fetch('data/kings.json');
  allKings = await res.json();
  renderTimeline(allKings);
}

// ===== 초기화 (이후 Task에서 교체됨) =====
document.addEventListener('DOMContentLoaded', loadKings);
```

- [ ] **Step 2: 브라우저에서 확인**

```bash
npx serve c:/coding/chosun
```
`http://localhost:3000` 접속 후:
- 타임라인에 27개 왕 카드가 좌우 교차로 표시되는지 확인
- 각 카드에 대수, 왕명, 재위기간이 표시되는지 확인
- 클릭해도 아직 아무 반응 없음 (toggleKingCard 미구현)

- [ ] **Step 3: 커밋**

```bash
git add app.js
git commit -m "feat: render timeline with all 27 kings"
```

---

### Task 7: app.js — buildExpandedHTML() + toggleKingCard() + collapseKingCard()

**Files:**
- Modify: `c:/coding/chosun/app.js`

- [ ] **Step 1: buildExpandedHTML, collapseKingCard, toggleKingCard 추가**

`// ===== 초기화 =====` 바로 위에 아래 코드를 삽입:

```javascript
// ===== 확장 상태 HTML =====
function buildExpandedHTML(king) {
  const reignYears = king.reignEnd - king.reignStart;
  const achievementCount = (king.achievements || []).length;
  const evaluation = king.evaluation || '—';

  const tagsHTML = (king.achievements || []).map(a => `
    <span class="achievement-tag ${CATEGORY_CLASS[a.category] || ''}"
          data-wiki="${a.wikiTitle}"
          data-label="${a.label}">
      ${a.label} <span class="tag-arrow">▶</span>
    </span>
  `).join('');

  const barsHTML = king.categoryScores
    ? Object.entries(king.categoryScores).map(([cat, score]) => `
        <div class="category-bar-row">
          <span class="category-bar-label">${cat}</span>
          <div class="category-bar-track">
            <div class="category-bar-fill" style="width:${score}%"></div>
          </div>
          <span class="category-bar-pct">${score}%</span>
        </div>
      `).join('')
    : '';

  return `
    <div class="king-expanded-header">
      <div class="king-expanded-title">
        <span class="king-crown">👑</span>
        <div>
          <div class="king-full-name">${king.title || king.name}</div>
          <div class="king-full-info">제 ${king.id}대 · ${king.reignStart} ~ ${king.reignEnd}</div>
        </div>
      </div>
      <button class="king-collapse-btn" title="접기">▲</button>
    </div>
    <div class="king-stats">
      <div class="king-stat-item">
        <span class="king-stat-value">${reignYears}</span>
        <span class="king-stat-label">재위년</span>
      </div>
      <div class="king-stat-item">
        <span class="king-stat-value">${achievementCount}</span>
        <span class="king-stat-label">주요 업적</span>
      </div>
      <div class="king-stat-item">
        <span class="king-stat-value">${evaluation}</span>
        <span class="king-stat-label">평가</span>
      </div>
    </div>
    <div class="section-title">🏆 주요 업적</div>
    <div class="achievements-list">${tagsHTML}</div>
    ${barsHTML ? `<div class="section-title">📊 업적 카테고리</div><div class="category-bars">${barsHTML}</div>` : ''}
  `;
}

// ===== 카드 접기 (▲ 버튼용) =====
// card의 click 리스너는 renderKingCard에서 한 번만 등록되므로 여기서 재등록하지 않는다.
function collapseKingCard(king) {
  const card = document.getElementById(`king-card-${king.id}`);
  card.classList.remove('expanded');
  card.innerHTML = buildCollapsedHTML(king);
}

// ===== 왕 카드 토글 =====
// 카드 배경 클릭 시: 다른 카드 닫고 이 카드 확장 (이미 확장됐으면 무시).
// 닫기는 ▲ 버튼 전용.
function toggleKingCard(king) {
  const card = document.getElementById(`king-card-${king.id}`);
  if (card.classList.contains('expanded')) return; // 이미 열려있으면 무시

  // 다른 열린 카드 모두 닫기
  document.querySelectorAll('.king-card.expanded').forEach(c => {
    collapseKingCard(c._king);
  });

  // 이 카드 확장
  card.classList.add('expanded');
  card.innerHTML = buildExpandedHTML(king);

  // 업적 태그 클릭 이벤트 (카드 click 버블링 차단)
  card.querySelectorAll('.achievement-tag').forEach(tag => {
    tag.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWikiPanel(tag.dataset.wiki, tag.dataset.label, tag);
    });
  });

  // ▲ 접기 버튼 (카드 click 버블링 차단)
  card.querySelector('.king-collapse-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    collapseKingCard(king);
  });
}
```

- [ ] **Step 2: 브라우저에서 확인**

1. 왕 카드 클릭 → 통계 3종, 업적 태그, 카테고리 바가 펼쳐지는지 확인
2. ▲ 버튼 클릭 → 카드가 다시 접히는지 확인
3. 다른 왕 카드 클릭 → 기존 카드 자동으로 닫히고 새 카드 열리는지 확인
4. 이미 열린 카드 배경 클릭 → 아무 반응 없는지 확인 (닫기는 ▲ 전용)

- [ ] **Step 3: 커밋**

```bash
git add app.js
git commit -m "feat: implement inline king card expand/collapse"
```

---

### Task 8: app.js — fetchWiki() + toggleWikiPanel() (Wikipedia API)

**Files:**
- Modify: `c:/coding/chosun/app.js`

- [ ] **Step 1: fetchWiki()와 toggleWikiPanel() 추가** (app.js의 `// ===== 초기화 =====` 위에 추가)

```javascript
// ===== Wikipedia API =====
async function fetchWiki(wikiTitle) {
  if (wikiCache[wikiTitle]) return wikiCache[wikiTitle];
  const url = `https://ko.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('not found');
    const data = await res.json();
    wikiCache[wikiTitle] = data;
    return data;
  } catch {
    return null;
  }
}

// ===== Wikipedia 패널 토글 =====
async function toggleWikiPanel(wikiTitle, label, tagEl) {
  // 이미 열려있는 패널 닫기
  const existingPanel = tagEl.parentElement.querySelector('.wiki-panel');
  if (existingPanel) {
    const isOwn = tagEl.classList.contains('active') &&
                  existingPanel.dataset.wiki === wikiTitle;
    existingPanel.remove();
    tagEl.parentElement.querySelectorAll('.achievement-tag').forEach(t => {
      t.classList.remove('active');
      const arrow = t.querySelector('.tag-arrow');
      if (arrow) arrow.textContent = '▶';
    });
    if (isOwn) return; // 같은 태그 재클릭 → 닫기만 하고 종료
  }

  // 태그 활성화
  tagEl.classList.add('active');
  const arrow = tagEl.querySelector('.tag-arrow');
  if (arrow) arrow.textContent = '▼';

  // 로딩 패널 삽입
  const panel = document.createElement('div');
  panel.className = 'wiki-panel';
  panel.dataset.wiki = wikiTitle;
  panel.innerHTML = `
    <div class="wiki-panel-header">
      <span class="wiki-panel-title">📖 ${label}</span>
      <span class="wiki-badge">Wikipedia</span>
    </div>
    <p class="wiki-loading">정보를 불러오는 중...</p>
  `;
  tagEl.insertAdjacentElement('afterend', panel);

  // API 호출
  const data = await fetchWiki(wikiTitle);
  if (!data) {
    panel.innerHTML = `
      <div class="wiki-panel-header">
        <span class="wiki-panel-title">📖 ${label}</span>
        <span class="wiki-badge">Wikipedia</span>
      </div>
      <p class="wiki-error">Wikipedia에서 정보를 찾을 수 없습니다.</p>
    `;
    return;
  }

  const extract = data.extract ? data.extract.slice(0, 300) : '';
  const pageUrl = data.content_urls?.desktop?.page || `https://ko.wikipedia.org/wiki/${encodeURIComponent(wikiTitle)}`;

  panel.innerHTML = `
    <div class="wiki-panel-header">
      <span class="wiki-panel-title">📖 ${data.title}</span>
      <span class="wiki-badge">Wikipedia</span>
    </div>
    <p class="wiki-extract">${extract}${data.extract && data.extract.length > 300 ? '...' : ''}</p>
    <a class="wiki-link" href="${pageUrl}" target="_blank" rel="noopener">→ Wikipedia에서 더 보기</a>
  `;
}
```

- [ ] **Step 2: 브라우저에서 확인**

1. 왕 카드 확장 후 업적 태그 클릭 → 로딩 메시지 표시 후 Wikipedia 요약 내용이 표시되는지 확인
2. 같은 태그 재클릭 → 패널이 닫히는지 확인
3. 다른 태그 클릭 → 기존 패널이 닫히고 새 패널이 열리는지 확인
4. 존재하지 않을 수 있는 wikiTitle 테스트 → 에러 메시지 표시 확인

- [ ] **Step 3: 커밋**

```bash
git add app.js
git commit -m "feat: implement Wikipedia API inline panel with caching"
```

---

### Task 9: app.js — filterKings() + 이벤트 리스너

**Files:**
- Modify: `c:/coding/chosun/app.js`

- [ ] **Step 1: filterKings()와 이벤트 리스너 추가** (app.js의 `// ===== 초기화 =====` 위에 추가)

```javascript
// ===== 필터 + 검색 =====
function filterKings() {
  const filtered = allKings.filter(king => {
    const eraMatch = activeEra === '전체' || king.era === activeEra;
    const searchMatch = searchQuery === '' ||
      king.name.includes(searchQuery) ||
      (king.title || '').includes(searchQuery);
    return eraMatch && searchMatch;
  });
  renderTimeline(filtered);
}
```

- [ ] **Step 2: DOMContentLoaded 이벤트 핸들러 교체**

기존:
```javascript
document.addEventListener('DOMContentLoaded', loadKings);
```

교체:
```javascript
document.addEventListener('DOMContentLoaded', async () => {
  await loadKings();

  // 시대 필터 버튼
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeEra = btn.dataset.era;
      filterKings();
    });
  });

  // 이름 검색
  document.getElementById('search-input').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    filterKings();
  });
});
```

- [ ] **Step 3: 브라우저에서 확인**

1. "초기" 버튼 클릭 → 1~9대(태조~성종)만 표시되는지 확인
2. "중기" 버튼 → 10~18대만 표시, "후기" → 19~27대만 표시
3. "전체" 버튼 → 다시 27명 모두 표시
4. 검색창에 "세종" 입력 → 세종 카드만 표시되는지 확인
5. "종" 입력 → 이름에 "종"이 포함된 왕들(정종, 세종, 중종...)이 표시되는지 확인

- [ ] **Step 4: 커밋**

```bash
git add app.js
git commit -m "feat: implement era filter and king name search"
```

---

### Task 10: 최종 검증

- [ ] **Step 1: `npx serve c:/coding/chosun` 실행 후 전체 체크리스트 확인**

```
□ 27명 왕 카드가 타임라인에 좌우 교차로 모두 표시됨
□ 왕 카드 hover 시 금색 테두리로 변경됨
□ 왕 카드 클릭 → 통계(재위년·업적수·평가) + 업적 태그 + 카테고리 바가 펼쳐짐
□ ▲ 접기 버튼 클릭 → 카드가 접힘
□ 다른 카드 클릭 → 기존 열린 카드 자동으로 닫힘
□ 업적 태그 클릭 → Wikipedia 로딩 표시 후 요약 패널 표시됨
□ 같은 태그 재클릭 → Wikipedia 패널 토글(닫힘)
□ 다른 태그 클릭 → 기존 패널 닫히고 새 패널 열림
□ "Wikipedia에서 더 보기" 링크 클릭 → 새 탭에서 Wikipedia 페이지 열림
□ 시대 필터 버튼 (초기/중기/후기/전체) 동작 확인
□ 이름 검색 실시간 필터링 동작 확인
□ 필터 + 검색 AND 조건 동작 확인 (예: "중기" 필터 + "종" 검색)
□ 브라우저 창 768px 이하로 줄이면 단일 컬럼으로 전환됨
```

- [ ] **Step 2: 최종 커밋**

```bash
git add -A
git commit -m "feat: complete Joseon kings dashboard with Wikipedia integration"
```

---

## 빠른 참조

### 로컬 실행
```bash
npx serve c:/coding/chosun
# 또는 VS Code Live Server 확장 → index.html 우클릭 → Open with Live Server
```

### 함수 의존 관계
```
loadKings()
  └─ renderTimeline(kings)
       └─ renderKingRow(king, side)
            └─ renderKingCard(king)
                 └─ toggleKingCard(king)  [클릭 이벤트]
                      ├─ buildCollapsedHTML(king)
                      ├─ buildExpandedHTML(king)
                      └─ toggleWikiPanel(wikiTitle, label, tagEl)  [태그 클릭]
                           └─ fetchWiki(wikiTitle)

filterKings()
  └─ renderTimeline(filtered)
```

### CSS 변수 위치
모든 색상·크기·그림자는 `style.css` 상단 `:root { }` 블록에서 수정 가능.
