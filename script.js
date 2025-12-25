
const PRODUCTS = [
  // Fruits
  { id: 'f1', name: 'Apple (1kg)', price: 120, image: 'fruits/Apple.jpg', category: 'fruits' },
  { id: 'f2', name: 'Banana (1dozen)', price: 60, image: 'fruits/Banana.jpg', category: 'fruits' },
  { id: 'f3', name: 'Mango (1kg)', price: 180, image: 'fruits/mango.jpg', category: 'fruits' },
  { id: 'f4', name: 'Orange (1kg)', price: 90, image: 'fruits/orange.jpg', category: 'fruits' },
  { id: 'f5', name: 'Grapes (1kg)', price: 150, image: 'fruits/Grapes.jpg', category: 'fruits' },
  { id: 'f6', name: 'Papaya (1kg)', price: 60, image: 'fruits/papaya.jpg', category: 'fruits' },
  { id: 'f7', name: 'Pomegranate (1kg)', price: 180, image: 'fruits/pomegranate.jpg', category: 'fruits' },
  { id: 'f8', name: 'Rambutan (1kg)', price: 300, image: 'fruits/rambutan.jpg', category: 'fruits' },
  { id: 'f9', name: 'Strawberry (1Box)', price: 120, image: 'fruits/strawberry.jpg', category: 'fruits' },
  { id: 'f10', name: 'Watermelon(1kg)', price: 40, image: 'fruits/watermelon.jpg', category: 'fruits' },

  // Vegetables
  { id: 'v1', name: 'Tomato (1kg)', price: 90, image: 'vegetables/tomato.jpg', category: 'vegetables' },
  { id: 'v2', name: 'Potato (1kg)', price: 40, image: 'vegetables/potato.jpg', category: 'vegetables' },
  { id: 'v3', name: 'Onion (1kg)', price: 40, image: 'vegetables/onion.jpg', category: 'vegetables' },
  { id: 'v4', name: 'Carrot (1kg)', price: 100, image: 'vegetables/carrot.jpg', category: 'vegetables' },
  { id: 'v5', name: 'Broccoli (1piece)', price: 120, image: 'vegetables/broccoli.jpg', category: 'vegetables' },
  { id: 'v6', name: 'Brinjal (1kg)', price: 70, image: 'vegetables/brinjal.jpg', category: 'vegetables' },
  { id: 'v7', name: 'Cabbage (1kg)', price: 60, image: 'vegetables/cabbage.jpg', category: 'vegetables' },
  { id: 'v8', name: 'Cauliflower (1kg)', price: 35, image: 'vegetables/cauliflower.jpg', category: 'vegetables' },
  { id: 'v9', name: 'Ladysfinger (1kg)', price: 80, image: 'vegetables/ladysfinger.jpg', category: 'vegetables' },
  { id: 'v10', name: 'Pumpkin (1kg)', price: 25, image: 'vegetables/pumpkin.jpg', category: 'vegetables' },

  // Clothes
  { id: 'c1', name: 'T-Shirts (M)', price: 2000, image: 'clothes/tshirts.jpg', category: 'clothes' },
  { id: 'c2', name: 'Shirt (40)', price: 790, image: 'clothes/shirt.jpg', category: 'clothes' },
  { id: 'c3', name: 'Babygirl ', price: 350, image: 'clothes/babygirl.jpg', category: 'clothes' },
  { id: 'c4', name: 'Babyjean ', price: 600, image: 'clothes/babyjean.jpg', category: 'clothes' },
  { id: 'c5', name: 'Boykid ', price: 199, image: 'clothes/boykid.jpg', category: 'clothes' },
  { id: 'c6', name: 'Croptop (M)', price: 299, image: 'clothes/croptop.jpg', category: 'clothes' },
  { id: 'c7', name: 'Kurti (S)', price: 1299, image: 'clothes/kurti.jpg', category: 'clothes' },
  { id: 'c8', name: 'Mensbaggy (L)', price: 700, image: 'clothes/mensbaggy.jpg', category: 'clothes' },
  { id: 'c9', name: 'Suits (XL)', price: 2999, image: 'clothes/suits.jpg', category: 'clothes' },
  { id: 'c10', name: 'Womenbaggy (M)', price: 999, image: 'clothes/womensbaggy.jpg', category: 'clothes' },
];

const CART_KEY = 'myshop_cart_v1';

function loadCart() {
  const raw = localStorage.getItem(CART_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(productId, qty = 1) {
  const cart = loadCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);
  renderCart();
}

function removeFromCart(productId) {
  let cart = loadCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  renderCart();
}

function clearCart() {
  saveCart([]);
  renderCart();
}

function computeTotal() {
  const cart = loadCart();
  let total = 0;
  cart.forEach(ci => {
    const p = PRODUCTS.find(x => x.id === ci.id);
    if (p) total += p.price * ci.qty;
  });
  return total;
}

/* products Rendering products  */
function renderProductsFor(category) {
  const listEl = document.getElementById('product-list');
  if (!listEl) return;

  const items = PRODUCTS.filter(p => p.category === category);

  listEl.innerHTML = items.map(p => `
    <div class="product" data-id="${p.id}">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <div>
        <button class="btn btn-primary add-btn" data-id="${p.id}">Add to Cart</button>
      </div>
    </div>
  `).join('');
}

/* sidebar Rendering  */
function renderCart() {
  const cartItemsDiv = document.getElementById('cart-items');
  const totalSpan = document.getElementById('total');

  if (!cartItemsDiv || !totalSpan) return;

  const cart = loadCart();
  if (cart.length === 0) {
    cartItemsDiv.innerHTML = '<div>Your cart is empty.</div>';
    totalSpan.innerText = '0';
    return;
  }

  cartItemsDiv.innerHTML = cart.map(ci => {
    const p = PRODUCTS.find(x => x.id === ci.id);
    if (!p) return '';
    const subtotal = p.price * ci.qty;
    return `
      <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
        <div>
          <strong>${p.name}</strong><br>
          <small>₹${p.price} × ${ci.qty}</small>
        </div>
        <div style="text-align:right">
          <div>₹${subtotal}</div>
          <button class="btn btn-clear remove-btn" data-id="${p.id}">Remove</button>
        </div>
      </div>
    `;
  }).join('');

  totalSpan.innerText = computeTotal();
}

/*  Setup page  */
function setupPage() {
  
  const bodyId = document.body.id;
  if (bodyId === 'page-fruits') renderProductsFor('fruits');
  if (bodyId === 'page-vegetables') renderProductsFor('vegetables');
  if (bodyId === 'page-clothes') renderProductsFor('clothes');

  //  open/close
  const showBtn = document.getElementById('show-cart-btn');
  const closeBtn = document.getElementById('close-cart');
  const cartSidebar = document.getElementById('cart');

  if (showBtn && closeBtn && cartSidebar) {
    showBtn.addEventListener('click', () => cartSidebar.classList.add('open'));
    closeBtn.addEventListener('click', () => cartSidebar.classList.remove('open'));
  }

  
  document.addEventListener('click', function(e) {
    // Add to cart
    if (e.target && e.target.matches('.add-btn')) {
      const id = e.target.getAttribute('data-id');
      addToCart(id, 1);
      e.target.innerText = 'Added ✓';
      setTimeout(() => e.target.innerText = 'Add to Cart', 900);
      
      if (cartSidebar) cartSidebar.classList.add('open');
    }

    // Remove from cart
    if (e.target && e.target.matches('.remove-btn')) {
      const id = e.target.getAttribute('data-id');
      removeFromCart(id);
    }

    // Clear cart
    if (e.target && e.target.id === 'clear-cart') {
      e.preventDefault();
      clearCart();
    }

    // Checkout
    if (e.target && e.target.id === 'checkout-btn') {
      const cart = loadCart();
      if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
      }
      const total = computeTotal();
      alert('Thank you for your purchase! Total: ₹' + total);
      clearCart();
    }
  });

  
  renderCart();
}

if (document.body.id === "page-about") {
    console.log("about page loaded successfully!");
}


if (document.body.id === "page-contact") {
    console.log("Contact page loaded successfully!");
}



document.addEventListener('DOMContentLoaded', setupPage);
