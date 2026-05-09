import './style.css';

const products = [
  {
    id: 1,
    name: 'Kyoto Crunch Bowl',
    category: 'Power Bowls',
    price: 14.9,
    imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Brown rice, edamame, avocado, roasted carrots, sesame dressing',
    details: 'A clean and filling bowl with plant protein, healthy fats, and crunchy textures.',
    prepTime: '12 min',
    nutrition: { calories: 480, protein: 19, carbs: 58, fat: 17 }
  },
  {
    id: 2,
    name: 'Mediterranean Glow Bowl',
    category: 'Power Bowls',
    price: 13.5,
    imageUrl: 'https://images.pexels.com/photos/1213710/pexels-photo-1213710.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Quinoa, hummus, cucumber, cherry tomato, olives, lemon herbs',
    details: 'Fresh and bright flavors with fiber-rich grains and a silky hummus base.',
    prepTime: '11 min',
    nutrition: { calories: 430, protein: 16, carbs: 49, fat: 16 }
  },
  {
    id: 3,
    name: 'Protein Fire Bowl',
    category: 'Power Bowls',
    price: 15.8,
    imageUrl: 'https://images.pexels.com/photos/257816/pexels-photo-257816.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Grilled chicken, sweet potato, kale, wild rice, chipotle yogurt',
    details: 'High-protein and satisfying, designed for recovery and steady energy.',
    prepTime: '14 min',
    nutrition: { calories: 560, protein: 43, carbs: 52, fat: 18 }
  },
  {
    id: 4,
    name: 'Acai Berry Wave',
    category: 'Smoothie Bowls',
    price: 11.9,
    imageUrl: 'https://images.pexels.com/photos/775032/pexels-photo-775032.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Acai puree, blueberries, banana, granola, chia, raw honey',
    details: 'Antioxidant-packed smoothie bowl with a creamy base and fresh berry finish.',
    prepTime: '7 min',
    nutrition: { calories: 390, protein: 11, carbs: 63, fat: 10 }
  },
  {
    id: 5,
    name: 'Mango Island Bowl',
    category: 'Smoothie Bowls',
    price: 10.9,
    imageUrl: 'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Mango, pineapple, coconut yogurt, toasted coconut, crunchy oats',
    details: 'Tropical and refreshing with natural sweetness and gut-friendly cultures.',
    prepTime: '7 min',
    nutrition: { calories: 350, protein: 9, carbs: 60, fat: 8 }
  },
  {
    id: 6,
    name: 'Green Renewal Bowl',
    category: 'Smoothie Bowls',
    price: 11.4,
    imageUrl: 'https://images.pexels.com/photos/1153369/pexels-photo-1153369.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Spinach, kiwi, avocado, lime, mint, pumpkin seed granola',
    details: 'A clean green blend that feels light but still keeps you full.',
    prepTime: '8 min',
    nutrition: { calories: 320, protein: 10, carbs: 44, fat: 12 }
  },
  {
    id: 7,
    name: 'Cacao Chia Mousse Cup',
    category: 'Healthy Desserts',
    price: 7.2,
    imageUrl: 'https://images.pexels.com/photos/3026811/pexels-photo-3026811.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Dark cacao, chia, almond milk, date syrup, berry compote',
    details: 'Dessert feeling with balanced sugar and omega-rich chia texture.',
    prepTime: '5 min',
    nutrition: { calories: 260, protein: 8, carbs: 27, fat: 13 }
  },
  {
    id: 8,
    name: 'Greek Yogurt Berry Parfait',
    category: 'Healthy Desserts',
    price: 6.8,
    imageUrl: 'https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Thick yogurt, raspberry chia jam, oat crumble, pistachio dust',
    details: 'A creamy, crunchy, and lightly sweet parfait with high protein.',
    prepTime: '5 min',
    nutrition: { calories: 240, protein: 13, carbs: 22, fat: 9 }
  },
  {
    id: 9,
    name: 'Banana Oat Energy Slice',
    category: 'Healthy Desserts',
    price: 5.9,
    imageUrl: 'https://images.pexels.com/photos/6941029/pexels-photo-6941029.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Banana, oats, peanut butter, flaxseed, dark chocolate drizzle',
    details: 'Portable dessert-snack hybrid with natural ingredients and no refined flour.',
    prepTime: '3 min',
    nutrition: { calories: 220, protein: 7, carbs: 24, fat: 10 }
  },
  {
    id: 10,
    name: 'Sunrise Carrot Press',
    category: 'Cold-Pressed Juices',
    price: 6.2,
    imageUrl: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Carrot, orange, turmeric, ginger, lemon',
    details: 'Bright and immune-supportive with a spicy citrus finish.',
    prepTime: '2 min',
    nutrition: { calories: 150, protein: 2, carbs: 31, fat: 0 }
  },
  {
    id: 11,
    name: 'Emerald Detox Press',
    category: 'Cold-Pressed Juices',
    price: 6.4,
    imageUrl: 'https://images.pexels.com/photos/1132558/pexels-photo-1132558.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Kale, cucumber, celery, apple, lime',
    details: 'Light and mineral-rich green juice for all-day freshness.',
    prepTime: '2 min',
    nutrition: { calories: 130, protein: 3, carbs: 24, fat: 0 }
  },
  {
    id: 12,
    name: 'Ruby Beet Balance',
    category: 'Cold-Pressed Juices',
    price: 6.7,
    imageUrl: 'https://images.pexels.com/photos/5946972/pexels-photo-5946972.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Beet, red apple, carrot, lemon, mint',
    details: 'Earthy and naturally sweet blend for circulation and vitality.',
    prepTime: '2 min',
    nutrition: { calories: 145, protein: 2, carbs: 29, fat: 0 }
  }
];

const categories = ['All', ...new Set(products.map((p) => p.category))];

let cart = [];
let currentPage = 'home';
let selectedProduct = null;
let activeCategory = 'All';
let cartEditIndex = null;
const whatsappOrderNumber = '355675758400';
const cartStorageKey = 'pokito_cart_v1';

const app = document.getElementById('app');
const cartLink = document.getElementById('cartLink');

function formatCategoryForQuery(category) {
  return encodeURIComponent(category);
}

function parseCategoryFromQuery(searchParams) {
  const category = searchParams.get('category');
  if (!category) return 'All';
  const decoded = decodeURIComponent(category);
  return categories.includes(decoded) ? decoded : 'All';
}

function loadCartFromStorage() {
  try {
    const raw = globalThis.localStorage.getItem(cartStorageKey);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((item) => Number.isFinite(item.id) && Number.isFinite(item.price) && Number.isFinite(item.quantity))
      .map((item) => ({
        id: item.id,
        name: String(item.name || ''),
        price: item.price,
        quantity: Math.max(1, Math.floor(item.quantity))
      }));
  } catch {
    return [];
  }
}

function saveCartToStorage() {
  try {
    globalThis.localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  } catch {
    // Ignore storage errors to keep the app usable even in restricted browsers.
  }
}

function getPageFromLocation() {
  const { pathname, search } = globalThis.location;
  const searchParams = new URLSearchParams(search);

  if (pathname === '/' || pathname === '') {
    activeCategory = 'All';
    return 'home';
  }

  if (pathname === '/products') {
    activeCategory = parseCategoryFromQuery(searchParams);
    return 'products';
  }

  if (pathname === '/about') {
    activeCategory = 'All';
    return 'about';
  }

  if (pathname === '/cart') {
    activeCategory = 'All';
    return 'cart';
  }

  if (pathname.startsWith('/product/')) {
    const productId = Number.parseInt(pathname.split('/')[2], 10);
    if (!Number.isNaN(productId)) {
      selectedProduct = productId;
      return 'product-detail';
    }
  }

  activeCategory = 'All';
  return 'home';
}

function navigateTo(page, options = {}) {
  currentPage = page;
  let path = '/';

  if (page === 'products') {
    activeCategory = options.category || activeCategory || 'All';
    if (!categories.includes(activeCategory)) activeCategory = 'All';
    path = activeCategory === 'All'
      ? '/products'
      : `/products?category=${formatCategoryForQuery(activeCategory)}`;
  } else if (page === 'about') {
    path = '/about';
  } else if (page === 'cart') {
    path = '/cart';
  } else if (page === 'product-detail') {
    path = `/product/${selectedProduct}`;
  } else {
    activeCategory = 'All';
  }

  globalThis.history.pushState({ page, activeCategory, selectedProduct }, '', path);
  render();
}

function viewProduct(productId) {
  selectedProduct = productId;
  navigateTo('product-detail');
}

function addToCart(productId) {
  const quantity = Number.parseInt(document.getElementById('quantity')?.value || '1', 10);
  const safeQuantity = Number.isNaN(quantity) ? 1 : Math.min(Math.max(quantity, 1), 10);
  const product = products.find((item) => item.id === productId);

  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.quantity += safeQuantity;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, quantity: safeQuantity });
  }

  saveCartToStorage();
  render();
}

function openCartItemEditor(index) {
  if (!cart[index]) return;
  cartEditIndex = index;
  render();
}

function closeCartItemEditor() {
  cartEditIndex = null;
  render();
}

function applyCartItemQuantity() {
  if (cartEditIndex === null) return;
  const item = cart[cartEditIndex];
  if (!item) {
    cartEditIndex = null;
    render();
    return;
  }

  const input = document.getElementById('cartEditQuantity');
  const nextQuantity = Number.parseInt(input?.value || `${item.quantity}`, 10);
  if (Number.isNaN(nextQuantity) || nextQuantity < 1) {
    globalThis.alert('Please enter a valid quantity (minimum 1).');
    return;
  }

  item.quantity = nextQuantity;
  cartEditIndex = null;

  saveCartToStorage();
  render();
}

function removeItemFromCart(index) {
  if (!cart[index]) return;
  cart.splice(index, 1);
  cartEditIndex = null;
  saveCartToStorage();
  render();
}

function setCategoryFilter(category) {
  navigateTo('products', { category });
}

function renderCategoryCards() {
  return categories
    .filter((category) => category !== 'All')
    .map((category) => {
      const sample = products.find((product) => product.category === category);
      return `
        <article class="category-card" onclick="setCategoryFilter('${category}')">
          <img src="${sample.imageUrl}" alt="${category}" class="category-card-image" loading="lazy" onerror="this.style.display='none'" />
          <div class="category-card-overlay"></div>
          <div class="category-card-content">
            <h3>${category}</h3>
            <p>See menu</p>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderProductCard(product) {
  return `
    <article class="product-card" onclick="viewProduct(${product.id})">
      <div class="product-image-wrap">
        <img src="${product.imageUrl}" alt="${product.name}" class="product-image" loading="lazy" onerror="this.style.display='none'" />
      </div>
      <div class="product-body">
        <p class="product-category">${product.category}</p>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="meta-row">
          <span>${product.nutrition.calories} kcal</span>
          <span>${product.prepTime}</span>
        </div>
        <div class="price-row">
          <strong>$${product.price.toFixed(2)}</strong>
          <button class="btn-ghost">Details</button>
        </div>
      </div>
    </article>
  `;
}

function renderHome() {
  const bestSellers = products.slice(0, 4);

  return `
    <section class="hero">
      <div class="hero-copy">
        <div class="hero-sign">
          <p class="hero-sign-brand">POKITO</p>
          <p class="hero-sign-sub">BOWLS</p>
          <p class="hero-sign-tagline">Healthy Doesn't Mean Boring</p>
        </div>
        <p class="eyebrow">Premium Healthy Kitchen</p>
        <h1>Luxury Bowls, Smoothies, And Desserts Delivered Fresh.</h1>
        <p class="hero-text">Built to feel like a signature food brand: bold visuals, clean ingredients, and balanced nutrition in every order.</p>
        <div class="hero-actions">
          <button class="btn-solid" onclick="navigateTo('products')">Explore Menu</button>
          <button class="btn-outline" onclick="navigateTo('about')">About Pokito</button>
        </div>
      </div>
      <div class="hero-media">
        <img src="https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Healthy bowls table" onerror="this.style.display='none'" />
      </div>
    </section>

    <section class="strip">
      <p>What would you like to eat today?</p>
      <a href="/products" onclick="navigateTo('products'); return false;">See all menu</a>
    </section>

    <section class="category-grid-section">
      <div class="category-grid">
        ${renderCategoryCards()}
      </div>
    </section>

    <section class="best-sellers">
      <div class="section-head">
        <h2>Most Loved Right Now</h2>
        <p>Balanced, colorful, and fast to your door.</p>
      </div>
      <div class="products-grid">
        ${bestSellers.map((product) => renderProductCard(product)).join('')}
      </div>
    </section>
  `;
}

function renderProductsSection(title, list) {
  return `
    <section class="menu-section">
      <h3>${title}</h3>
      <div class="products-grid">
        ${list.map((product) => renderProductCard(product)).join('')}
      </div>
    </section>
  `;
}

function renderProducts() {
  const filtered = activeCategory === 'All'
    ? products
    : products.filter((product) => product.category === activeCategory);

  const groupedSections = activeCategory === 'All'
    ? categories
      .filter((category) => category !== 'All')
      .map((category) => {
        const inCategory = products.filter((product) => product.category === category);
        return renderProductsSection(category, inCategory);
      })
      .join('')
    : renderProductsSection(activeCategory, filtered);

  return `
    <section class="menu-hero">
      <p class="eyebrow">Pokito Full Menu</p>
      <h2>Choose your fuel</h2>
      <p>From power bowls to healthy desserts. Every item is chef-crafted and nutrient-aware.</p>
      <div class="filter-row">
        ${categories
          .map((category) => `
            <button
              class="filter-chip ${activeCategory === category ? 'active' : ''}"
              onclick="setCategoryFilter('${category}')"
            >
              ${category}
            </button>
          `)
          .join('')}
      </div>
    </section>
    ${groupedSections}
  `;
}

function renderProductDetail(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return '<p>Product not found.</p>';

  return `
    <section class="product-detail">
      <button class="back-link" onclick="navigateTo('products', { category: '${product.category}' })">Back to menu</button>
      <div class="detail-shell">
        <div class="detail-image-wrap">
          <img src="${product.imageUrl}" alt="${product.name}" class="detail-image" onerror="this.style.display='none'" />
        </div>
        <div class="detail-content">
          <p class="detail-category">${product.category}</p>
          <h1>${product.name}</h1>
          <p class="detail-description">${product.details}</p>
          <p class="detail-price">$${product.price.toFixed(2)}</p>

          <div class="nutrition-grid">
            <div><span>Calories</span><strong>${product.nutrition.calories}</strong></div>
            <div><span>Protein</span><strong>${product.nutrition.protein}g</strong></div>
            <div><span>Carbs</span><strong>${product.nutrition.carbs}g</strong></div>
            <div><span>Fat</span><strong>${product.nutrition.fat}g</strong></div>
          </div>

          <p class="ingredients-title">Ingredients</p>
          <p class="ingredients-copy">${product.description}</p>

          <div class="purchase-row">
            <label for="quantity">Quantity</label>
            <input type="number" id="quantity" min="1" max="10" value="1" />
          </div>

          <button class="btn-solid add-btn" onclick="addToCart(${product.id})">Add to cart</button>
        </div>
      </div>
    </section>
  `;
}

function renderAbout() {
  return `
    <section class="about-page">
      <p class="eyebrow">About Pokito</p>
      <h2>Healthy doesn't mean boring.</h2>
      <div class="about-grid">
        <article>
          <h3>Chef + Nutrition Team</h3>
          <p>Every recipe is developed by chefs and reviewed for macronutrient balance.</p>
        </article>
        <article>
          <h3>Ingredient Integrity</h3>
          <p>Whole ingredients, transparent sourcing, and no artificial shortcuts.</p>
        </article>
        <article>
          <h3>Fast Delivery</h3>
          <p>Fresh prep in small batches and optimized delivery windows for quality.</p>
        </article>
        <article>
          <h3>Always Evolving</h3>
          <p>Seasonal drops and new healthy desserts based on community feedback.</p>
        </article>
      </div>
    </section>
  `;
}

function renderCart() {
  if (cart.length === 0) {
    return `
      <section class="cart-page">
        <h2>Your cart is empty</h2>
        <p>Add a bowl, smoothie, or dessert and we will deliver it fresh.</p>
        <button class="btn-solid" onclick="navigateTo('products')">Browse menu</button>
      </section>
    `;
  }

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const delivery = 4.5;
  const total = subtotal + delivery;

  return `
    <section class="cart-page">
      <h2>Your order</h2>
      <div class="cart-shell">
        <div class="cart-list">
          ${cart
            .map(
              (item, index) => `
                <article class="cart-item">
                  <div>
                    <h3>${item.name}</h3>
                    <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                  </div>
                  <div class="cart-item-right">
                    <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
                    <button class="remove-link" onclick="openCartItemEditor(${index})">Edit</button>
                  </div>
                </article>
              `
            )
            .join('')}
        </div>

        <aside class="summary-card">
          <div class="line"><span>Subtotal</span><strong>$${subtotal.toFixed(2)}</strong></div>
          <div class="line"><span>Delivery</span><strong>$${delivery.toFixed(2)}</strong></div>
          <div class="line total"><span>Total</span><strong>$${total.toFixed(2)}</strong></div>
          <button class="btn-solid" style="width: 100%;" onclick="checkoutWhatsApp()">Order on WhatsApp</button>
        </aside>
      </div>
    </section>
  `;
}

function checkoutWhatsApp() {
  if (cart.length === 0) {
    globalThis.alert('Your cart is empty. Add products first.');
    return;
  }

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const delivery = 4.5;
  const total = subtotal + delivery;

  const lines = cart.map((item, index) => (
    `${index + 1}. ${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
  ));

  const message = [
    'Hello POKITO, I want to order:',
    '',
    ...lines,
    '',
    `Subtotal: $${subtotal.toFixed(2)}`,
    `Delivery: $${delivery.toFixed(2)}`,
    `Total: $${total.toFixed(2)}`,
    '',
    'Please confirm my order. Thank you.'
  ].join('\n');

  const whatsappUrl = `https://wa.me/${whatsappOrderNumber}?text=${encodeURIComponent(message)}`;
  globalThis.open(whatsappUrl, '_blank', 'noopener');
}

function updateCartLink() {
  const totalItems = cart.reduce((count, item) => count + item.quantity, 0);
  cartLink.textContent = totalItems > 0 ? `Cart (${totalItems})` : 'Cart';
}

function renderContinueToCartBar() {
  if (currentPage === 'cart' || cart.length === 0) return '';

  const totalItems = cart.reduce((count, item) => count + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return `
    <div class="cart-continue-bar">
      <p>${totalItems} item${totalItems > 1 ? 's' : ''} in cart · $${subtotal.toFixed(2)}</p>
      <button class="btn-solid" onclick="navigateTo('cart')">Continue to cart</button>
    </div>
  `;
}

function renderCartItemEditorModal() {
  if (currentPage !== 'cart' || cartEditIndex === null) return '';
  const item = cart[cartEditIndex];
  if (!item) return '';

  return `
    <div class="modal-overlay" onclick="closeCartItemEditor()">
      <div class="cart-edit-modal" role="dialog" aria-modal="true" aria-label="Edit cart item" onclick="event.stopPropagation()">
        <h3>Edit ${item.name}</h3>
        <p class="modal-subtitle">Update quantity or remove this item from your order.</p>
        <div class="modal-field">
          <label for="cartEditQuantity">Quantity</label>
          <input type="number" id="cartEditQuantity" min="1" value="${item.quantity}" />
        </div>
        <div class="modal-actions">
          <button class="btn-solid" onclick="applyCartItemQuantity()">Save quantity</button>
          <button class="btn-danger" onclick="removeItemFromCart(${cartEditIndex})">Delete all</button>
          <button class="btn-outline" onclick="closeCartItemEditor()">Cancel</button>
        </div>
      </div>
    </div>
  `;
}

function render() {
  let content = '';

  if (currentPage === 'home') content = renderHome();
  else if (currentPage === 'products') content = renderProducts();
  else if (currentPage === 'product-detail') content = renderProductDetail(selectedProduct);
  else if (currentPage === 'about') content = renderAbout();
  else if (currentPage === 'cart') content = renderCart();
  else content = renderHome();

  app.innerHTML = `${content}${renderContinueToCartBar()}${renderCartItemEditorModal()}`;
  updateCartLink();
}

globalThis.navigateTo = navigateTo;
globalThis.viewProduct = viewProduct;
globalThis.addToCart = addToCart;
globalThis.openCartItemEditor = openCartItemEditor;
globalThis.closeCartItemEditor = closeCartItemEditor;
globalThis.applyCartItemQuantity = applyCartItemQuantity;
globalThis.removeItemFromCart = removeItemFromCart;
globalThis.setCategoryFilter = setCategoryFilter;
globalThis.checkoutWhatsApp = checkoutWhatsApp;

globalThis.addEventListener('popstate', () => {
  currentPage = getPageFromLocation();
  render();
});

currentPage = getPageFromLocation();
cart = loadCartFromStorage();
render();
