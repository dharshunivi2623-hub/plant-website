// =====================================================
// VERDANT – The Secret Garden
// =====================================================

// ---------- 1. Product data (edit plants here) ----------
const UNSPLASH = "?fm=jpg&q=75&w=800&auto=format&fit=crop";

const plants = [
  { id: 1, name: "Monstera", price: 799, tags: ["indoor", "air"], label: "Statement",
    desc: "Iconic split leaves that bring a lush tropical mood to living rooms.",
    img: "https://pd.w.org/2026/03/4669b00408904c86.73200121.jpg" },
  { id: 2, name: "Snake Plant", price: 449, tags: ["indoor", "air", "easy"], label: "Bestseller",
    desc: "Upright, sculptural leaves that cope with low light and little water.",
    img: "https://images.unsplash.com/photo-1744255788331-98dfc8be9401" + UNSPLASH },
  { id: 3, name: "Areca Palm", price: 899, tags: ["indoor", "outdoor", "air"], label: "Pet friendly",
    desc: "Feathery fronds that soften bright corners, patios and balconies.",
    img: "https://pd.w.org/2025/09/16468ba9a9c5d3794.25784055.jpeg" },
  { id: 4, name: "Peace Lily", price: 549, tags: ["indoor", "air"], label: "Flowering",
    desc: "Glossy foliage and elegant white blooms for a calm, restful space.",
    img: "https://pd.w.org/2026/06/7916a24fa9e82e701.11054072.jpeg" },
  { id: 5, name: "Money Plant", price: 299, tags: ["indoor", "air", "easy"], label: "Great value",
    desc: "A cheerful trailing vine that grows happily in soil or water.",
    img: "https://pd.w.org/2026/12/2916b22529b7a9a24.45391126.jpg" },
  { id: 6, name: "Fiddle Leaf Fig", price: 1299, tags: ["indoor"], label: "Premium",
    desc: "Large violin-shaped leaves for a bold designer look in bright rooms.",
    img: "https://images.unsplash.com/photo-1588706838478-acc49b5d9fcf" + UNSPLASH },
  { id: 7, name: "Aloe Vera", price: 249, tags: ["indoor", "outdoor", "easy"], label: "Sun lover",
    desc: "A hardy succulent that enjoys sunshine and needs very little care.",
    img: "https://pd.w.org/2025/06/588685a31c5a775f7.14956593.jpg" },
  { id: 8, name: "ZZ Plant", price: 649, tags: ["indoor", "easy"], label: "Low light",
    desc: "Waxy emerald leaves that stay handsome even if you forget to water.",
    img: "https://pd.w.org/2023/10/93765256174151117.37070724.jpeg" }
];

const DELIVERY_FEE = 79;
const FREE_DELIVERY_FROM = 999;

// ---------- 2. Helpers ----------
const $ = (selector) => document.querySelector(selector);
const rupees = (n) => "₹" + n.toLocaleString("en-IN");

// If a photo cannot load (no internet), show a green leaf picture instead
const fallback = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#14503a"/>' +
  '<path d="M290 130C180 130 110 190 110 270c0 25 7 45 20 62l-25 30 12 10 26-31c14 9 31 14 50 14 72 0 117-90 97-225Z" fill="#7ed957"/></svg>'
);
document.addEventListener("error", (e) => {
  if (e.target.tagName === "IMG" && e.target.src !== fallback) e.target.src = fallback;
}, true);

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// ---------- 3. Show products & filter ----------
function renderProducts(filter = "all") {
  const list = filter === "all" ? plants : plants.filter((p) => p.tags.includes(filter));
  $("#products").innerHTML = list.map((p, i) => `
    <article class="product" style="animation-delay:${i * 0.07}s">
      <div class="product-img">
        <span class="tag">${p.label}</span>
        <img src="${p.img}" alt="${p.name} plant" loading="lazy">
      </div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-row">
          <span class="price">${rupees(p.price)}</span>
          <button class="btn btn-solid add" data-id="${p.id}">Add to Cart</button>
        </div>
      </div>
    </article>`).join("");
}

$("#filters").addEventListener("click", (e) => {
  const button = e.target.closest(".filter");
  if (!button) return;
  document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === button));
  renderProducts(button.dataset.filter);
});

// ---------- 4. Shopping bag ----------
// cart looks like { plantId: quantity } and is saved in the browser
let cart = {};
try {
  const saved = JSON.parse(localStorage.getItem("verdantCart")) || {};
  plants.forEach((p) => { if (saved[p.id] > 0) cart[p.id] = Math.floor(saved[p.id]); });
} catch (e) { /* storage not available: start with an empty bag */ }

function saveCart() {
  try { localStorage.setItem("verdantCart", JSON.stringify(cart)); } catch (e) {}
}

function renderCart() {
  const items = plants.filter((p) => cart[p.id]);
  const count = items.reduce((sum, p) => sum + cart[p.id], 0);
  const subtotal = items.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;

  $("#cartCount").textContent = count;
  $("#subtotal").textContent = rupees(subtotal);
  $("#delivery").textContent = subtotal > 0 && delivery === 0 ? "Free" : rupees(delivery);
  $("#total").textContent = rupees(subtotal + delivery);
  $("#checkout").disabled = count === 0;
  $("#hint").textContent = delivery ? `Add ${rupees(FREE_DELIVERY_FROM - subtotal)} more for free delivery.` : "";

  $("#cartItems").innerHTML = items.length ? items.map((p) => `
    <div class="item">
      <img src="${p.img}" alt="">
      <div>
        <h4>${p.name}</h4>
        <small>${rupees(p.price)} each</small><br>
        <div class="qty">
          <button data-action="minus" data-id="${p.id}" aria-label="Decrease ${p.name}">−</button>
          <span>${cart[p.id]}</span>
          <button data-action="plus" data-id="${p.id}" aria-label="Increase ${p.name}">+</button>
        </div>
      </div>
      <div class="item-end">${rupees(p.price * cart[p.id])}
        <button class="remove" data-action="remove" data-id="${p.id}">Remove</button>
      </div>
    </div>`).join("")
    : '<p class="empty">🌿<br>Your bag is empty.<br>Add a plant to start your garden.</p>';
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
  const badge = $("#cartCount");
  badge.classList.remove("bump");
  void badge.offsetWidth; // restarts the animation
  badge.classList.add("bump");
  showToast(plants.find((p) => p.id === id).name + " added to your bag 🌿");
}

$("#products").addEventListener("click", (e) => {
  const button = e.target.closest(".add");
  if (button) addToCart(Number(button.dataset.id));
});

$("#cartItems").addEventListener("click", (e) => {
  const button = e.target.closest("[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === "plus") cart[id]++;
  if (action === "minus") cart[id]--;
  if (action === "remove" || cart[id] <= 0) delete cart[id];
  saveCart();
  renderCart();
});

function toggleCart(open) {
  $("#cart").classList.toggle("open", open);
  $("#overlay").classList.toggle("open", open);
  document.body.classList.toggle("locked", open);
  if (open) { $("#toast").classList.remove("show"); toggleMenu(false); $("#cartClose").focus({ preventScroll: true }); }
}
$("#cartOpen").addEventListener("click", () => toggleCart(true));
$("#cartClose").addEventListener("click", () => toggleCart(false));
$("#overlay").addEventListener("click", () => toggleCart(false));

$("#checkout").addEventListener("click", () => {
  cart = {};
  saveCart();
  renderCart();
  toggleCart(false);
  showToast("Demo order placed. No payment was taken. Thank you!");
});

// ---------- 5. Header & mobile menu ----------
function toggleMenu(open) {
  $("#navLinks").classList.toggle("open", open);
  $("#menuBtn").classList.toggle("open", open);
  $("#menuBtn").setAttribute("aria-expanded", open);
}
$("#menuBtn").addEventListener("click", () => toggleMenu(!$("#navLinks").classList.contains("open")));
$("#navLinks").addEventListener("click", (e) => { if (e.target.tagName === "A") toggleMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { toggleCart(false); toggleMenu(false); }
});

// "Shop Now" jumps to the shop with all plants showing
$("#shopNow").addEventListener("click", () => $('[data-filter="all"]').click());

// Darker header after scrolling + highlight the current section
const sections = ["home", "shop", "about", "care", "contact"];
function onScroll() {
  $("#header").classList.toggle("scrolled", window.scrollY > 40);
  let current = "home";
  sections.forEach((id) => {
    if (document.getElementById(id).getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = "contact";
  document.querySelectorAll(".nav-links a").forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", onScroll, { passive: true });

// ---------- 6. Newsletter validation ----------
$("#newsForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#email");
  const msg = $("#formMsg");
  const email = input.value.trim();
  let error = "";
  if (!email) error = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) error = "Please enter a valid email, like name@example.com.";

  input.classList.remove("invalid");
  if (error) {
    void input.offsetWidth;
    input.classList.add("invalid");
    input.focus();
    msg.textContent = error;
    msg.className = "form-msg error";
    return;
  }
  msg.textContent = "Welcome to the Secret Garden! (Demo: no email is sent.)";
  msg.className = "form-msg success";
  input.value = "";
});

// ---------- 7. Reveal on scroll ----------
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// ---------- 8. Start ----------
$("#year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
onScroll();
