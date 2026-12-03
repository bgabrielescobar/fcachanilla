/* ===================================================================
   Farmacias Cachanilla — Home page JavaScript
=================================================================== */

/* The footer year, mobile menu and cart are handled in store.js */

/* ---------- Close the mobile menu when a link is chosen ---------- */
const navList = document.getElementById('navList');
const navToggle = document.getElementById('navToggle');
if (navList) navList.addEventListener('click', e => {
  if (e.target.tagName === 'A'){
    navList.classList.remove('is-open');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  }
});

/* ---------- Active link based on scroll (rAF-throttled) ---------- */
const sections = ['inicio','promociones','medicamento','quienes-somos','localizanos'];
const sectionEls = sections.map(id => [id, document.getElementById(id)]).filter(([, el]) => el);
const navLinks = [...document.querySelectorAll('.nav__list a')];
let scrollTicking = false;

const updateActiveNav = () => {
  scrollTicking = false;
  let current = sections[0];
  for (const [id, el] of sectionEls){
    if (el.getBoundingClientRect().top <= 120) current = id;
  }
  navLinks.forEach(a =>
    a.classList.toggle('is-active', a.getAttribute('href') === '#' + current));
};
window.addEventListener('scroll', () => {
  if (!scrollTicking){
    scrollTicking = true;
    requestAnimationFrame(updateActiveNav);
  }
}, { passive:true });

/* ---------- Promotions carousel (with pause on hover, tab visibility & touch swipe) ---------- */
const track = document.getElementById('bannerTrack');
const banner = track ? track.closest('.banner') : null;
const dotsBox = document.getElementById('bannerDots');

if (track && dotsBox && track.children.length){
  const slides = [...track.children];
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0, timer = null, paused = false;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Ir a la promoción ' + (i + 1));
    if (i === 0) dot.classList.add('is-active');
    dot.addEventListener('click', () => goTo(i));
    dotsBox.appendChild(dot);
  });
  const dots = [...dotsBox.children];

  function goTo(i){
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, n) => d.classList.toggle('is-active', n === index));
    restart();
  }
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  const btnNext = document.getElementById('bannerNext');
  const btnPrev = document.getElementById('bannerPrev');
  if (btnNext) btnNext.addEventListener('click', next);
  if (btnPrev) btnPrev.addEventListener('click', prev);

  function stop(){ clearInterval(timer); timer = null; }
  function restart(){
    stop();
    if (!paused && !prefersReducedMotion && !document.hidden){
      timer = setInterval(next, 5000);
    }
  }

  if (banner){
    banner.addEventListener('mouseenter', () => { paused = true; stop(); });
    banner.addEventListener('mouseleave', () => { paused = false; restart(); });
    banner.addEventListener('focusin', () => { paused = true; stop(); });
    banner.addEventListener('focusout', () => { paused = false; restart(); });
    banner.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    });

    // Touch swipe for mobile devices
    let touchStartX = 0;
    banner.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive:true });
    banner.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    }, { passive:true });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop(); else restart();
  });

  restart();
}

/* ---------- Brands we sell ---------- */
/* Real (verified) logos served from Wikimedia Commons, with Clearbit as a
   fallback and the brand name as a last resort. */
const wiki = file => 'https://upload.wikimedia.org/wikipedia/commons/' + file;
const clearbit = domain => `https://logo.clearbit.com/${domain}?size=128&format=png`;
const brands = [
  { name:'Pfizer',              srcs:[wiki('5/57/Pfizer_%282021%29.svg'), clearbit('pfizer.com')] },
  { name:'Bayer',               srcs:[wiki('f/f7/Logo_Bayer.svg'), clearbit('bayer.com')] },
  { name:'Sanofi',              srcs:[wiki('f/f5/Sanofi-2022.svg'), clearbit('sanofi.com')] },
  { name:'Abbott',              srcs:[wiki('a/a4/Abbott_Laboratories_logo.svg'), clearbit('abbott.com')] },
  { name:'Novartis',            srcs:[wiki('7/7c/Novartis-Logo-2023.svg'), clearbit('novartis.com')] },
  { name:'Roche',               srcs:[wiki('f/f4/F._Hoffmann-La_Roche_2021_logo.svg'), clearbit('roche.com')] },
  { name:'Boehringer Ingelheim',srcs:[wiki('7/7a/Boehringer_Ingelheim_Logo_RGB_Dark_Green.svg'), clearbit('boehringer-ingelheim.com')] },
  { name:'Genomma Lab',         srcs:[wiki('3/32/Genomma_Lab_Internacional.png'), clearbit('genommalab.com')] },
];

function createBrand(b){
  const card = document.createElement('div');
  card.className = 'brand-card';
  const img = document.createElement('img');
  img.alt = b.name;
  img.loading = 'lazy';
  img.decoding = 'async';
  let i = 0;
  img.src = b.srcs[0];
  img.onerror = () => {
    i++;
    if (i < b.srcs.length) img.src = b.srcs[i];
    else { card.textContent = b.name; }
  };
  card.appendChild(img);
  return card;
}

const brandsGrid = document.getElementById('brandsGrid');
if (brandsGrid){
  const frag = document.createDocumentFragment();
  // Rendered twice so the carousel loops seamlessly with no jump
  [...brands, ...brands].forEach((b, idx) => {
    const card = createBrand(b);
    if (idx >= brands.length) card.setAttribute('aria-hidden', 'true');
    frag.appendChild(card);
  });
  brandsGrid.appendChild(frag);
}

/* ---------- Search box ---------- */
const searchInput = document.getElementById('searchInput');
const searchForm  = searchInput ? searchInput.closest('form') : null;
if (searchForm){
  searchForm.addEventListener('submit', e => {
    e.preventDefault();
    const q = searchInput.value.trim();
    window.location.href = 'medicines.html' + (q ? '?q=' + encodeURIComponent(q) : '');
  });
}

/* ---------- Featured medicines (4) ---------- */
(async function initFeatured(){
  const featured = document.getElementById('featuredMeds');
  if (!featured || typeof cardHTML !== 'function') return;
  const meds = await loadMedicines();
  const ids = ['paracetamol-500','ibuprofeno-400','omeprazol-20','naproxeno-250'];
  const items = ids.map(id => meds.find(m => m.id === id)).filter(Boolean);
  featured.innerHTML = items.map(cardHTML).join('');
})();

/* ---------- FAQ smooth accordion animation ---------- */
(function initFaqAccordion(){
  const items = document.querySelectorAll('.faq__item');
  if (!items.length || typeof Element.prototype.animate !== 'function') return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  items.forEach(details => {
    const summary = details.querySelector('summary');
    const body = details.querySelector('.faq__body');
    if (!summary || !body) return;

    let anim = null;
    let isClosing = false;
    let isExpanding = false;

    const cleanup = openState => {
      details.open = openState;
      anim = null;
      isClosing = false;
      isExpanding = false;
      details.classList.remove('is-closing', 'is-expanding');
      details.style.height = '';
      details.style.overflow = '';
    };

    const shrink = () => {
      isClosing = true;
      details.classList.add('is-closing');
      const startHeight = `${details.offsetHeight}px`;
      const endHeight = `${summary.offsetHeight}px`;
      if (anim) anim.cancel();
      details.style.overflow = 'hidden';
      anim = details.animate(
        { height: [startHeight, endHeight] },
        { duration: 260, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
      );
      anim.onfinish = () => cleanup(false);
      anim.oncancel = () => { isClosing = false; details.classList.remove('is-closing'); };
    };

    const expand = () => {
      isExpanding = true;
      details.classList.add('is-expanding');
      const startHeight = `${details.offsetHeight}px`;
      details.open = true;
      requestAnimationFrame(() => {
        const endHeight = `${summary.offsetHeight + body.offsetHeight}px`;
        if (anim) anim.cancel();
        details.style.overflow = 'hidden';
        anim = details.animate(
          { height: [startHeight, endHeight] },
          { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
        anim.onfinish = () => cleanup(true);
        anim.oncancel = () => { isExpanding = false; details.classList.remove('is-expanding'); };
      });
    };

    summary.addEventListener('click', e => {
      if (reducedMotion) return;
      e.preventDefault();
      if (isClosing || !details.open){
        details.style.height = `${details.offsetHeight}px`;
        expand();
      } else if (isExpanding || details.open){
        shrink();
      }
    });
  });
})();
