/**
 * YOKO Asian Fusion Kitchen – Vanilla JavaScript
 * Features: Sticky Header, Parallax, Scroll Reveal, Full Menu Modal,
 * Smart Variant Picker, Persistent Cart (Warenkorb), WhatsApp Ordering,
 * WhatsApp Table Reservation, Allergens Modal & Gallery Lightbox.
 */
(function () {
  'use strict';

  // WhatsApp-Nummer im internationalen Format ohne '+' oder Leerzeichen (06841 8187323 -> 4968418187323)
  const WHATSAPP_NUMBER = '4968418187323';
  const CART_STORAGE_KEY = 'yoko_homburg_cart_v1';

  const header = document.getElementById('siteHeader');
  const heroMedia = document.getElementById('heroMedia');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const data = window.YOKO_DATA || { categories: [], allergens: [], additives: [] };

  /* ------------------------------------------------------------------------
     Helpers
  ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function parseEuro(str) {
    const match = String(str || '').match(/(\d+)[.,](\d{2})/);
    if (!match) return 0;
    return parseFloat(`${match[1]}.${match[2]}`);
  }

  function formatEuro(num) {
    return `${Number(num || 0).toFixed(2).replace('.', ',')} €`;
  }

  function openWhatsApp(message) {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-dot"></span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  /**
   * Smartly extracts selectable variants and exact EUR prices from any menu item
   */
  function parseItemVariants(item) {
    const priceStr = String(item.price || '').trim();
    const descStr = String(item.desc || '').trim();

    // Case 1: Special Menu per person (ab 2 Personen)
    if (priceStr.includes('p.P.')) {
      const unit = parseEuro(priceStr);
      return [
        { label: 'Für 2 Personen (2 × 36,00 €)', price: unit * 2 },
        { label: 'Für 3 Personen (3 × 36,00 €)', price: unit * 3 },
        { label: 'Für 4 Personen (4 × 36,00 €)', price: unit * 4 },
        { label: '1 Person (Zusatzperson)', price: unit }
      ];
    }

    // Case 2: Multi-option listed inside description like "T. Tofu (12,50 €) · H. Hähnchen (13,50 €)"
    const parenMatches = [...descStr.matchAll(/([^·(),]+?)\s*\((\d+,\d{2}\s*€)\)/g)];
    if (parenMatches.length >= 2) {
      return parenMatches.map((m) => ({
        label: m[1].replace(/^.*?:/, '').replace(/^wahlweise\s+mit\s*/i, '').replace(/^oder\s*/i, '').trim(),
        price: parseEuro(m[2])
      }));
    }

    // Case 3: Slash-separated prices e.g. "4 Stk 8,90 € / 6 Stk 16,90 €" or "3,20 € / 4,00 €"
    if (priceStr.includes('/')) {
      const parts = priceStr.split('/').map((s) => s.trim());
      // Check if each part already has a label (e.g. "4 Stk 8,90 €")
      const hasInlineLabels = parts.every((p) => /[a-zA-Z]/.test(p.replace(/€/g, '')));
      if (hasInlineLabels) {
        return parts.map((p) => {
          const val = parseEuro(p);
          const lbl = p.replace(/\d+,\d{2}\s*€/, '').trim();
          return { label: lbl || p, price: val };
        });
      }

      // Otherwise extract matching size labels from desc (e.g. "0,2l / 0,4l" or "0,1l / 0,2l / 0,75l")
      const sizeSegment = descStr.split('·').pop() || descStr;
      const sizeLabels = sizeSegment.includes('/') ? sizeSegment.split('/').map((s) => s.trim()) : [];
      return parts.map((p, idx) => ({
        label: sizeLabels[idx] || `Option ${idx + 1}`,
        price: parseEuro(p)
      }));
    }

    // Default: single fixed price
    return [{ label: '', price: parseEuro(priceStr) }];
  }

  function findMenuItem(code, preferredCatId) {
    if (preferredCatId) {
      const cat = data.categories.find((c) => c.id === preferredCatId);
      if (cat) {
        for (const sub of cat.subcategories) {
          const found = sub.items.find((it) => it.code === code);
          if (found) return found;
        }
      }
    }
    for (const cat of data.categories) {
      for (const sub of cat.subcategories) {
        const found = sub.items.find((it) => it.code === code);
        if (found) return found;
      }
    }
    return null;
  }

  /* ------------------------------------------------------------------------
     1. Sticky Header, Scroll Progress Bar, Parallax & Active Nav Link
  ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let progressBar = null;
  if (!prefersReducedMotion) {
    progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    document.body.appendChild(progressBar);
  }

  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;

    window.requestAnimationFrame(() => {
      const y = window.scrollY || window.pageYOffset;

      if (header) header.classList.toggle('scrolled', y > 36);
      if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', y > 480);

      if (progressBar) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
        progressBar.style.width = `${pct.toFixed(2)}%`;
      }

      if (heroMedia && !prefersReducedMotion && y < window.innerHeight * 1.2) {
        heroMedia.style.transform = `translate3d(0, ${Math.round(y * 0.16)}px, 0)`;
      }

      // Scroll-linked subtle parallax depth on feature photo containers
      if (!prefersReducedMotion && isFinePointer) {
        const vh = window.innerHeight;
        document.querySelectorAll('[data-parallax-img]').forEach((box) => {
          const rect = box.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < vh) {
            const speed = parseFloat(box.dataset.parallaxImg) || 0.05;
            const centerOffset = rect.top + rect.height / 2 - vh / 2;
            const shift = Math.max(-26, Math.min(26, centerOffset * speed));
            box.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
          }
        });
      }

      let currentId = 'startseite';
      const offset = 150;
      for (const sec of sections) {
        if (sec.offsetTop - offset <= y) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
  ------------------------------------------------------------------------ */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function syncBodyScroll() {
    const anyOpen = document.querySelector('.modal.open, .lightbox.open, .mobile-drawer.open, .cart-drawer.open');
    document.body.classList.toggle('no-scroll', Boolean(anyOpen));
  }

  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !hamburgerBtn || !mobileBackdrop) return;
    mobileDrawer.classList.toggle('open', isOpen);
    mobileBackdrop.classList.toggle('open', isOpen);
    hamburgerBtn.classList.toggle('is-active', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    syncBodyScroll();
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      setDrawerOpen(!mobileDrawer.classList.contains('open'));
    });
  }
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', () => setDrawerOpen(false));
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', () => setDrawerOpen(false));
  mobileNavLinks.forEach((link) => link.addEventListener('click', () => setDrawerOpen(false)));

  /* ------------------------------------------------------------------------
     3. Staggered Scroll Reveal (IntersectionObserver)
  ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if (!prefersReducedMotion) {
    // Assign graceful staggered delays to grouped cards & hero elements
    document.querySelectorAll('.hero-content .reveal').forEach((el, idx) => {
      el.style.transitionDelay = `${idx * 110}ms`;
    });
    document.querySelectorAll('.highlights-grid .reveal, .gallery-grid .reveal').forEach((el, idx) => {
      el.style.transitionDelay = `${(idx % 4) * 75}ms`;
    });
    document.querySelectorAll('.sushi-sub-grid .reveal, .hours-wrapper .reveal').forEach((el, idx) => {
      el.style.transitionDelay = `${idx * 90}ms`;
    });
  }

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     4. Modals Helpers
  ------------------------------------------------------------------------ */
  const menuModal = document.getElementById('menuModal');
  const variantModal = document.getElementById('variantModal');
  const reserveModal = document.getElementById('reserveModal');
  const allergenModal = document.getElementById('allergenModal');

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    syncBodyScroll();
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    syncBodyScroll();
  }

  document.querySelectorAll('.js-close-modal').forEach((el) => {
    el.addEventListener('click', () => closeModal(el.closest('.modal')));
  });

  /* ------------------------------------------------------------------------
     5. Persistent Cart (Warenkorb) & WhatsApp Ordering
  ------------------------------------------------------------------------ */
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartDrawerBody = document.getElementById('cartDrawerBody');
  const cartCheckoutForm = document.getElementById('cartCheckoutForm');
  const cartTotalPriceEl = document.getElementById('cartTotalPrice');
  const headerCartBadge = document.getElementById('headerCartBadge');
  const clearCartBtn = document.getElementById('clearCartBtn');

  let cart = [];
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (saved) cart = JSON.parse(saved);
  } catch (e) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      // ignore storage errors
    }
  }

  function getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function updateCartBadges(animate = false) {
    const count = getCartCount();
    const cartBtn = document.querySelector('.cart-icon-btn');
    if (cartBtn) cartBtn.classList.toggle('has-items', count > 0);
    if (headerCartBadge) {
      headerCartBadge.textContent = String(count);
      headerCartBadge.hidden = count === 0;
      if (animate && count > 0) {
        headerCartBadge.classList.remove('bump');
        void headerCartBadge.offsetWidth;
        headerCartBadge.classList.add('bump');
      }
    }
    document.querySelectorAll('.js-cart-count').forEach((el) => {
      el.textContent = String(count);
    });
  }

  let lastAddTrigger = null;

  function spawnFlyToCart(sourceEl) {
    if (prefersReducedMotion || !sourceEl) return;
    const targetBtn =
      window.innerWidth <= 768
        ? document.querySelector('.floating-btn-cart') || document.querySelector('.cart-icon-btn')
        : document.querySelector('.cart-icon-btn');
    if (!targetBtn) return;

    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = targetBtn.getBoundingClientRect();
    if (!srcRect.width || !dstRect.width) return;

    const orb = document.createElement('span');
    orb.className = 'fly-orb';
    const startX = srcRect.left + srcRect.width / 2;
    const startY = srcRect.top + srcRect.height / 2;
    const dx = dstRect.left + dstRect.width / 2 - startX;
    const dy = dstRect.top + dstRect.height / 2 - startY;

    orb.style.left = `${startX}px`;
    orb.style.top = `${startY}px`;
    document.body.appendChild(orb);

    requestAnimationFrame(() => {
      orb.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.35)`;
      orb.style.opacity = '0.2';
    });

    setTimeout(() => orb.remove(), 680);
  }

  function spawnSparkBurst(sourceEl) {
    if (prefersReducedMotion || !sourceEl) return;
    const rect = sourceEl.getBoundingClientRect();
    if (!rect.width) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < 8; i++) {
      const spark = document.createElement('span');
      spark.className = 'spark-particle';
      spark.style.left = `${cx}px`;
      spark.style.top = `${cy}px`;
      document.body.appendChild(spark);

      const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
      const dist = 28 + Math.random() * 26;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;

      requestAnimationFrame(() => {
        spark.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(0.15)`;
        spark.style.opacity = '0';
      });
      setTimeout(() => spark.remove(), 580);
    }
  }

  function addToCart(item, variantLabel, price) {
    const key = `${item.code}__${item.name}__${variantLabel || ''}`;
    const existing = cart.find((c) => c.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key,
        code: item.code,
        name: item.name,
        variant: variantLabel || '',
        price: Number(price) || 0,
        qty: 1
      });
    }
    saveCart();
    spawnSparkBurst(lastAddTrigger);
    spawnFlyToCart(lastAddTrigger);
    updateCartBadges(true);
    renderCart();
    const labelText = variantLabel ? `${item.name} (${variantLabel})` : item.name;
    showToast(`${labelText} im Warenkorb`);
  }

  function updateItemQty(key, delta) {
    const idx = cart.findIndex((c) => c.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    updateCartBadges(false);
    renderCart();
  }

  function removeItemFromCart(key) {
    cart = cart.filter((c) => c.key !== key);
    saveCart();
    updateCartBadges(false);
    renderCart();
  }

  function renderCart() {
    if (!cartDrawerBody || !cartCheckoutForm || !cartTotalPriceEl) return;

    if (!cart.length) {
      cartCheckoutForm.hidden = true;
      cartDrawerBody.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          </div>
          <p>Ihr Warenkorb ist noch leer.</p>
          <button type="button" class="btn btn-outline-gold btn-sm" id="cartOpenMenuBtn">Speisekarte durchstöbern</button>
        </div>
      `;
      const openBtn = document.getElementById('cartOpenMenuBtn');
      if (openBtn) {
        openBtn.addEventListener('click', () => {
          setCartOpen(false);
          openMenuModal('sushi');
        });
      }
      return;
    }

    cartCheckoutForm.hidden = false;
    cartTotalPriceEl.textContent = formatEuro(getCartTotal());

    cartDrawerBody.innerHTML = `
      <div class="cart-items-list">
        ${cart
          .map(
            (item) => `
              <div class="cart-item">
                <div class="cart-item-top">
                  <div>
                    <div class="cart-item-title"><span class="menu-item-code">${escapeHtml(item.code)}</span> ${escapeHtml(item.name)}</div>
                    ${item.variant ? `<span class="cart-item-variant">${escapeHtml(item.variant)}</span>` : ''}
                  </div>
                  <button type="button" class="cart-remove-btn" data-remove="${escapeHtml(item.key)}" aria-label="Entfernen">&times;</button>
                </div>
                <div class="cart-item-bottom">
                  <div class="qty-control">
                    <button type="button" class="qty-btn" data-dec="${escapeHtml(item.key)}" aria-label="Weniger">−</button>
                    <span class="qty-val">${item.qty}</span>
                    <button type="button" class="qty-btn" data-inc="${escapeHtml(item.key)}" aria-label="Mehr">+</button>
                  </div>
                  <span class="cart-line-price">${formatEuro(item.price * item.qty)}</span>
                </div>
              </div>
            `
          )
          .join('')}
      </div>
    `;

    cartDrawerBody.querySelectorAll('[data-inc]').forEach((btn) => {
      btn.addEventListener('click', () => updateItemQty(btn.dataset.inc, 1));
    });
    cartDrawerBody.querySelectorAll('[data-dec]').forEach((btn) => {
      btn.addEventListener('click', () => updateItemQty(btn.dataset.dec, -1));
    });
    cartDrawerBody.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => removeItemFromCart(btn.dataset.remove));
    });
  }

  function setCartOpen(isOpen) {
    if (!cartDrawer || !cartBackdrop) return;
    if (isOpen) setDrawerOpen(false);
    cartDrawer.classList.toggle('open', isOpen);
    cartBackdrop.classList.toggle('open', isOpen);
    cartDrawer.setAttribute('aria-hidden', String(!isOpen));
    syncBodyScroll();
  }

  document.querySelectorAll('.js-open-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderCart();
      setCartOpen(true);
    });
  });

  document.querySelectorAll('.js-close-cart').forEach((btn) => {
    btn.addEventListener('click', () => setCartOpen(false));
  });

  if (cartBackdrop) {
    cartBackdrop.addEventListener('click', () => setCartOpen(false));
  }

  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
      cart = [];
      saveCart();
      updateCartBadges(false);
      renderCart();
      showToast('Warenkorb geleert');
    });
  }

  if (cartCheckoutForm) {
    cartCheckoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!cart.length) return;

      const name = document.getElementById('orderName').value.trim();
      const phone = document.getElementById('orderPhone').value.trim();
      const time = document.getElementById('orderTime').value;
      const note = document.getElementById('orderNote').value.trim();
      const orderTypeInput = cartCheckoutForm.querySelector('input[name="orderType"]:checked');
      const orderType = orderTypeInput ? orderTypeInput.value : 'Abholung';

      const lines = [
        '🍣 *NEUE BESTELLUNG – YOKO HOMBURG*',
        '━━━━━━━━━━━━━━━━━━━━',
        `📦 *Art:* ${orderType}`,
        `👤 *Name:* ${name}`,
        `📞 *Telefon:* ${phone}`,
        `⏰ *Gewünschte Zeit:* ${time}`,
        '',
        '*Bestellte Gerichte:*'
      ];

      cart.forEach((item) => {
        const variantPart = item.variant ? ` (${item.variant})` : '';
        lines.push(`• ${item.qty}× [${item.code}] ${item.name}${variantPart} – ${formatEuro(item.price * item.qty)}`);
      });

      lines.push('');
      lines.push(`💰 *Gesamtbetrag: ${formatEuro(getCartTotal())}*`);
      if (note) {
        lines.push(`📝 *Anmerkung:* ${note}`);
      }
      lines.push('━━━━━━━━━━━━━━━━━━━━');
      lines.push('Vielen Dank! Bitte um kurze Bestätigung.');

      openWhatsApp(lines.join('\n'));
      showToast('WhatsApp-Bestellung wird geöffnet…');
    });
  }

  /* ------------------------------------------------------------------------
     6. Variant Picker Modal & Quick Add Triggers
  ------------------------------------------------------------------------ */
  const variantModalCode = document.getElementById('variantModalCode');
  const variantModalTitle = document.getElementById('variantModalTitle');
  const variantModalBody = document.getElementById('variantModalBody');

  function handleAddDish(item) {
    if (!item) return;
    const variants = parseItemVariants(item);
    if (variants.length <= 1) {
      addToCart(item, variants[0] ? variants[0].label : '', variants[0] ? variants[0].price : 0);
      return;
    }

    if (!variantModal || !variantModalBody) return;
    variantModalCode.textContent = `Nr. ${item.code}`;
    variantModalTitle.textContent = item.name;
    variantModalBody.innerHTML = `
      ${item.desc ? `<p class="body-text" style="margin-bottom:16px;font-size:0.88rem;">${escapeHtml(item.desc)}</p>` : ''}
      <div class="variant-list">
        ${variants
          .map(
            (v, idx) => `
              <button type="button" class="variant-option-btn" data-vidx="${idx}">
                <span class="variant-option-label">${escapeHtml(v.label)}</span>
                <span class="variant-option-price">${formatEuro(v.price)}</span>
              </button>
            `
          )
          .join('')}
      </div>
    `;

    variantModalBody.querySelectorAll('.variant-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const v = variants[Number(btn.dataset.vidx)];
        if (v) {
          addToCart(item, v.label, v.price);
          closeModal(variantModal);
        }
      });
    });

    openModal(variantModal);
  }

  // Homepage quick-add buttons
  document.querySelectorAll('.js-add-by-code').forEach((btn) => {
    btn.addEventListener('click', () => {
      lastAddTrigger = btn;
      const item = findMenuItem(btn.dataset.code, btn.dataset.cat);
      if (item) handleAddDish(item);
    });
  });

  /* ------------------------------------------------------------------------
     7. Full Speisekarte Modal & Category Filter
  ------------------------------------------------------------------------ */
  const menuTabsEl = document.getElementById('menuTabs');
  const menuBodyEl = document.getElementById('menuModalBody');
  const menuSearchInput = document.getElementById('menuSearchInput');
  let activeCategoryId = data.categories[0] ? data.categories[0].id : '';
  let renderedItemsMap = new Map();

  function renderTabs() {
    if (!menuTabsEl) return;
    menuTabsEl.innerHTML = data.categories
      .map(
        (cat) => `
          <button
            type="button"
            class="menu-tab-btn${cat.id === activeCategoryId ? ' active' : ''}"
            role="tab"
            aria-selected="${cat.id === activeCategoryId}"
            data-cat="${escapeHtml(cat.id)}"
          >${escapeHtml(cat.label)}</button>
        `
      )
      .join('');

    menuTabsEl.querySelectorAll('.menu-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategoryId = btn.dataset.cat;
        if (menuSearchInput) menuSearchInput.value = '';
        renderTabs();
        renderMenuContent();
      });
    });
  }

  function renderDishCard(item, uid) {
    renderedItemsMap.set(uid, item);
    const spicyIcon = item.spicy ? '<span class="tag-icon" title="Scharf">🌶</span>' : '';
    const vegIcon = item.veg ? '<span class="tag-icon tag-veg" title="Vegetarisch">🌿</span>' : '';
    const allergenSup = item.allergens ? `<sup class="allergen-ref">${escapeHtml(item.allergens)}</sup>` : '';

    return `
      <article class="menu-item-card">
        <div class="menu-item-main">
          <div class="menu-item-head">
            <span class="menu-item-code">${escapeHtml(item.code)}</span>
            <h4 class="menu-item-name">${escapeHtml(item.name)} ${spicyIcon}${vegIcon}</h4>
          </div>
          ${item.desc ? `<p class="menu-item-desc">${escapeHtml(item.desc)} ${allergenSup}</p>` : allergenSup}
        </div>
        <div class="menu-item-side">
          <div class="menu-item-price">${escapeHtml(item.price)}</div>
          <button type="button" class="btn-mini-add js-modal-add" data-uid="${escapeHtml(uid)}" aria-label="${escapeHtml(item.name)} hinzufügen" title="In den Warenkorb">+</button>
        </div>
      </article>
    `;
  }

  function bindModalAddButtons() {
    if (!menuBodyEl) return;
    menuBodyEl.querySelectorAll('.js-modal-add').forEach((btn) => {
      btn.addEventListener('click', () => {
        lastAddTrigger = btn;
        const item = renderedItemsMap.get(btn.dataset.uid);
        if (item) handleAddDish(item);
      });
    });
  }

  function renderMenuContent(searchTerm = '') {
    if (!menuBodyEl) return;
    renderedItemsMap = new Map();
    const query = searchTerm.trim().toLowerCase();
    let idxCounter = 0;

    if (query) {
      const matchedGroups = [];
      data.categories.forEach((cat) => {
        cat.subcategories.forEach((sub) => {
          const hits = sub.items.filter((item) => {
            const haystack = `${item.code} ${item.name} ${item.desc || ''}`.toLowerCase();
            return haystack.includes(query);
          });
          if (hits.length) {
            matchedGroups.push({ title: `${cat.label} · ${sub.title}`, items: hits });
          }
        });
      });

      if (!matchedGroups.length) {
        menuBodyEl.innerHTML = `<div class="menu-empty">Keine Gerichte für „${escapeHtml(searchTerm)}“ gefunden.</div>`;
        return;
      }

      menuBodyEl.innerHTML = `
        <div class="menu-category-fade">
          ${matchedGroups
            .map(
              (grp) => `
                <div class="menu-subcat">
                  <h3 class="menu-subcat-title">${escapeHtml(grp.title)}</h3>
                  <div class="menu-items-grid">${grp.items.map((it) => renderDishCard(it, `s_${idxCounter++}`)).join('')}</div>
                </div>
              `
            )
            .join('')}
        </div>
      `;
      bindModalAddButtons();
      return;
    }

    const category = data.categories.find((c) => c.id === activeCategoryId) || data.categories[0];
    if (!category) return;

    menuBodyEl.innerHTML = `
      <div class="menu-category-fade">
        ${category.note ? `<div class="menu-category-note">${escapeHtml(category.note)}</div>` : ''}
        ${category.subcategories
          .map(
            (sub) => `
              <div class="menu-subcat">
                <h3 class="menu-subcat-title">${escapeHtml(sub.title)}</h3>
                <div class="menu-items-grid">${sub.items.map((it) => renderDishCard(it, `c_${idxCounter++}`)).join('')}</div>
              </div>
            `
          )
          .join('')}
      </div>
    `;
    bindModalAddButtons();
    menuBodyEl.scrollTop = 0;
  }

  function openMenuModal(targetCat) {
    if (targetCat && data.categories.some((c) => c.id === targetCat)) {
      activeCategoryId = targetCat;
    }
    if (menuSearchInput) menuSearchInput.value = '';
    renderTabs();
    renderMenuContent();
    openModal(menuModal);
  }

  document.querySelectorAll('.js-open-menu').forEach((trigger) => {
    trigger.addEventListener('click', () => openMenuModal(trigger.dataset.category));
  });

  if (menuSearchInput) {
    menuSearchInput.addEventListener('input', (e) => renderMenuContent(e.target.value));
  }

  /* ------------------------------------------------------------------------
     8. Tischreservierung per WhatsApp
  ------------------------------------------------------------------------ */
  const reserveForm = document.getElementById('reserveForm');
  const resDateInput = document.getElementById('resDate');
  const resDateWarning = document.getElementById('resDateWarning');
  const resOccasionInput = document.getElementById('resOccasion');

  function formatGermanDate(isoDate) {
    const parts = String(isoDate || '').split('-');
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}.${parts[1]}.${parts[0]}`;
  }

  function checkReservationDate(isoDate) {
    if (!resDateWarning || !isoDate) return;
    const [y, m, d] = isoDate.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const day = dt.getDay(); // 1 = Monday

    if ((m === 12 && (d === 24 || d === 25)) || (m === 1 && d === 1)) {
      resDateWarning.textContent = 'Hinweis: An diesem Feiertag (24.12., 25.12., 01.01.) haben wir geschlossen. Am 26. Dezember sind wir regulär geöffnet.';
      resDateWarning.hidden = false;
    } else if (day === 1) {
      resDateWarning.textContent = 'Hinweis: Montags ist unser Ruhetag (geschlossen). Bitte wählen Sie einen Tag von Dienstag bis Sonntag.';
      resDateWarning.hidden = false;
    } else {
      resDateWarning.hidden = true;
    }
  }

  if (resDateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const todayIso = `${yyyy}-${mm}-${dd}`;
    resDateInput.min = todayIso;
    resDateInput.value = todayIso;
    checkReservationDate(todayIso);

    resDateInput.addEventListener('change', () => checkReservationDate(resDateInput.value));
  }

  document.querySelectorAll('.js-open-reserve').forEach((btn) => {
    btn.addEventListener('click', () => {
      setDrawerOpen(false);
      if (resOccasionInput && btn.dataset.preset) {
        resOccasionInput.value = btn.dataset.preset;
      }
      openModal(reserveModal);
    });
  });

  if (reserveForm) {
    reserveForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('resName').value.trim();
      const phone = document.getElementById('resPhone').value.trim();
      const dateVal = resDateInput ? resDateInput.value : '';
      const time = document.getElementById('resTime').value;
      const guests = document.getElementById('resGuests').value;
      const occasion = resOccasionInput ? resOccasionInput.value.trim() : '';

      const lines = [
        '🍽️ *TISCHRESERVIERUNG – YOKO HOMBURG*',
        '━━━━━━━━━━━━━━━━━━━━',
        `👤 *Name:* ${name}`,
        `📞 *Telefon:* ${phone}`,
        `📅 *Datum:* ${formatGermanDate(dateVal)}`,
        `⏰ *Uhrzeit:* ${time}`,
        `👥 *Personen:* ${guests}`
      ];

      if (occasion) {
        lines.push(`✨ *Wunsch / Anlass:* ${occasion}`);
      }
      lines.push('━━━━━━━━━━━━━━━━━━━━');
      lines.push('Wir freuen uns auf Ihre Bestätigung!');

      openWhatsApp(lines.join('\n'));
      closeModal(reserveModal);
      showToast('WhatsApp-Reservierung wird geöffnet…');
    });
  }

  /* ------------------------------------------------------------------------
     9. Allergene & Zusatzstoffe Modal
  ------------------------------------------------------------------------ */
  const allergenBodyEl = document.getElementById('allergenModalBody');

  function renderAllergens() {
    if (!allergenBodyEl) return;
    allergenBodyEl.innerHTML = `
      <div class="allergen-section">
        <h3>Allergenliste (A – N)</h3>
        <div class="allergen-grid">
          ${data.allergens
            .map(
              (a) => `
                <div class="allergen-row">
                  <span class="allergen-badge">${escapeHtml(a.code)}</span>
                  <span>${escapeHtml(a.name)}</span>
                </div>
              `
            )
            .join('')}
        </div>
      </div>
      <div class="allergen-section">
        <h3>Zusatzstoffe (1 – 15)</h3>
        <div class="allergen-grid">
          ${data.additives
            .map(
              (z) => `
                <div class="allergen-row">
                  <span class="allergen-badge">${escapeHtml(z.code)}</span>
                  <span>${escapeHtml(z.name)}</span>
                </div>
              `
            )
            .join('')}
        </div>
      </div>
      <p class="body-text" style="margin-bottom:0;font-size:0.84rem;">
        Hinweis: Fischrogen, Seetangsalat, Wasabi und Surimi-Sticks enthalten Farbstoffe. Bei Fragen zu Allergenen wenden Sie sich bitte jederzeit an unser Servicepersonal.
      </p>
    `;
  }

  renderAllergens();

  document.querySelectorAll('.js-open-allergens').forEach((btn) => {
    btn.addEventListener('click', () => openModal(allergenModal));
  });

  /* ------------------------------------------------------------------------
     10. Gallery Lightbox
  ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  let currentGalleryIdx = 0;

  function showLightboxImage(idx) {
    if (!galleryItems.length || !lightboxImg || !lightboxCaption) return;
    currentGalleryIdx = (idx + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentGalleryIdx];
    const src = item.dataset.src;
    const caption = item.dataset.caption || '';
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = `${caption} (${currentGalleryIdx + 1} / ${galleryItems.length})`;
  }

  function openLightbox(idx) {
    showLightboxImage(idx);
    if (!lightbox) return;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    syncBodyScroll();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    syncBodyScroll();
  }

  galleryItems.forEach((item, idx) => item.addEventListener('click', () => openLightbox(idx)));
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showLightboxImage(currentGalleryIdx - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showLightboxImage(currentGalleryIdx + 1));
  document.querySelectorAll('.js-close-lightbox').forEach((el) => el.addEventListener('click', closeLightbox));

  /* ------------------------------------------------------------------------
     11. Global Keyboard Navigation & Initial Cart Render
  ------------------------------------------------------------------------ */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('open')) closeLightbox();
      else if (variantModal && variantModal.classList.contains('open')) closeModal(variantModal);
      else if (allergenModal && allergenModal.classList.contains('open')) closeModal(allergenModal);
      else if (reserveModal && reserveModal.classList.contains('open')) closeModal(reserveModal);
      else if (cartDrawer && cartDrawer.classList.contains('open')) setCartOpen(false);
      else if (menuModal && menuModal.classList.contains('open')) closeModal(menuModal);
      else if (mobileDrawer && mobileDrawer.classList.contains('open')) setDrawerOpen(false);
    } else if (lightbox && lightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft') showLightboxImage(currentGalleryIdx - 1);
      if (e.key === 'ArrowRight') showLightboxImage(currentGalleryIdx + 1);
    }
  });

  updateCartBadges(false);
  renderCart();

  /* ------------------------------------------------------------------------
     12. Hero Ken Burns Crossfade Slideshow + Enhanced Desktop Effects
  ------------------------------------------------------------------------ */
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  if (heroSlides.length > 1 && !prefersReducedMotion) {
    let slideIdx = 0;
    setInterval(() => {
      if (document.hidden) return;
      heroSlides[slideIdx].classList.remove('is-active');
      slideIdx = (slideIdx + 1) % heroSlides.length;
      heroSlides[slideIdx].classList.add('is-active');
    }, 5800);
  }

  if (!prefersReducedMotion) {
    // Button Click Ripple
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn, .btn-add-card');
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 0.7;
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 620);
    });

    if (isFinePointer) {
      // 3D Perspective Tilt + Specular Gold Glare on Highlight Cards
      document.querySelectorAll('.highlight-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const rx = ((y / rect.height) - 0.5) * -7;
          const ry = ((x / rect.width) - 0.5) * 7;
          card.style.setProperty('--mx', `${x}px`);
          card.style.setProperty('--my', `${y}px`);
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });

      // Magnetic Hover on Primary Buttons & Cart Icon
      document.querySelectorAll('.btn-gold, .btn-whatsapp, .cart-icon-btn').forEach((el) => {
        el.addEventListener('mousemove', (e) => {
          const rect = el.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        });
        el.addEventListener('mouseleave', () => {
          el.style.transform = '';
        });
      });

      // Smooth Gold Cursor Aura
      const aura = document.createElement('div');
      aura.className = 'cursor-aura';
      document.body.appendChild(aura);

      let mouseX = -100, mouseY = -100;
      let auraX = -100, auraY = -100;
      let auraActive = false;

      document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!auraActive) {
          auraActive = true;
          aura.classList.add('visible');
        }
        const overInteractive = Boolean(e.target.closest('a, button, .highlight-card, .gallery-item'));
        aura.classList.toggle('is-hover', overInteractive);
      });

      document.addEventListener('mouseleave', () => {
        auraActive = false;
        aura.classList.remove('visible');
      });

      function animateAura() {
        auraX += (mouseX - auraX) * 0.16;
        auraY += (mouseY - auraY) * 0.16;
        const size = aura.classList.contains('is-hover') ? 27 : 17;
        aura.style.transform = `translate3d(${(auraX - size).toFixed(1)}px, ${(auraY - size).toFixed(1)}px, 0)`;
        requestAnimationFrame(animateAura);
      }
      requestAnimationFrame(animateAura);
    }
  }

  /* ------------------------------------------------------------------------
     13. Luxury Intro Curtain & Hero Floating Gold Bokeh Canvas
  ------------------------------------------------------------------------ */
  const introCurtain = document.getElementById('yokoIntro');
  if (introCurtain) {
    const dismissIntro = () => {
      if (introCurtain.classList.contains('is-done')) return;
      introCurtain.classList.add('is-done');
      setTimeout(() => introCurtain.remove(), 950);
    };
    if (prefersReducedMotion) {
      introCurtain.remove();
    } else {
      introCurtain.addEventListener('click', dismissIntro);
      setTimeout(dismissIntro, 1000);
    }
  }

  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas && !prefersReducedMotion) {
    const ctx = heroCanvas.getContext('2d');
    let cw = 0, ch = 0;
    const particles = [];
    const COUNT = 28;

    function resizeCanvas() {
      cw = heroCanvas.width = heroCanvas.offsetWidth;
      ch = heroCanvas.height = heroCanvas.offsetHeight;
    }

    function createParticle(randomY) {
      return {
        x: Math.random() * (cw || window.innerWidth),
        y: randomY ? Math.random() * (ch || window.innerHeight) : (ch || window.innerHeight) + 20,
        r: 1.5 + Math.random() * 3.2,
        vy: 0.25 + Math.random() * 0.55,
        vx: (Math.random() - 0.5) * 0.3,
        alpha: 0.2 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2
      };
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    for (let i = 0; i < COUNT; i++) particles.push(createParticle(true));

    function drawBokeh() {
      if (!document.hidden && (window.scrollY || 0) < window.innerHeight * 1.15) {
        ctx.clearRect(0, 0, cw, ch);
        for (const p of particles) {
          p.y -= p.vy;
          p.phase += 0.02;
          p.x += p.vx + Math.sin(p.phase) * 0.25;
          if (p.y < -15) {
            Object.assign(p, createParticle(false));
          }
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.6);
          grad.addColorStop(0, `rgba(255, 240, 185, ${p.alpha})`);
          grad.addColorStop(0.5, `rgba(212, 166, 61, ${p.alpha * 0.45})`);
          grad.addColorStop(1, 'rgba(212, 166, 61, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(drawBokeh);
    }
    requestAnimationFrame(drawBokeh);
  }
})();
