document.addEventListener('DOMContentLoaded',()=>{
 const input=document.querySelector('#category-search');
 const clear=document.querySelector('#category-search-clear');
 const grid=document.querySelector('#category-grid');
 const count=document.querySelector('#category-result-count');
 if(!input||!grid)return;
 const cards=[...grid.querySelectorAll('.catalog-card')];
 const selected={type:'all',secondary:'all'};
 const update=()=>{
  const q=input.value.trim().toLocaleLowerCase('es');
  let visible=0;
  cards.forEach(card=>{
   const text=card.textContent.toLocaleLowerCase('es');
   const matchesSearch=!q||text.includes(q);
   const matchesType=selected.type==='all'||card.dataset.filterType===selected.type;
   const matchesSecondary=selected.secondary==='all'||card.dataset.filterSecondary===selected.secondary;
   const show=matchesSearch&&matchesType&&matchesSecondary;
   card.hidden=!show;
   if(show)visible++;
  });
  if(count)count.textContent=`${visible} ${visible===1?'producto':'productos'}`;
  if(clear)clear.hidden=!q;
  const empty=document.querySelector('#category-empty-state');
  if(empty)empty.hidden=visible!==0;
 };
 input.addEventListener('input',update);
 clear?.addEventListener('click',()=>{input.value='';update();input.focus();});
 document.querySelectorAll('.finder-chip').forEach(button=>{
  button.addEventListener('click',()=>{
   const group=button.dataset.filterGroup;
   selected[group]=button.dataset.filterValue;
   document.querySelectorAll(`.finder-chip[data-filter-group="${group}"]`).forEach(item=>{
    const active=item===button;
    item.classList.toggle('is-active',active);
    item.setAttribute('aria-pressed',String(active));
   });
   update();
  });
 });
 update();
});