/* ================================================
   AURA BEAUTY — Products Gallery JavaScript
   Filter, Grid, Quick-View Modal
   ================================================ */

'use strict';

// ─── Product Data ─────────────────────────────
const PRODUCTS = [
  {
    id: 'p-001',
    name: 'Luminous Glow Serum',
    sub: '30ml · Vitamin C & Niacinamide',
    category: 'serums',
    price: 68,
    salePrice: null,
    img: 'assets/images/product_serum.png',
    badges: [{ type: 'bestseller', label: '★ Best Seller' }, { type: 'vegan', label: '🌿 Vegan' }],
    rating: 4.9,
    reviews: 312,
    desc: 'A brightening powerhouse serum with 15% Vitamin C and 5% Niacinamide. Visibly reduces dark spots and evens skin tone within 4 weeks.',
  },
  {
    id: 'p-002',
    name: 'Dewy Skin Cream',
    sub: '50ml · Hyaluronic & Rose Extract',
    category: 'moisturizers',
    price: 82,
    salePrice: null,
    img: 'assets/images/product_cream.png',
    badges: [{ type: 'vegan', label: '🌿 Vegan' }, { type: 'cruelty-free', label: '🐰 Cruelty-Free' }],
    rating: 4.8,
    reviews: 248,
    desc: 'Lightweight yet deeply nourishing, this cream delivers 72-hour hydration with a veil of dewy luminosity.',
  },
  {
    id: 'p-003',
    name: 'Rose Petal Toner',
    sub: '120ml · Balancing & Hydrating',
    category: 'toners',
    price: 48,
    salePrice: null,
    img: 'assets/images/product_toner.png',
    badges: [{ type: 'cruelty-free', label: '🐰 Cruelty-Free' }],
    rating: 4.7,
    reviews: 189,
    desc: 'A gentle, pH-balancing toner with Bulgarian Rose Water and Panthenol. Preps skin for maximum serum absorption.',
  },
  {
    id: 'p-004',
    name: 'Radiance Clay Mask',
    sub: '75ml · Kaolin & Rose Clay',
    category: 'masks',
    price: 56,
    salePrice: 44,
    img: 'assets/images/product_mask.png',
    badges: [{ type: 'vegan', label: '🌿 Vegan' }, { type: 'bestseller', label: '★ Best Seller' }],
    rating: 4.9,
    reviews: 421,
    desc: 'Our cult-favourite mask that purifies pores and refines texture. A weekly ritual for radiant, glass skin.',
  },
  {
    id: 'p-005',
    name: 'Golden Hour Eye Cream',
    sub: '15ml · Caffeine & Peptides',
    category: 'serums',
    price: 72,
    salePrice: null,
    img: 'assets/images/product_serum.png',
    badges: [{ type: 'cruelty-free', label: '🐰 Cruelty-Free' }, { type: 'vegan', label: '🌿 Vegan' }],
    rating: 4.6,
    reviews: 156,
    desc: 'Targeted caffeine-peptide complex visibly reduces puffiness and dark circles for bright, wide-awake eyes.',
  },
  {
    id: 'p-006',
    name: 'Velvet Lip Treatment',
    sub: '10ml · Hyaluronic & Shea',
    category: 'moisturizers',
    price: 38,
    salePrice: 28,
    img: 'assets/images/product_cream.png',
    badges: [{ type: 'vegan', label: '🌿 Vegan' }],
    rating: 4.8,
    reviews: 293,
    desc: 'Plumping and nourishing overnight lip mask that transforms dry lips into a pillowy, velvety pout.',
  },
];

// ─── State ────────────────────────────────────
let activeFilter = 'all';
let activeSort = 'featured';

// ─── Render Grid ──────────────────────────────
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const count = document.getElementById('productsCount');
  if (!grid) return;

  let filtered = [...PRODUCTS];

  if (activeFilter !== 'all') {
    filtered = filtered.filter(p => p.category === activeFilter);
  }

  switch (activeSort) {
    case 'price-low': filtered.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price)); break;
    case 'price-high': filtered.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price)); break;
    case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
    default: break;
  }

  if (count) count.textContent = `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-results">
      <i class="fa-regular fa-face-frown"></i>
      <p>No products found in this category.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => {
    const displayPrice = p.salePrice || p.price;
    const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
    const priceHtml = p.salePrice
      ? `<div class="price-group"><span class="price-original">$${p.price}</span><span class="price-sale">$${p.salePrice}</span></div>`
      : `<span class="price-regular">$${p.price}</span>`;

    return `
      <article class="gallery-card fade-in fade-in-delay-${(i % 3) + 1}" data-id="${p.id}" data-category="${p.category}">
        <div class="product-img-wrap">
          <img src="${p.img}" alt="${p.name}" loading="lazy">
          <div class="badges">
            ${p.badges.map(b => `<span class="product-badge ${b.type}">${b.label}</span>`).join('')}
          </div>
          <button class="wishlist-btn" aria-label="Add to wishlist" onclick="toggleWishlist(this, event)">
            <i class="fa-regular fa-heart"></i>
          </button>
          <button class="product-quick-view" onclick="openQuickView('${p.id}', event)">
            Quick View ↗
          </button>
        </div>
        <div class="product-info">
          <div class="rating">
            <span class="stars">${stars}</span>
            <span>(${p.reviews})</span>
          </div>
          <h4>${p.name}</h4>
          <p class="product-sub">${p.sub}</p>
          <div class="product-price-row">
            ${priceHtml}
            <button class="add-to-cart" onclick="AuraCart.add({id:'${p.id}',name:'${p.name}',price:${displayPrice},img:'${p.img}'})">
              <i class="fa-solid fa-bag-shopping"></i> Add
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Re-observe fade-in
  grid.querySelectorAll('.fade-in').forEach(el => {
    new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
    }, { threshold: 0.08 }).observe(el);
  });
}

// ─── Wishlist Toggle ──────────────────────────
function toggleWishlist(btn, e) {
  e.stopPropagation();
  btn.classList.toggle('active');
  const icon = btn.querySelector('i');
  if (btn.classList.contains('active')) {
    icon.className = 'fa-solid fa-heart';
    showToast('Added to wishlist ♡');
  } else {
    icon.className = 'fa-regular fa-heart';
  }
}

// ─── Quick View Modal ─────────────────────────
function openQuickView(id, e) {
  if (e) e.stopPropagation();
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  const overlay = document.getElementById('quickViewOverlay');
  const modal = document.getElementById('quickViewModal');
  if (!overlay || !modal) return;

  const displayPrice = product.salePrice || product.price;
  const priceHtml = product.salePrice
    ? `<del style="font-size:1rem;color:var(--charcoal-soft)">$${product.price}</del> <span style="color:var(--blush-deep)">$${product.salePrice}</span>`
    : `$${product.price}`;

  modal.innerHTML = `
    <button class="modal-close" id="modalClose" title="Close"><i class="fa-solid fa-xmark"></i></button>
    <div class="modal-img">
      <img src="${product.img}" alt="${product.name}">
    </div>
    <div class="modal-content">
      <div class="modal-badges">
        ${product.badges.map(b => `<span class="product-badge ${b.type}">${b.label}</span>`).join('')}
      </div>
      <h2>${product.name}</h2>
      <p class="product-sub">${product.sub}</p>
      <div class="modal-price">${priceHtml}</div>
      <p class="desc">${product.desc}</p>
      <p class="modal-size-label">Select Size</p>
      <div class="modal-sizes">
        <button class="size-option active">15ml</button>
        <button class="size-option">30ml</button>
        <button class="size-option">50ml</button>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" 
          onclick="AuraCart.add({id:'${product.id}',name:'${product.name}',price:${displayPrice},img:'${product.img}'}); document.getElementById('quickViewOverlay').classList.remove('open'); document.body.style.overflow=''">
          <i class="fa-solid fa-bag-shopping"></i> Add to Bag
        </button>
        <button class="btn btn-outline">Wishlist ♡</button>
      </div>
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  modal.querySelector('#modalClose')?.addEventListener('click', closeModal);
  overlay.addEventListener('click', (ev) => { if (ev.target === overlay) closeModal(); });

  modal.querySelectorAll('.size-option').forEach(btn => {
    btn.addEventListener('click', function() {
      modal.querySelectorAll('.size-option').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

function closeModal() {
  document.getElementById('quickViewOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

// ─── Filters ──────────────────────────────────
function initFilters() {
  document.querySelectorAll('.filter-tag').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-tag').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      activeFilter = this.dataset.filter;
      renderProducts();
    });
  });

  document.getElementById('sortSelect')?.addEventListener('change', function() {
    activeSort = this.value;
    renderProducts();
  });
}

// ─── Init ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initFilters();
});
