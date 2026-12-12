// SHOPLY - E-COMMERCE WEBSITE

const products = [
  {id:1, name:"Classic Shoes", category:"Shoes", price:999, emoji:"👟", rating:"⭐⭐⭐⭐⭐", description:"Comfortable shoes for everyday style."},
  {id:2, name:"Luxury Watch", category:"Watches", price:1499, emoji:"⌚", rating:"⭐⭐⭐⭐⭐", description:"Elegant watch with a modern look."},
  {id:3, name:"Designer Bag", category:"Bags", price:1299, emoji:"👜", rating:"⭐⭐⭐⭐", description:"Stylish handbag for everyday use."},
  {id:4, name:"Casual Jacket", category:"Fashion", price:1799, emoji:"🧥", rating:"⭐⭐⭐⭐⭐", description:"Trendy jacket for a smart appearance."},
  {id:5, name:"Sunglasses", category:"Fashion", price:699, emoji:"🕶️", rating:"⭐⭐⭐⭐", description:"Modern sunglasses for your style."},
  {id:6, name:"Travel Backpack", category:"Bags", price:899, emoji:"🎒", rating:"⭐⭐⭐⭐⭐", description:"Spacious bag for travel and college."},
  {id:7, name:"Sport Shoes", category:"Shoes", price:1199, emoji:"👞", rating:"⭐⭐⭐⭐", description:"Lightweight shoes for active days."},
  {id:8, name:"Smart Watch", category:"Watches", price:1999, emoji:"⌚", rating:"⭐⭐⭐⭐⭐", description:"A smart accessory for daily life."},
  {id:9, name:"Summer Dress", category:"Fashion", price:899, emoji:"👗", rating:"⭐⭐⭐⭐", description:"Beautiful outfit for a fresh look."}
];

let cart = JSON.parse(localStorage.getItem("shoplyCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("shoplyWishlist")) || [];
let authType = "login";

// LOGIN AND REGISTER

function showAuth(type) {
  authType = type;

  document.getElementById("loginTab").classList.toggle("active", type === "login");
  document.getElementById("registerTab").classList.toggle("active", type === "register");

  document.getElementById("authTitle").textContent =
    type === "login" ? "Welcome Back!" : "Create Your Account";

  document.getElementById("authSubtitle").textContent =
    type === "login" ? "Login to explore our collection." : "Register and start shopping.";

  document.getElementById("authButton").textContent =
    type === "login" ? "Login Now" : "Create Account";

  const name = document.getElementById("fullName");
  const confirm = document.getElementById("confirmPassword");

  name.classList.toggle("hidden", type === "login");
  confirm.classList.toggle("hidden", type === "login");

  name.required = type === "register";
  confirm.required = type === "register";
}

document.getElementById("authForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("shoplyUsers")) || [];

  if (authType === "register") {
    const confirm = document.getElementById("confirmPassword").value;

    if (!name) {
      alert("Please enter your full name.");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match!");
      return;
    }

    if (users.some(user => user.email === email)) {
      alert("Account already exists. Please login.");
      return;
    }

    users.push({name, email, password});

    localStorage.setItem("shoplyUsers", JSON.stringify(users));

    alert("Registration successful! Please login.");

    document.getElementById("authForm").reset();
    showAuth("login");
    return;
  }

  const user = users.find(
    user => user.email === email && user.password === password
  );

  if (!user) {
    alert("Invalid email or password. Please register first.");
    return;
  }

  sessionStorage.setItem("shoplyCurrentUser", JSON.stringify({
    name: user.name,
    email: user.email
  }));

  document.getElementById("authForm").reset();
  openStore();
});

// STORE

function openStore() {
  document.getElementById("authPage").classList.add("hidden");
  document.getElementById("storePage").classList.remove("hidden");

  renderProducts();
  updateCounts();
}

function logout() {
  sessionStorage.removeItem("shoplyCurrentUser");

  document.getElementById("storePage").classList.add("hidden");
  document.getElementById("authPage").classList.remove("hidden");

  document.getElementById("authForm").reset();
  showAuth("login");
}

// PRODUCT DISPLAY

function renderProducts() {
  const search = document.getElementById("searchBox").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortProducts").value;

  let filtered = products.filter(product =>
    product.name.toLowerCase().includes(search) &&
    (category === "All" || product.category === category)
  );

  if (sort === "low") filtered.sort((a,b) => a.price-b.price);
  if (sort === "high") filtered.sort((a,b) => b.price-a.price);
  if (sort === "name") filtered.sort((a,b) => a.name.localeCompare(b.name));

  const grid = document.getElementById("productGrid");

  grid.innerHTML = filtered.map(product => `
    <div class="product">
      <div class="product-image">
        ${product.emoji}
        <button class="wish-btn"
          onclick="toggleWishlist(${product.id})">
          ${wishlist.includes(product.id) ? "❤️" : "♡"}
        </button>
      </div>

      <div class="product-info">
        <small>${product.category}</small>
        <h3>${product.name}</h3>
        <p>${product.rating}</p>
        <div class="product-price">₹${product.price}</div>

        <div class="product-buttons">
          <button onclick="viewDetails(${product.id})">Details</button>
          <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");

  document.getElementById("emptyMessage")
    .classList.toggle("hidden", filtered.length > 0);
}

// PRODUCT DETAILS

function viewDetails(id) {
  const product = products.find(p => p.id === id);

  document.getElementById("detailContent").innerHTML = `
    <div style="font-size:85px;text-align:center">${product.emoji}</div>
    <small>${product.category}</small>
    <h2>${product.name}</h2>
    <p>${product.description}</p>
    <p>${product.rating}</p>
    <h3>₹${product.price}</h3>
    <button class="primary-btn full-btn"
      onclick="addToCart(${product.id});closeDetails()">
      Add to Cart
    </button>
  `;

  document.getElementById("detailOverlay").classList.remove("hidden");
}

function closeDetails() {
  document.getElementById("detailOverlay").classList.add("hidden");
}

// WISHLIST

function saveWishlist() {
  localStorage.setItem("shoplyWishlist", JSON.stringify(wishlist));
}

function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
  } else {
    wishlist.push(id);
  }

  saveWishlist();
  updateCounts();
  renderProducts();
}

function showWishlist() {
  const overlay = document.getElementById("wishlistOverlay");
  const container = document.getElementById("wishlistItems");

  const items = wishlist.map(id => products.find(p => p.id === id)).filter(Boolean);

  if (items.length === 0) {
    container.innerHTML = "<p>Your wishlist is empty ❤️</p>";
  } else {
    container.innerHTML = items.map(product => `
      <div class="wishlist-item">
        <span class="item-emoji">${product.emoji}</span>
        <div class="item-info">
          <h4>${product.name}</h4>
          <p>₹${product.price}</p>
        </div>
        <button class="remove-btn" onclick="toggleWishlist(${product.id});showWishlist()">Remove</button>
      </div>
    `).join("");
  }

  overlay.classList.remove("hidden");
}

function closeWishlist() {
  document.getElementById("wishlistOverlay").classList.add("hidden");
}

// SHOPPING CART

function saveCart() {
  localStorage.setItem("shoplyCart", JSON.stringify(cart));
}

function addToCart(id) {
  const item = cart.find(p => p.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({id, quantity:1});
  }

  saveCart();
  updateCounts();
  alert("Product added to your cart! 🛒");
}

function updateCounts() {
  const count = cart.reduce((sum,item) => sum+item.quantity, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("wishCount").textContent = wishlist.length;
}

function toggleCart() {
  const overlay = document.getElementById("cartOverlay");
  overlay.classList.toggle("hidden");

  if (!overlay.classList.contains("hidden")) {
    displayCart();
  }
}

function displayCart() {
  const container = document.getElementById("cartItems");

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty! 🛍️</p>";
    document.getElementById("cartTotal").textContent = "Total: ₹0";
    return;
  }

  let total = 0;

  container.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return "";

    total += product.price * item.quantity;

    return `
      <div class="cart-item">
        <span class="item-emoji">${product.emoji}</span>

        <div class="item-info">
          <h4>${product.name}</h4>
          <p>₹${product.price} × ${item.quantity}</p>

          <div class="item-actions">
            <button onclick="changeQuantity(${product.id},-1)">−</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${product.id},1)">+</button>
            <button class="remove-btn" onclick="removeItem(${product.id})">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("cartTotal").textContent =
    "Total: ₹" + total.toLocaleString("en-IN");
}

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  saveCart();
  updateCounts();
  displayCart();
}

function removeItem(id) {
  cart = cart.filter(p => p.id !== id);

  saveCart();
  updateCounts();
  displayCart();
}

// ORDER PROCESSING AND ORDER HISTORY

function checkout() {

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);

  if (!confirm("Confirm your order? Total: ₹" + total)) {
    return;
  }

  // Create order details
  const order = {
    orderId: "SH" + Date.now().toString().slice(-8),
    date: new Date().toLocaleString("en-IN"),
    items: cart.map(item => {
      const product = products.find(p => p.id === item.id);

      return {
        name: product.name,
        emoji: product.emoji,
        price: product.price,
        quantity: item.quantity
      };
    }),
    total: total,
    status: "Order Confirmed"
  };

  // Save order
  let orders = JSON.parse(localStorage.getItem("shoplyOrders")) || [];

  orders.unshift(order);

  localStorage.setItem("shoplyOrders", JSON.stringify(orders));

  // Clear cart
  cart = [];
  saveCart();
  updateCounts();

  document.getElementById("cartOverlay").classList.add("hidden");

  // Show success message on main page
  document.getElementById("successBanner").classList.remove("hidden");

  // Display latest order
  showOrders();

  document.getElementById("successBanner").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  alert("🎉 Order placed successfully!");
}


// DISPLAY MY ORDERS

function showOrders() {

  const section = document.getElementById("ordersSection");
  const container = document.getElementById("ordersList");

  let orders = JSON.parse(localStorage.getItem("shoplyOrders")) || [];

  section.classList.remove("hidden");

  if (orders.length === 0) {
    container.innerHTML = "<p>No orders yet. Start shopping!</p>";
  } else {

    container.innerHTML = orders.map(order => `

      <div class="order-card">

        <div class="order-top">
          <div>
            <h3>Order #${order.orderId}</h3>
            <small>${order.date}</small>
          </div>

          <span class="order-status">
            ✓ ${order.status}
          </span>
        </div>

        <h4>Order Items</h4>

        ${order.items.map(item => `
          <div class="order-product">
            <span>${item.emoji} ${item.name} × ${item.quantity}</span>
            <b>₹${item.price * item.quantity}</b>
          </div>
        `).join("")}

        <div class="order-total">
          Total Amount: ₹${order.total.toLocaleString("en-IN")}
        </div>

      </div>

    `).join("");
  }

  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// DARK AND LIGHT THEME

function toggleTheme() {
  document.body.classList.toggle("dark");

  localStorage.setItem(
    "shoplyTheme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
}

if (localStorage.getItem("shoplyTheme") === "dark") {
  document.body.classList.add("dark");
}

// CLOSE MODALS BY CLICKING OUTSIDE

document.querySelectorAll(".overlay").forEach(overlay => {
  overlay.addEventListener("click", function(e) {
    if (e.target === overlay) {
      overlay.classList.add("hidden");
    }
  });
});

// INITIALIZE

if (sessionStorage.getItem("shoplyCurrentUser")) {
  openStore();
}