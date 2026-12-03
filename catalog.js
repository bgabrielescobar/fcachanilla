/* ===================================================================
   Medicines catalog and detail — uses helpers from store.js
=================================================================== */

/* ---------- List (medicines.html) ---------- */
async function initCatalog(){
  const grid = document.getElementById('catalogGrid');
  if(!grid) return;
  const meds = await loadMedicines();
  const searchBox = document.getElementById('catSearch');
  const chips = document.getElementById('catChips');
  const counter = document.getElementById('catCount');

  // Pre-compute accent-free search index (matches name, brand, category, presentation & symptoms/description)
  const indexed = meds.map(m => ({
    med: m,
    haystack: normalizeText([m.name, m.category, m.brand, m.presentation, m.description].join(' ')),
  }));

  const cats = ['Todos', ...new Set(meds.map(m => m.category))];
  let catFilter = 'Todos';
  chips.innerHTML = cats.map((c,i)=>
    `<button type="button" class="chip${i===0?' is-active':''}" data-cat="${esc(c)}" aria-pressed="${i===0?'true':'false'}">${esc(c)}</button>`).join('');

  function render(){
    const rawQ = (searchBox.value || '').trim();
    const q = normalizeText(rawQ);
    const list = indexed.filter(({ med, haystack }) => {
      const okCat = catFilter === 'Todos' || med.category === catFilter;
      const okQ = !q || haystack.includes(q);
      return okCat && okQ;
    }).map(x => x.med);

    counter.textContent = `${list.length} producto${list.length!==1?'s':''}`;
    grid.innerHTML = list.map(cardHTML).join('') ||
      `<p class="empty">No se encontraron medicamentos para "${esc(rawQ)}".</p>`;
  }

  searchBox.addEventListener('input', render);
  chips.addEventListener('click', e=>{
    const b = e.target.closest('.chip'); if(!b) return;
    catFilter = b.dataset.cat;
    [...chips.children].forEach(c => {
      const active = c === b;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', String(active));
    });
    render();
  });

  const q0 = getParam('q');
  if(q0){ searchBox.value = q0; }
  render();
}

/* ---------- Detail (product.html) ---------- */
async function initProduct(){
  const cont = document.getElementById('productDetail');
  if(!cont) return;
  const meds = await loadMedicines();
  const requestedId = getParam('id');
  const med = requestedId ? meds.find(m => m.id === requestedId) : meds[0];

  if(!med){
    document.title = 'Producto no encontrado · Farmacias Cachanilla';
    cont.innerHTML = `
      <nav class="pd__crumbs"><a href="medicines.html">‹ Volver a medicamentos</a></nav>
      <div class="empty">
        <p>No encontramos el medicamento solicitado.</p>
        <a class="btn btn--add empty__btn" href="medicines.html">Ver catálogo completo</a>
      </div>`;
    return;
  }

  document.title = `${med.name} · Farmacias Cachanilla`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if(metaDesc) metaDesc.setAttribute('content', `${med.name} (${med.presentation}) — ${med.description}`);

  const views = viewsOf(med);
  const discount = med.oldPrice
    ? `<span class="pd__save">Ahorras ${money(med.oldPrice-med.price)} (${Math.round((1-med.price/med.oldPrice)*100)}%)</span>` : '';

  const thumbsHTML = views.length > 1
    ? `<div class="pd__thumbs">
        ${views.map((v,i)=>`<button type="button" class="pd__thumb${i===0?' is-active':''}" data-src="${esc(v)}" data-variant="${i}" aria-label="Ver foto ${i+1}"><img src="${esc(v)}" alt="Vista ${i+1} de ${esc(med.name)}" decoding="async" data-fallback-med="${esc(med.id)}" data-fallback-variant="${i}"></button>`).join('')}
      </div>`
    : '';

  cont.innerHTML = `
    <nav class="pd__crumbs"><a href="medicines.html">‹ Volver a medicamentos</a></nav>
    <div class="pd">
      <div class="pd__gallery">
        <div class="pd__main"><img id="pdMain" src="${esc(views[0])}" alt="${esc(med.name)}" fetchpriority="high" data-fallback-med="${esc(med.id)}" data-fallback-variant="0"></div>
        ${thumbsHTML}
      </div>
      <div class="pd__info">
        <span class="pd__cat">${esc(med.category)}</span>
        <h1 class="pd__name">${esc(med.name)}</h1>
        <p class="pd__brand">Marca: <strong>${esc(med.brand)}</strong> · ${esc(med.presentation)}</p>
        ${med.prescription?'<span class="pd__rx">⚠ Requiere receta médica</span>':'<span class="pd__otc">✔ Venta libre</span>'}
        <div class="pd__pricebox">
          <strong class="pd__price">${money(med.price)}</strong>
          ${med.oldPrice?`<s>${money(med.oldPrice)}</s>`:''}
          ${discount}
        </div>
        <h3 class="pd__h3">Descripción</h3>
        <p class="pd__desc">${esc(med.description)}</p>
        <div class="pd__actions">
          <button type="button" class="btn btn--add" data-add="${esc(med.id)}">🛒 Agregar al carrito</button>
          <a class="btn btn--ghost" href="medicines.html">Seguir viendo</a>
        </div>
        <p class="pd__note">Las imágenes son ilustrativas. Consulta a tu médico antes de usar cualquier medicamento.</p>
      </div>
    </div>`;

  const main = document.getElementById('pdMain');
  cont.querySelectorAll('.pd__thumb').forEach(t=>{
    t.addEventListener('click', ()=>{
      delete main.dataset.fallbackApplied;
      main.dataset.fallbackVariant = t.dataset.variant;
      main.src = t.dataset.src;
      cont.querySelectorAll('.pd__thumb').forEach(x=>x.classList.remove('is-active'));
      t.classList.add('is-active');
    });
  });
}

document.addEventListener('DOMContentLoaded', ()=>{ initCatalog(); initProduct(); });
