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

// ===== 초기화 (Task 9에서 교체됨) =====
document.addEventListener('DOMContentLoaded', loadKings);
