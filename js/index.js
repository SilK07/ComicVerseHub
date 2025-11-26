
document.addEventListener('DOMContentLoaded',()=>{
  const carousel = document.getElementById('carousel');
  const slides = [];
  // pick first 3 comics for hero
  COMICS.slice(0,3).forEach(c=>{
    const slide = document.createElement('div');
    slide.className='slide';
    slide.innerHTML = `<img src="${c.image}" alt="${c.title}"><div style="margin-left:16px"><h3>${c.title}</h3><p style="color:#9fb0c8;">${c.description}</p></div>`;
    slides.push(slide);
    carousel.appendChild(slide);
  });
  let idx=0;
  const show = i=>{ carousel.style.transform = `translateX(-${i*100}%)`; updateIndexBadge(); };
  const nextBtn=document.getElementById('next'), prevBtn=document.getElementById('prev');
  nextBtn.onclick=()=>{ idx=(idx+1)%slides.length; show(idx); };
  prevBtn.onclick=()=>{ idx=(idx-1+slides.length)%slides.length; show(idx); };
  setInterval(()=>{ idx=(idx+1)%slides.length; show(idx); },6000);

  // New releases
  const nr = document.getElementById('new-releases');
  const sorted = [...COMICS].sort((a,b)=> new Date(b.releaseDate)-new Date(a.releaseDate));
  sorted.slice(0,6).forEach(c=>{
    const card=document.createElement('a');
    card.href = `comic-detail.html?id=${c.id}`;
    card.className='card';
    card.innerHTML = `<img src="${c.image}" alt=""><h3>${c.title}</h3><div class="meta">${c.publisher} · ₹${c.price.toFixed(2)}</div>`;
    nr.appendChild(card);
  });

  updateCartCount();
});

function updateCartCount(){
  const cart = JSON.parse(localStorage.getItem('cv_cart')||'{}');
  const count = Object.values(cart).reduce((s,q)=>s+q,0);
  document.querySelectorAll('#cart-count').forEach(n=>n.textContent = count);
}
