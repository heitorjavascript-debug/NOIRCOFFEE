/* ============================================
   NOIR CAFÉ — Premium Interactions
   ============================================ */

/* ---------- LOADER ---------- */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hidden'), 900);
});

/* ---------- CUSTOM CURSOR ---------- */
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mx = 0, my = 0, cx = 0, cy = 0;
window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY;
  cursorDot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
});
function loop(){ cx += (mx - cx) * .15; cy += (my - cy) * .15;
  cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
  requestAnimationFrame(loop);
} loop();
document.querySelectorAll('a,button,.card,input,select').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
});

/* ---------- NAV SCROLL ---------- */
const nav = document.getElementById('nav');
const fab = document.getElementById('fab');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  nav.classList.toggle('scrolled', y > 40);
  fab.classList.toggle('show', y > 600);
});

/* ---------- BURGER ---------- */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('open'); mobileMenu.classList.remove('open');
}));

/* ---------- MENU DATA ---------- */
const MENU = {
  coffee: [
    { id:'c1', name:'Single Origin Espresso', desc:'Notes of dark chocolate, plum and bergamot.', price:4.50, img:'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=700&q=80' },
    { id:'c2', name:'Flat White', desc:'Velvet microfoam over a double ristretto.', price:5.20, img:'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=80' },
    { id:'c3', name:'Cortado', desc:'Equal parts espresso & warm steamed milk.', price:4.80, img:'https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&w=700&q=80' },
    { id:'c4', name:'Pour Over V60', desc:'Single origin, hand-poured. 250ml.', price:6.00, img:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80' },
  ],
  signature: [
    { id:'s1', name:'Tokyo Iced Latte', desc:'Cold brew, oat milk, brown sugar syrup.', price:6.50, img:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80' },
    { id:'s2', name:'Espresso Tonic', desc:'Double shot over tonic with citrus peel.', price:6.80, img:'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=80' },
    { id:'s3', name:'Noir Mocha', desc:'70% dark chocolate, espresso, whipped cream.', price:7.20, img:'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=80' },
    { id:'s4', name:'Honey Hojicha Latte', desc:'Roasted green tea with raw honey.', price:6.40, img:'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=700&q=80' },
  ],
  desserts: [
    { id:'d1', name:'Basque Cheesecake', desc:'Burnt-top, soft center. Made daily.', price:8.00, img:'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80' },
    { id:'d2', name:'Tiramisu Cup', desc:'Mascarpone, espresso-soaked savoiardi.', price:7.50, img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=700&q=80' },
    { id:'d3', name:'Matcha Tart', desc:'Ceremonial matcha, white chocolate ganache.', price:7.80, img:'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=700&q=80' },
    { id:'d4', name:'Hazelnut Praline', desc:'Layered chocolate & toasted hazelnut.', price:7.20, img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80' },
  ],
  bakery: [
    { id:'b1', name:'Almond Croissant', desc:'Hand-laminated, frangipane filled.', price:5.50, img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80' },
    { id:'b2', name:'Sourdough Toast', desc:'Levain bread, cultured butter, sea salt.', price:6.00, img:'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80' },
    { id:'b3', name:'Cinnamon Roll', desc:'Brown butter glaze, Madagascar vanilla.', price:5.80, img:'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=700&q=80' },
    { id:'b4', name:'Banana Bread', desc:'Warm, walnut-studded, single slice.', price:4.80, img:'https://images.unsplash.com/photo-1605286658776-2e83c1101f2f?auto=format&fit=crop&w=700&q=80' },
  ],
};

/* ---------- RENDER MENU ---------- */
const grid = document.getElementById('menuGrid');
function renderMenu(cat){
  grid.innerHTML = MENU[cat].map((p,i) => `
    <article class="card reveal" style="transition-delay:${i*.08}s">
      <div class="card__img"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
      <div class="card__body">
        <h3 class="card__title">${p.name}</h3>
        <p class="card__desc">${p.desc}</p>
        <div class="card__foot">
          <span class="card__price">$${p.price.toFixed(2)}</span>
          <button class="card__add" data-id="${p.id}" data-cat="${cat}">Add +</button>
        </div>
      </div>
    </article>`).join('');
  observeReveals();
  grid.querySelectorAll('.card__add').forEach(b => b.addEventListener('click', e => {
    const id = e.target.dataset.id, cat = e.target.dataset.cat;
    const item = MENU[cat].find(x => x.id === id);
    addToCart(item);
  }));
}
renderMenu('coffee');

document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
  t.classList.add('active');
  renderMenu(t.dataset.cat);
}));

/* ---------- CART ---------- */
let cart = [];
const cartEl = document.getElementById('cart');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');

function addToCart(item){
  const existing = cart.find(x => x.id === item.id);
  if (existing) existing.qty++; else cart.push({ ...item, qty:1 });
  renderCart(); openCart(); toast(`${item.name} added`);
}
function renderCart(){
  cartItemsEl.innerHTML = cart.map(i => `
    <div class="cart-item">
      <img src="${i.img}" alt="${i.name}">
      <div class="cart-item__body">
        <div class="cart-item__name">${i.name}</div>
        <div class="cart-item__price">$${(i.price*i.qty).toFixed(2)}</div>
        <div class="cart-item__ctrl">
          <button data-act="dec" data-id="${i.id}">−</button>
          <span>${i.qty}</span>
          <button data-act="inc" data-id="${i.id}">+</button>
          <button class="cart-item__remove" data-act="rm" data-id="${i.id}">Remove</button>
        </div>
      </div>
    </div>`).join('');
  const total = cart.reduce((s,i) => s + i.price*i.qty, 0);
  const count = cart.reduce((s,i) => s + i.qty, 0);
  cartTotalEl.textContent = `$${total.toFixed(2)}`;
  cartCountEl.textContent = count;
  cartItemsEl.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.id, act = b.dataset.act;
    const it = cart.find(x => x.id === id); if (!it) return;
    if (act === 'inc') it.qty++;
    if (act === 'dec') it.qty = Math.max(1, it.qty-1);
    if (act === 'rm') cart = cart.filter(x => x.id !== id);
    renderCart();
  }));
}
function openCart(){ cartEl.classList.add('open'); cartBackdrop.classList.add('open'); }
function closeCart(){ cartEl.classList.remove('open'); cartBackdrop.classList.remove('open'); }
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('fab').addEventListener('click', openCart);
cartBackdrop.addEventListener('click', closeCart);

/* ---------- TOAST ---------- */
function toast(msg){
  let t = document.querySelector('.toast');
  if (!t){ t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1800);
}

/* ---------- BOOKING FORM ---------- */
const form = document.getElementById('bookingForm');
const formMsg = document.getElementById('formMsg');
form.addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.name || !data.email.includes('@') || !data.guests || !data.date || !data.time){
    formMsg.textContent = 'Please complete all fields correctly.'; formMsg.classList.add('error'); return;
  }
  formMsg.classList.remove('error');
  formMsg.textContent = `✓ Booking confirmed for ${data.name} — ${data.date} at ${data.time}.`;
  form.reset();
});

/* ---------- NEWSLETTER ---------- */
document.getElementById('newsletter').addEventListener('submit', e => {
  e.preventDefault(); toast('Welcome to NOIR ✓'); e.target.reset();
});

/* ---------- SCROLL REVEAL ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold:.12 });
function observeReveals(){ document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el)); }
document.querySelectorAll('.section__head, .card, .review, .about__text, .about__img, .form, .hero__tag, .hero__title span, .hero__sub, .hero__cta')
  .forEach(el => el.classList.add('reveal'));
observeReveals();

/* ---------- ANIMATED STATS ---------- */
const statIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.target;
    const divide = +el.dataset.divide || 1;
    let n = 0; const step = target / 60;
    const tick = () => {
      n += step;
      if (n >= target){ n = target;
        el.textContent = divide > 1 ? (n/divide).toFixed(1) : Math.round(n).toLocaleString();
        return;
      }
      el.textContent = divide > 1 ? (n/divide).toFixed(1) : Math.round(n).toLocaleString();
      requestAnimationFrame(tick);
    };
    tick(); statIO.unobserve(el);
  });
}, { threshold:.5 });
document.querySelectorAll('.stat').forEach(el => statIO.observe(el));

/* ---------- HERO PARALLAX ---------- */
const heroBg = document.querySelector('.hero__bg img');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < window.innerHeight && heroBg) heroBg.style.transform = `translateY(${y*.25}px) scale(${1 + y*.0003})`;
});

/* ---------- DATE MIN ---------- */
const dateInput = form.querySelector('input[name="date"]');
if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];