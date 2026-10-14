// Main Application Logic: Catalog, Filtering, Order Generator, Modal & WhatsApp Handlers

document.addEventListener('DOMContentLoaded', () => {
  // State
  let currentCategory = 'all';
  let currentMaterial = 'all';
  let currentOrderType = 'all';
  let searchQuery = '';
  let selectedProduct = null;
  let orderState = {
    quantity: 1,
    selectedColor: null,
    engraveText: '',
    deliveryMethod: 'COD Kampus FKG / Ambil Mandiri',
    notes: ''
  };

  // DOM Elements
  const catalogGrid = document.getElementById('catalog-grid');
  const searchInput = document.getElementById('search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const categoryPills = document.querySelectorAll('.cat-pill');
  const materialFilter = document.getElementById('material-filter');
  const orderTypeFilter = document.getElementById('ordertype-filter');
  const productCountEl = document.getElementById('catalog-count');

  // Modal Elements
  const modal = document.getElementById('product-modal');
  const modalClose = document.getElementById('modal-close-btn');
  const modalOverlay = document.getElementById('modal-overlay');

  // Quick Order Section Elements
  const quickOrderProductSelect = document.getElementById('quick-product-select');
  const quickCustomerName = document.getElementById('quick-name');
  const quickColorSelect = document.getElementById('quick-color-select');
  const quickEngraveText = document.getElementById('quick-engrave');
  const quickQty = document.getElementById('quick-qty');
  const quickDelivery = document.getElementById('quick-delivery');
  const quickNotes = document.getElementById('quick-notes');
  const quickPreviewBox = document.getElementById('quick-wa-preview');
  const quickSendBtn = document.getElementById('quick-send-wa-btn');
  const quickCopyBtn = document.getElementById('quick-copy-wa-btn');

  // 1. Initial Render
  renderCatalog();
  populateQuickOrderOptions();
  setupFilterListeners();
  setupModalListeners();
  setupQuickOrderListeners();
  setupNavbarScroll();
  setupLightbox();

  // --- CATALOG FILTERING & RENDERING ---
  function getFilteredProducts() {
    return PRODUCTS_DATA.filter(item => {
      const matchCat = currentCategory === 'all' || item.category === currentCategory;
      const matchMat = currentMaterial === 'all' || item.material === currentMaterial;
      const matchType = currentOrderType === 'all' || item.orderType === currentOrderType;
      const q = searchQuery.toLowerCase();
      const matchQuery = !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);

      return matchCat && matchMat && matchType && matchQuery;
    });
  }

  function renderCatalog() {
    if (!catalogGrid) return;
    const filtered = getFilteredProducts();

    if (productCountEl) {
      productCountEl.textContent = `Menampilkan ${filtered.length} dari ${PRODUCTS_DATA.length} produk`;
    }

    if (filtered.length === 0) {
      catalogGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon"><i class="fa-solid fa-cube"></i></div>
          <h3>Tidak ada produk yang cocok</h3>
          <p>Coba ubah kata kunci pencarian atau reset filter material/kategori.</p>
          <button class="btn btn-outline" id="btn-reset-filters">
            <i class="fa-solid fa-rotate-left"></i> Reset Semua Filter
          </button>
        </div>
      `;
      const resetBtn = document.getElementById('btn-reset-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          currentCategory = 'all';
          currentMaterial = 'all';
          currentOrderType = 'all';
          searchQuery = '';
          if (searchInput) searchInput.value = '';
          if (materialFilter) materialFilter.value = 'all';
          if (orderTypeFilter) orderTypeFilter.value = 'all';
          categoryPills.forEach(p => p.classList.toggle('active', p.dataset.category === 'all'));
          renderCatalog();
        });
      }
      return;
    }

    catalogGrid.innerHTML = filtered.map(product => {
      const isCustom = product.orderType === 'custom';
      return `
        <div class="product-card" data-id="${product.id}">
          <div class="product-img-wrapper">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <div class="card-badges">
              <span class="badge badge-mat badge-${product.material.toLowerCase()}">${product.material}</span>
              <span class="badge ${isCustom ? 'badge-custom' : 'badge-ready'}">
                <i class="fa-solid ${isCustom ? 'fa-wand-magic-sparkles' : 'fa-bolt'}"></i> ${product.orderTypeLabel}
              </span>
            </div>
            <div class="card-quick-actions">
              <button class="btn-action-icon view-details-trigger" data-id="${product.id}" title="Detail Produk & Kustomisasi">
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
              </button>
            </div>
          </div>
          <div class="product-info">
            <div class="product-cat">${product.categoryLabel}</div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-desc">${product.shortDesc}</p>
            <div class="product-meta">
              <div class="meta-rating">
                <i class="fa-solid fa-star text-amber"></i> ${product.rating}
                <span class="text-muted">(${product.soldCount}+ terjual)</span>
              </div>
              <div class="color-dots">
                ${product.colors.slice(0, 3).map(c => `
                  <span class="color-dot" style="background-color: ${c.hex}; border: 1px solid ${c.border}" title="${c.name}"></span>
                `).join('')}
                ${product.colors.length > 3 ? `<span class="color-dot-more">+${product.colors.length - 3}</span>` : ''}
              </div>
            </div>
            <div class="product-footer">
              <div class="product-price">
                <span class="price-label">Mulai dari</span>
                <span class="price-val">Rp ${product.basePrice.toLocaleString('id-ID')}</span>
              </div>
              <button class="btn btn-primary btn-sm view-details-trigger" data-id="${product.id}">
                <i class="fa-brands fa-whatsapp"></i> Order / Detail
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach click listeners to cards
    document.querySelectorAll('.view-details-trigger').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        openProductModal(id);
      });
    });

    document.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', () => {
        openProductModal(card.dataset.id);
      });
    });
  }

  function setupFilterListeners() {
    categoryPills.forEach(pill => {
      pill.addEventListener('click', () => {
        categoryPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        currentCategory = pill.dataset.category;
        renderCatalog();
      });
    });

    if (materialFilter) {
      materialFilter.addEventListener('change', (e) => {
        currentMaterial = e.target.value;
        renderCatalog();
      });
    }

    if (orderTypeFilter) {
      orderTypeFilter.addEventListener('change', (e) => {
        currentOrderType = e.target.value;
        renderCatalog();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim();
        if (clearSearchBtn) {
          clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
        }
        renderCatalog();
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        clearSearchBtn.style.display = 'none';
        renderCatalog();
      });
    }
  }

  // --- PRODUCT DETAIL & DIRECT ORDER MODAL ---
  function openProductModal(productId) {
    selectedProduct = PRODUCTS_DATA.find(p => p.id === productId);
    if (!selectedProduct || !modal) return;

    // Reset order sub-state
    orderState.quantity = 1;
    orderState.selectedColor = selectedProduct.colors[0];
    orderState.engraveText = '';
    orderState.notes = '';

    // Populate Modal Content
    document.getElementById('modal-img').src = selectedProduct.image;
    document.getElementById('modal-img').alt = selectedProduct.name;
    document.getElementById('modal-category').textContent = selectedProduct.categoryLabel;
    document.getElementById('modal-title').textContent = selectedProduct.name;
    document.getElementById('modal-badge-mat').textContent = selectedProduct.material;
    document.getElementById('modal-badge-mat').className = `badge badge-mat badge-${selectedProduct.material.toLowerCase()}`;
    document.getElementById('modal-badge-type').innerHTML = `<i class="fa-solid ${selectedProduct.orderType === 'custom' ? 'fa-wand-magic-sparkles' : 'fa-bolt'}"></i> ${selectedProduct.orderTypeLabel}`;
    document.getElementById('modal-rating').innerHTML = `<i class="fa-solid fa-star text-amber"></i> ${selectedProduct.rating} (${selectedProduct.soldCount}+ terjual)`;
    document.getElementById('modal-desc').textContent = selectedProduct.fullDesc;

    // Specs List
    const specsContainer = document.getElementById('modal-specs-list');
    if (specsContainer && selectedProduct.specs) {
      specsContainer.innerHTML = Object.entries(selectedProduct.specs).map(([k, v]) => `
        <div class="spec-row">
          <span class="spec-key">${k}</span>
          <span class="spec-val">${Array.isArray(v) ? v.join(', ') : v}</span>
        </div>
      `).join('');
    }

    // Key Features
    const featContainer = document.getElementById('modal-features-list');
    if (featContainer && selectedProduct.features) {
      featContainer.innerHTML = selectedProduct.features.map(f => `
        <li><i class="fa-solid fa-circle-check text-accent"></i> ${f}</li>
      `).join('');
    }

    // Colors
    const colorsContainer = document.getElementById('modal-colors-picker');
    if (colorsContainer) {
      colorsContainer.innerHTML = selectedProduct.colors.map((c, idx) => `
        <button type="button" class="modal-color-pill ${idx === 0 ? 'active' : ''}" data-idx="${idx}">
          <span class="modal-color-sample" style="background-color: ${c.hex}; border: 1px solid ${c.border}"></span>
          <span class="modal-color-name">${c.name}</span>
        </button>
      `).join('');

      colorsContainer.querySelectorAll('.modal-color-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          colorsContainer.querySelectorAll('.modal-color-pill').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const idx = parseInt(btn.dataset.idx, 10);
          orderState.selectedColor = selectedProduct.colors[idx];
          updateModalOrderCalculation();
        });
      });
    }

    // Engraving Field (Show/Hide depending on product)
    const engraveGroup = document.getElementById('modal-engrave-group');
    const engraveInput = document.getElementById('modal-engrave-input');
    if (engraveGroup) {
      if (selectedProduct.orderType === 'custom' || selectedProduct.id.includes('bur-block') || selectedProduct.id.includes('keychain')) {
        engraveGroup.style.display = 'block';
        if (engraveInput) {
          engraveInput.value = '';
          engraveInput.placeholder = "Contoh: drg. Yoga / 21010023 FKG";
        }
      } else {
        engraveGroup.style.display = 'none';
      }
    }

    // Quantity Stepper
    const qtyVal = document.getElementById('modal-qty-val');
    if (qtyVal) qtyVal.textContent = '1';

    updateModalOrderCalculation();

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function updateModalOrderCalculation() {
    if (!selectedProduct) return;
    const basePrice = selectedProduct.basePrice;
    const totalPrice = basePrice * orderState.quantity;

    const totalEl = document.getElementById('modal-total-price');
    if (totalEl) totalEl.textContent = `Rp ${totalPrice.toLocaleString('id-ID')}`;

    // Live preview of WhatsApp text
    const engrave = orderState.engraveText ? `\n• Grafir Teks/Nama: *${orderState.engraveText}*` : '';
    const color = orderState.selectedColor ? orderState.selectedColor.name : 'Default';

    const waMessage = `Halo Dent3D Studio, saya ingin memesan produk:\n\n` +
      `📦 *Detail Pesanan:*\n` +
      `• Produk: *${selectedProduct.name}*\n` +
      `• Bahan: ${selectedProduct.material}\n` +
      `• Pilihan Warna: ${color}${engrave}\n` +
      `• Jumlah: ${orderState.quantity} pcs\n` +
      `• Estimasi Total: *Rp ${totalPrice.toLocaleString('id-ID')}*\n` +
      `• Penyerahan: ${orderState.deliveryMethod}\n\n` +
      `Mohon info ketersediaan stok & estimasi waktu jadinya ya. Terima kasih!`;

    const previewEl = document.getElementById('modal-wa-preview-text');
    if (previewEl) previewEl.textContent = waMessage;

    // Direct WhatsApp send button in modal
    const sendBtn = document.getElementById('modal-wa-submit-btn');
    if (sendBtn) {
      sendBtn.onclick = () => {
        const phone = (typeof WHATSAPP_CONFIG !== 'undefined' && WHATSAPP_CONFIG.phoneNumber) ? WHATSAPP_CONFIG.phoneNumber : '6281234567890';
        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(waMessage)}`, '_blank');
      };
    }
  }

  function setupModalListeners() {
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    // Quantity Buttons
    const btnMinus = document.getElementById('modal-qty-minus');
    const btnPlus = document.getElementById('modal-qty-plus');
    const qtyVal = document.getElementById('modal-qty-val');

    if (btnMinus && btnPlus && qtyVal) {
      btnMinus.addEventListener('click', () => {
        if (orderState.quantity > 1) {
          orderState.quantity--;
          qtyVal.textContent = orderState.quantity;
          updateModalOrderCalculation();
        }
      });
      btnPlus.addEventListener('click', () => {
        orderState.quantity++;
        qtyVal.textContent = orderState.quantity;
        updateModalOrderCalculation();
      });
    }

    // Engraving input listener
    const engraveInput = document.getElementById('modal-engrave-input');
    if (engraveInput) {
      engraveInput.addEventListener('input', (e) => {
        orderState.engraveText = e.target.value.trim();
        updateModalOrderCalculation();
      });
    }

    // Delivery select listener
    const deliverySelect = document.getElementById('modal-delivery-select');
    if (deliverySelect) {
      deliverySelect.addEventListener('change', (e) => {
        orderState.deliveryMethod = e.target.value;
        updateModalOrderCalculation();
      });
    }
  }

  function closeModal() {
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // --- STANDALONE QUICK ORDER FORM (FEATURE 2) ---
  function populateQuickOrderOptions() {
    if (!quickOrderProductSelect) return;
    quickOrderProductSelect.innerHTML = PRODUCTS_DATA.map(p => `
      <option value="${p.id}" data-price="${p.basePrice}">${p.name} (Rp ${p.basePrice.toLocaleString('id-ID')})</option>
    `).join('');

    updateQuickColorOptions();
    updateQuickOrderPreview();
  }

  function updateQuickColorOptions() {
    if (!quickOrderProductSelect || !quickColorSelect) return;
    const prodId = quickOrderProductSelect.value;
    const prod = PRODUCTS_DATA.find(p => p.id === prodId) || PRODUCTS_DATA[0];

    quickColorSelect.innerHTML = prod.colors.map(c => `
      <option value="${c.name}">${c.name}</option>
    `).join('');
  }

  function generateQuickWAMessage() {
    const prodId = quickOrderProductSelect ? quickOrderProductSelect.value : '';
    const prod = PRODUCTS_DATA.find(p => p.id === prodId) || PRODUCTS_DATA[0];
    const name = quickCustomerName && quickCustomerName.value.trim() ? quickCustomerName.value.trim() : 'Teman Dental / Maker';
    const color = quickColorSelect ? quickColorSelect.value : 'Default';
    const engrave = quickEngraveText && quickEngraveText.value.trim() ? `\n• Grafir Nama/NIM: *${quickEngraveText.value.trim()}*` : '';
    const qty = quickQty ? Math.max(1, parseInt(quickQty.value, 10) || 1) : 1;
    const delivery = quickDelivery ? quickDelivery.value : 'COD Kampus FKG';
    const notes = quickNotes && quickNotes.value.trim() ? `\n• Catatan: ${quickNotes.value.trim()}` : '';

    const total = prod.basePrice * qty;

    return `Halo Dent3D Studio! Saya mau pesan 3D print:\n\n` +
      `👤 *Data Pemesan:*\n` +
      `• Nama: *${name}*\n` +
      `• Produk: *${prod.name}*\n` +
      `• Material: ${prod.material}\n` +
      `• Warna: ${color}${engrave}\n` +
      `• Jumlah: ${qty} pcs\n` +
      `• Estimasi Total: *Rp ${total.toLocaleString('id-ID')}*\n` +
      `• Pengambilan: ${delivery}${notes}\n\n` +
      `Tolong konfirmasi pesanan dan nomor antrean cetaknya ya kak. Terima kasih!`;
  }

  function updateQuickOrderPreview() {
    const msg = generateQuickWAMessage();
    if (quickPreviewBox) {
      quickPreviewBox.textContent = msg;
    }
  }

  function setupQuickOrderListeners() {
    if (quickOrderProductSelect) {
      quickOrderProductSelect.addEventListener('change', () => {
        updateQuickColorOptions();
        updateQuickOrderPreview();
      });
    }

    [quickCustomerName, quickColorSelect, quickEngraveText, quickQty, quickDelivery, quickNotes].forEach(el => {
      if (el) {
        el.addEventListener('input', updateQuickOrderPreview);
        el.addEventListener('change', updateQuickOrderPreview);
      }
    });

    if (quickSendBtn) {
      quickSendBtn.addEventListener('click', () => {
        const msg = generateQuickWAMessage();
        const phone = (typeof WHATSAPP_CONFIG !== 'undefined' && WHATSAPP_CONFIG.phoneNumber) ? WHATSAPP_CONFIG.phoneNumber : '6281234567890';
        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
      });
    }

    if (quickCopyBtn) {
      quickCopyBtn.addEventListener('click', () => {
        const msg = generateQuickWAMessage();
        navigator.clipboard.writeText(msg).then(() => {
          const originalText = quickCopyBtn.innerHTML;
          quickCopyBtn.innerHTML = `<i class="fa-solid fa-check"></i> Tersalin!`;
          setTimeout(() => {
            quickCopyBtn.innerHTML = originalText;
          }, 2000);
        });
      });
    }
  }

  // --- NAVBAR SCROLL & ACTIVE LINK ---
  function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    // Mobile Hamburger Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (mobileMenuBtn && navLinks) {
      mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('nav-open');
        mobileMenuBtn.classList.toggle('active');
      });

      navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          navLinks.classList.remove('nav-open');
          mobileMenuBtn.classList.remove('active');
        });
      });
    }
  }

  // --- LOOKBOOK LIGHTBOX ---
  function setupLightbox() {
    const lookbookItems = document.querySelectorAll('.lookbook-card');
    const lightboxModal = document.getElementById('lookbook-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxMeta = document.getElementById('lightbox-meta');
    const lightboxClose = document.getElementById('lightbox-close');

    if (!lightboxModal) return;

    lookbookItems.forEach(card => {
      card.addEventListener('click', () => {
        const img = card.querySelector('img');
        const title = card.querySelector('.lookbook-title');
        const meta = card.querySelector('.lookbook-specs');

        if (img && lightboxImg) lightboxImg.src = img.src;
        if (title && lightboxTitle) lightboxTitle.textContent = title.textContent;
        if (meta && lightboxMeta) lightboxMeta.innerHTML = meta.innerHTML;

        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    const lightboxOverlay = document.getElementById('lightbox-overlay');
    if (lightboxOverlay) {
      lightboxOverlay.addEventListener('click', () => {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
  }
});
