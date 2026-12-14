(()=>{
const f=document.querySelector('#business'),review=document.querySelector('#review'),summary=review.querySelector('pre')
const files=[...f.querySelectorAll('[type=file]')]
for(const el of files)el.onchange=()=>{
 const im=el.parentElement.querySelector('img'),file=el.files[0]
 if(im.src)URL.revokeObjectURL(im.src)
 im.hidden=true;el.setCustomValidity('')
 if(!file)return
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10000000){el.setCustomValidity('Choose a JPG, PNG or WebP up to 10 MB.');el.reportValidity();return}
 im.onerror=()=>{im.hidden=true;el.setCustomValidity('Choose a readable image.');el.reportValidity()}
 im.src=URL.createObjectURL(file);im.hidden=false
}
f.oninput=()=>review.hidden=true
f.onsubmit=e=>{
 e.preventDefault()
 const fields=[...new FormData(f)].filter(([k,v])=>typeof v==='string'&&v.trim()).map(([k,v])=>k+' — '+v.trim())
 fields.push('MKT Visibility email requested — '+(f.elements.outreach.checked?'Yes, I consent to sharing my name, business name and private email for marketing follow-up.':'No'))
 const media=files.flatMap(el=>[...el.files].map(file=>el.name+' — '+file.name))
 const body=fields.concat(media).join('\n\n')
 summary.textContent=body;review.hidden=false
 const mail=review.querySelector('a')
 mail.href='mailto:hello.lovinglongmont@gmail.com?subject='+encodeURIComponent('Loving Longmont | '+f.elements.Business.value)+'&body='+encodeURIComponent(body)
 review.querySelector('p').textContent=media.length?'Attach the selected images in your email app before sending. Your email app cannot attach them automatically.':'Check the details above before sending from your email app.'
 review.focus();review.scrollIntoView({block:'start'})
}
})()
