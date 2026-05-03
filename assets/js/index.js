/* ================================================
   AURA BEAUTY — Landing Page JavaScript
   Slider, Bestsellers, Newsletter
   ================================================ */

'use strict';

// ─── Product Data (Best Sellers) ─────────────
const BESTSELLERS = [
  {
    id: 'bs-001',
    name: 'Luminous Glow Serum',
    sub: '30ml · Vitamin C & Niacinamide',
    price: 68,
    img: 'assets/images/product_serum.png',
    badge: 'bestseller',
    badgeLabel: '★ Best Seller',
  },
  {
    id: 'bs-002',
    name: 'Dewy Skin Cream',
    sub: '50ml · Hyaluronic & Rose Extract',
    price: 82,
    img: 'assets/images/product_cream.png',
    badge: 'vegan',
    badgeLabel: '🌿 Vegan',
  },
  {
    id: 'bs-003',
    name: 'Rose Petal Toner',
    sub: '120ml · Balancing & Hydrating',
    price: 48,
    img: 'assets/images/product_toner.png',
    badge: 'cruelty-free',
    badgeLabel: '🐰 Cruelty-Free',
  },
  {
    id: 'bs-004',
    name: 'Radiance Clay Mask',
    sub: '75ml · Kaolin & Rose Clay',
    price: 56,
    img: 'assets/images/product_mask.png',
    badge: 'vegan',
    badgeLabel: '🌿 Vegan',
  },
];

// ─── Render Slider Cards ──────────────────────
function renderBestsellers() {
  const track = document.getElementById('sliderTrack');
  if (!track) return;

  track.innerHTML = BESTSELLERS.map((p, i) => `
    <div class="product-card fade-in fade-in-delay-${i + 1}" data-id="${p.id}">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="eager">
        <span class="product-badge ${p.badge}">${p.badgeLabel}</span>
        <button class="product-quick-view" onclick="openQuickViewHome('${p.id}')">
          Quick View ↗
        </button>
      </div>
      <div class="product-info">
        <h4>${p.name}</h4>
        <p class="product-sub">${p.sub}</p>
        <div class="product-price-row">
          <span class="product-price">$${p.price}</span>
          <button class="product-add" title="Add to bag"
            onclick="AuraCart.add({id:'${p.id}',name:'${p.name}',price:${p.price},img:'${p.img}'})"
          >+</button>
        </div>
      </div>
    </div>
  `).join('');

  // Register new cards with IntersectionObserver for fade-in
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  track.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ─── Slider Logic ─────────────────────────────
function initSlider() {
  const track = document.getElementById('sliderTrack');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  const dotsContainer = document.getElementById('sliderDots');
  if (!track) return;

  let current = 0;
  const cardWidth = () => {
    const card = track.querySelector('.product-card');
    if (!card) return 0;
    const gap = 24;
    return card.offsetWidth + gap;
  };
  const maxIndex = Math.max(0, BESTSELLERS.length - getVisible());

  function getVisible() {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 4;
  }

  function renderDots() {
    if (!dotsContainer) return;
    const total = Math.ceil(BESTSELLERS.length / getVisible());
    dotsContainer.innerHTML = Array.from({ length: total }, (_, i) =>
      `<button class="slider-dot${i === 0 ? ' active' : ''}" data-i="${i}"></button>`
    ).join('');
    dotsContainer.querySelectorAll('.slider-dot').forEach(dot => {
      dot.addEventListener('click', () => goTo(parseInt(dot.dataset.i)));
    });
  }

  function goTo(index) {
    current = Math.max(0, Math.min(index, BESTSELLERS.length - 1));
    track.style.transform = `translateX(-${current * cardWidth()}px)`;
    dotsContainer?.querySelectorAll('.slider-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
  }

  prevBtn?.addEventListener('click', () => goTo(current - 1));
  nextBtn?.addEventListener('click', () => goTo(current + 1));

  // Auto-slide
  let autoTimer = setInterval(() => goTo(current + 1 > maxIndex ? 0 : current + 1), 4500);
  track.closest('.slider-wrapper')?.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.closest('.slider-wrapper')?.addEventListener('mouseleave', () => {
    autoTimer = setInterval(() => goTo(current + 1 > maxIndex ? 0 : current + 1), 4500);
  });

  renderDots();
  window.addEventListener('resize', () => { renderDots(); goTo(0); });
}

// ─── Quick View (Home Page) ───────────────────
function openQuickViewHome(id) {
  const product = BESTSELLERS.find(p => p.id === id);
  if (!product) return;

  const overlay = document.getElementById('quickViewOverlay');
  const modal = document.getElementById('quickViewModal');
  if (!overlay || !modal) return;

  modal.innerHTML = `
    <button class="modal-close" id="modalClose" title="Close"><i class="fa-solid fa-xmark"></i></button>
    <div class="modal-img">
      <img src="${product.img}" alt="${product.name}">
    </div>
    <div class="modal-content">
      <div class="modal-badges">
        <span class="product-badge ${product.badge}">${product.badgeLabel}</span>
      </div>
      <h2>${product.name}</h2>
      <p class="product-sub">${product.sub}</p>
      <div class="modal-price">$${product.price}</div>
      <p class="desc">A luxurious, skin-transforming formula crafted with the finest botanicals. 
        Designed to nourish, brighten, and restore your natural radiance — morning and night.</p>
      <p class="modal-size-label">Select Size</p>
      <div class="modal-sizes">
        <button class="size-option active">15ml</button>
        <button class="size-option">30ml</button>
        <button class="size-option">50ml</button>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" 
          onclick="AuraCart.add({id:'${product.id}',name:'${product.name}',price:${product.price},img:'${product.img}'}); document.getElementById('quickViewOverlay').classList.remove('open')">
          Add to Bag
        </button>
        <button class="btn btn-outline">Wishlist ♡</button>
      </div>
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  overlay.querySelector('#modalClose')?.addEventListener('click', () => {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  modal.querySelectorAll('.size-option').forEach(btn => {
    btn.addEventListener('click', function() {
      modal.querySelectorAll('.size-option').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

// ─── Newsletter ───────────────────────────────
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (input?.value) {
      showToast('Welcome to The Ritual ✦ You\'re subscribed!');
      input.value = '';
    }
  });
}

// ─── Init ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderBestsellers();
  initSlider();
  initNewsletter();
});
