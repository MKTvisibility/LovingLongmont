
/* Identify business and author photos without labeling generic category art. */
(()=>{for(const a of document.querySelectorAll('.dc-picture,.category-photo,.dc-tile')){if(a.tagName!=='A')continue;const img=a.querySelector('img');if(!img||img.closest('.directory-image-frame'))continue;let label=a.dataset.clientName;const alt=a.getAttribute('aria-label')||'';if(!label&&a.matches('.dc-picture,.category-photo'))label=a.title||alt.replace(/^View\s+/i,'').replace(/\s+profile$/i,'')||img.alt;if(!label&&a.matches('.dc-tile')){const path=img.getAttribute('src')||'';label=({'77.webp':'Ollin Farms','102.webp':'The Flower Bin','50.webp':'Longmont Bicycle Company'})[path.split('/').pop()]}if(!label)continue;const wrap=document.createElement('span');wrap.className='directory-image-frame';img.before(wrap);wrap.append(img);const badge=document.createElement('span');badge.className='directory-image-label';badge.textContent=label;wrap.append(badge);const hide=()=>{badge.hidden=true};img.addEventListener('error',hide,{once:true});if(img.complete&&!img.naturalWidth)hide();}})();
(()=>{
const form=document.querySelector('#petsearch'),field=form.querySelector('input')
function update(){
 const words=field.value.trim().toLowerCase().replace(/[’']/g,'').split(/\s+/)
 const found=new Set()
 let categories=0
 for(const group of document.querySelectorAll('.pet-group')){
  let visible=false
  for(const item of group.querySelectorAll('li')){
   const terms=item.dataset.terms.replace(/[’']/g,'')
   item.hidden=!words.every(w=>terms.includes(w))
   if(!item.hidden){visible=true;found.add(item.dataset.id)}
  }
  group.hidden=!visible
  if(visible)categories++
 }
 document.querySelector('#total').textContent=found.size?found.size+' listing'+(found.size===1?'':'s')+' · '+categories+(categories===1?' category':' categories'):'No matches. Try another keyword or clear the search.'
}
if(document.querySelector("#listings")){const tiles=document.querySelector(".pet-grid");form.addEventListener("input",()=>tiles.hidden=!!field.value.trim());form.addEventListener("reset",()=>tiles.hidden=false)}
field.oninput=update
form.onsubmit=e=>{e.preventDefault();update()}
form.onreset=()=>{field.value='';update();field.focus()}
})()
