// Navegación adaptable: funciona en inicio y en páginas internas.
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle && nav){
 toggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
 });
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-label','Abrir menú');
 }));
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && nav.classList.contains('open')){
   nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.focus();
  }
 });
}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();

// Revelado discreto de secciones al entrar en pantalla.
(() => {
 const targets=[...document.querySelectorAll('.category-card,.benefits article,.product,.brand-copy,.brand-box,.news-card')];
 if(!targets.length || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 document.documentElement.classList.add('reveal-ready');
 targets.forEach((el,index)=>{el.classList.add('reveal');el.style.transitionDelay=`${(index%4)*65}ms`;});
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
  });
 },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 targets.forEach(el=>observer.observe(el));
})();


// Carrusel principal accesible: controles, pausa, teclado y movimiento reducido.
(() => {
 const slides=[...document.querySelectorAll('.hero-slide')];
 const dots=[...document.querySelectorAll('.hero-dot')];
 const prev=document.querySelector('.hero-arrow.prev');
 const next=document.querySelector('.hero-arrow.next');
 const carousel=document.querySelector('.hero-carousel');
 const pause=document.querySelector('.hero-pause');
 if(!slides.length || !dots.length || !prev || !next || !carousel) return;
 const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let current=0,timer=null,paused=reduceMotion;
 const show=index=>{
  current=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>{
   const active=i===current;
   slide.classList.toggle('active',active);
   slide.setAttribute('aria-hidden',String(!active));
   slide.querySelectorAll('a,button').forEach(el=>el.tabIndex=active?0:-1);
  });
  dots.forEach((dot,i)=>{
   const active=i===current;
   dot.classList.toggle('active',active);
   if(active)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');
  });
 };
 const stop=()=>{if(timer){clearInterval(timer);timer=null;}};
 const start=()=>{
  stop();
  if(!paused && !document.hidden) timer=setInterval(()=>show(current+1),6000);
 };
 const updatePause=()=>{
  if(!pause)return;
  pause.textContent=paused?'▶':'Ⅱ';
  pause.setAttribute('aria-label',paused?'Reanudar carrusel':'Pausar carrusel');
  pause.setAttribute('aria-pressed',String(paused));
 };
 prev.addEventListener('click',()=>{show(current-1);start();});
 next.addEventListener('click',()=>{show(current+1);start();});
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i);start();}));
 pause?.addEventListener('click',()=>{
  paused=!paused;updatePause();if(paused)stop();else start();
 });
 carousel.addEventListener('mouseenter',stop);
 carousel.addEventListener('mouseleave',start);
 carousel.addEventListener('focusin',stop);
 carousel.addEventListener('focusout',event=>{if(!carousel.contains(event.relatedTarget))start();});
 document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
 carousel.addEventListener('keydown',event=>{
  if(event.key==='ArrowLeft'){show(current-1);start();}
  if(event.key==='ArrowRight'){show(current+1);start();}
 });
 show(0);updatePause();start();
})();

// Carruseles de categorías: motocicletas, automóviles, transporte pesado y mantenimiento.
(() => {
 document.querySelectorAll('.moto-hero-carousel').forEach(carousel=>{
  const slides=[...carousel.querySelectorAll('.moto-hero-slide')];
  const dots=[...carousel.querySelectorAll('.moto-hero-dots button')];
  const prev=carousel.querySelector('.moto-hero-arrow.prev');
  const next=carousel.querySelector('.moto-hero-arrow.next');
  const pause=carousel.querySelector('.moto-hero-pause');
  if(slides.length<2||!prev||!next||!pause)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current=0,paused=reduced,timer=null,hovered=false,focused=false;
  const show=index=>{
   current=(index+slides.length)%slides.length;
   slides.forEach((slide,i)=>{
    const active=i===current;
    slide.classList.toggle('active',active);
    slide.setAttribute('aria-hidden',String(!active));
    slide.querySelectorAll('a,button').forEach(el=>el.tabIndex=active?0:-1);
   });
   dots.forEach((dot,i)=>{
    const active=i===current;
    dot.classList.toggle('active',active);
    if(active)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');
   });
  };
  const stop=()=>{if(timer){clearInterval(timer);timer=null;}};
  const start=()=>{
   stop();
   if(!paused&&!hovered&&!focused&&!document.hidden)
    timer=setInterval(()=>show(current+1),6000);
  };
  const updatePause=()=>{
   pause.textContent=paused?'▶':'Ⅱ';
   pause.setAttribute('aria-label',paused?'Reanudar carrusel':'Pausar carrusel');
   pause.setAttribute('aria-pressed',String(paused));
  };
  prev.addEventListener('click',()=>{show(current-1);start();});
  next.addEventListener('click',()=>{show(current+1);start();});
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i);start();}));
  pause.addEventListener('click',()=>{paused=!paused;updatePause();start();});
  carousel.addEventListener('mouseenter',()=>{hovered=true;stop();});
  carousel.addEventListener('mouseleave',()=>{hovered=false;start();});
  carousel.addEventListener('focusin',()=>{focused=true;stop();});
  carousel.addEventListener('focusout',e=>{if(!carousel.contains(e.relatedTarget)){focused=false;start();}});
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  carousel.addEventListener('keydown',e=>{
   if(e.key==='ArrowLeft'){show(current-1);start();}
   if(e.key==='ArrowRight'){show(current+1);start();}
  });
  show(0);updatePause();start();
 });
})();

// Catálogo de motocicletas: filtros 4T/2T y por marca, animación y ficha rápida.
(() => {
 const cards = [...document.querySelectorAll('.moto-product-card[data-brand]')];
 if (!cards.length) return;
 const engineButtons = [...document.querySelectorAll('[data-engine-filter]')];
 const brandButtons = [...document.querySelectorAll('[data-brand-filter]')];
 const resultCount = document.querySelector('#moto-result-count');
 const searchInput = document.querySelector('#moto-search-input');
 const searchClear = document.querySelector('#moto-search-clear');
 let searchTerm = '';
 const emptyState = document.querySelector('#moto-empty-state');
 const modal = document.querySelector('#moto-product-modal');
 const modalImg = document.querySelector('#moto-modal-img');
 const modalBrand = document.querySelector('#moto-modal-brand');
 const modalTitle = document.querySelector('#moto-modal-title');
 const modalDescription = document.querySelector('#moto-modal-description');
 const modalEngine = document.querySelector('#moto-modal-engine');
 const modalViscosity = document.querySelector('#moto-modal-viscosity');
 const modalContact = document.querySelector('#moto-modal-contact');
 const modalBrandDetail = document.querySelector('#moto-modal-brand-detail');
 const modalDocuments = document.querySelector('#moto-product-documents');
 let engine = 'all', brand = 'all', lastFocused = null;

 const setActive = (buttons, selected, key) => buttons.forEach(button => {
  const active = button.dataset[key] === selected;
  button.classList.toggle('active', active);
  button.setAttribute('aria-pressed', String(active));
 });
 const applyFilters = () => {
  let visible = 0;
  cards.forEach(card => {
   const cardEngine = card.dataset.engine;
   const engineBadge = card.querySelector('.moto-engine-badge');
   if (engineBadge) engineBadge.textContent = cardEngine === 'both' ? '2T / 4T' : cardEngine.toUpperCase();
   const viscosityLabel = card.querySelector('.moto-card-viscosity');
   if (viscosityLabel) viscosityLabel.textContent = card.dataset.viscosity || 'Consultar referencia';
   const searchable = `${card.textContent} ${card.dataset.brand} ${card.dataset.engine}`.toLocaleLowerCase('es');
   const matchesSearch = !searchTerm || searchable.includes(searchTerm);
   const show = (engine === 'all' || cardEngine === engine || cardEngine === 'both')
    && (brand === 'all' || card.dataset.brand === brand) && matchesSearch;
   card.classList.remove('is-selected');
   if (show) {
    card.hidden = false;
    card.classList.remove('is-hiding');
    card.style.animationDelay = `${Math.min(visible, 8) * 45}ms`;
    visible++;
   } else if (!card.hidden) {
    card.classList.add('is-hiding');
    window.setTimeout(() => { if(card.classList.contains('is-hiding')){ card.hidden = true; card.classList.remove('is-hiding'); } }, 210);
   }
  });
  document.querySelectorAll('.moto-brand-section').forEach(section => {
   const sectionCards = [...section.querySelectorAll('.moto-product-card[data-brand]')];
   section.hidden = sectionCards.length > 0 && sectionCards.every(card => card.hidden);
  });
  if (resultCount) resultCount.textContent = `${visible} ${visible === 1 ? 'producto' : 'productos'}`;
  if (emptyState) emptyState.hidden = visible !== 0;
 };
 engineButtons.forEach(button => button.addEventListener('click', () => {
  engine = button.dataset.engineFilter;
  setActive(engineButtons, engine, 'engineFilter');
  applyFilters();
 }));
 brandButtons.forEach(button => button.addEventListener('click', () => {
  brand = button.dataset.brandFilter;
  setActive(brandButtons, brand, 'brandFilter');
  applyFilters();
 }));
 if(searchInput){
  searchInput.addEventListener('input',()=>{searchTerm=searchInput.value.trim().toLocaleLowerCase('es');if(searchClear)searchClear.hidden=!searchInput.value;applyFilters();});
 }
 // Al pulsar el nombre de un producto, copiarlo al buscador y mostrar su coincidencia.
 document.querySelectorAll('.moto-product-title-search').forEach(button => {
  button.addEventListener('click', event => {
   event.stopPropagation();
   if (!searchInput) return;
   searchInput.value = button.dataset.productSearch || button.textContent.trim();
   searchTerm = searchInput.value.trim().toLocaleLowerCase('es');
   if (searchClear) searchClear.hidden = false;
   applyFilters();
   document.querySelector('#moto-buscador')?.scrollIntoView({behavior:'smooth',block:'center'});
   searchInput.focus({preventScroll:true});
  });
 });
 searchClear?.addEventListener('click',()=>{searchInput.value='';searchTerm='';searchClear.hidden=true;applyFilters();searchInput.focus();});
 document.querySelectorAll('[data-search-suggestion]').forEach(button=>button.addEventListener('click',()=>{
  if(!searchInput)return;searchInput.value=button.dataset.searchSuggestion;searchTerm=searchInput.value.trim().toLocaleLowerCase('es');if(searchClear)searchClear.hidden=false;applyFilters();searchInput.focus();
 }));
 const clearProductSearch = () => {
  if (!searchInput) return;
  searchInput.value = '';
  searchTerm = '';
  if (searchClear) searchClear.hidden = true;
  applyFilters();
 };
 const openModal = card => {
  const image = card.querySelector('.moto-product-image img');
  if (!image || !modal) return;
  lastFocused = card;
  modalImg.src = image.src;
  modalImg.alt = image.alt;
  const brandName = card.querySelector('.moto-tag')?.textContent.trim() || card.dataset.brand;
  modalBrand.textContent = `${brandName} · ${card.dataset.engineLabel || (card.dataset.engine === 'both' ? '4T / 2T' : card.dataset.engine.toUpperCase())}`;
  if (modalBrandDetail) modalBrandDetail.textContent = brandName;
  modalTitle.textContent = card.querySelector('h3')?.textContent.trim() || 'Producto RENACAR';
  modalDescription.textContent = card.querySelector('.moto-product-body p')?.textContent.trim() || '';
  if (modalDocuments) {
   const page = card.dataset.catalogPage;
   const links = modalDocuments.querySelector('#moto-document-links');
   const status = modalDocuments.querySelector('#moto-document-status');
   const detailLink = modalDocuments.querySelector('#moto-modal-full-detail');
   if (status) status.textContent = 'Consulta la ficha de producto con la información disponible y los documentos asociados a esta referencia.';
   if (detailLink) detailLink.href = card.dataset.detailUrl || '#';
   if (links) {
    links.replaceChildren();
    if (page) {
     const slug = card.dataset.catalogFile || (card.querySelector('h3')?.textContent.trim() || 'producto').toLocaleLowerCase('es')
      .normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
     const link = document.createElement('a');
     link.href = `documentos/catalogo/motocicletas/${slug}-catalogo-renacar.pdf`;
     link.target = '_blank'; link.rel = 'noopener';
     link.innerHTML = '<span>PDF</span><span><strong>Ver referencia en catálogo RENACAR</strong><small>Página ' + page + ' · Abrir PDF ↗</small></span>';
     links.append(link);
    } else {
     const note = document.createElement('p');
     note.className = 'moto-document-pending';
     note.textContent = 'No hay un PDF específico asociado a esta referencia en los archivos recibidos.';
     links.append(note);
    }
   }
  }
  if (modalEngine) modalEngine.textContent = card.dataset.engineLabel || (card.dataset.engine === 'both' ? '2T y 4T' : card.dataset.engine.toUpperCase());
  if (modalViscosity) modalViscosity.textContent = card.dataset.viscosity || 'Consultar referencia';
  modalContact.href = `mailto:ventas@renacar.com?subject=${encodeURIComponent('Consulta: ' + modalTitle.textContent)}`;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('moto-modal-open');
  modal.querySelector('.moto-modal-close')?.focus();
 };
 const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('moto-modal-open');
  lastFocused?.focus();
 };
 cards.forEach(card => {
  // Inclinación 3D muy sutil siguiendo el puntero; se reinicia al salir.
  card.addEventListener('pointermove', event => {
   if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
   const rect = card.getBoundingClientRect();
   const x = (event.clientX - rect.left) / rect.width;
   const y = (event.clientY - rect.top) / rect.height;
   card.style.setProperty('--moto-rotate-y', `${((x - .5) * 5).toFixed(2)}deg`);
   card.style.setProperty('--moto-rotate-x', `${((.5 - y) * 5).toFixed(2)}deg`);
  });
  card.addEventListener('pointerleave', () => {
   card.style.setProperty('--moto-rotate-x', '0deg');
   card.style.setProperty('--moto-rotate-y', '0deg');
  });
  card.addEventListener('click', event => {
   if (event.target.closest('a')) event.preventDefault();
   clearProductSearch();
   const detailUrl = card.dataset.detailUrl;
   if (detailUrl) {
    window.location.href = detailUrl;
    return;
   }
   cards.forEach(item => item.classList.remove('is-selected'));
   card.classList.add('is-selected');
   openModal(card);
  });
  card.addEventListener('keydown', event => {
   if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); card.click(); }
  });
 });
 modal?.querySelectorAll('[data-modal-close]').forEach(control => control.addEventListener('click', closeModal));
 document.addEventListener('keydown', event => {
  if (!modal?.classList.contains('is-open')) return;
  if (event.key === 'Escape') closeModal();
  if (event.key === 'Tab') {
   const focusable=[...modal.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>el.offsetParent!==null);
   if (!focusable.length) return;
   const first=focusable[0],last=focusable[focusable.length-1];
   if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus();}
   else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus();}
  }
 });
 applyFilters();
})();
