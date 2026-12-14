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
 document.querySelector('#total').textContent=found.size?found.size+' listing'+(found.size===1?'':'s')+' · '+categories+(categories===1?' category':' categories'):'No matches. Try “vet” or clear the search.'
}
field.oninput=update
form.onsubmit=e=>{e.preventDefault();update()}
form.onreset=()=>{field.value='';update();field.focus()}
})()
