(()=>{
  const clock = new Intl.DateTimeFormat('en-US', {
    timeZone:'America/Denver',year:'numeric',month:'2-digit',day:'2-digit',
    hourCycle:'h23',hour:'2-digit',minute:'2-digit'
  })
  function refresh(){
    const t=Object.fromEntries(clock.formatToParts(new Date()).map(p=>[p.type,p.value]))
    const today=[t.year,t.month,t.day].join('-'),now=t.hour+':'+t.minute
    const expired=({dataset:d})=>d.until<today || (d.until===today && !!d.end && d.end<=now)
    document.querySelectorAll('[data-until]').forEach(el=>{el.hidden=!!expired(el)})
    for(const card of document.querySelectorAll('.event-card')){
      const sessions=card.querySelector('.ll-event-sessions')
      if(!sessions)continue
      const rows=[...sessions.querySelectorAll('p[data-until]')].filter(p=>!p.hidden)
      card.hidden=!rows.length
      if(!rows.length)continue
      const first=rows[0].dataset.until,last=rows[rows.length-1].dataset.until
      const month=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Number(first.slice(5,7))-1]
      const range=month+' '+Number(first.slice(-2))+(first===last?'':'–'+Number(last.slice(-2)))
      const dates=range+', '+first.slice(0,4)+(first===last?'':' • selected dates')
      const titles=[...new Set(rows.map(p=>p.dataset.title || p.textContent.split(' • ').pop()))]
      for(const [el,txt] of [[sessions.querySelector('summary'),'View dates ('+rows.length+')'],[card.querySelector('.ll-event-date'),dates],[card.querySelector('.ll-event-summary'),titles.slice(0,2).join(' · ')]])
        if(el && el.textContent!==txt)el.textContent=txt
    }
    let shown=0
    const hosts=new Set()
    for(const row of document.querySelectorAll('#events a.event[data-until]')){
      const host=row.querySelector('span').textContent
      row.hidden=!!expired(row)||shown>=3||hosts.has(host)
      if(!row.hidden){shown++;hosts.add(host)}
    }
    const empty=document.getElementById('week-empty')
    if(empty)empty.hidden=shown>0
  }
  refresh()
  setInterval(refresh,30000)
  window.addEventListener('pageshow',refresh)
})()
