(()=>{
 const small=matchMedia('(max-width:1050px)')
 const groups=[...document.querySelectorAll('.foot-links details')]
 function size(){for(const g of groups){g.open=!small.matches;g.querySelector('summary').tabIndex=small.matches?0:-1}}
 size();small.addEventListener('change',size)
 for(const g of groups){
 g.querySelector('summary').onclick=e=>{if(!small.matches)e.preventDefault()}
 g.ontoggle=()=>{if(small.matches&&g.open)for(const other of groups)if(g!==other)other.open=false}
 }
})()

;(()=>{
 const shop=document.querySelector('.foot-links a[href="https://lovinglongmont.printify.me/"]')
 if(shop){const note=document.createElement('small');note.textContent='Take Longmont with you ↗';shop.classList.add('ll-shop-note');shop.append(note)}
 const feature=document.querySelector('#ll-shop:not(.ll-mini)')
 if(feature && ['11','12'].includes(new Intl.DateTimeFormat('en-US',{month:'2-digit',timeZone:'America/Denver'}).format(new Date()))){
 feature.querySelector('.ey').textContent='LL Shop · Holiday gift idea'
 feature.querySelector('h2').textContent='Give a little Longmont'
 }
})()
