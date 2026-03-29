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

// ===== 카드 접기 =====
function collapseKingCard(king) {
  const card = document.getElementById(`king-card-${king.id}`);
  card.classList.remove('expanded');
  card.innerHTML = buildCollapsedHTML(king);
}

// ===== 왕 카드 토글 =====
function toggleKingCard(king) {
  const card = document.getElementById(`king-card-${king.id}`);
  if (card.classList.contains('expanded')) return;

  // 다른 열린 카드 모두 닫기
  document.querySelectorAll('.king-card.expanded').forEach(c => {
    collapseKingCard(c._king);
  });

  // 이 카드 확장
  card.classList.add('expanded');
  card.innerHTML = buildExpandedHTML(king);

  // 업적 태그 클릭 이벤트
  card.querySelectorAll('.achievement-tag').forEach(tag => {
    tag.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWikiPanel(tag.dataset.wiki, tag.dataset.label, tag);
    });
  });

  // ▲ 접기 버튼
  card.querySelector('.king-collapse-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    collapseKingCard(king);
  });
}

// ===== 초기화 (Task 9에서 교체됨) =====
document.addEventListener('DOMContentLoaded', loadKings);
