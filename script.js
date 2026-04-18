/* ═══ LUXE PREMIUM — script.js ═══════════════════════════ */

// Product Data
const products = [
    { id: 1,  name: "Silk Evening Gown",      category: "women",      price: 1290, image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80",  description: "Handcrafted from pure Italian silk with delicate beadwork",            sizes: ["XS","S","M","L","XL"],        isNew: true  },
    { id: 2,  name: "Cashmere Overcoat",       category: "men",        price: 1890, image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80",  description: "Premium Mongolian cashmere, tailored fit",                            sizes: ["S","M","L","XL","XXL"],        isNew: true  },
    { id: 3,  name: "Leather Handbag",         category: "accessories",price: 890,  image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80", description: "Full-grain Italian leather, gold hardware",                           sizes: ["One Size"],                    isNew: false },
    { id: 4,  name: "Linen Summer Dress",      category: "women",      price: 450,  image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",  description: "Belgian linen, perfect for summer evenings",                          sizes: ["XS","S","M","L"],              isNew: true  },
    { id: 5,  name: "Tailored Wool Suit",      category: "men",        price: 1590, image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",  description: "Super 180s wool, bespoke tailoring",                                  sizes: ["48","50","52","54","56"],       isNew: false },
    { id: 6,  name: "Silk Scarf",              category: "accessories",price: 180,  image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80",  description: "Hand-rolled edges, digital print",                                    sizes: ["One Size"],                    isNew: false },
    { id: 7,  name: "Velvet Blazer",           category: "women",      price: 780,  image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",  description: "Cotton velvet, structured shoulders",                                 sizes: ["XS","S","M","L"],              isNew: true  },
    { id: 8,  name: "Merino Sweater",          category: "men",        price: 320,  image: "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=600&q=80",  description: "Fine merino wool, ribbed cuffs",                                      sizes: ["S","M","L","XL","XXL"],        isNew: false },
    { id: 9,  name: "Gold Statement Earrings", category: "accessories",price: 450,  image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80",  description: "18k gold plated, hypoallergenic",                                     sizes: ["One Size"],                    isNew: true  },
    { id: 10, name: "Cotton Shirt Dress",      category: "women",      price: 380,  image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",  description: "Egyptian cotton, belted waist",                                       sizes: ["XS","S","M","L","XL"],         isNew: false },
    { id: 11, name: "Leather Belt",            category: "accessories",price: 220,  image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&q=80",  description: "Vegetable-tanned leather, brass buckle",                              sizes: ["80","85","90","95","100"],     isNew: false },
    { id: 12, name: "Chino Trousers",          category: "men",        price: 280,  image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80",  description: "Japanese cotton twill, slim fit",                                     sizes: ["30","32","34","36","38"],       isNew: true  }
];

// State
let cart = [];
let currentFilter = 'all';
let currentSort = 'newest';

// ── INITIALIZE ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupScrollAnimations();
    setupNavbarScroll();
    setupScrollProgress();

    if (localStorage.getItem('darkMode') === 'true') {
        document.documentElement.classList.add('dark');
    }
});

// ── PRODUCTS ────────────────────────────────────────
function renderProducts() {
    const grid = document.getElementById('productGrid');
    let filtered = currentFilter === 'all' ? [...products] : products.filter(p => p.category === currentFilter);

    switch (currentSort) {
        case 'price-low':  filtered.sort((a, b) => a.price - b.price);   break;
        case 'price-high': filtered.sort((a, b) => b.price - a.price);   break;
        case 'name':       filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
        case 'newest':     filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    }

    grid.innerHTML = filtered.map(product => `
        <div class="product-card group reveal">
            <div class="relative overflow-hidden bg-gray-100 dark:bg-gray-700 mb-4 aspect-[3/4]">
                <img src="${product.image}" alt="${product.name}"
                    class="product-image w-full h-full object-cover transition-transform duration-700"
                    loading="lazy">
                ${product.isNew ? `<span class="absolute top-4 left-4 bg-gold-500 text-white text-xs px-3 py-1 tracking-wider">NEW</span>` : ''}
                <div class="quick-view absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                    <button onclick="openQuickView(${product.id})"
                        class="w-full bg-white text-gray-900 py-3 font-medium tracking-wider hover:bg-gold-500 hover:text-white transition-all">
                        QUICK VIEW
                    </button>
                </div>
                <button onclick="addToCart(${product.id})"
                    class="absolute top-4 right-4 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:bg-gold-500 hover:text-white transition-all transform hover:scale-110">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            <div class="text-center">
                <p class="text-xs text-gray-500 dark:text-gray-400 tracking-wider mb-1 uppercase">${product.category}</p>
                <h3 class="font-serif text-lg mb-2 group-hover:text-gold-500 transition-colors">${product.name}</h3>
                <p class="text-gold-500 font-medium">$${product.price.toLocaleString()}</p>
            </div>
        </div>
    `).join('');

    setTimeout(setupScrollAnimations, 100);
}

function filterProducts(category) {
    currentFilter = category;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const isActive = btn.dataset.filter === category;
        btn.classList.toggle('bg-gray-900', isActive);
        btn.classList.toggle('text-white', isActive);
        btn.classList.toggle('dark:bg-white', isActive);
        btn.classList.toggle('dark:text-gray-900', isActive);
        btn.classList.toggle('border-gray-300', !isActive);
        btn.classList.toggle('dark:border-gray-600', !isActive);
    });
    renderProducts();
}

function filterByCategory(category) {
    document.getElementById('new-arrivals').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => filterProducts(category), 500);
}

function sortProducts() {
    currentSort = document.getElementById('sortSelect').value;
    renderProducts();
}

// ── QUICK VIEW MODAL ────────────────────────────────
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    const modal   = document.getElementById('quickViewModal');
    const content = document.getElementById('quickViewContent');

    content.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2">
            <div class="relative aspect-square md:aspect-auto">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
            </div>
            <div class="p-8 md:p-12 flex flex-col">
                <button onclick="closeQuickView()" class="absolute top-4 right-4 w-10 h-10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                    <i class="fas fa-times text-xl"></i>
                </button>
                <p class="text-gold-500 text-sm tracking-widest mb-2 uppercase">${product.category}</p>
                <h2 class="font-serif text-3xl md:text-4xl mb-4">${product.name}</h2>
                <p class="text-2xl text-gray-900 dark:text-white mb-6">$${product.price.toLocaleString()}</p>
                <p class="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">${product.description}</p>
                <div class="mb-8">
                    <p class="text-sm font-medium mb-3">Select Size</p>
                    <div class="flex flex-wrap gap-2">
                        ${product.sizes.map(size => `
                            <button class="size-btn w-12 h-12 border border-gray-300 dark:border-gray-600 hover:border-gold-500 hover:text-gold-500 transition-all text-sm" onclick="selectSize(this)">${size}</button>
                        `).join('')}
                    </div>
                </div>
                <div class="flex gap-4 mt-auto">
                    <button onclick="addToCart(${product.id}); closeQuickView();"
                        class="flex-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-4 font-medium tracking-wider hover:bg-gold-500 hover:text-white dark:hover:bg-gold-500 transition-all">
                        ADD TO CART
                    </button>
                    <button class="w-14 h-14 border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:border-gold-500 hover:text-gold-500 transition-all">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        content.classList.remove('scale-95');
        content.classList.add('scale-100');
    }, 10);
}

function closeQuickView() {
    const modal   = document.getElementById('quickViewModal');
    const content = document.getElementById('quickViewContent');
    modal.classList.add('opacity-0');
    content.classList.remove('scale-100');
    content.classList.add('scale-95');
    setTimeout(() => modal.classList.add('hidden'), 300);
}

function selectSize(btn) {
    document.querySelectorAll('.size-btn').forEach(b => {
        b.classList.remove('bg-gray-900', 'text-white', 'border-gray-900');
        b.classList.add('border-gray-300');
    });
    btn.classList.remove('border-gray-300');
    btn.classList.add('bg-gray-900', 'text-white', 'border-gray-900');
}

// ── CART ────────────────────────────────────────────
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    if (existing) { existing.quantity++; } else { cart.push({ ...product, quantity: 1 }); }
    updateCart();
    showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) { removeFromCart(productId); } else { updateCart(); }
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const total = cart.reduce((s, item) => s + item.price * item.quantity, 0);
    const count = cart.reduce((s, item) => s + item.quantity, 0);

    cartCount.textContent = count;
    cartCount.classList.toggle('opacity-0', count === 0);
    cartTotal.textContent = `$${total.toLocaleString()}`;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full text-gray-400">
                <i class="fas fa-shopping-bag text-4xl mb-4"></i>
                <p>Your cart is empty</p>
            </div>`;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="flex gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-24 object-cover">
                <div class="flex-1">
                    <h4 class="font-medium mb-1">${item.name}</h4>
                    <p class="text-sm text-gray-500 mb-2">$${item.price.toLocaleString()}</p>
                    <div class="flex items-center gap-3">
                        <button onclick="updateQuantity(${item.id}, -1)" class="w-6 h-6 border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:border-gold-500">-</button>
                        <span class="text-sm">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)"  class="w-6 h-6 border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:border-gold-500">+</button>
                    </div>
                </div>
                <button onclick="removeFromCart(${item.id})" class="text-gray-400 hover:text-red-500 transition-colors">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }
}

function toggleCart() {
    const drawer  = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer.classList.contains('open')) {
        drawer.classList.remove('open');
        overlay.classList.add('hidden');
        document.body.style.overflow = '';
    } else {
        drawer.classList.add('open');
        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

// ── RAZORPAY DEMO CHECKOUT ───────────────────────────
let rzpActiveMethod = 'upi';

function checkout() {
    if (cart.length === 0) { showToast('Your cart is empty'); return; }
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

    // populate amount
    document.getElementById('rzpAmount').textContent = `$${total.toLocaleString()}`;

    // reset to first pane
    switchRzpMethod('upi');
    document.getElementById('rzpSuccess').classList.remove('show');
    document.getElementById('rzpBody').style.display = 'flex';

    document.getElementById('rzpOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeRzp() {
    document.getElementById('rzpOverlay').classList.remove('open');
    document.body.style.overflow = '';
}

function switchRzpMethod(method) {
    rzpActiveMethod = method;
    document.querySelectorAll('.rzp-method').forEach(el => el.classList.toggle('active', el.dataset.method === method));
    document.querySelectorAll('.rzp-pane').forEach(el => el.classList.toggle('active', el.id === 'rzp-pane-' + method));
}

function rzpPay() {
    const btn = document.getElementById('rzpPayBtn');
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    btn.textContent = 'Processing...';
    btn.disabled = true;

    setTimeout(() => {
        // show success
        document.getElementById('rzpBody').style.display = 'none';
        const success = document.getElementById('rzpSuccess');
        success.classList.add('show');
        document.getElementById('rzpOrderId').textContent = 'Order ID: LUXE' + Date.now().toString().slice(-8).toUpperCase();

        // clear cart
        cart = [];
        updateCart();
        toggleCart();
        btn.textContent = 'Pay Now';
        btn.disabled = false;
    }, 1800);
}

// ── UI HELPERS ──────────────────────────────────────
function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('darkMode', document.documentElement.classList.contains('dark'));
}

function toggleSearch() {
    const searchBar = document.getElementById('searchBar');
    if (searchBar.classList.contains('hidden')) {
        searchBar.classList.remove('hidden');
        setTimeout(() => {
            searchBar.classList.remove('opacity-0', '-translate-y-2');
            document.getElementById('searchInput').focus();
        }, 10);
    } else {
        searchBar.classList.add('opacity-0', '-translate-y-2');
        setTimeout(() => searchBar.classList.add('hidden'), 300);
    }
}

function performSearch() {
    const query    = document.getElementById('searchInput').value.toLowerCase();
    if (!query) return;
    const filtered = products.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
    const grid     = document.getElementById('productGrid');
    document.getElementById('new-arrivals').scrollIntoView({ behavior: 'smooth' });
    if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-gray-500">No products found for "${query}"</div>`;
    } else {
        grid.innerHTML = filtered.map(product => `
            <div class="product-card group reveal">
                <div class="relative overflow-hidden bg-gray-100 dark:bg-gray-700 mb-4 aspect-[3/4]">
                    <img src="${product.image}" alt="${product.name}" class="product-image w-full h-full object-cover transition-transform duration-700" loading="lazy">
                    <div class="quick-view absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                        <button onclick="openQuickView(${product.id})" class="w-full bg-white text-gray-900 py-3 font-medium tracking-wider hover:bg-gold-500 hover:text-white transition-all">QUICK VIEW</button>
                    </div>
                    <button onclick="addToCart(${product.id})" class="absolute top-4 right-4 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:bg-gold-500 hover:text-white transition-all"><i class="fas fa-plus"></i></button>
                </div>
                <div class="text-center">
                    <p class="text-xs text-gray-500 dark:text-gray-400 tracking-wider mb-1 uppercase">${product.category}</p>
                    <h3 class="font-serif text-lg mb-2">${product.name}</h3>
                    <p class="text-gold-500 font-medium">$${product.price.toLocaleString()}</p>
                </div>
            </div>
        `).join('');
    }
    toggleSearch();
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const icon = document.getElementById('hamburgerIcon');
    const isOpen = !menu.classList.contains('hidden');
    menu.classList.toggle('hidden');
    icon.className = isOpen ? 'fas fa-bars text-xl' : 'fas fa-times text-xl';
}

// ── CONTACT FORM (demo — simulates EmailJS) ──────────
function submitContactForm(e) {
    e.preventDefault();
    const form = e.target;
    const btn  = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;

    btn.textContent = 'SENDING...';
    btn.disabled = true;
    form.classList.add('contact-sending');

    // Demo: simulate EmailJS send delay
    setTimeout(() => {
        btn.textContent = '✓ MESSAGE SENT';
        btn.style.background  = '#d4af37';
        btn.style.borderColor = '#d4af37';
        btn.style.color       = '#fff';
        form.classList.remove('contact-sending');
        showToast("Message sent! We'll respond within 24 hours.");

        setTimeout(() => {
            btn.textContent    = orig;
            btn.style.background  = '';
            btn.style.borderColor = '';
            btn.style.color       = '';
            btn.disabled       = false;
            form.reset();
        }, 3500);
    }, 1600);
}

function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMessage').textContent = message;
    toast.classList.remove('translate-y-24');
    setTimeout(() => toast.classList.add('translate-y-24'), 3000);
}

function subscribeNewsletter(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'SUBSCRIBING...';
    btn.disabled = true;
    setTimeout(() => {
        btn.textContent = '✓ SUBSCRIBED';
        btn.style.background = '#d4af37';
        showToast('Thank you for subscribing to LUXE!');
        setTimeout(() => {
            btn.textContent = orig;
            btn.style.background = '';
            btn.disabled = false;
            e.target.reset();
        }, 3000);
    }, 1200);
}

function loadMore() {
    showToast('All products loaded');
}

function showCollection() {
    document.getElementById('new-arrivals').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => showToast('Artisan Collection — coming soon'), 500);
}

// ── SCROLL ANIMATIONS ───────────────────────────────
function setupScrollAnimations() {
    const reveals  = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('active'); });
    }, { threshold: 0.1 });
    reveals.forEach(el => observer.observe(el));
}

function setupNavbarScroll() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('glass', 'shadow-sm');
            navbar.classList.replace('py-4', 'py-2');
        } else {
            navbar.classList.remove('glass', 'shadow-sm', 'py-2');
            navbar.classList.add('py-4');
        }
    });
}

function setupScrollProgress() {
    const scrollBar = document.getElementById('scrollBar');
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height    = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        scrollBar.style.width = (winScroll / height * 100) + '%';
    });
}

// ── KEYBOARD SHORTCUTS ───────────────────────────────
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeQuickView();
        closeRzp();
        const drawer = document.getElementById('cartDrawer');
        if (drawer.classList.contains('open')) toggleCart();
    }
});

document.getElementById('searchInput')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
});
