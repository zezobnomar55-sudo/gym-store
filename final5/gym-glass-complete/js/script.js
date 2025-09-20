/* Full JS for GymGlass demo site */

/* demo auth */
const DEMO_EMAIL = 'user@example.com';
const DEMO_PASS = '123456';

document.addEventListener('DOMContentLoaded', ()=>{
  // Login
  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    loginForm.addEventListener('submit', e=>{
      e.preventDefault();
      const email = document.getElementById('email').value.trim();
      const pass = document.getElementById('password').value.trim();
      if(!email || !pass){ Swal.fire({icon:'error',title:'Fill both fields'}); return; }
      if(email === DEMO_EMAIL && pass === DEMO_PASS){
        localStorage.setItem('isLoggedIn','true');
        localStorage.setItem('userEmail', email);
        Swal.fire({icon:'success',title:'Welcome',timer:900,showConfirmButton:false}).then(()=> window.location.href='home.html');
      } else { Swal.fire({icon:'error',title:'Invalid credentials'}); }
    });
  }

  // Protect pages
  const path = window.location.pathname.split('/').pop();
  if(path && !['index.html',''].includes(path)){
    if(localStorage.getItem('isLoggedIn') !== 'true'){ window.location.href='index.html'; return; }
  }

  // Dark toggle buttons
  ['darkToggle','darkToggle2','darkToggle3','darkToggle4','darkToggleCart'].forEach(id=>{
    const btn = document.getElementById(id);
    if(btn) btn.addEventListener('click', toggleDark);
  });
  if(localStorage.getItem('darkMode') === '1') document.body.classList.add('dark');

  // Render featured on home
  if(document.getElementById('featuredGrid')) renderFeatured();
  // Render all products
  if(document.getElementById('productsGrid')) renderAllProducts();
  // Render product detail
  if(document.getElementById('detailWrap')) renderProductDetail();
  // Render cart page
  if(document.getElementById('cartContainer')) renderCartPage();
});

/* Product data - images point to local files inside /images */
const products = [
  {id:'p1',name:'Dumbbells Set 20kg',price:89,img:"https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1583454110554-21b1b8f0c6a9?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1558611848-73f7eb4001d2?w=800&q=80&auto=format&fit=crop"],desc:'High-quality cast iron dumbbells set for strength training.'},
  {id:'p2',name:'Yoga Mat Pro',price:29,img:"https://images.unsplash.com/photo-1584466977775-5d8f0b6b0a60?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1584466977775-5d8f0b6b0a60?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1542444459-db3e78d1f0f9?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1585386959984-a4155223f0c5?w=800&q=80&auto=format&fit=crop"],desc:'Non-slip, cushioned yoga mat.'},
  {id:'p3',name:'Premium Protein',price:59,img:"https://images.unsplash.com/photo-1542831371-d531d36971e6?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1542831371-d531d36971e6?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1542345812-d98b5cd6cf98?w=800&q=80&auto=format&fit=crop"],desc:'Whey protein for muscle recovery.'},
  {id:'p4',name:'Jump Rope Elite',price:15,img:"https://images.unsplash.com/photo-1517960413843-0aee8e2d6b0e?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1517960413843-0aee8e2d6b0e?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1543165597-8f7e7f7f4a9b?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1574680096145-6b8c6a4aa0f4?w=800&q=80&auto=format&fit=crop"],desc:'Adjustable speed rope.'},
  {id:'p5',name:'Resistance Bands',price:25,img:"https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1582821787033-8f6a9b3b2b7d?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1571019613914-85f342c30a4b?w=800&q=80&auto=format&fit=crop"],desc:'Set of resistance bands.'},
  {id:'p6',name:'Kettlebell 16kg',price:49,img:"https://images.unsplash.com/photo-1583454110554-21b1b8f0c6a9?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1583454110554-21b1b8f0c6a9?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1558611848-73f7eb4001d2?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&q=80&auto=format&fit=crop"],desc:'Durable kettlebell.'},
  {id:'p7',name:'Insulated Bottle',price:19,img:"https://images.unsplash.com/photo-1542444459-db3e78d1f0f9?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1542444459-db3e78d1f0f9?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1585386959984-a4155223f0c5?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1584466977775-5d8f0b6b0a60?w=800&q=80&auto=format&fit=crop"],desc:'Keeps drinks cold.'},
  {id:'p8',name:'Fitness Tracker X',price:129,img:"https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1542345812-d98b5cd6cf98?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1542831371-d531d36971e6?w=800&q=80&auto=format&fit=crop"],desc:'Track heart rate and steps.'},
  {id:'p9',name:'Grip Gloves',price:17,img:"https://images.unsplash.com/photo-1543165597-8f7e7f7f4a9b?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1543165597-8f7e7f7f4a9b?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1574680096145-6b8c6a4aa0f4?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1517960413843-0aee8e2d6b0e?w=800&q=80&auto=format&fit=crop"],desc:'Comfortable gloves.'},
  {id:'p10',name:'Pull-Up Bar',price:64,img:"https://images.unsplash.com/photo-1574680096145-6b8c6a4aa0f4?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1574680096145-6b8c6a4aa0f4?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1582821787033-8f6a9b3b2b7d?w=800&q=80&auto=format&fit=crop"],desc:'Doorway pull-up bar.'},
  {id:'p11',name:'Foam Roller',price:22,img:"https://images.unsplash.com/photo-1585386959984-a4155223f0c5?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1585386959984-a4155223f0c5?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1542831371-d531d36971e6?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=800&q=80&auto=format&fit=crop"],desc:'Relieve muscle tension.'},
  {id:'p12',name:'Gym Bag Pro',price:39,img:"https://images.unsplash.com/photo-1542345812-d98b5cd6cf98?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1542345812-d98b5cd6cf98?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1517960413843-0aee8e2d6b0e?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1543165597-8f7e7f7f4a9b?w=800&q=80&auto=format&fit=crop"],desc:'Spacious gym bag.'},
  {id:'p13',name:'Treadmill Compact',price:499,img:"https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1582821787033-8f6a9b3b2b7d?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1571019613914-85f342c30a4b?w=800&q=80&auto=format&fit=crop"],desc:'Compact treadmill.'},
  {id:'p14',name:'Spin Bike',price:349,img:"https://images.unsplash.com/photo-1582821787033-8f6a9b3b2b7d?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1582821787033-8f6a9b3b2b7d?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1571019613914-85f342c30a4b?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&q=80&auto=format&fit=crop"],desc:'Indoor spin bike.'},
  {id:'p15',name:'Medicine Ball 6kg',price:32,img:"https://images.unsplash.com/photo-1571019613914-85f342c30a4b?w=800&q=80&auto=format&fit=crop",gallery:["https://images.unsplash.com/photo-1571019613914-85f342c30a4b?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&q=80&auto=format&fit=crop","https://images.unsplash.com/photo-1583454110554-21b1b8f0c6a9?w=800&q=80&auto=format&fit=crop"],desc:'Weighted medicine ball.'}
];

/* Render functions */
function renderFeatured(){
  const parent = document.getElementById('featuredGrid');
  if(!parent) return;
  const list = products.slice(0,6);
  parent.innerHTML = '';
  list.forEach((p,i)=>{
    const el = document.createElement('a');
    el.className = 'collection-card glass';
    el.href = 'product-detail.html';
    el.innerHTML = `<img src="${p.img}" alt="${p.name}"><div class="col-caption"><h4>${p.name}</h4><p class="price">$${p.price}</p></div>`;
    el.addEventListener('click', (ev)=>{ ev.preventDefault(); viewProduct(i); });
    parent.appendChild(el);
  });
}

function renderAllProducts(){
  const grid = document.getElementById('productsGrid');
  if(!grid) return;
  grid.innerHTML = '';
  products.forEach((p, idx)=>{
    const card = document.createElement('div');
    card.className = 'product-card glass';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="muted">${p.desc}</p>
      <div class="price">$<span>${p.price}</span></div>
      <div class="card-actions">
        <button class="btn outline" onclick="viewProduct(${idx})">View</button>
        <button class="btn primary" onclick="addToCart(${idx})">Add to cart</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* Product detail rendering with gallery + thumbnail interactions */
function viewProduct(index){
  localStorage.setItem('currentProduct', JSON.stringify(products[index]));
  window.location.href = 'product-detail.html';
}

function renderProductDetail(){
  const wrap = document.getElementById('detailWrap');
  if(!wrap) return;
  const p = JSON.parse(localStorage.getItem('currentProduct'));
  if(!p){ wrap.innerHTML = '<div class="glass"><p>Product not found. <a href="products.html">Back to products</a></p></div>'; return; }
  // build gallery
  const galleryHtml = `
    <div class="product-detail-wrap glass">
      <div>
        <div class="product-main-image">
          <img id="mainImg" src="${p.gallery[0]}" alt="${p.name}">
        </div>
        <div class="product-thumbnails" id="thumbs">
          ${p.gallery.map((g, i)=> `<img src="${g}" data-index="${i}" class="${i===0? 'active':''}" alt="thumb${i}">`).join('')}
        </div>
      </div>
      <div class="product-detail-meta">
        <h2>${p.name}</h2>
        <p class="muted">${p.desc}</p>
        <div class="price">$${p.price}</div>
        <div style="margin-top:18px">
          <button class="btn primary" onclick="addToCartById('${p.id}')">Add to cart</button>
          <a class="btn outline" href="products.html" style="margin-left:10px">Back to products</a>
        </div>
        <hr style="margin:18px 0">
        <h4>Details</h4>
        <p class="muted">This product is carefully selected for quality and durability. Perfect for home and gym use.</p>
      </div>
    </div>
  `;
  wrap.innerHTML = galleryHtml;

  // attach thumbnail listeners & animate
  const mainImg = document.getElementById('mainImg');
  const thumbs = document.querySelectorAll('#thumbs img');
  thumbs.forEach(t => t.addEventListener('click', ()=>{
    if(t.classList.contains('active')) return;
    thumbs.forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
    mainImg.classList.add('fade-out');
    setTimeout(()=>{
      mainImg.src = t.src;
      mainImg.classList.remove('fade-out');
      mainImg.classList.add('fade-in');
      setTimeout(()=> mainImg.classList.remove('fade-in'), 450);
    }, 250);
  }));

  // lightbox on main image
  mainImg.addEventListener('click', ()=>{
    const overlay = document.createElement('div');
    overlay.style.position='fixed'; overlay.style.left=0; overlay.style.top=0; overlay.style.right=0; overlay.style.bottom=0;
    overlay.style.background='rgba(0,0,0,0.85)'; overlay.style.display='flex'; overlay.style.alignItems='center'; overlay.style.justifyContent='center';
    overlay.style.zIndex=9999;
    const big = document.createElement('img'); big.src = mainImg.src; big.style.maxWidth='90%'; big.style.maxHeight='90%'; big.style.borderRadius='10px';
    overlay.appendChild(big);
    overlay.addEventListener('click', ()=> document.body.removeChild(overlay));
    document.body.appendChild(overlay);
  });
}

/* Cart functions */
function getCart(){ return JSON.parse(localStorage.getItem('cart')||'[]'); }
function saveCart(c){ localStorage.setItem('cart', JSON.stringify(c)); }

function addToCart(idx){
  const cart = getCart();
  const item = Object.assign({}, products[idx]); item.qty = 1;
  cart.push(item); saveCart(cart); Swal.fire({icon:'success',title:'Added to cart',timer:900,showConfirmButton:false});
  updateCartSummary();
}

function addToCartById(id){
  const idx = products.findIndex(p=>p.id===id);
  if(idx>=0) addToCart(idx);
}

/* Cart page rendering */
function renderCartPage(){
  const container = document.getElementById('cartContainer');
  if(!container) return;
  const cart = getCart();
  container.innerHTML = '';
  if(!cart.length){ container.innerHTML = '<div class="glass" style="padding:20px">Your cart is empty. <a href="products.html">Shop products</a></div>'; updateCartSummary(); return; }
  cart.forEach((it, idx)=>{
    const row = document.createElement('div'); row.className='cart-row glass';
    row.innerHTML = `<img src="${it.img}" alt="${it.name}"><div class="meta"><h4>${it.name}</h4><div class="muted">$${it.price}</div><div class="muted">${it.desc}</div></div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px"><div class="qty"><button onclick="changeQty(${idx}, -1)">-</button><div class="muted" id="qty-${idx}">${it.qty||1}</div><button onclick="changeQty(${idx}, 1)">+</button></div><button class="btn outline" onclick="removeCartItem(${idx})">Remove</button></div>`;
    container.appendChild(row);
  });
  updateCartSummary();
}

function changeQty(index, delta){ const cart = getCart(); if(!cart[index]) return; cart[index].qty = Math.max(1,(cart[index].qty||1)+delta); saveCart(cart); renderCartPage(); updateCartSummary(); }
function removeCartItem(index){ Swal.fire({title:'Remove item?',showCancelButton:true,confirmButtonText:'Yes'}).then(res=>{ if(res.isConfirmed){ const cart=getCart(); cart.splice(index,1); saveCart(cart); renderCartPage(); updateCartSummary(); Swal.fire({icon:'success',title:'Removed',timer:700,showConfirmButton:false}); } }); }

function updateCartSummary(){ const cart = getCart(); const count = cart.reduce((s,i)=> s + (i.qty||1), 0); const total = cart.reduce((s,i)=> s + (Number(i.price)*(i.qty||1)), 0); const elCount=document.getElementById('cartCountText'); const elTotal=document.getElementById('cartTotal'); if(elCount) elCount.textContent='Items: '+count; if(elTotal) elTotal.textContent='$'+total.toFixed(2); }

/* Dark mode & logout */
function toggleDark(){ document.body.classList.toggle('dark'); localStorage.setItem('darkMode', document.body.classList.contains('dark')?'1':'0'); }
function logout(){ Swal.fire({title:'Log out?',showCancelButton:true,confirmButtonText:'Yes'}).then(res=>{ if(res.isConfirmed){ localStorage.removeItem('isLoggedIn'); window.location.href='index.html'; } }); }
(function applySavedDark(){ if(localStorage.getItem('darkMode')==='1') document.body.classList.add('dark'); })();
