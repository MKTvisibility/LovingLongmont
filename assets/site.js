const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
$('.menu').onclick=e=>e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'))
const form=$('.find'),input=$('input'),out=$('.results')
let group='All'
function filter(){
 const q=input.value.trim().toLowerCase()
 if($('.filters')){
 let n=0
 all('.card').forEach(c=>{c.hidden=!(group=='All'||c.dataset.type==group)||!c.dataset.key.includes(q);if(!c.hidden)n++})
 $('#count').textContent=n?n+' places':'No matches. Try All or clear your search.'
 }else{
 out.replaceChildren()
 if(q)all('template')[0].content.querySelectorAll('a').forEach(a=>{if(a.dataset.key.includes(q))out.append(a.cloneNode(true))})
 if(q&&!out.children.length)out.innerHTML='<span>Try pottery, yarn, events or art.</span>'
 }}
input.oninput=filter
form.onsubmit=e=>{e.preventDefault();filter();if(!input.value.trim()&&!$('.filters'))out.replaceChildren(all('template')[0].content.cloneNode(true));if(out.firstElementChild)out.firstElementChild.focus();else if($('#count'))$('#count').focus();else input.focus()}
all('.filters button').forEach(b=>b.onclick=()=>{group=b.textContent;all('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));filter()})
document.addEventListener('keydown',e=>{if(e.key=='Escape'){out.replaceChildren();all('details').forEach(d=>d.open=false)}})
document.addEventListener('click',e=>{if(!form.contains(e.target))out.replaceChildren();if(!e.target.closest('details'))all('details').forEach(d=>d.open=false)})
all('.gallery button').forEach(b=>b.onclick=()=>{const d=$('dialog');d.querySelector('img').replaceWith(b.querySelector('img').cloneNode());d.showModal();d.querySelector('button').onclick=()=>d.close()})
