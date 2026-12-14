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
