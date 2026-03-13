/* =============================================
   MONO:HAUS — App Logic
   ============================================= */

// ---- PRODUCT DATA ----
const PRODUCTS = [
  // 책상
  {
    id: 'desk-001', category: '책상',
    name: 'Plane Writing Desk',
    price: 480000,
    colors: ['Ivory White', 'Warm Grey', 'Matte Black', 'Natural Oak'],
    colorHex: ['#f5f0e8','#b0a8a0','#1a1a1a','#c8a87a'],
    dimensions: '120 × 60 × 74 cm',
    materials: '파우더 코팅 스틸 프레임, MDF 상판',
    description: '군더더기 없는 직선 실루엣의 작업 책상. 파우더 코팅 스틸 프레임과 MDF 상판의 조합으로 견고함과 미니멀함을 동시에 구현했습니다.',
    badge: 'New', bgColor: '#eeebe6',
    imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'desk-002', category: '책상',
    name: 'Draft Studio Desk',
    price: 620000,
    colors: ['Off White', 'Slate Grey', 'Charcoal'],
    colorHex: ['#f0ede8','#8a9098','#3a3a3a'],
    dimensions: '140 × 70 × 75 cm',
    materials: '자작나무 합판, 파우더 코팅 스틸',
    description: '사이드 선반이 통합된 스튜디오형 데스크. 케이블 정리 홀과 내장 선반으로 작업 공간을 깔끔하게 유지할 수 있습니다.',
    badge: null, bgColor: '#e8e5e0',
    imageUrl: 'https://images.unsplash.com/photo-1593642632632-72792831c573?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'desk-003', category: '책상',
    name: 'Frame Corner Desk',
    price: 890000,
    colors: ['Pure White', 'Ash Grey', 'Matte Black'],
    colorHex: ['#f8f8f8','#9a9a9a','#1a1a1a'],
    dimensions: '160 × 80 × 74 cm',
    materials: '라커 처리 MDF, 알루미늄 다리',
    description: 'L자형 코너 구조로 넓은 작업 영역을 확보한 프리미엄 데스크. 모듈형 설계로 다양한 공간 배치가 가능합니다.',
    badge: 'Best', bgColor: '#e2e2e2',
    imageUrl: 'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?auto=format&fit=crop&w=600&q=80',
  },
  // 탁자
  {
    id: 'table-001', category: '탁자',
    name: 'Slab Coffee Table',
    price: 520000,
    colors: ['Warm White', 'Light Grey', 'Dark Grey'],
    colorHex: ['#f0ece6','#c8c8c8','#666'],
    dimensions: '110 × 55 × 38 cm',
    materials: '파이버 시멘트 상판, 파우더 코팅 스틸 다리',
    description: '두툼한 상판이 인상적인 로우 커피 테이블. 콘크리트 텍스처의 표면 마감이 공간에 무게감 있는 포인트를 더합니다.',
    badge: 'New', bgColor: '#e8e6e2',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'table-002', category: '탁자',
    name: 'Slim Side Table',
    price: 195000,
    colors: ['White', 'Black', 'Warm Sand', 'Dusty Rose'],
    colorHex: ['#f8f8f8','#1a1a1a','#d4b896','#c8a0a0'],
    dimensions: '40 × 40 × 55 cm',
    materials: '파우더 코팅 스틸',
    description: '소파 옆 또는 침실에 두기 좋은 컴팩트 사이드 테이블. 탈부착 가능한 트레이 상판이 실용성을 높입니다.',
    badge: null, bgColor: '#ede9e4',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'table-003', category: '탁자',
    name: 'Round Dining Table',
    price: 980000,
    colors: ['Off White', 'Greige', 'Graphite'],
    colorHex: ['#f0ece6','#c0b4a8','#555'],
    dimensions: 'Ø 120 × 74 cm',
    materials: 'MDF 라커 상판, 주철 베이스',
    description: '원형 상판으로 부드러운 분위기를 연출하는 다이닝 테이블. 4~6인석 사용이 가능하며 어떤 의자와도 자연스럽게 어울립니다.',
    badge: 'Best', bgColor: '#ddd9d4',
    imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80',
  },
  // 서랍
  {
    id: 'drawer-001', category: '서랍',
    name: 'Block Chest of Drawers',
    price: 760000,
    colors: ['Pure White', 'Light Grey', 'Anthracite', 'Matte Black'],
    colorHex: ['#f8f8f8','#c4c4c4','#555','#1a1a1a'],
    dimensions: '80 × 45 × 90 cm (4단)',
    materials: '라커 처리 MDF, 소프트 클로즈 레일',
    description: '4단 구성의 미니멀 서랍장. 손잡이 없는 푸시-오픈 방식으로 매끄러운 전면부를 유지합니다. 침실, 거실 어디에도 어울리는 범용 디자인.',
    badge: null, bgColor: '#e8e8e8',
    imageUrl: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'drawer-002', category: '서랍',
    name: 'Slim Bedside Drawer',
    price: 285000,
    colors: ['Ivory', 'Stone Grey', 'Black'],
    colorHex: ['#ede8df','#999','#1a1a1a'],
    dimensions: '40 × 35 × 55 cm (2단)',
    materials: '오크 합판, 파우더 코팅 스틸 다리',
    description: '침대 옆에 놓기 좋은 슬림 2단 협탁 서랍. 상단에는 트레이 공간, 하단에는 서랍 수납이 가능합니다.',
    badge: null, bgColor: '#e5e0da',
    imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'drawer-003', category: '서랍',
    name: 'Unit Modular Cabinet',
    price: 540000,
    colors: ['White', 'Grey', 'Dark Blue', 'Sage Green'],
    colorHex: ['#f8f8f8','#aaa','#3a4a5a','#7a9a8a'],
    dimensions: '60 × 40 × 80 cm (3단)',
    materials: '고밀도 파티클 보드, 멜라민 코팅',
    description: '수평·수직 연결이 가능한 모듈형 수납장. 단독으로도, 여러 개를 조합해도 아름다운 구성이 완성됩니다.',
    badge: 'New', bgColor: '#dfe0e0',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80&crop=left',
  },
  // 의자
  {
    id: 'chair-001', category: '의자',
    name: 'Form Dining Chair',
    price: 230000,
    colors: ['White', 'Light Grey', 'Dusty Green', 'Terracotta', 'Black'],
    colorHex: ['#f8f8f8','#c8c8c8','#8aaa94','#b87060','#1a1a1a'],
    dimensions: 'W52 × D52 × H80 cm',
    materials: '재생 폴리프로필렌 쉘, 크롬 스틸 다리',
    description: '폴리프로필렌 쉘과 크롬 다리의 조합으로 경쾌한 무게감을 자랑하는 다이닝 체어. 실내외 모두 사용 가능하며 적층 보관이 됩니다.',
    badge: 'Best', bgColor: '#ece9e4',
    imageUrl: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'chair-002', category: '의자',
    name: 'Arc Lounge Chair',
    price: 680000,
    colors: ['Cream', 'Charcoal', 'Warm Grey', 'Forest Green'],
    colorHex: ['#ede8df','#3a3a3a','#a0978e','#4a6458'],
    dimensions: 'W72 × D75 × H78 cm',
    materials: '오크 프레임, 고밀도 폼, 패브릭',
    description: '부드러운 커브와 넉넉한 시트감이 특징인 라운지 체어. 패브릭 시트와 오크 다리가 따뜻한 느낌을 더합니다.',
    badge: null, bgColor: '#e0dbd4',
    imageUrl: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'chair-003', category: '의자',
    name: 'Wire Bar Stool',
    price: 310000,
    colors: ['White', 'Black', 'Dusty Pink', 'Steel Blue'],
    colorHex: ['#f8f8f8','#1a1a1a','#c8a0a8','#6080a0'],
    dimensions: 'W48 × D50 × H98 cm',
    materials: '에폭시 코팅 스틸 와이어, 논슬립 고무 발',
    description: '와이어 프레임 특유의 가볍고 투명한 실루엣을 가진 바 스툴. 오픈형 주방 카운터나 홈 바에 완벽하게 어울립니다.',
    badge: null, bgColor: '#e8e8e8',
    imageUrl: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=600&q=80',
  },
  // 선반
  {
    id: 'shelf-001', category: '선반',
    name: 'Grid Wall Shelf System',
    price: 420000,
    colors: ['White', 'Black', 'Grey', 'Natural Ash'],
    colorHex: ['#f8f8f8','#1a1a1a','#aaa','#c8a87a'],
    dimensions: 'W78 × D20 × H200 cm',
    materials: '파우더 코팅 스틸 프레임, 자작나무 합판 선반',
    description: '모듈식 벽걸이 선반 시스템. 선반, 서랍, 행거 등 다양한 부속을 조합해 완전히 나만의 수납 공간을 완성할 수 있습니다.',
    badge: 'Best', bgColor: '#e2e0dc',
    imageUrl: 'https://images.unsplash.com/photo-1601628828688-632f38a5a7d0?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'shelf-002', category: '선반',
    name: 'Mono Floating Shelf',
    price: 89000,
    colors: ['White', 'Warm Grey', 'Black Oak', 'Natural Oak'],
    colorHex: ['#f8f8f8','#b0a8a0','#2a2018','#c8a87a'],
    dimensions: 'W80 × D22 × H4 cm',
    materials: '오크 원목 또는 MDF 라커',
    description: '벽에 직접 부착하는 심플한 플로팅 선반. 숨겨진 브래킷으로 마치 벽에서 직접 튀어나온 듯한 깔끔한 외관을 연출합니다.',
    badge: null, bgColor: '#ebe8e4',
    imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'shelf-003', category: '선반',
    name: 'Lean Floor Shelf',
    price: 345000,
    colors: ['White', 'Anthracite', 'Warm Sand'],
    colorHex: ['#f8f8f8','#555','#d4b896'],
    dimensions: 'W60 × D35 × H170 cm',
    materials: '파우더 코팅 스틸, 강화 MDF 선반',
    description: '벽에 기대어 세우는 3단 스탠딩 선반. 드릴 없이 설치가 가능하며 이사나 재배치가 잦은 라이프스타일에 최적화되어 있습니다.',
    badge: null, bgColor: '#dcdad6',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
  },
];

const CATEGORIES = ['책상', '탁자', '서랍', '의자', '선반'];

// ---- STATE ----
let activeCategory = '전체';
let activePriceFilter = '전체';
let activeColorFilter = '전체';
let cart = [];
let selectedModalColor = null;

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  renderAll();
  updateCartUI();
});

// ---- RENDER ----
function renderAll() {
  const container = document.getElementById('productSections');
  container.innerHTML = '';

  const filtered = getFilteredProducts();

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state"><p style="font-size:32px;">🔍</p><p>조건에 맞는 상품이 없어요.</p></div>`;
    return;
  }

  const byCategory = {};
  filtered.forEach(p => {
    if (!byCategory[p.category]) byCategory[p.category] = [];
    byCategory[p.category].push(p);
  });

  const catsToShow = activeCategory === '전체' ? CATEGORIES : [activeCategory];

  catsToShow.forEach(cat => {
    const items = byCategory[cat];
    if (!items || items.length === 0) return;

    const section = document.createElement('div');
    section.className = 'category-section';
    section.innerHTML = `
      <h3 class="category-title">
        ${cat} <span class="count">${items.length}</span>
      </h3>
      <div class="product-grid" id="grid-${cat}">
        ${items.map(p => productCardHTML(p)).join('')}
      </div>
    `;
    container.appendChild(section);
  });
}

function productCardHTML(p) {
  const colorSwatches = p.colorHex.slice(0, 4).map((hex, i) =>
    `<span class="color-swatch" style="background:${hex}" title="${p.colors[i]}"></span>`
  ).join('');

  return `
    <div class="product-card" onclick="openModal('${p.id}')">
      <div class="product-image">
        <div class="product-image-bg" style="background:${p.bgColor}">
          <img src="${p.imageUrl}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'" />
        </div>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-category-tag">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.description}</div>
        <div class="product-colors">${colorSwatches}</div>
        <div class="product-footer">
          <span class="product-price">₩${p.price.toLocaleString()}</span>
          <button class="add-to-cart" onclick="event.stopPropagation(); quickAddToCart('${p.id}')" title="장바구니 추가">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

// ---- FILTERS ----
function getFilteredProducts() {
  return PRODUCTS.filter(p => {
    // category
    if (activeCategory !== '전체' && p.category !== activeCategory) return false;
    // price
    if (activePriceFilter !== '전체') {
      const [min, max] = activePriceFilter.split('-').map(Number);
      if (p.price < min || p.price > max) return false;
    }
    // color
    if (activeColorFilter !== '전체') {
      const colorMatch = p.colors.some(c => c.toLowerCase().includes(activeColorFilter.toLowerCase()));
      if (!colorMatch) return false;
    }
    return true;
  });
}

function filterCategory(cat) {
  activeCategory = cat;
  renderAll();
}

function filterCategoryPill(btn, cat) {
  activeCategory = cat;
  document.querySelectorAll('#categoryFilters .pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAll();
}

function filterPrice(btn, val) {
  activePriceFilter = val;
  document.querySelectorAll('#priceFilters .pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAll();
}

function filterColor(btn, val) {
  activeColorFilter = val;
  document.querySelectorAll('#colorFilters .pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAll();
}

function resetAll() {
  activeCategory = '전체';
  activePriceFilter = '전체';
  activeColorFilter = '전체';
  document.querySelectorAll('.pill').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.pill[data-price="전체"], .pill[data-color="전체"], .pill[data-cat="전체"]').forEach(b => b.classList.add('active'));
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- CART ----
function quickAddToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  addToCart(p, p.colors[0]);
}

function addToCart(product, color) {
  const existing = cart.find(item => item.id === product.id && item.color === color);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, color, qty: 1 });
  }
  updateCartUI();
  showToast(`"${product.name}" 장바구니에 담겼습니다`);
}

function removeFromCart(id, color) {
  cart = cart.filter(item => !(item.id === id && item.color === color));
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const countEl = document.getElementById('cartCount');
  countEl.textContent = count;
  countEl.classList.toggle('visible', count > 0);

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');

  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="cart-empty">아직 담긴 상품이 없어요.</div>';
    footerEl.style.display = 'none';
    return;
  }

  footerEl.style.display = 'block';
  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image" style="background:${item.bgColor}">${item.emoji}</div>
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.color} · ₩${(item.price * item.qty).toLocaleString()}</div>
        ${item.qty > 1 ? `<div style="font-size:11px;color:#aaa;margin-top:2px">수량 ${item.qty}</div>` : ''}
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${item.id}','${item.color}')">✕</button>
    </div>
  `).join('');

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartTotal').textContent = '₩' + total.toLocaleString();
}

function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

function showCheckoutMsg() {
  showToast('현재 결제 서비스는 준비 중입니다 🙏');
}

// ---- MODAL ----
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  selectedModalColor = p.colors[0];

  const content = document.getElementById('modalContent');
  content.innerHTML = `
    <div class="modal-image" style="background:${p.bgColor}">
      <img src="${p.imageUrl}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.style.display='none'" />
    </div>
    <div class="modal-details">
      <div class="modal-cat">${p.category}</div>
      <h2 class="modal-name">${p.name}</h2>
      <div class="modal-price">₩${p.price.toLocaleString()}</div>
      <p class="modal-desc">${p.description}</p>

      <div class="modal-section-title">컬러 선택</div>
      <div class="modal-colors" id="modalColors">
        ${p.colors.map((c, i) => `
          <button class="modal-color-btn ${i === 0 ? 'selected' : ''}"
            onclick="selectModalColor(this, '${c}')"
            style="border-left: 3px solid ${p.colorHex[i]}">
            ${c}
          </button>
        `).join('')}
      </div>

      <div class="modal-section-title">상품 정보</div>
      <div class="modal-info">
        <div>📐 ${p.dimensions}</div>
        <div>🔧 ${p.materials}</div>
      </div>

      <button class="modal-add-btn" onclick="modalAddToCart('${p.id}')">
        장바구니 담기
      </button>
    </div>
  `;

  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function selectModalColor(btn, color) {
  selectedModalColor = color;
  document.querySelectorAll('.modal-color-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function modalAddToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  addToCart(p, selectedModalColor || p.colors[0]);
  closeModal();
  toggleCart();
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

// ---- SCROLL ----
function scrollToShop() {
  document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

// ---- TOAST ----
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ---- HERO PARALLAX ----
(function () {
  let mouseX = 0.5, mouseY = 0.5;
  let curX = 0.5, curY = 0.5;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
  });

  function lerp(a, b, t) { return a + (b - a) * t; }

  function tick() {
    curX = lerp(curX, mouseX, 0.06);
    curY = lerp(curY, mouseY, 0.06);

    const dx = (curX - 0.5) * 2;
    const dy = (curY - 0.5) * 2;

    const s1 = document.querySelector('.shape-1');
    const s2 = document.querySelector('.shape-2');
    const s3 = document.querySelector('.shape-3');

    if (s1) s1.style.transform = `translate(calc(-50% + ${dx * 18}px), calc(-50% + ${dy * 14}px))`;
    if (s2) s2.style.transform = `translate(${dx * -26}px, ${dy * -20}px)`;
    if (s3) s3.style.transform = `translate(${dx * 14}px, ${dy * 24}px)`;

    requestAnimationFrame(tick);
  }

  tick();
})();

// ---- HEADER SCROLL ----
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  if (window.scrollY > 60) {
    header.style.borderBottomColor = 'transparent';
  } else {
    header.style.borderBottomColor = '';
  }
});
