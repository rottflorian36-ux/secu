// ============================================
// CHANVRE VERT CBC - Application Logic
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // ---- Elements ----
    const productsGrid = document.getElementById('productsGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchBtn = document.getElementById('searchBtn');
    const searchModal = document.getElementById('searchModal');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const productModal = document.getElementById('productModal');
    const productClose = document.getElementById('productClose');
    const productModalInner = document.getElementById('productModalInner');
    const cartCount = document.getElementById('cartCount');
    const hamburger = document.getElementById('hamburger');
    const nav = document.querySelector('.nav');

    let cart = [];
    let currentFilter = 'all';

    // ---- Render Products ----
    function renderProducts(filter = 'all') {
        const filtered = filter === 'all'
            ? PRODUCTS
            : PRODUCTS.filter(p => p.category === filter);

        productsGrid.innerHTML = '';

        filtered.forEach((product, index) => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.style.animationDelay = `${index * 0.05}s`;

            let badgeHTML = '';
            if (product.badge === 'popular') {
                badgeHTML = '<span class="badge badge-popular">Populaire</span>';
            } else if (product.badge === 'new') {
                badgeHTML = '<span class="badge badge-new">Nouveau</span>';
            }

            card.innerHTML = `
                <div class="product-image">
                    <div class="product-badges">${badgeHTML}</div>
                    <span class="product-category-tag">${product.categoryLabel}</span>
                    <span class="product-emoji">${product.emoji}</span>
                </div>
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-desc">${product.desc}</div>
                    <div class="product-footer">
                        <div>
                            <div class="product-price">${product.prices[0]}</div>
                            <div class="product-options">${product.options.length} options</div>
                        </div>
                        <button class="product-add-btn" data-id="${product.id}" title="Ajouter au panier">+</button>
                    </div>
                </div>
            `;

            // Click card -> open modal
            card.addEventListener('click', (e) => {
                if (e.target.closest('.product-add-btn')) return;
                openProductModal(product);
            });

            // Quick add
            const addBtn = card.querySelector('.product-add-btn');
            addBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                addToCart(product, 0);
                animateAdd(addBtn);
            });

            productsGrid.appendChild(card);
        });
    }

    // ---- Filter ----
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderProducts(currentFilter);
        });
    });

    // Footer category links
    document.querySelectorAll('.footer-col a[data-filter]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = link.dataset.filter;
            filterBtns.forEach(b => {
                b.classList.toggle('active', b.dataset.filter === filter);
            });
            currentFilter = filter;
            renderProducts(filter);
            document.getElementById('catalogue').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Nav category links
    document.querySelectorAll('.nav-link[data-category]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = link.dataset.category;
            filterBtns.forEach(b => {
                b.classList.toggle('active', b.dataset.filter === filter);
            });
            currentFilter = filter;
            renderProducts(filter);
            document.getElementById('catalogue').scrollIntoView({ behavior: 'smooth' });
            nav.classList.remove('open');
            hamburger.classList.remove('open');
        });
    });

    // ---- Product Modal ----
    function openProductModal(product) {
        let optionsHTML = product.options.map((opt, i) => `
            <button class="pm-option ${i === 0 ? 'selected' : ''}" data-index="${i}">
                ${opt} — ${product.prices[i]}
            </button>
        `).join('');

        productModalInner.innerHTML = `
            <div class="pm-image">
                <span class="product-emoji">${product.emoji}</span>
            </div>
            <div class="pm-category">${product.categoryLabel}</div>
            <h2 class="pm-name">${product.name}</h2>
            <p class="pm-desc">${product.desc}</p>
            <div class="pm-options-title">Options disponibles</div>
            <div class="pm-options">${optionsHTML}</div>
            <div class="pm-price" id="pmPrice">${product.prices[0]}</div>
            <button class="pm-add-btn" id="pmAddBtn">AJOUTER AU PANIER</button>
        `;

        let selectedIndex = 0;
        const pmPrice = document.getElementById('pmPrice');
        const pmOptions = productModalInner.querySelectorAll('.pm-option');

        pmOptions.forEach(opt => {
            opt.addEventListener('click', () => {
                pmOptions.forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                selectedIndex = parseInt(opt.dataset.index);
                pmPrice.textContent = product.prices[selectedIndex];
            });
        });

        document.getElementById('pmAddBtn').addEventListener('click', () => {
            addToCart(product, selectedIndex);
            productModal.classList.remove('open');
        });

        productModal.classList.add('open');
    }

    productClose.addEventListener('click', () => productModal.classList.remove('open'));
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) productModal.classList.remove('open');
    });

    // ---- Cart ----
    function addToCart(product, optionIndex) {
        cart.push({
            id: product.id,
            name: product.name,
            option: product.options[optionIndex],
            price: product.prices[optionIndex]
        });
        updateCartCount();
    }

    function updateCartCount() {
        cartCount.textContent = cart.length;
        cartCount.style.transform = 'scale(1.3)';
        setTimeout(() => cartCount.style.transform = 'scale(1)', 200);
    }

    function animateAdd(btn) {
        btn.style.transform = 'scale(1.3)';
        btn.style.background = 'var(--cyan)';
        btn.style.color = 'var(--bg)';
        setTimeout(() => {
            btn.style.transform = '';
            btn.style.background = '';
            btn.style.color = '';
        }, 400);
    }

    // ---- Search ----
    searchBtn.addEventListener('click', () => {
        searchModal.classList.add('open');
        setTimeout(() => searchInput.focus(), 100);
    });

    searchClose.addEventListener('click', () => searchModal.classList.remove('open'));
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) searchModal.classList.remove('open');
    });

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        if (query.length < 2) {
            searchResults.innerHTML = '';
            return;
        }

        const results = PRODUCTS.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.desc.toLowerCase().includes(query) ||
            p.categoryLabel.toLowerCase().includes(query)
        );

        searchResults.innerHTML = results.length === 0
            ? '<p style="color: var(--text-dim); padding: 16px;">Aucun r\u00e9sultat</p>'
            : results.map(p => `
                <div class="search-result-item" data-id="${p.id}">
                    <div class="sr-name">${p.emoji} ${p.name}</div>
                    <div class="sr-cat">${p.categoryLabel} — ${p.prices[0]}</div>
                </div>
            `).join('');

        searchResults.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const product = PRODUCTS.find(p => p.id === item.dataset.id);
                searchModal.classList.remove('open');
                searchInput.value = '';
                searchResults.innerHTML = '';
                openProductModal(product);
            });
        });
    });

    // ---- Hamburger ----
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        nav.classList.toggle('open');
    });

    // ---- Header scroll effect ----
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        const scrolled = window.scrollY > 50;
        header.style.borderBottomColor = scrolled
            ? 'rgba(0, 229, 255, 0.2)'
            : 'rgba(0, 229, 255, 0.12)';
    });

    // ---- Keyboard shortcuts ----
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchModal.classList.remove('open');
            productModal.classList.remove('open');
        }
    });

    // ---- Smooth scroll for hero CTA ----
    document.querySelector('.hero-cta').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('catalogue').scrollIntoView({ behavior: 'smooth' });
    });

    // Home link
    document.querySelector('.nav-link[data-section="hero"]').addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        nav.classList.remove('open');
        hamburger.classList.remove('open');
    });

    // ---- Init ----
    renderProducts();
});
