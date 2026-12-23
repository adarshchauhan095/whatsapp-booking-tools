/* ShopCore store engine: product catalogue + cart (localStorage).
   Edit PRODUCTS below to sell your own items. Prices in USD.
   Set WHATSAPP_NUMBER to receive orders on WhatsApp. */
const WHATSAPP_NUMBER = "919999999999"; // <-- your number with country code
const CURRENCY = "$";
const FREE_SHIPPING_OVER = 75;
const SHIPPING_FEE = 6.99;

const PRODUCTS = [
  {id:1, name:"Everyday Cotton T-Shirt", cat:"Fashion", price:24, mrp:39, rating:4.6, reviews:212, badge:"Bestseller", hue:["#4f46e5","#7c3aed"], desc:"Soft breathable cotton tee with a regular fit. Pre-shrunk, bio-washed fabric that keeps its shape wash after wash."},
  {id:2, name:"Wireless Noise-Cancel Headphones", cat:"Electronics", price:89, mrp:129, rating:4.8, reviews:540, badge:"-31%", hue:["#0f172a","#334155"], desc:"40-hour battery, active noise cancellation, Bluetooth 5.3 and plush memory-foam ear cups for all-day comfort."},
  {id:3, name:"Ceramic Dinner Set (16 pc)", cat:"Home", price:64, mrp:85, rating:4.7, reviews:98, badge:"", hue:["#b45309","#f59e0b"], desc:"Hand-glazed stoneware dinner set for four. Dishwasher and microwave safe, chip-resistant edges."},
  {id:4, name:"Pro Yoga Mat 6mm", cat:"Fitness", price:32, mrp:45, rating:4.5, reviews:167, badge:"", hue:["#047857","#10b981"], desc:"Extra-thick 6mm anti-slip mat with alignment lines and carry strap. Sweat-resistant, easy to clean."},
  {id:5, name:"Slim-Fit Denim Jeans", cat:"Fashion", price:49, mrp:69, rating:4.4, reviews:301, badge:"New", hue:["#1e40af","#3b82f6"], desc:"Stretch denim with a modern slim taper. Fade-resistant indigo wash, reinforced stitching."},
  {id:6, name:"Smart Watch Series 5", cat:"Electronics", price:149, mrp:199, rating:4.7, reviews:428, badge:"-25%", hue:["#7c2d12","#ea580c"], desc:"AMOLED display, heart-rate and SpO2 tracking, 10-day battery, 5ATM water resistance."},
  {id:7, name:"Aroma Diffuser + Oils Kit", cat:"Home", price:39, mrp:55, rating:4.6, reviews:143, badge:"", hue:["#6d28d9","#a78bfa"], desc:"Ultrasonic diffuser with 6 essential oils, timer modes and auto shut-off. Quiet cool-mist output."},
  {id:8, name:"Adjustable Dumbbell 24kg", cat:"Fitness", price:119, mrp:159, rating:4.8, reviews:86, badge:"Bestseller", hue:["#111827","#4b5563"], desc:"One dumbbell, five weights (4–24kg) with one-hand adjustment. Space-saving steel plates, knurled grip."},
  {id:9, name:"Leather Wallet RFID-Safe", cat:"Fashion", price:29, mrp:42, rating:4.5, reviews:264, badge:"", hue:["#78350f","#b45309"], desc:"Full-grain leather bifold with RFID shielding, 8 card slots and a hidden coin pocket."},
  {id:10, name:"Portable Bluetooth Speaker", cat:"Electronics", price:45, mrp:65, rating:4.6, reviews:377, badge:"", hue:["#0e7490","#06b6d4"], desc:"20W room-filling sound, IPX7 waterproof, 18-hour playtime and built-in mic for calls."},
  {id:11, name:"Memory Foam Pillow", cat:"Home", price:34, mrp:48, rating:4.4, reviews:192, badge:"New", hue:["#334155","#64748b"], desc:"Contoured cervical support pillow with cooling gel layer and washable bamboo cover."},
  {id:12, name:"Resistance Bands Set (5)", cat:"Fitness", price:19, mrp:29, rating:4.7, reviews:455, badge:"-34%", hue:["#be123c","#f43f5e"], desc:"Five stackable bands (10–50 lb) with handles, door anchor and carry bag. Full-body home workouts."}
];

const money = n => CURRENCY + n.toFixed(2);
const byId = id => PRODUCTS.find(p => p.id === Number(id));
const grad = p => `background:linear-gradient(135deg,${p.hue[0]},${p.hue[1]})`;
const stars = r => "★★★★★".slice(0, Math.round(r)) + "☆☆☆☆☆".slice(0, 5 - Math.round(r));

/* ---------- Cart (localStorage) ---------- */
const CART_KEY = "shopcore_cart";
const getCart = () => { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } };
const saveCart = c => { localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCartBadge(); };
function addToCart(id, qty = 1) {
  const cart = getCart();
  const line = cart.find(i => i.id === Number(id));
  if (line) line.qty += qty; else cart.push({ id: Number(id), qty });
  saveCart(cart);
  toast(byId(id).name + " added to cart");
}
function setQty(id, qty) {
  let cart = getCart();
  if (qty <= 0) cart = cart.filter(i => i.id !== Number(id));
  else cart.forEach(i => { if (i.id === Number(id)) i.qty = qty; });
  saveCart(cart);
}
const cartCount = () => getCart().reduce((s, i) => s + i.qty, 0);
const cartSubtotal = () => getCart().reduce((s, i) => s + (byId(i.id)?.price || 0) * i.qty, 0);
function updateCartBadge() {
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = cartCount());
}

/* ---------- UI helpers ---------- */
let toastTimer;
function toast(msg) {
  let el = document.getElementById("toast");
  if (!el) { el = document.createElement("div"); el.id = "toast"; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}
function productCard(p) {
  return `<article class="p-card">
    <a class="p-thumb" style="${grad(p)}" href="product.html?id=${p.id}">${p.badge ? `<span class="p-badge">${p.badge}</span>` : ""}${p.name}</a>
    <div class="p-body">
      <span class="p-cat">${p.cat}</span>
      <a class="p-name" href="product.html?id=${p.id}">${p.name}</a>
      <span class="p-rate">${stars(p.rating)} <span>${p.rating} (${p.reviews})</span></span>
      <span class="p-price">${money(p.price)}<s>${money(p.mrp)}</s></span>
      <div class="p-actions">
        <button class="btn small" onclick="addToCart(${p.id})">Add to Cart</button>
        <a class="btn small ghost" href="product.html?id=${p.id}">View</a>
      </div>
    </div></article>`;
}
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  const burger = document.querySelector(".burger");
  if (burger) burger.addEventListener("click", () => document.querySelector(".nav nav").classList.toggle("open"));
});
