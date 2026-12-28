const products = [
  {name:"iPhone Collection",category:"iPhone",tag:"APPLE",desc:"Explore available iPhone models, storage sizes and colours.",image:"https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=85"},
  {name:"Samsung Galaxy Series",category:"Samsung",tag:"SAMSUNG",desc:"Discover Galaxy smartphones for work, creativity and play.",image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=85"},
  {name:"AirPods & Earbuds",category:"Audio",tag:"AUDIO",desc:"Wireless listening for music, calls and everyday beautiful moments.",image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=85"},
  {name:"Premium Laptops",category:"Accessories",tag:"COMPUTING",desc:"Ask about laptop options for study, business and creativity.",image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=85"},
  {name:"Smart Watches",category:"Accessories",tag:"WEARABLE",desc:"Stay connected and keep your day moving with quality watches.",image:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=85"},
  {name:"Power Banks",category:"Accessories",tag:"POWER",desc:"Portable power for your phone, airpods, watches and other devices.",image:"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=85"},
  {name:"Chargers & Cables",category:"Accessories",tag:"ESSENTIALS",desc:"Charging essentials and everyday connectivity for easy use.",image:"https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=85"},
  {name:"iPad & Tablets",category:"Accessories",tag:"TABLETS",desc:"Portable screens for learning, work, entertainment and other activities.",image:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=85"}
];
const grid=document.getElementById("product-grid");
const search=document.getElementById("product-search");
let activeFilter="All";
function renderProducts(){
  const term=(search?.value||"").trim().toLowerCase();
  const filtered=products.filter(p=>(activeFilter==="All"||p.category===activeFilter)&&(`${p.name} ${p.category} ${p.desc}`).toLowerCase().includes(term));
  grid.innerHTML=filtered.length?filtered.map(p=>`<article class="product-card"><div class="product-image"><span class="product-tag">${p.tag}</span><img loading="lazy" src="${p.image}" alt="${p.name}"></div><div class="product-info"><span class="product-category">${p.category.toUpperCase()}</span><h3>${p.name}</h3><p class="product-desc">${p.desc}</p><div class="product-bottom"><small>Price on enquiry</small><a href="https://wa.me/2349160567428?text=${encodeURIComponent("Hello AhmadOx Store, please share the current price and availability for "+p.name+".")}" target="_blank" rel="noopener">Enquire ↗</a></div></div></article>`).join(""):'<p class="empty-state">No products match that search. Try another keyword or choose a different category.</p>';
}
document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",()=>{activeFilter=btn.dataset.filter;document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b===btn));renderProducts()}));
document.querySelectorAll(".category-card").forEach(card=>card.addEventListener("click",()=>{activeFilter=card.dataset.filter;document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b.dataset.filter===activeFilter));renderProducts()}));
search?.addEventListener("input",renderProducts);
renderProducts();
document.getElementById("year").textContent=new Date().getFullYear();
const menuButton=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false")}));

// Product showcase videos play only after a visitor taps the card; this avoids surprise audio/data use.
document.querySelectorAll(".video-card").forEach(card=>{
  const video=card.querySelector("video");
  card.addEventListener("click",async()=>{
    if(!video) return;
    if(video.paused){try{await video.play();card.classList.add("is-playing")}catch(e){card.classList.add("video-unavailable")}}
    else{video.pause();card.classList.remove("is-playing")}
  });
});
