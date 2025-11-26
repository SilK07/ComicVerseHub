
document.addEventListener('DOMContentLoaded',()=>{
  const catalog = document.getElementById('catalog');
  const publisherSelect = document.getElementById('filter-publisher');
  const genreSelect = document.getElementById('filter-genre');
  const searchInput = document.getElementById('search');
  const sortSelect = document.getElementById('sort');

  // populate filters
  const publishers = Array.from(new Set(COMICS.map(c=>c.publisher)));
  const genres = Array.from(new Set(COMICS.map(c=>c.genre)));
  publishers.forEach(p=> publisherSelect.appendChild(option(p)));
  genres.forEach(g=> genreSelect.appendChild(option(g)));

  function option(v){ const o=document.createElement('option'); o.value=v; o.textContent=v; return o; }

  function render(list){
    catalog.innerHTML='';
    list.forEach(c=>{
      const a = document.createElement('a'); a.href=`comic-detail.html?id=${c.id}`; a.className='card';
      a.innerHTML = `<img src="${c.image}" alt=""><h3>${c.title}</h3><div class="meta">${c.publisher} · ₹${c.price.toFixed(2)}</div>`;
      catalog.appendChild(a);
    });
  }

  function applyFilters(){
    let res = [...COMICS];
    const pub = publisherSelect.value;
    const gen = genreSelect.value;
    const q = searchInput.value.trim().toLowerCase();
    if(pub) res = res.filter(r=>r.publisher===pub);
    if(gen) res = res.filter(r=>r.genre===gen);
    if(q) res = res.filter(r=> r.title.toLowerCase().includes(q) || r.characters.join(' ').toLowerCase().includes(q));
    const sort = sortSelect.value;
    if(sort==='price') res.sort((a,b)=>a.price-b.price);
    else if(sort==='title') res.sort((a,b)=>a.title.localeCompare(b.title));
    else if(sort==='date') res.sort((a,b)=> new Date(b.releaseDate)-new Date(a.releaseDate));
    render(res);
  }

  searchInput.addEventListener('input', applyFilters);
  publisherSelect.addEventListener('change', applyFilters);
  genreSelect.addEventListener('change', applyFilters);
  sortSelect.addEventListener('change', applyFilters);

  // check URL params for initial filter
  const params = new URLSearchParams(location.search);
  if(params.get('publisher')) publisherSelect.value = params.get('publisher');
  applyFilters();
  updateCartCount();
});
