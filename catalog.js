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
  const quickFilters = document.getElementById('catQuickFilters');
  const counter = document.getElementById('catCount');

  // Pre-compute accent-free search index (name, active ingredient, commercial aliases, brand, category, presentation & symptoms)
  const indexed = meds.map(m => ({
    med: m,
    haystack: normalizeText([
      m.name,
      m.activeIngredient || '',
      (m.aliases || []).join(' '),
      m.category,
      m.brand,
      m.presentation,
      m.description,
    ].join(' ')),
  }));

  const cats = ['Todos', ...new Set(meds.map(m => m.category))];
  let catFilter = 'Todos';
  let onlyOffers = false;
  let rxMode = 'all'; // 'all' | 'otc' | 'rx'

  chips.innerHTML = cats.map((c,i)=>
    `<button type="button" class="chip${i===0?' is-active':''}" data-cat="${esc(c)}" aria-pressed="${i===0?'true':'false'}">${esc(c)}</button>`).join('');

  function syncQuickButtons(){
    if(!quickFilters) return;
    quickFilters.querySelectorAll('[data-qfilter]').forEach(btn => {
      const f = btn.dataset.qfilter;
      const active = (f === 'offers' && onlyOffers) || (f === 'otc' && rxMode === 'otc') || (f === 'rx' && rxMode === 'rx');
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function resetFilters(){
    catFilter = 'Todos';
    onlyOffers = false;
    rxMode = 'all';
    searchBox.value = '';
    [...chips.children].forEach((c, i) => {
      c.classList.toggle('is-active', i === 0);
      c.setAttribute('aria-pressed', String(i === 0));
    });
    syncQuickButtons();
    render();
  }

  function render(){
    const rawQ = (searchBox.value || '').trim();
    const q = normalizeText(rawQ);
    const list = indexed.filter(({ med, haystack }) => {
      const okCat = catFilter === 'Todos' || med.category === catFilter;
      const okOffer = !onlyOffers || Boolean(med.oldPrice);
      const okRx = rxMode === 'all' || (rxMode === 'rx' ? med.prescription : !med.prescription);
      const okQ = !q || haystack.includes(q);
      return okCat && okOffer && okRx && okQ;
    }).map(x => x.med);

    counter.textContent = `${list.length} producto${list.length!==1?'s':''}`;
    if(list.length){
      grid.innerHTML = list.map(cardHTML).join('');
    } else {
      const msg = rawQ
        ? `No se encontraron medicamentos para "${esc(rawQ)}" con los filtros seleccionados.`
        : 'No hay medicamentos que coincidan con estos filtros.';
      grid.innerHTML = `<div class="empty"><p>${msg}</p><button type="button" class="btn btn--ghost empty__btn" id="resetFiltersBtn">Limpiar filtros</button></div>`;
      const resetBtn = document.getElementById('resetFiltersBtn');
      if(resetBtn) resetBtn.addEventListener('click', resetFilters);
    }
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

  if(quickFilters){
    quickFilters.addEventListener('click', e => {
      const b = e.target.closest('[data-qfilter]'); if(!b) return;
      const f = b.dataset.qfilter;
      if(f === 'offers') onlyOffers = !onlyOffers;
      if(f === 'otc') rxMode = rxMode === 'otc' ? 'all' : 'otc';
      if(f === 'rx')  rxMode = rxMode === 'rx'  ? 'all' : 'rx';
      syncQuickButtons();
      render();
    });
  }

  const q0 = getParam('q');
  if(q0){ searchBox.value = q0; }
  if(getParam('ofertas') === '1'){ onlyOffers = true; syncQuickButtons(); }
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

  const rxWhatsAppLink = whatsappURL(
    `¡Hola Farmacias Cachanilla! 📄 Quiero confirmar disponibilidad y cotizar ${med.name} (${med.presentation}) con mi receta médica. Te envío la foto a continuación.`
  );

  const rxBoxHTML = med.prescription
    ? `<div class="pd__rxbox">
         <p><strong>Venta con receta médica:</strong> Puedes enviarnos foto de tu receta por WhatsApp para validar existencias antes de venir. Al recoger tu pedido recuerda presentar la <strong>receta física original</strong>.</p>
         <a class="btn btn--wa pd__rxbtn" href="${esc(rxWhatsAppLink)}" target="_blank" rel="noopener noreferrer">📄 Enviar foto de mi receta</a>
       </div>`
    : '';

  // Related medicines (same category first, then fill up to 4 cards)
  const sameCat = meds.filter(m => m.id !== med.id && m.category === med.category);
  const others = meds.filter(m => m.id !== med.id && m.category !== med.category);
  const related = [...sameCat, ...others].slice(0, 4);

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
        ${med.activeIngredient?`<p class="pd__ing">Sustancia activa: <strong>${esc(med.activeIngredient)}</strong></p>`:''}
        <p class="pd__brand">Marca: <strong>${esc(med.brand)}</strong> · ${esc(med.presentation)}</p>
        ${med.prescription?'<span class="pd__rx">⚠ Requiere receta médica</span>':'<span class="pd__otc">✔ Venta libre</span>'}
        <div class="pd__pricebox">
          <strong class="pd__price">${money(med.price)}</strong>
          ${med.oldPrice?`<s>${money(med.oldPrice)}</s>`:''}
          ${discount}
        </div>
        <h3 class="pd__h3">Descripción</h3>
        <p class="pd__desc">${esc(med.description)}</p>
        ${rxBoxHTML}
        <div class="pd__actions">
          <button type="button" class="btn btn--add" data-add="${esc(med.id)}">🛒 Agregar al carrito</button>
          <a class="btn btn--ghost" href="medicines.html">Seguir viendo</a>
        </div>
        <p class="pd__note">Las imágenes son ilustrativas. Consulte a su médico y no se automedique.</p>
      </div>
    </div>
    ${related.length ? `
      <section class="related" aria-labelledby="relatedTitle">
        <div class="featured__head">
          <h2 class="gallery__title" id="relatedTitle">Medicamentos relacionados</h2>
          <a class="featured__all" href="medicines.html">Ver catálogo ›</a>
        </div>
        <div class="catalog__grid">
          ${related.map(cardHTML).join('')}
        </div>
      </section>
    ` : ''}`;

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
