
document.addEventListener('DOMContentLoaded',()=>{
  const key = 'cv_cart';
  const wrap = document.getElementById('cart-contents');
  const totalNode = document.getElementById('cart-total');
  const checkout = document.getElementById('checkout');

  function load(){
    const cart = JSON.parse(localStorage.getItem(key)||'{}');
    wrap.innerHTML='';
    let total = 0;
    if(Object.keys(cart).length===0){ wrap.innerHTML='<p>Your cart is empty.</p>'; }
    for(const id of Object.keys(cart)){
      const qty = cart[id];
      const comic = COMICS.find(c=>c.id===id);
      if(!comic) continue;
      const item = document.createElement('div');
      item.className='cart-item';
      item.innerHTML = `<img src="${comic.image}" alt=""><div style="flex:1"><strong>${comic.title}</strong><div class="meta">${comic.publisher}</div></div>
        <div style="text-align:right"><input type="number" min="1" value="${qty}" data-id="${id}" style="width:64px;padding:6px;border-radius:6px"><div style="margin-top:8px"><button class="remove" data-id="${id}">Remove</button></div></div>`;
      wrap.appendChild(item);
      total += comic.price * qty;
    }
    totalNode.textContent = '₹' + total.toFixed(2);
    updateCartCount();
    // attach handlers
    wrap.querySelectorAll('input[type="number"]').forEach(inp=>{
      inp.addEventListener('change', (e)=>{
        const id = e.target.dataset.id;
        let v = parseInt(e.target.value)||1;
        const cart = JSON.parse(localStorage.getItem(key)||'{}');
        cart[id]=v;
        localStorage.setItem(key, JSON.stringify(cart));
        load();
      });
    });
    wrap.querySelectorAll('.remove').forEach(btn=>{
      btn.addEventListener('click', (e)=>{
        const id = e.target.dataset.id;
        const cart = JSON.parse(localStorage.getItem(key)||'{}');
        delete cart[id];
        localStorage.setItem(key, JSON.stringify(cart));
        load();
      });
    });
  }

  checkout.addEventListener('click',()=>{
    localStorage.removeItem(key);
    alert('Thank you for your simulated order! This is a demo — no payment was processed.');
    load();
  });

  load();
});
