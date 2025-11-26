
document.addEventListener('DOMContentLoaded',()=>{
  const detail = document.getElementById('detail');
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  if(!id){ detail.innerHTML='<p>Missing comic id.</p>'; return; }
  const comic = COMICS.find(c=>c.id===id);
  if(!comic){ detail.innerHTML='<p>Comic not found.</p>'; return; }

  detail.innerHTML = `
    <div class="cover"><img class="zoom" src="${comic.image}" alt="${comic.title}"></div>
    <div class="info">
      <h1>${comic.title}</h1>
      <div class="meta">${comic.publisher} · ${comic.genre} · Released ${comic.releaseDate}</div>
      <p style="color:#c7d8ea;">${comic.description}</p>
      <p><strong>Price: ₹${comic.price.toFixed(2)}</strong></p>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="add">Add to Cart</button>
        <a class="view-all ghost" href="browse.html">Back to catalog</a>
      </div>
    </div>
  `;

  document.getElementById('add').addEventListener('click',()=>{
    const key = 'cv_cart';
    const cart = JSON.parse(localStorage.getItem(key)||'{}');
    cart[comic.id] = (cart[comic.id]||0) + 1;
    localStorage.setItem(key, JSON.stringify(cart));
    alert('Added to cart!');
    updateCartCount();
  });
  updateCartCount();
});
