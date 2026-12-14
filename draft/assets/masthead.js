document.addEventListener('DOMContentLoaded',()=>{
 const root=document.querySelector('.lln-header');if(!root)return;
 const toggle=root.querySelector('.lln-toggle'),nav=root.querySelector('.lln-main');
 if(!toggle||!nav)return;
 toggle.hidden=false;root.classList.add('lln-enhanced');
 toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('lln-open',open)});
 if(!nav.querySelector('.lln-business-nav-link')){
   const business=document.createElement('a');
   business.className='lln-business-nav-link';
   business.href='request-free-profiledraft.html';
   business.textContent='Claim or Add Your Business';
   nav.append(business);
 }
 toggle.textContent='☰';
 toggle.setAttribute('aria-label','Menu');
 const groups=[...root.querySelectorAll('.lln-drop')];
 groups.forEach(group=>group.addEventListener('toggle',()=>{if(group.open)groups.filter(other=>other!==group).forEach(other=>other.open=false)}));
 document.addEventListener('click',e=>groups.forEach(group=>{if(group.open&&!group.contains(e.target))group.open=false}));
 root.addEventListener('keydown',e=>{if(e.key==='Escape'){const open=groups.find(group=>group.open);if(open){open.open=false;open.querySelector('summary').focus()}else if(nav.classList.contains('lln-open')){nav.classList.remove('lln-open');toggle.setAttribute('aria-expanded','false');toggle.focus()}}});
 const page=location.pathname.split('/').pop().replace(/draft$/, 'draft.html')||'indexdraft.html';root.querySelectorAll('a').forEach(link=>{const url=new URL(link.href);if(url.origin===location.origin&&url.pathname.split('/').pop()===page&&!url.hash){link.setAttribute('aria-current','page');const group=link.closest('details');if(group)group.classList.add('lln-current')}});
});
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const form=$('.lln-search'),input=form.querySelector('input'),out=form.querySelector('.results')
const directory=$('main .find')
let group='All'
function filter(){
 const q=directory.querySelector('input').value.trim().toLowerCase()
 let n=0
 all('.card').forEach(c=>{c.hidden=!(group=='All'||c.dataset.type==group)||!c.dataset.key.includes(q);if(!c.hidden)n++})
 $('#count').textContent=n?n+' places':'No matches. Try All or clear your search.'
}
if(directory){
 directory.oninput=filter
 directory.onsubmit=e=>{e.preventDefault();filter();$('#count').focus()}
}
function search(){
 const q=input.value.trim().toLowerCase()
 out.replaceChildren()
 if(q)all('template')[0].content.querySelectorAll('a').forEach(a=>{if(a.dataset.key.includes(q))out.append(a.cloneNode(true))})
 if(q&&!out.children.length)out.innerHTML='<span>Try a business name, pets, events or art.</span>'
}
input.oninput=search
form.onsubmit=e=>{e.preventDefault();search();if(!input.value.trim())out.replaceChildren($('template').content.cloneNode(true));out.querySelector('a')?.focus()}
all('.filters button').forEach(b=>b.onclick=()=>{group=b.textContent;all('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));filter()})
document.addEventListener('keydown',e=>{if(e.key=='Escape'){out.replaceChildren();all('details').forEach(d=>d.open=false)}})
document.addEventListener('click',e=>{if(!form.contains(e.target))out.replaceChildren();if(!e.target.closest('details'))all('details').forEach(d=>d.open=false)})
all('.gallery button').forEach(b=>b.onclick=()=>{const d=$('dialog');d.querySelector('img').replaceWith(b.querySelector('img').cloneNode());d.showModal();d.querySelector('button').onclick=()=>d.close()})