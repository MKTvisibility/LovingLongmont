/* Shared community-network navigation. Keep this module identical across the four sites. */
(() => {
  if(window.__mktNetworkNavigationLoaded) return;
  window.__mktNetworkNavigationLoaded = true;
  const script = document.currentScript;
  if(!script?.src) return;
  const assetURL = new URL('network-navigation.css?v=20261225-communities',script.src);
  if(!document.querySelector('link[data-mkt-network-css]')){
    const link = document.createElement('link');
    link.rel='stylesheet'; link.href=assetURL.href; link.dataset.mktNetworkCss='true'; document.head.append(link);
  }
  const sites=[
    {id:'colorado',label:'Loving Colorado · statewide hub',url:'https://lovingcolorado.org/'},
    {id:'longmont',label:'Loving Longmont',url:'https://lovinglongmont.com/'},
    {id:'denver',label:'Loving Denver',url:'https://mktvisibility.github.io/LovingDenver/'},
    {id:'estes',label:'Loving Estes Park',url:'https://mktvisibility.github.io/LovingEstesPark/'}
  ];
  function addLink(parent,label,url,offsite,current){
    const a=document.createElement('a');a.href=url;a.textContent=label;
    if(offsite){a.target='_blank';a.rel='noopener noreferrer'}
    if(current)a.setAttribute('aria-current','true');
    parent.append(a);return a;
  }
  function init(){
    if(/\/(?:archive|archives|design-draft|backup)(?:\/|$)/i.test(location.pathname))return;
    const header=document.querySelector('header.lln-header');
    if(!header)return;
    const text=header.querySelector('.lln-wordmark,.wordmark')?.textContent?.toLowerCase()||'';
    const current=text.includes('loving longmont')?'longmont':text.includes('loving estes park')?'estes':text.includes('loving denver')?'denver':text.includes('mkt colorado')?'colorado':null;
    if(!current)return;
    const root=new URL('../',script.src).href;
    let bar=header.querySelector('.mkt-network-bar');
    if(!bar){
      bar=document.createElement('div');bar.className='mkt-network-bar';bar.setAttribute('role','navigation');bar.setAttribute('aria-label','Colorado community network');
      const inner=document.createElement('div');inner.className='mkt-network-inner';bar.append(inner);
      const brand=addLink(inner,'MKT Visibility','https://mktvisibility.com/',true,false);brand.className='mkt-network-brand';
      const links=document.createElement('div');links.className='mkt-network-links';inner.append(links);
      addLink(links,'Explore Colorado',current==='colorado'?new URL('towns.html',root).href:'https://lovingcolorado.org/',current!=='colorado',false);
      const picker=document.createElement('details');picker.className='mkt-network-picker';
      const summary=document.createElement('summary');summary.textContent='Switch Town ▾';picker.append(summary);
      const panel=document.createElement('div');panel.className='mkt-network-menu';picker.append(panel);links.append(picker);
      sites.forEach(site=>addLink(panel,site.label,site.id===current?root:site.url,site.id!==current,site.id===current));
      header.prepend(bar);
    }
    // Upgrade older pre-rendered statewide links without altering intentional portfolio links.
    bar.querySelectorAll('a[href]').forEach(a => {
      const label=a.textContent.trim();
      if(label==='Explore Colorado'||/^(?:MKT|Loving) Colorado · statewide hub$/.test(label)){
        if(current!=='colorado'||label!=='Explore Colorado'){
          if(current==='colorado'&&label!=='Explore Colorado'){a.href=root}
          else {a.href='https://lovingcolorado.org/';a.target='_blank';a.rel='noopener noreferrer'}
        }
        if(label==='MKT Colorado · statewide hub')a.textContent='Loving Colorado · statewide hub';
      }
    });
    const picker=bar.querySelector('details');
    if(picker){
      document.addEventListener('click',e=>{if(picker.open&&!picker.contains(e.target))picker.open=false});
      document.addEventListener('keydown',e=>{if(e.key==='Escape'&&picker.open){picker.open=false;picker.querySelector('summary').focus()}});
    }
    if(current==='longmont'){
      const partners=document.querySelector('.ll-bottom .partners.partners-text');
      if(partners&&!partners.querySelector('a[href*="mtn.customs.co"]')){
        const partner=document.createElement('a');partner.className='mkt-network-mtn';partner.href='https://www.facebook.com/mtn.customs.co';partner.target='_blank';partner.rel='noopener noreferrer';partner.innerHTML='<span class="partner-name">MTN Customs</span><span class="partner-description">Auto Detailing &amp; Customization</span>';partners.append(partner);
      }
      const banner=document.querySelector('.ll-live-banner'),img=banner?.querySelector('img');
      if(banner&&img){
        const copy=document.createElement('div');copy.className='mkt-mast-copy';
        copy.innerHTML='<a class="mkt-mast-brand" href="https://mktvisibility.com/" target="_blank" rel="noopener noreferrer" aria-label="MKT Visibility (opens in a new tab)">MKT<span>Visibility</span></a><div class="mkt-mast-tagline"><span>Discover the People</span><span>Behind the Places</span></div>';
        const visual=document.createElement('div');visual.className='mkt-mast-visual';img.sizes='(max-width:800px) 100vw, 61vw';visual.append(img);
        banner.className='mkt-network-community-mast';banner.setAttribute('aria-label','Discover the people behind the places — Longmont community parade');banner.replaceChildren(copy,visual);
      }
    }
    if(current==='colorado'){
      const banner=document.querySelector('.mkt-makers-header');
      const photos=banner?.querySelector('svg.mkt-makers-photos');
      if(banner&&photos){
        const copy=document.createElement('div');copy.className='mkt-mast-copy';
        copy.innerHTML='<a class="mkt-mast-brand" href="index.html" aria-label="Colorado Communities"></a><div class="mkt-mast-tagline"><span>Discover the People</span><span>Behind the Places</span></div>';
        const visual=document.createElement('div');visual.className='mkt-mast-visual';
        const strip=photos.cloneNode(true);strip.removeAttribute('class');strip.setAttribute('preserveAspectRatio','xMidYMid slice');visual.append(strip);
        banner.className='mkt-network-community-mast';banner.removeAttribute('role');banner.setAttribute('aria-label','Colorado Communities — Discover the People Behind the Places');banner.replaceChildren(copy,visual);
      }
    }
    // Use the approved Colorado Communities wordmark on each network masthead.
    document.querySelectorAll('.mkt-mast-brand,.community-mast-brand').forEach(brand=>{
      brand.classList.add('colorado-communities-brand');
      brand.href=current==='colorado'?root:'https://lovingcolorado.org/';
      if(current==='colorado'){brand.removeAttribute('target');brand.removeAttribute('rel')}
      else{brand.target='_blank';brand.rel='noopener noreferrer'}
      brand.setAttribute('aria-label',current==='colorado'?'Colorado Communities — MKT Colorado home':'Colorado Communities — Visit Loving Colorado (opens in a new tab)');
      const logo=document.createElement('img');logo.src=new URL('colorado-communities-logo.webp',script.src).href;logo.alt='Colorado Communities';logo.width=820;logo.height=344;brand.replaceChildren(logo);
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
