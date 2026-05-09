(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{id:1,name:`Kyoto Crunch Bowl`,category:`Power Bowls`,price:14.9,imageUrl:`https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1000`,description:`Brown rice, edamame, avocado, roasted carrots, sesame dressing`,details:`A clean and filling bowl with plant protein, healthy fats, and crunchy textures.`,prepTime:`12 min`,nutrition:{calories:480,protein:19,carbs:58,fat:17}},{id:2,name:`Mediterranean Glow Bowl`,category:`Power Bowls`,price:13.5,imageUrl:`https://images.pexels.com/photos/1213710/pexels-photo-1213710.jpeg?auto=compress&cs=tinysrgb&w=1000`,description:`Quinoa, hummus, cucumber, cherry tomato, olives, lemon herbs`,details:`Fresh and bright flavors with fiber-rich grains and a silky hummus base.`,prepTime:`11 min`,nutrition:{calories:430,protein:16,carbs:49,fat:16}},{id:3,name:`Protein Fire Bowl`,category:`Power Bowls`,price:15.8,imageUrl:`https://images.pexels.com/photos/257816/pexels-photo-257816.jpeg?auto=compress&cs=tinysrgb&w=1000`,description:`Grilled chicken, sweet potato, kale, wild rice, chipotle yogurt`,details:`High-protein and satisfying, designed for recovery and steady energy.`,prepTime:`14 min`,nutrition:{calories:560,protein:43,carbs:52,fat:18}},{id:4,name:`Acai Berry Wave`,category:`Smoothie Bowls`,price:11.9,imageUrl:`https://images.pexels.com/photos/775032/pexels-photo-775032.jpeg?auto=compress&cs=tinysrgb&w=1000`,description:`Acai puree, blueberries, banana, granola, chia, raw honey`,details:`Antioxidant-packed smoothie bowl with a creamy base and fresh berry finish.`,prepTime:`7 min`,nutrition:{calories:390,protein:11,carbs:63,fat:10}},{id:5,name:`Mango Island Bowl`,category:`Smoothie Bowls`,price:10.9,imageUrl:`https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=1000`,description:`Mango, pineapple, coconut yogurt, toasted coconut, crunchy oats`,details:`Tropical and refreshing with natural sweetness and gut-friendly cultures.`,prepTime:`7 min`,nutrition:{calories:350,protein:9,carbs:60,fat:8}},{id:6,name:`Green Renewal Bowl`,category:`Smoothie Bowls`,price:11.4,imageUrl:`https://images.pexels.com/photos/1153369/pexels-photo-1153369.jpeg?auto=compress&cs=tinysrgb&w=1000`,description:`Spinach, kiwi, avocado, lime, mint, pumpkin seed granola`,details:`A clean green blend that feels light but still keeps you full.`,prepTime:`8 min`,nutrition:{calories:320,protein:10,carbs:44,fat:12}},{id:7,name:`Cacao Chia Mousse Cup`,category:`Healthy Desserts`,price:7.2,imageUrl:`https://images.pexels.com/photos/3026811/pexels-photo-3026811.jpeg?auto=compress&cs=tinysrgb&w=1000`,description:`Dark cacao, chia, almond milk, date syrup, berry compote`,details:`Dessert feeling with balanced sugar and omega-rich chia texture.`,prepTime:`5 min`,nutrition:{calories:260,protein:8,carbs:27,fat:13}},{id:8,name:`Greek Yogurt Berry Parfait`,category:`Healthy Desserts`,price:6.8,imageUrl:`https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=1000`,description:`Thick yogurt, raspberry chia jam, oat crumble, pistachio dust`,details:`A creamy, crunchy, and lightly sweet parfait with high protein.`,prepTime:`5 min`,nutrition:{calories:240,protein:13,carbs:22,fat:9}},{id:9,name:`Banana Oat Energy Slice`,category:`Healthy Desserts`,price:5.9,imageUrl:`https://images.pexels.com/photos/6941029/pexels-photo-6941029.jpeg?auto=compress&cs=tinysrgb&w=1000`,description:`Banana, oats, peanut butter, flaxseed, dark chocolate drizzle`,details:`Portable dessert-snack hybrid with natural ingredients and no refined flour.`,prepTime:`3 min`,nutrition:{calories:220,protein:7,carbs:24,fat:10}},{id:10,name:`Sunrise Carrot Press`,category:`Cold-Pressed Juices`,price:6.2,imageUrl:`https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=1000`,description:`Carrot, orange, turmeric, ginger, lemon`,details:`Bright and immune-supportive with a spicy citrus finish.`,prepTime:`2 min`,nutrition:{calories:150,protein:2,carbs:31,fat:0}},{id:11,name:`Emerald Detox Press`,category:`Cold-Pressed Juices`,price:6.4,imageUrl:`https://images.pexels.com/photos/1132558/pexels-photo-1132558.jpeg?auto=compress&cs=tinysrgb&w=1000`,description:`Kale, cucumber, celery, apple, lime`,details:`Light and mineral-rich green juice for all-day freshness.`,prepTime:`2 min`,nutrition:{calories:130,protein:3,carbs:24,fat:0}},{id:12,name:`Ruby Beet Balance`,category:`Cold-Pressed Juices`,price:6.7,imageUrl:`https://images.pexels.com/photos/5946972/pexels-photo-5946972.jpeg?auto=compress&cs=tinysrgb&w=1000`,description:`Beet, red apple, carrot, lemon, mint`,details:`Earthy and naturally sweet blend for circulation and vitality.`,prepTime:`2 min`,nutrition:{calories:145,protein:2,carbs:29,fat:0}}],t=[`All`,...new Set(e.map(e=>e.category))],n=[],r=`home`,i=null,a=`All`,o=`355675758400`,s=`pokito_cart_v1`,c=document.getElementById(`app`),l=document.getElementById(`cartLink`);function u(e){return encodeURIComponent(e)}function d(e){let n=e.get(`category`);if(!n)return`All`;let r=decodeURIComponent(n);return t.includes(r)?r:`All`}function f(){try{let e=globalThis.localStorage.getItem(s);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>Number.isFinite(e.id)&&Number.isFinite(e.price)&&Number.isFinite(e.quantity)).map(e=>({id:e.id,name:String(e.name||``),price:e.price,quantity:Math.max(1,Math.floor(e.quantity))})):[]}catch{return[]}}function p(){try{globalThis.localStorage.setItem(s,JSON.stringify(n))}catch{}}function m(){let{pathname:e,search:t}=globalThis.location,n=new URLSearchParams(t);if(e===`/`||e===``)return a=`All`,`home`;if(e===`/products`)return a=d(n),`products`;if(e===`/about`)return a=`All`,`about`;if(e===`/cart`)return a=`All`,`cart`;if(e.startsWith(`/product/`)){let t=Number.parseInt(e.split(`/`)[2],10);if(!Number.isNaN(t))return i=t,`product-detail`}return a=`All`,`home`}function h(e,n={}){r=e;let o=`/`;e===`products`?(a=n.category||a||`All`,t.includes(a)||(a=`All`),o=a===`All`?`/products`:`/products?category=${u(a)}`):e===`about`?o=`/about`:e===`cart`?o=`/cart`:e===`product-detail`?o=`/product/${i}`:a=`All`,globalThis.history.pushState({page:e,activeCategory:a,selectedProduct:i},``,o),j()}function g(e){i=e,h(`product-detail`)}function _(t){let r=Number.parseInt(document.getElementById(`quantity`)?.value||`1`,10),i=Number.isNaN(r)?1:Math.min(Math.max(r,1),10),a=e.find(e=>e.id===t);if(!a)return;let o=n.find(e=>e.id===t);o?o.quantity+=i:n.push({id:a.id,name:a.name,price:a.price,quantity:i}),p(),j()}function v(e){let t=n[e];t&&(t.quantity<=1?n.splice(e,1):--t.quantity,p(),j())}function y(e){h(`products`,{category:e})}function b(){return t.filter(e=>e!==`All`).map(t=>`
        <article class="category-card" onclick="setCategoryFilter('${t}')">
          <img src="${e.find(e=>e.category===t).imageUrl}" alt="${t}" class="category-card-image" loading="lazy" onerror="this.style.display='none'" />
          <div class="category-card-overlay"></div>
          <div class="category-card-content">
            <h3>${t}</h3>
            <p>See menu</p>
          </div>
        </article>
      `).join(``)}function x(e){return`
    <article class="product-card" onclick="viewProduct(${e.id})">
      <div class="product-image-wrap">
        <img src="${e.imageUrl}" alt="${e.name}" class="product-image" loading="lazy" onerror="this.style.display='none'" />
      </div>
      <div class="product-body">
        <p class="product-category">${e.category}</p>
        <h3>${e.name}</h3>
        <p class="product-description">${e.description}</p>
        <div class="meta-row">
          <span>${e.nutrition.calories} kcal</span>
          <span>${e.prepTime}</span>
        </div>
        <div class="price-row">
          <strong>$${e.price.toFixed(2)}</strong>
          <button class="btn-ghost">Details</button>
        </div>
      </div>
    </article>
  `}function S(){let t=e.slice(0,4);return`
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
        ${b()}
      </div>
    </section>

    <section class="best-sellers">
      <div class="section-head">
        <h2>Most Loved Right Now</h2>
        <p>Balanced, colorful, and fast to your door.</p>
      </div>
      <div class="products-grid">
        ${t.map(e=>x(e)).join(``)}
      </div>
    </section>
  `}function C(e,t){return`
    <section class="menu-section">
      <h3>${e}</h3>
      <div class="products-grid">
        ${t.map(e=>x(e)).join(``)}
      </div>
    </section>
  `}function w(){let n=a===`All`?e:e.filter(e=>e.category===a),r=a===`All`?t.filter(e=>e!==`All`).map(t=>C(t,e.filter(e=>e.category===t))).join(``):C(a,n);return`
    <section class="menu-hero">
      <p class="eyebrow">Pokito Full Menu</p>
      <h2>Choose your fuel</h2>
      <p>From power bowls to healthy desserts. Every item is chef-crafted and nutrient-aware.</p>
      <div class="filter-row">
        ${t.map(e=>`
            <button
              class="filter-chip ${a===e?`active`:``}"
              onclick="setCategoryFilter('${e}')"
            >
              ${e}
            </button>
          `).join(``)}
      </div>
    </section>
    ${r}
  `}function T(t){let n=e.find(e=>e.id===t);return n?`
    <section class="product-detail">
      <button class="back-link" onclick="navigateTo('products', { category: '${n.category}' })">Back to menu</button>
      <div class="detail-shell">
        <div class="detail-image-wrap">
          <img src="${n.imageUrl}" alt="${n.name}" class="detail-image" onerror="this.style.display='none'" />
        </div>
        <div class="detail-content">
          <p class="detail-category">${n.category}</p>
          <h1>${n.name}</h1>
          <p class="detail-description">${n.details}</p>
          <p class="detail-price">$${n.price.toFixed(2)}</p>

          <div class="nutrition-grid">
            <div><span>Calories</span><strong>${n.nutrition.calories}</strong></div>
            <div><span>Protein</span><strong>${n.nutrition.protein}g</strong></div>
            <div><span>Carbs</span><strong>${n.nutrition.carbs}g</strong></div>
            <div><span>Fat</span><strong>${n.nutrition.fat}g</strong></div>
          </div>

          <p class="ingredients-title">Ingredients</p>
          <p class="ingredients-copy">${n.description}</p>

          <div class="purchase-row">
            <label for="quantity">Quantity</label>
            <input type="number" id="quantity" min="1" max="10" value="1" />
          </div>

          <button class="btn-solid add-btn" onclick="addToCart(${n.id})">Add to cart</button>
        </div>
      </div>
    </section>
  `:`<p>Product not found.</p>`}function E(){return`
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
  `}function D(){if(n.length===0)return`
      <section class="cart-page">
        <h2>Your cart is empty</h2>
        <p>Add a bowl, smoothie, or dessert and we will deliver it fresh.</p>
        <button class="btn-solid" onclick="navigateTo('products')">Browse menu</button>
      </section>
    `;let e=n.reduce((e,t)=>e+t.price*t.quantity,0),t=4.5,r=e+t;return`
    <section class="cart-page">
      <h2>Your order</h2>
      <div class="cart-shell">
        <div class="cart-list">
          ${n.map((e,t)=>`
                <article class="cart-item">
                  <div>
                    <h3>${e.name}</h3>
                    <p>$${e.price.toFixed(2)} x ${e.quantity}</p>
                  </div>
                  <div class="cart-item-right">
                    <strong>$${(e.price*e.quantity).toFixed(2)}</strong>
                    <button class="remove-link" onclick="removeOneFromCart(${t})">Remove 1</button>
                  </div>
                </article>
              `).join(``)}
        </div>

        <aside class="summary-card">
          <div class="line"><span>Subtotal</span><strong>$${e.toFixed(2)}</strong></div>
          <div class="line"><span>Delivery</span><strong>$${t.toFixed(2)}</strong></div>
          <div class="line total"><span>Total</span><strong>$${r.toFixed(2)}</strong></div>
          <button class="btn-solid" style="width: 100%;" onclick="checkoutWhatsApp()">Order on WhatsApp</button>
        </aside>
      </div>
    </section>
  `}function O(){if(n.length===0){globalThis.alert(`Your cart is empty. Add products first.`);return}let e=n.reduce((e,t)=>e+t.price*t.quantity,0),t=4.5,r=e+t,i=[`Hello POKITO, I want to order:`,``,...n.map((e,t)=>`${t+1}. ${e.name} x${e.quantity} - $${(e.price*e.quantity).toFixed(2)}`),``,`Subtotal: $${e.toFixed(2)}`,`Delivery: $${t.toFixed(2)}`,`Total: $${r.toFixed(2)}`,``,`Please confirm my order. Thank you.`].join(`
`),a=`https://wa.me/${o}?text=${encodeURIComponent(i)}`;globalThis.open(a,`_blank`,`noopener`)}function k(){let e=n.reduce((e,t)=>e+t.quantity,0);l.textContent=e>0?`Cart (${e})`:`Cart`}function A(){if(r===`cart`||n.length===0)return``;let e=n.reduce((e,t)=>e+t.quantity,0),t=n.reduce((e,t)=>e+t.price*t.quantity,0);return`
    <div class="cart-continue-bar">
      <p>${e} item${e>1?`s`:``} in cart · $${t.toFixed(2)}</p>
      <button class="btn-solid" onclick="navigateTo('cart')">Continue to cart</button>
    </div>
  `}function j(){let e=``;e=r===`home`?S():r===`products`?w():r===`product-detail`?T(i):r===`about`?E():r===`cart`?D():S(),c.innerHTML=`${e}${A()}`,k()}globalThis.navigateTo=h,globalThis.viewProduct=g,globalThis.addToCart=_,globalThis.removeOneFromCart=v,globalThis.setCategoryFilter=y,globalThis.checkoutWhatsApp=O,globalThis.addEventListener(`popstate`,()=>{r=m(),j()}),r=m(),n=f(),j();