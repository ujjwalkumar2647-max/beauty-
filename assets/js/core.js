/* ================================================
   AURA BEAUTY — Core JavaScript
   Navbar, Cart, Chat, Animations, Parallax
   ================================================ */

'use strict';

// ─── Cart State ───────────────────────────────
const AuraCart = (() => {
  let items = JSON.parse(localStorage.getItem('aura_cart') || '[]');

  const save = () => localStorage.setItem('aura_cart', JSON.stringify(items));

  const updateCount = () => {
    const total = items.reduce((sum, i) => sum + i.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = total;
      el.style.display = total > 0 ? 'flex' : 'none';
    });
  };

  const add = (product) => {
    const existing = items.find(i => i.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      items.push({ ...product, qty: 1 });
    }
    save();
    updateCount();
    renderCart();
    showToast(`${product.name} added to bag ✦`);
    openCart();
  };

  const remove = (id) => {
    items = items.filter(i => i.id !== id);
    save();
    updateCount();
    renderCart();
  };

  const renderCart = () => {
    const container = document.getElementById('cartItems');
    if (!container) return;

    if (items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <i class="fa-regular fa-bag-shopping"></i>
          <p>Your ritual bag is empty.</p>
        </div>`;
    } else {
      container.innerHTML = items.map(item => `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>Qty: ${item.qty}</p>
          </div>
          <div style="text-align:right">
            <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
            <button onclick="AuraCart.remove('${item.id}')" style="background:none;border:none;cursor:pointer;font-size:0.75rem;color:var(--charcoal-soft);margin-top:4px;text-decoration:underline;">Remove</button>
          </div>
        </div>`).join('');
    }

    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const totalEl = document.getElementById('cartTotal');
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
  };

  const openCart = () => {
    document.getElementById('cartSidebar')?.classList.add('open');
    document.getElementById('cartOverlay')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeCart = () => {
    document.getElementById('cartSidebar')?.classList.remove('open');
    document.getElementById('cartOverlay')?.classList.remove('open');
    document.body.style.overflow = '';
  };

  // Init count on load
  const init = () => {
    updateCount();
    renderCart();

    document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
    document.getElementById('cartClose')?.addEventListener('click', closeCart);
    document.getElementById('cartIconBtn')?.addEventListener('click', openCart);
  };

  return { add, remove, openCart, closeCart, init, items };
})();

// ─── Toast ────────────────────────────────────
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ─── Navbar ───────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hamburger
  const ham = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileNavClose');

  ham?.addEventListener('click', () => mobileNav?.classList.add('open'));
  mobileClose?.addEventListener('click', () => mobileNav?.classList.remove('open'));

  // Active link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ─── Parallax ────────────────────────────────
function initParallax() {
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (parallaxEls.length === 0) return;

  const onScroll = () => {
    parallaxEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      const speed = parseFloat(el.dataset.parallax) || 0.3;
      const offset = (window.innerHeight / 2 - rect.top - rect.height / 2) * speed;
      const img = el.querySelector('img');
      if (img) img.style.transform = `scale(1.08) translateY(${offset}px)`;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ─── Fade-in on Scroll ────────────────────────
function initFadeIn() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ─── Chat Button ─────────────────────────────
function initChat() {
  const chatBtn = document.getElementById('chatFloat');
  const chatModal = document.getElementById('chatModal');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');

  chatBtn?.addEventListener('click', () => {
    chatModal?.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (chatModal?.classList.contains('open') &&
        !chatModal.contains(e.target) &&
        !chatBtn.contains(e.target)) {
      chatModal.classList.remove('open');
    }
  });

  chatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput?.value.trim();
    if (!val) return;
    const body = document.getElementById('chatBody');
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.style.cssText = 'align-self:flex-end;border-radius:12px 12px 0 12px;background:var(--charcoal);color:var(--cream)';
    bubble.textContent = val;
    body?.appendChild(bubble);
    chatInput.value = '';

    setTimeout(() => {
      const reply = document.createElement('div');
      reply.className = 'chat-bubble';
      reply.textContent = 'Thank you for reaching out! One of our beauty experts will be with you shortly. ✦';
      body?.appendChild(reply);
      body?.scrollTo(0, body.scrollHeight);
    }, 900);
  });
}

// ─── DOM Ready ────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initParallax();
  initFadeIn();
  initChat();
  AuraCart.init();
});
