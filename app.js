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
    if (isOwn) return;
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

// ===== 초기화 =====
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
