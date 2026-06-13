const products = [
  {
    id: 1,
    name: "Heritage Leather Sandal",
    category: "men",
    price: 64,
    oldPrice: 89,
    rating: 4.8,
    badge: "30% Off",
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=80",
    description: "A premium leather-look sandal with soft lining, secure straps, and a cushioned city sole.",
    sizes: ["7", "8", "9", "10", "11"]
  },
  {
    id: 2,
    name: "Urban Trek Comfort",
    category: "men",
    price: 58,
    oldPrice: 74,
    rating: 4.6,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
    description: "Rugged enough for travel and refined enough for everyday wear, with a grippy outsole.",
    sizes: ["7", "8", "9", "10", "11"]
  },
  {
    id: 3,
    name: "Metro Office Slide",
    category: "men",
    price: 49,
    oldPrice: 65,
    rating: 4.5,
    badge: "New",
    image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=900&q=80",
    description: "Clean, minimal slides made for easy dressing and long days on your feet.",
    sizes: ["6", "7", "8", "9", "10"]
  },
  {
    id: 4,
    name: "Velvet Strap Wedge",
    category: "women",
    price: 72,
    oldPrice: 96,
    rating: 4.9,
    badge: "25% Off",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80",
    description: "A graceful wedge sandal with plush straps, stable lift, and a dress-ready finish.",
    sizes: ["5", "6", "7", "8", "9"]
  },
  {
    id: 5,
    name: "Pearl Day Flat",
    category: "women",
    price: 54,
    oldPrice: 68,
    rating: 4.7,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=900&q=80",
    description: "Elegant everyday flats with a refined strap detail and flexible comfort base.",
    sizes: ["5", "6", "7", "8", "9"]
  },
  {
    id: 6,
    name: "Soft Gold Slide",
    category: "women",
    price: 46,
    oldPrice: 62,
    rating: 4.4,
    badge: "Deal",
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80",
    description: "A lightweight slide with a soft footbed and subtle metallic finish.",
    sizes: ["5", "6", "7", "8"]
  },
  {
    id: 7,
    name: "Junior Sport Sandal",
    category: "kids",
    price: 35,
    oldPrice: 48,
    rating: 4.8,
    badge: "Kids Pick",
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=80",
    description: "A secure, washable sport sandal with flexible traction for playground days.",
    sizes: ["10C", "11C", "12C", "1Y", "2Y"]
  },
  {
    id: 8,
    name: "Rainbow Comfort Clog",
    category: "kids",
    price: 29,
    oldPrice: 39,
    rating: 4.5,
    badge: "Fun Style",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=80",
    description: "Bright, lightweight footwear with easy-clean material and a playful everyday shape.",
    sizes: ["9C", "10C", "11C", "12C", "1Y"]
  },
  {
    id: 9,
    name: "School Comfort Strap",
    category: "kids",
    price: 33,
    oldPrice: 44,
    rating: 4.6,
    badge: "Value",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80",
    description: "A soft, secure sandal made for school runs, family outings, and daily play.",
    sizes: ["10C", "11C", "12C", "1Y", "2Y"]
  }
];

const cart = new Map();
const wishlist = new Set();

const pageLinks = document.querySelectorAll("[data-page-link]");
const pages = document.querySelectorAll("[data-page]");
const navMenu = document.querySelector(".nav-menu");
const navToggle = document.querySelector(".nav-toggle");
const toast = document.getElementById("toast");
let toastTimer;

function money(value) {
  return `$${value.toFixed(2)}`;
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function setPage(pageName) {
  pages.forEach((page) => {
    page.classList.toggle("active", page.dataset.page === pageName);
  });

  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.classList.toggle("active", link.dataset.pageLink === pageName);
  });

  navMenu.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageName === "cart") {
    renderCart();
  }
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <div class="product-img">
      <img src="${product.image}" alt="${product.name}">
      <span class="badge">${product.badge}</span>
    </div>
    <div class="product-body">
      <div class="rating">
        <span>★★★★★</span>
        <span>${product.rating}</span>
      </div>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="price-row">
        <span class="price">${money(product.price)}</span>
        <span class="old-price">${money(product.oldPrice)}</span>
      </div>
      <div class="card-actions">
        <button class="details-btn" type="button" data-detail="${product.id}">Details</button>
        <button class="wish-btn ${wishlist.has(product.id) ? "active" : ""}" type="button" data-wish="${product.id}">♡ Wishlist</button>
        <button class="primary-btn add-btn" type="button" data-add="${product.id}">Add to Cart</button>
      </div>
    </div>
  `;
  return card;
}

function renderProducts(target, productList) {
  target.innerHTML = "";
  if (!productList.length) {
    target.innerHTML = '<div class="cart-empty">No products found. Try another search.</div>';
    return;
  }
  productList.forEach((product) => target.appendChild(createProductCard(product)));
}

function renderAllProductSections() {
  renderProducts(document.getElementById("featuredProducts"), products.slice(0, 8));
  document.querySelectorAll("[data-product-list]").forEach((list) => {
    const category = list.dataset.productList;
    renderProducts(list, products.filter((product) => product.category === category));
  });
}

function addToCart(productId) {
  const product = products.find((item) => item.id === Number(productId));
  const current = cart.get(product.id) || { product, quantity: 0 };
  current.quantity += 1;
  cart.set(product.id, current);
  updateCartCount();
  showToast(`${product.name} added to cart`);
}

function toggleWishlist(productId) {
  const id = Number(productId);
  const product = products.find((item) => item.id === id);
  if (wishlist.has(id)) {
    wishlist.delete(id);
    showToast(`${product.name} removed from wishlist`);
  } else {
    wishlist.add(id);
    showToast(`${product.name} added to wishlist`);
  }
  renderAllProductSections();
}

function updateCartCount() {
  const count = Array.from(cart.values()).reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector(".cart-count").textContent = count;
}

function renderDetail(productId) {
  const product = products.find((item) => item.id === Number(productId));
  const detail = document.getElementById("productDetail");
  detail.innerHTML = `
    <div class="detail-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="detail-info">
      <p class="eyebrow">${product.category} collection</p>
      <h1>${product.name}</h1>
      <div class="rating"><span>★★★★★</span><span>${product.rating} customer rating</span></div>
      <p>${product.description} This pair is selected for its premium finish, dependable grip, and versatile styling.</p>
      <div class="price-row">
        <span class="price">${money(product.price)}</span>
        <span class="old-price">${money(product.oldPrice)}</span>
      </div>
      <div class="size-list">${product.sizes.map((size) => `<span>${size}</span>`).join("")}</div>
      <div class="detail-actions">
        <button class="primary-btn" type="button" data-add="${product.id}">Add to Cart</button>
        <button class="wish-btn ${wishlist.has(product.id) ? "active" : ""}" type="button" data-wish="${product.id}">♡ Wishlist</button>
      </div>
    </div>
  `;
  setPage("product");
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const subtotalEl = document.getElementById("cartSubtotal");
  const discountEl = document.getElementById("cartDiscount");
  const totalEl = document.getElementById("cartTotal");
  const items = Array.from(cart.values());

  if (!items.length) {
    cartItems.innerHTML = '<div class="cart-empty">Your cart is empty. Add a pair you love and it will appear here.</div>';
  } else {
    cartItems.innerHTML = items.map(({ product, quantity }) => `
      <article class="cart-row">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h3>${product.name}</h3>
          <p>${money(product.price)} each</p>
        </div>
        <div class="cart-controls">
          <button class="qty-btn" type="button" data-decrease="${product.id}">−</button>
          <strong>${quantity}</strong>
          <button class="qty-btn" type="button" data-increase="${product.id}">+</button>
          <button class="remove-btn" type="button" data-remove="${product.id}">Remove</button>
        </div>
      </article>
    `).join("");
  }

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = subtotal >= 120 ? subtotal * 0.1 : 0;
  subtotalEl.textContent = money(subtotal);
  discountEl.textContent = `-${money(discount)}`;
  totalEl.textContent = money(subtotal - discount);
  updateCartCount();
}

function updateQuantity(productId, delta) {
  const id = Number(productId);
  const item = cart.get(id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    cart.delete(id);
  } else {
    cart.set(id, item);
  }
  renderCart();
}

pageLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    setPage(link.dataset.pageLink);
  });
});

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const wishButton = event.target.closest("[data-wish]");
  const detailButton = event.target.closest("[data-detail]");
  const increaseButton = event.target.closest("[data-increase]");
  const decreaseButton = event.target.closest("[data-decrease]");
  const removeButton = event.target.closest("[data-remove]");
  const categoryCard = event.target.closest(".category-card[data-page-link]");

  if (addButton) addToCart(addButton.dataset.add);
  if (wishButton) toggleWishlist(wishButton.dataset.wish);
  if (detailButton) renderDetail(detailButton.dataset.detail);
  if (increaseButton) updateQuantity(increaseButton.dataset.increase, 1);
  if (decreaseButton) updateQuantity(decreaseButton.dataset.decrease, -1);
  if (removeButton) {
    cart.delete(Number(removeButton.dataset.remove));
    renderCart();
  }
  if (categoryCard) setPage(categoryCard.dataset.pageLink);
});

document.getElementById("productSearch").addEventListener("input", (event) => {
  const query = event.target.value.toLowerCase().trim();
  const filtered = products.filter((product) => {
    return `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query);
  });
  renderProducts(document.getElementById("featuredProducts"), filtered);
});

document.querySelectorAll(".category-search").forEach((search) => {
  search.addEventListener("input", (event) => {
    const category = event.target.dataset.category;
    const query = event.target.value.toLowerCase().trim();
    const filtered = products.filter((product) => {
      return product.category === category && `${product.name} ${product.description}`.toLowerCase().includes(query);
    });
    renderProducts(document.querySelector(`[data-product-list="${category}"]`), filtered);
  });
});

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  showToast("Thanks for contacting Sandal Store. We will reply soon.");
});

renderAllProductSections();
updateCartCount();
