
/* Loving Colorado / Loving Longmont: four illustrative industry photographs. */
;(function lcThemedMasthead(){
  'use strict';
  const source=document.currentScript?.src;
  if(!source)return;
  const themes={
    authors:['creative',0],arts:['creative',1],food:['creative',2],shopping:['creative',3],
    professional:['services',0],trades:['services',1],wellness:['services',2],farm:['services',3],
    outdoors:['community',0],events:['community',1],history:['community',2],community:['community',3],
    pets:['specialty',0],auto:['specialty',1],education:['specialty',2],photography:['specialty',3]
  };
  const css=`
  .mkt-network-community-mast.lc-theme-mast{display:grid;grid-template-columns:minmax(350px,39%) minmax(0,1fr);grid-template-rows:minmax(0,1fr);height:clamp(118px,11.5vw,180px);align-items:stretch;background:#062b40;color:#fff;overflow:hidden;border:0;border-bottom:1px solid #d8e4e4;margin:0;padding:0;box-shadow:0 8px 15px #062f521b;position:relative;z-index:1;width:100%;max-width:none;box-sizing:border-box}
  .lc-theme-mast .mkt-mast-copy{min-width:0;min-height:0;display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.55fr);gap:clamp(12px,1.4vw,23px);padding:clamp(12px,1.5vw,25px);align-items:center}
  .lc-theme-mast .mkt-mast-brand{display:flex;align-items:center;justify-content:center;min-width:0;color:#fff;text-decoration:none;border-right:2px solid #e5b74d;padding:6px clamp(9px,1.15vw,18px) 6px 0;line-height:1}
  .lc-theme-mast .mkt-mast-brand img{display:block;width:100%;height:auto;max-width:205px;object-fit:contain;aspect-ratio:820/344;mix-blend-mode:lighten;border-radius:0;margin:0}
  .lc-theme-mast .mkt-mast-tagline{font:700 clamp(19px,2vw,32px)/1.13 Georgia,serif;letter-spacing:-.015em;color:#fff}
  .lc-theme-mast .mkt-mast-tagline span{display:block}
  .lc-theme-mast .mkt-mast-visual{height:100%;min-width:0;min-height:0;position:relative;overflow:hidden;background:#fff;--slant:clamp(14px,2.4vw,36px);--seam:4px}
  .lc-theme-mast .lc-theme-pane{position:absolute;top:0;bottom:0;overflow:hidden;left:var(--left);width:var(--width);clip-path:polygon(var(--slant) 0,100% 0,calc(100% - var(--slant)) 100%,0 100%)}
  .lc-theme-mast .lc-theme-pane:first-child{clip-path:polygon(0 0,100% 0,calc(100% - var(--slant)) 100%,0 100%)}
  .lc-theme-mast .lc-theme-pane:last-child{clip-path:polygon(var(--slant) 0,100% 0,100% 100%,0 100%)}
  .lc-theme-mast .lc-theme-pane svg{display:block;width:100%;height:100%;margin:0;max-width:none;aspect-ratio:auto;overflow:hidden}
  @media(max-width:800px){
    .mkt-network-community-mast.lc-theme-mast{height:auto;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto}
    .lc-theme-mast .mkt-mast-copy{padding:13px 18px;min-height:92px;gap:15px}
    .lc-theme-mast .mkt-mast-tagline{font-size:clamp(19px,4.2vw,28px)}
    .lc-theme-mast .mkt-mast-visual{height:auto;aspect-ratio:4.88;--slant:clamp(9px,2.4vw,19px);--seam:3px}
  }`;
  const clean=s=>(s||'').toLowerCase().replace(/[-_]/g,' ');
  function pick(s){
    // The most specific profession wins over a broad directory label.
    if(/\bauthors?\b|\bnovelist\b|publishing|writer|science fiction|fantasy author|book writing|poetry/.test(s))return 'authors';
    if(/photograph|portrait studio|portraits|videograph|film production|video production|camera studio/.test(s))return 'photography';
    if(/\bpets?\b|animal hospital|veterinar|dog groom|dog walk|kennel|pet care|animal rescue|animal shelter|wildlife rehab/.test(s))return 'pets';
    if(/automotive|auto repair|car repair|vehicle|mechanic|tire shop|auto detail|car detailing|collision repair|body shop/.test(s))return 'auto';
    if(/plumb|electrician|electrical contractor|roof|locksmith|carpenter|construction|handyman|hvac|heating|remodel|home repair|painting contractor|home improvement|home garden|landscap|house cleaning/.test(s))return 'trades';
    if(/yoga|pilates|wellness|fitness|gym|massage|spa|salon|barber|skincare|beauty|dental|dentist|medical|health|therapy|chiropract|tattoo/.test(s))return 'wellness';
    if(/\bfarm\b|farming|ranch|orchard|grower|agricultur|produce farm|farmers market|nursery|florist|flower farm|local essentials/.test(s))return 'farm';
    if(/coffee|cafe|café|barista|bakery|baker|restaurant|bistro|catering|food|brewery|brewpub|distill|winery|chocolat|\bdeli\b|ice cream|\bchef\b|pizza|tavern|\bdin(er|ing)\b|\bbar\b/.test(s))return 'food';
    if(/arts? (?:and |& )?culture|art studio|arts? and crafts|art gallery|artisan|artists?|makers?|pottery|ceramic|stained glass|glass art|jewelry|crafts?|handmade|tailor|alterations|sewing|embroidery|woodwork|sculpt|painting|creative studio|textiles|weaving|yarn/.test(s))return 'arts';
    if(/schools?|education|learning|tutor|classes|lessons|childcare|daycare|music instruction|training|preschool/.test(s))return 'education';
    if(/history|historic|heritage|museum|railroad depot|archives/.test(s))return 'history';
    if(/events?|festival|concert|music venue|theat[er]+|cinema|performing arts|entertainment|fairground|wedding|live music|arcade/.test(s))return 'events';
    if(/outdoor|recreation|hiking|ski|snowboard|bike|bicycle|cycling|campground|camping|travel|adventure|nature|park\b|kayak|rafting|fishing|hotel|lodging|\binn\b|resort/.test(s))return 'outdoors';
    if(/retail|shopping|shop\b|boutique|bookstore|bookshop|antiques?|vintage|gift|apparel|clothing|records|comic|specialty store|furniture|marketplace/.test(s))return 'shopping';
    if(/professional|account|financial|insurance|legal|attorney|marketing|consult|staffing|realtor|real estate|architect|engineering|tax service|bookkeep|business service|software|technology|employment|web design/.test(s))return 'professional';
    if(/community|nonprofit|non profit|volunteer|charity|church|library|public service|resources|food rescue|food bank/.test(s))return 'community';
    return null;
  }
  function routeTheme(slug){
    const rules=[
      ['authors',/(?:^| )(?:for authors|authors|books)$/],
      ['pets',/(?:^| )(?:animals|animals pets|pets)$/],
      ['arts',/(?:^| )(?:makers|arts crafts makers|arts culture)$/],
      ['community',/(?:^| )(?:community|community resources|about|contact|get involved|become a contributor)$/],
      ['education',/(?:^| )(?:education|classes learning|education learning)$/],
      ['events',/(?:^| )(?:events|entertainment|entertainment recreation|things to do)$/],
      ['farm',/(?:^| )(?:farms local essentials|farms)$/],
      ['food',/(?:^| )(?:food drink|food and drink)$/],
      ['wellness',/(?:^| )(?:health wellness|sports fitness equipment|sports fitness)$/],
      ['trades',/(?:^| )(?:home garden gifts|home garden)$/],
      ['professional',/(?:^| )(?:professional services|professional business services|claim your business|careers|jobs)$/],
      ['shopping',/(?:^| )(?:shopping specialty stores|shopping|shop)$/],
      ['outdoors',/(?:^| )(?:outdoor recreation adventure|travel outdoors|regions|mountain towns|front range|eastern plains|western slope|southern colorado)$/],
      ['history',/(?:^| )history$/],
      ['photography',/(?:^| )photography$/],
      ['community',/(?:^| )(?:directory|businesses|towns|site map|search|spotlight|blog)$/]
    ];
    return rules.find(x=>x[1].test(slug))?.[0]||null;
  }
  function init(){
    if(window.__lcThemedMastheadApplied)return;
    // Static audited mastheads are authoritative; never replace them with a cached or inferred banner.
    if(document.querySelector('.lc-theme-mast[data-theme]')?.querySelectorAll('.lc-theme-pane').length===4){window.__lcThemedMastheadApplied=true;return;}
    if(/\/(?:archive|archives|design-draft|backup)(?:\/|$)/i.test(location.pathname))return;
    const header=document.querySelector('header.lln-header,.lln-header');
    if(!header)return;
    const word=header.querySelector('.lln-wordmark,.wordmark')?.textContent||'';
    if(!/loving (?:colorado|longmont|denver|estes park)|loving /i.test(word)&&!header.dataset.communityTown)return;
    const main=document.querySelector('main');
    const page=location.pathname.split('/').filter(Boolean).pop()||'index.html';
    const slug=clean(page.replace(/\.html$/i,''));
    // The existing statewide homepage is already the exact four-photo reference.
    if(!header.dataset.communityTown&&/^loving colorado\s*[★♥]?\s*$/i.test(word.trim())&&slug==='index')return;
    window.__lcThemedMastheadApplied=true;
    const isProfile=main?.matches('[data-ll-profile],.profile,.author-page,.community-new-profile')||/^profile /.test(slug)||!!main?.querySelector('.identity,.tsw-intro,.author-intro');
    const isHome=main?.matches('.te-home')||slug==='index'||(header.dataset.communityTown&&slug===clean(header.dataset.communityTown));
    const label=main?.querySelector('.tsw-tag,.identity .ey,.tag,.profile-kicker,.eyebrow,.ey');
    const title=main?.querySelector('h1')?.textContent||document.title;
    const desc=document.querySelector('meta[name="description"]')?.content||'';
    const crumb=main?.querySelector('.crumb,.tsw-breadcrumb,.co-crumb')?.textContent||'';
    const summary=main?.querySelector('.profile-summary,.summary,.intro p')?.textContent||'';
    const specific=clean([title,label?.textContent,desc,summary].join(' ')).replace(/\bestes park\b|\bcolorado springs\b|\bwoodland park\b|\bwinter park\b|\bmountain village\b/g,'');
    const theme=isHome?'community':isProfile?(pick(specific)||pick(clean(crumb))||'professional'):(routeTheme(slug)||pick(clean(title))||'community');
    const [atlas,row]=themes[theme];
    const imageURL=new URL('headers/lc-theme-'+atlas+'.webp',source).href;
    const logoURL=new URL('loving-colorado-logo.webp',source).href;
    const el=(tag,cls)=>{const node=document.createElement(tag);if(cls)node.className=cls;return node};
    let mast=header.nextElementSibling;
    if(!mast?.matches('.mkt-network-community-mast,.community-mast,.ll-live-banner,.mkt-makers-header'))mast=document.querySelector('.mkt-network-community-mast,.community-mast,.ll-live-banner,.mkt-makers-header');
    if(!mast){mast=el('section');header.after(mast)}
    mast.className='mkt-network-community-mast lc-theme-mast';
    mast.dataset.theme=theme;
    mast.setAttribute('aria-label','Loving Colorado — Discover the People Behind the Places');
    const copy=el('div','mkt-mast-copy'),brand=el('a','mkt-mast-brand colorado-communities-brand');
    brand.href='https://lovingcolorado.org/';brand.setAttribute('aria-label','LovingColorado.org home');
    const logo=el('img');logo.src=logoURL;logo.alt='LovingColorado.org';logo.width=820;logo.height=344;brand.append(logo);
    const tagline=el('div','mkt-mast-tagline');tagline.innerHTML='<span>Discover the People</span><span>Behind the Places</span>';copy.append(brand,tagline);
    const visual=el('div','mkt-mast-visual');visual.setAttribute('aria-hidden','true');
    // Each SVG viewport isolates exactly one photographic tile from the optimized
    // stock-photo contact sheet. No business-specific images enter the masthead.
    const ns='http://www.w3.org/2000/svg';
    const dims=ATLAS_DIMENSIONS[atlas];
    const tw=dims[0]/4,th=dims[1]/4;
    for(let i=0;i<4;i++){
      const pane=el('div','lc-theme-pane');
      pane.style.setProperty('--left',i===0?'0px':'calc('+i*25+'% - var(--slant) + var(--seam))');
      pane.style.setProperty('--width',i===0?'25%':'calc(25% + var(--slant) - var(--seam))');
      const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox',[i*tw+2,row*th+2,tw-4,th-4].join(' '));svg.setAttribute('preserveAspectRatio','xMidYMid slice');svg.setAttribute('focusable','false');
      const image=document.createElementNS(ns,'image');image.setAttribute('href',imageURL);image.setAttribute('width',dims[0]);image.setAttribute('height',dims[1]);svg.append(image);pane.append(svg);visual.append(pane);
    }
    mast.replaceChildren(copy,visual);
    // Remove only obsolete masthead-specific source notes, not profile photo credits.
    document.querySelectorAll('footer p').forEach(p=>{if(/^Masthead(?: photograph| portrait and book artwork)?:/i.test(p.textContent.trim()))p.remove()});
    if(!document.getElementById('lc-theme-mast-style')){const style=el('style');style.id='lc-theme-mast-style';style.textContent=css;document.head.append(style)}
  }
  const ATLAS_DIMENSIONS={"creative":[1448,1086],"services":[1448,1086],"community":[1448,1086],"specialty":[1448,1086]};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


// Standard business profile layout — 5280 Staffing Solutions (2026-12-28).
(function networkBusinessProfileLayout(){
  'use strict';
  function init(){
    const main=document.querySelector('main[data-ll-profile],main.co.profile,main.wrap.profile');
    if(!main||main.dataset.profileLayout==='5280'||main.matches('[data-custom-profile]')||main.querySelector('.motp-flow,.custom-profile,.branded-profile,.author-book,.book-mockup'))return;
    const direct=(node,selector)=>node&&Array.from(node.children).find(el=>el.matches(selector));
    const make=(cls)=>{const el=document.createElement('div');el.className=cls;return el;};
    const isLogo=(el)=>{const im=el.matches('img')?el:el.querySelector('img');return !!im&&(im.matches('.logo,.tsw-logo,.community-logo')||/\blogo\b/i.test(im.alt)||/[-_]logo\./i.test(im.getAttribute('src')||''));};
    function logoTo(el,target){
      if(!el)return;
      const next=el.nextElementSibling;
      el.classList.add('network-profile-logo');target.prepend(el);
      if(next&&next.matches('.credit,.image-credit')&&/^\s*logo\b/i.test(next.textContent)){el.after(next);next.classList.add('network-logo-credit');}
    }
    function photoTo(el,target){
      if(!el)return;
      const next=el.nextElementSibling;
      el.classList.add('network-profile-photo');target.append(el);
      if(next&&next.matches('.credit,.image-credit')&&/^\s*(photo|image)\b/i.test(next.textContent))target.append(next);
      const img=el.matches('img')?el:el.querySelector('img');
      if(img){
        const hide=()=>{el.hidden=true;};
        img.addEventListener('error',hide,{once:true});
        if(img.complete&&!img.naturalWidth&&img.getAttribute('src'))hide();
      }
    }
    const removeJump=(intro,story)=>{if(story&&intro)intro.querySelectorAll('a[href="#story"]').forEach(a=>{if(/^\s*read (their |the )?story/i.test(a.textContent))a.remove();});};
    const frame=make('network-profile-v2'),left=make('network-profile-copy'),right=make('network-profile-rail');
    frame.append(left,right);
    if(main.hasAttribute('data-ll-profile')){
      const old=direct(main,'.business-profile'),identity=direct(main,'.identity'),intro=direct(main,'.intro');
      if(!old||!identity||old.classList.contains('profile-story-first'))return;
      const details=direct(old,'.profile-details'),story=direct(old,'.story');
      if(!details||!identity.querySelector('h1'))return;
      // Keep the original wrapper, related cards, galleries, events, and dialog handlers.
      old.classList.add('network-profile-v2');
      left.classList.add('profile-content');details.classList.add('network-profile-rail');
      old.prepend(left);left.append(identity);
      if(intro)left.append(intro);
      if(story)story.classList.add('network-profile-full-story');
      removeJump(intro,story);
      Array.from(old.children).filter(el=>el!==left&&el!==details&&el!==story).forEach(el=>{
        if(el.matches('figure')&&isLogo(el)){
          if(!identity.querySelector('img'))logoTo(el,identity);
          else left.append(el);
        }else if(el.matches('figure')){el.classList.add('network-profile-photo');details.prepend(el);}
        else left.append(el);
      });
      if(story)old.append(story);
    }else if(main.matches('.co.profile')){
      const intro=direct(main,'.tsw-intro'),copy=intro&&direct(intro,'.profile-copy'),details=direct(main,'.tsw-details');
      if(!intro||!copy||!copy.querySelector('h1')||!details||intro.querySelector('video,iframe'))return;
      const stories=Array.from(main.children).filter(el=>el.matches('.tsw-story'));
      intro.before(frame);left.append(intro);
      const introMedia=Array.from(intro.children).filter(el=>el!==copy&&el.matches('img,figure,.profile-media'));
      const detailMedia=Array.from(details.children).filter(el=>el.matches('.profile-feature,.profile-media'));
      const logos=[...introMedia,...detailMedia,...details.querySelectorAll('img.community-logo,img.tsw-logo,img.logo')].filter(isLogo);
      // A real logo belongs above the title, never as a substitute for a photograph.
      if(logos.length)logoTo(logos[0],copy);
      [...introMedia,...detailMedia].filter(el=>el!==logos[0]).forEach(el=>{if(isLogo(el)){logoTo(el,copy);}else photoTo(el,right);});
      // A story-only hero photograph is moved to the rail only when it is clearly a standalone figure.
      if(!right.querySelector('.network-profile-photo')){
        const fig=stories.flatMap(story=>Array.from(story.children)).find(el=>el.matches('figure')&&el.querySelector('img')&&!isLogo(el));
        if(fig)photoTo(fig,right);
      }
      stories.forEach(story=>story.classList.add('network-profile-full-story'));
      if(stories.length)frame.after(...stories);
      removeJump(copy,stories[0]);
      right.append(details);details.classList.add('network-profile-contact');
      const actions=direct(copy,'.tsw-actions');
      if(actions)details.append(actions);
    }else{
      const top=direct(main,'.profile-top'),story=direct(main,'article.article');
      const info=top&&direct(top,'aside.info'),copy=top&&Array.from(top.children).find(el=>el!==info&&el.querySelector('h1'));
      if(!top||!info||!copy||top.querySelector('video,iframe'))return;
      top.before(frame);left.append(top);top.classList.add('network-profile-top');
      const logo=Array.from(info.children).find(el=>el.matches('img,figure')&&isLogo(el));
      if(logo)logoTo(logo,copy);
      Array.from(copy.children).filter(el=>el!==logo&&el.matches('.profile-image,figure')).forEach(el=>{if(isLogo(el))logoTo(el,copy);else photoTo(el,right);});
      if(story){story.classList.add('network-profile-full-story');frame.after(story);}
      removeJump(copy,story);
      right.append(info);info.classList.add('network-profile-contact');
      const visit=direct(info,'a.button');if(visit)info.append(visit);
    }
    // Keep the first prose section immediately beneath the introduction, beside the rail.
    // Later sections, full-width media and galleries keep their original position.
    if(main.hasAttribute('data-ll-profile')||main.matches('.wrap.profile')){
      const container=main.querySelector('.network-profile-v2');
      const first=container&&Array.from(container.children).find(el=>el.classList.contains('network-profile-full-story'))||
        Array.from(main.children).find(el=>el.classList.contains('network-profile-full-story'));
      if(first&&first.firstElementChild?.matches('h2,h3')){
        const elements=Array.from(first.children);
        let count=1, paragraphs=0;
        while(count<elements.length){
          const el=elements[count];
          if(!el.matches('p,small,ul,ol,blockquote,.credit,.image-credit,.community-sweep')||el.querySelector('img,video,iframe,form'))break;
          if(el.matches('p,ul,ol,blockquote')&&++paragraphs>2)break;
          count++;
        }
        if(count>1){
          let section=first;
          if(count<elements.length){
            section=first.cloneNode(false);
            if(first.id){section.id=first.id;first.removeAttribute('id');}
            elements.slice(0,count).forEach(el=>section.append(el));
          }
          section.classList.remove('network-profile-full-story');
          section.classList.add('network-profile-story-lead');
          left.append(section);
        }
      }
    }
    main.dataset.profileLayout='5280';
    const style=document.createElement('style');style.id='network-profile-layout-5280';
    style.textContent=`
      main[data-profile-layout="5280"] .network-profile-v2{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,4fr);gap:clamp(18px,3vw,42px);align-items:start;margin:0 0 32px;overflow-wrap:anywhere}
      main[data-profile-layout="5280"] .network-profile-full-story{grid-column:1/-1;max-width:none!important;width:auto;margin:24px 0 30px;min-width:0}
      main[data-profile-layout="5280"] .network-profile-full-story :is(p,small,.credit,.tsw-source,.basic-source){max-width:none!important}
      main[data-profile-layout="5280"] .network-profile-v2>.network-profile-copy,main[data-profile-layout="5280"] .network-profile-v2>.network-profile-rail{min-width:0;width:auto;max-width:none;float:none;margin:0}
      main[data-profile-layout="5280"] .network-profile-v2 .identity{display:flex;flex-direction:column;align-items:flex-start;gap:10px}
      main[data-profile-layout="5280"] .network-profile-v2 .identity>img,main[data-profile-layout="5280"] .network-profile-logo,main[data-profile-layout="5280"] .network-profile-logo img{display:block;width:min(190px,100%);height:auto;max-height:72px;object-fit:contain;object-position:left center;margin:0 0 10px!important;padding:0!important;aspect-ratio:auto}
      main[data-profile-layout="5280"] .network-profile-logo[hidden],main[data-profile-layout="5280"] .network-profile-photo[hidden],main[data-profile-layout="5280"] .network-profile-photo:not(img):not(:has(img,video,iframe)),main[data-profile-layout="5280"] .network-profile-rail figure:not(:has(img,video,iframe)){display:none!important}
      main[data-profile-layout="5280"] .network-profile-logo figcaption,main[data-profile-layout="5280"] .network-logo-credit{font-size:.8rem;text-align:left;margin:0 0 10px}
      main[data-profile-layout="5280"] .network-profile-v2 .identity>div{width:100%;min-width:0}
      main[data-profile-layout="5280"] .network-profile-v2 .identity h1{margin-left:0}
      main[data-profile-layout="5280"] .network-profile-v2 .intro{padding:14px 0 10px}
      main[data-profile-layout="5280"] .network-profile-copy :is(.tsw-intro,.profile-top){display:block;padding:0;border:0;margin:0;max-width:none}
      main[data-profile-layout="5280"] .network-profile-copy :is(.tsw-intro,.profile-top) h1{font-size:clamp(2rem,4.15vw,3.65rem);margin:10px 0 16px;line-height:1.06}
      main[data-profile-layout="5280"] .network-profile-copy :is(.tsw-intro,.profile-top) :is(p,.summary,.profile-summary),main[data-profile-layout="5280"] .network-profile-copy :is(.story,.tsw-story,.article),main[data-profile-layout="5280"] .network-profile-copy :is(.story,.tsw-story,.article)>p{max-width:none;width:auto}
      main[data-profile-layout="5280"] .network-profile-copy :is(.story,.tsw-story,.article){margin:14px 0 0;padding:0;border:0}
      main[data-profile-layout="5280"] .network-profile-copy .tsw-story>figure{float:none;width:100%;margin:12px 0 18px}
      main[data-profile-layout="5280"] .network-profile-rail :is(.network-profile-photo,figure,.profile-image){display:block;width:100%;max-width:none;margin:0 0 18px;padding:0;border:0;background:none;aspect-ratio:auto}
      main[data-profile-layout="5280"] .network-profile-rail :is(figure,.profile-image,.network-profile-photo) img,main[data-profile-layout="5280"] .network-profile-rail img.network-profile-photo{display:block;width:100%;height:auto;max-width:100%;max-height:420px;margin:0;object-fit:contain;object-position:center;aspect-ratio:auto;border-radius:0}
      main[data-profile-layout="5280"] .network-profile-rail .credit{margin:-8px 0 18px}
      main[data-profile-layout="5280"] .network-profile-contact{display:block;box-sizing:border-box;background:#eaf7f8;border:0;border-top:4px solid #00a9bc;border-radius:0;margin:0;padding:clamp(18px,2vw,26px);width:100%;max-width:none}
      main[data-profile-layout="5280"] .network-profile-contact .tsw-contact{padding:16px 0 0;margin-top:16px;border:0;border-top:1px solid #c4dce0}
      main[data-profile-layout="5280"] .network-profile-contact :is(h2,h3){font-size:clamp(1.25rem,2vw,1.65rem);margin:0 0 12px}
      main[data-profile-layout="5280"] .network-profile-contact .tsw-actions{display:flex;flex-direction:column;margin-top:18px;gap:8px}
      main[data-profile-layout="5280"] .network-profile-contact :is(.tsw-actions a,a.button){display:block;width:100%;box-sizing:border-box;text-align:center;background:#0b2233;color:white;border:1px solid #0b2233;border-radius:3px;padding:12px 14px;margin:8px 0 0;font-weight:bold;text-decoration:none}
      main[data-profile-layout="5280"] .network-profile-contact :is(.tsw-actions a,a.button):hover{background:#006975;border-color:#006975;color:white}
      main[data-profile-layout="5280"] .network-profile-copy>.network-profile-story-lead{margin:18px 0 0;padding:0;border:0;max-width:none!important;width:auto;min-width:0}
      main[data-profile-layout="5280"] .network-profile-story-lead :is(p,small,.credit){max-width:none!important}
      main[data-profile-layout="5280"] .network-profile-story-lead h2{margin:0 0 12px}
      @media(max-width:780px){
        main[data-profile-layout="5280"] .network-profile-v2{grid-template-columns:minmax(0,1fr);gap:22px}
        main[data-profile-layout="5280"] .network-profile-v2 .identity>img,main[data-profile-layout="5280"] .network-profile-logo,main[data-profile-layout="5280"] .network-profile-logo img{width:min(160px,100%);max-height:64px}
        main[data-profile-layout="5280"] .network-profile-copy :is(.tsw-intro,.profile-top) h1{font-size:clamp(1.8rem,7.8vw,2.6rem)}
      }
    `;
    document.head.append(style);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

document.addEventListener('DOMContentLoaded',()=>{
 const root=document.querySelector('.lln-header');if(!root)return;
 const toggle=root.querySelector('.lln-toggle'),nav=root.querySelector('.lln-main');
 if(!toggle||!nav)return;
 toggle.hidden=false;root.classList.add('lln-enhanced');
 toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('lln-open',open)});
 if(!nav.querySelector('.lln-business-nav-link')){
   const business=document.createElement('a');
   business.className='lln-business-nav-link';
   business.href='https://mktvisibility.com/claim-your-business.html';business.target='_blank';business.rel='noopener noreferrer';
   business.textContent='Claim or Add Your Business';
   nav.append(business);
 }
 toggle.textContent='☰';
 toggle.setAttribute('aria-label','Menu');
 const groups=[...root.querySelectorAll('.lln-drop')];
 groups.forEach(group=>group.addEventListener('toggle',()=>{if(group.open)groups.filter(other=>other!==group).forEach(other=>other.open=false)}));
 document.addEventListener('click',e=>groups.forEach(group=>{if(group.open&&!group.contains(e.target))group.open=false}));
 root.addEventListener('keydown',e=>{if(e.key==='Escape'){const open=groups.find(group=>group.open);if(open){open.open=false;open.querySelector('summary').focus()}else if(nav.classList.contains('lln-open')){nav.classList.remove('lln-open');toggle.setAttribute('aria-expanded','false');toggle.focus()}}});
 const food=root.querySelector('.lln-directory a[href="food-drink.html"]');
 if(food&&!root.querySelector('a[href="farms-local-essentials.html"]'))food.insertAdjacentHTML('beforebegin','<a href="farms-local-essentials.html">Farms &amp; Local Essentials</a>');
 document.querySelectorAll('footer a[href^="food-drink.html"]').forEach(a=>{if(a.textContent.trim()==='Farms & Local Essentials')a.href='farms-local-essentials.html'});
 document.querySelectorAll('a[href^="things-to-do.html"]').forEach(a=>{if(a.textContent.trim()==='Music & Entertainment')a.href='things-to-do.html#music'});
 document.querySelectorAll('a[href="spotlight.html"]').forEach(a=>a.href='blog.html');
 root.querySelectorAll('a[href="blog.html"]').forEach(a=>{if(a.textContent.trim()==='Stories')a.textContent='In the Spotlight'});
 const page=location.pathname.split('/').pop()||'index.html';root.querySelectorAll('a').forEach(link=>{const url=new URL(link.href);if(url.origin===location.origin&&url.pathname.split('/').pop()===page&&!url.hash){link.setAttribute('aria-current','page');const group=link.closest('details');if(group)group.classList.add('lln-current')}});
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
if(!document.querySelector('template'))document.body.append(document.createElement('template'));
const lookup=document.querySelector("template").content;
for(const [name,url,status] of [["A Pet&#x27;s Place Animal Hospital", "a-pet-s-place-animal-hospital.html", ""], ["Absolute Vinyl Records &amp; Stereo", "absolute-vinyl-records-stereo.html", ""], ["Adorn Home &amp; Gift Gallery", "adorn-home-gift-gallery.html", ""], ["Agricultural Heritage Center", "agricultural-heritage-center.html", "<span class=\"badge-teal\" aria-hidden=\"true\" style=\"font:18px/1 Arial,sans-serif;color:#00a9bc\">★</span>&nbsp;"], ["Amazon Flex", "amazon-flex.html", ""], ["Ambrosia Glass Art", "ambrosia-glass-art.html", ""], ["Aspen Moon Farm", "aspen-moon-farm.html", ""], ["Atomic Goblin Games", "atomic-goblin-games.html", ""], ["Barbed Wire Books", "barbed-wire-books.html", ""], ["Boulder County Jobs", "boulder-county-jobs.html", ""], ["Boulder County Photography", "boulder-county-photography.html", ""], ["Bowen Bakery", "bowen-bakery.html", ""], ["Bricks on Main", "bricks-on-main.html", ""], ["Butterscotch Studios", "butterscotch-studios.html", ""], ["Cheese Importers", "cheese-importers.html", ""], ["City of Longmont Careers", "city-of-longmont-careers.html", ""], ["Colorado Horse Rescue", "colorado-horse-rescue.html", ""], ["Colorado Reptile Humane Society", "colorado-reptile-humane-society.html", "<span class=\"badge-teal\" aria-hidden=\"true\">\u2605</span>\u00a0"], ["Composition Shop", "composition-shop.html", ""], ["Connecting Colorado", "connecting-colorado.html", ""], ["Cottage Kennels Farm", "cottage-kennels-farm.html", ""], ["Crackpots Pottery Studio", "crackpots-pottery-studio.html", ""], ["Creative Treasures", "creative-treasures.html", ""], ["Cultivate", "cultivate.html", ""], ["Dee-O-Gee Longmont", "dee-o-gee-longmont.html", ""], ["Dickens Farm Nature Area", "dickens-farm-nature-area.html", ""], ["DirtLabs Suspension", "dirtlabs-suspension.html", "<span class=\"badge-teal\" aria-hidden=\"true\">\u2605</span>\u00a0"], ["DoorDash", "doordash.html", ""], ["Drifters", "drifters.html", ""], ["E8YOGA", "e8yoga.html", ""], ["Family Pet Hospital", "family-pet-hospital.html", ""], ["Firehouse Art Center", "firehouse-art-center.html", ""], ["Four Paws &amp; Co.", "four-paws-co.html", ""], ["Full Circle Yoga", "full-circle-yoga.html", ""], ["Garden Acres Community Park", "garden-acres-community-park.html", ""], ["Golden Loaves", "golden-loaves.html", ""], ["Golden Ponds Nature Area", "golden-ponds-nature-area.html", ""], ["Good Life Refuge", "good-life-refuge.html", "<span class=\"badge-teal\" aria-hidden=\"true\">\u2605</span>\u00a0"], ["Greenwood Wildlife Rehabilitation Center", "greenwood-wildlife-rehabilitation-center.html", ""], ["Heart of Longmont", "heart-of-longmont.html", ""], ["Historic Hoverhome", "historic-hoverhome.html", ""], ["Hover Farmstead", "hover-farmstead.html", ""], ["Instacart", "instacart.html", ""], ["Juniper Goods", "juniper-goods.html", ""], ["LifeBridge Christian Church", "lifebridge-christian-church.html", ""], ["Lobos Cocina &amp; Bar", "lobos-cocina-bar.html", ""], ["LoCo Skateshop", "loco-skateshop.html", ""], ["Longmont Animal Control", "longmont-animal-control.html", ""], ["Longmont Area Chamber of Commerce", "longmont-area-chamber-of-commerce.html", ""], ["Longmont Baseball League Cages", "longmont-baseball-league-cages.html", ""], ["Longmont Bicycle Company", "longmont-bicycle-company.html", ""], ["Longmont Buddhist Temple", "longmont-buddhist-temple.html", ""], ["Longmont Climbing Collective", "longmont-climbing-collective.html", ""], ["Longmont Economic Development Partnership", "longmont-economic-development-partnership.html", ""], ["Longmont Food Rescue", "longmont-food-rescue.html", ""], ["Longmont Humane Society", "longmont-humane-society.html", ""], ["Longmont Humane Veterinary Clinic", "longmont-humane-veterinary-clinic.html", ""], ["Longmont Ice Pavilion", "longmont-ice-pavilion.html", ""], ["Longmont Indian Kitchen", "longmont-indian-kitchen.html", ""], ["Longmont Meals on Wheels", "longmont-meals-on-wheels.html", ""], ["Longmont Museum", "longmont-museum.html", ""], ["Longmont Public Library", "longmont-public-library.html", ""], ["Longmont Public Media", "longmont-public-media.html", ""], ["Longmont Recreation Center", "longmont-recreation-center.html", ""], ["Longmont Senior Center", "longmont-senior-center.html", ""], ["Longmont Small Animal Hospital", "longmont-small-animal-hospital.html", ""], ["Longmont Yarn Shoppe", "longmont-yarn-shoppe.html", ""], ["Lyft", "lyft.html", ""], ["Magic Fairy Candles", "magic-fairy-candles.html", ""], ["Maker General", "maker-general.html", ""], ["McIntosh Lake Nature Area", "mcintosh-lake-nature-area.html", ""], ["Mile-Hi Skydiving Center", "mile-hi-skydiving-center.html", ""], ["MKT Visibility", "mkt-visibility.html", ""], ["NewCastle Comics &amp; Games", "newcastle-comics-games.html", ""], ["Obra Arts", "obra-arts.html", ""], ["Old Mill Park", "old-mill-park.html", ""], ["Old St. Stephen\u2019s Church", "old-st-stephens-church.html", ""], ["Olde Towne Animal Medical Center", "olde-towne-animal-medical-center.html", ""], ["Ollin Farms", "ollin-farms.html", "<span class=\"badge-teal\" aria-hidden=\"true\" style=\"font:18px/1 Arial,sans-serif;color:#00a9bc\">★</span>&nbsp;"], ["Open Window Studio", "open-window-studio.html", ""], ["OUR Center", "our-center.html", ""], ["Paw Au Pair", "paw-au-pair.html", ""], ["Quarter\u2019s Bar + Arcade", "quarters-bar-arcade.html", ""], ["Recovery Caf\u00e9 Longmont", "recovery-cafe-longmont.html", ""], ["Retail Therapy Vendor Market", "retail-therapy-vendor-market.html", ""], ["Robin Chocolates", "robin-chocolates.html", ""], ["Rocky Mountain Kennels", "rocky-mountain-kennels.html", ""], ["Rocky Mountain Pumpkin Ranch", "rocky-mountain-pumpkin-ranch.html", ""], ["Rover", "rover.html", ""], ["Sandstone Ranch Visitors &amp; Learning Center", "sandstone-ranch-visitors-learning-center.html", ""], ["Scoops on the Corner", "scoops-on-the-corner.html", "<span class=\"badge-orange\" aria-hidden=\"true\">\u2605</span>\u00a0<span class=\"badge-teal\" aria-hidden=\"true\">\u2605</span>\u00a0"], ["Shoes &amp; Brews", "shoes-brews.html", ""], ["Simply Bulk Market", "simply-bulk-market.html", ""], ["SNOW Apparel", "snow-apparel.html", ""], ["SOUL 19", "soul-19.html", ""], ["St. John the Baptist Catholic Church", "st-john-the-baptist-catholic-church.html", ""], ["St. John the Baptist Food Bank", "st-john-the-baptist-food-bank.html", ""], ["Sunflower Farm", "sunflower-farm.html", "<span class=\"badge-teal\" aria-hidden=\"true\">\u2605</span>\u00a0"], ["Table of Hope Food Pantry", "table-of-hope-food-pantry.html", ""], ["Taskrabbit", "taskrabbit.html", ""], ["The Bee Hugger Farm", "the-bee-hugger-farm.html", "<span class=\"badge-teal\" aria-hidden=\"true\">\u2605</span>\u00a0"], ["The Blackbird House", "the-blackbird-house.html", ""], ["The Canvas Local Art Bar", "the-canvas-local-art-bar.html", "<span class=\"badge-teal\" aria-hidden=\"true\">\u2605</span>\u00a0"], ["The Flower Bin", "the-flower-bin.html", ""], ["The Quill &amp; Candle Bookshop", "the-quill-candle-bookshop.html", ""], ["The ROUND PANTRY", "the-round-pantry.html", ""], ["TinkerMill", "tinkermill.html", ""], ["Tumbleweed Art Collective", "tumbleweed-art-collective.html", ""], ["Twin Peaks Pet Care", "twin-peaks-pet-care.html", ""], ["Uber", "uber.html", ""], ["Union Reservoir Nature Area", "union-reservoir-nature-area.html", ""], ["Upwork", "upwork.html", ""], ["Valley Veterinary Hospital", "valley-veterinary-hospital.html", ""], ["Wax Crescent", "wax-crescent.html", ""], ["Wells Athletics", "wells-athletics.html", "<span class=\"badge-teal\" aria-hidden=\"true\">\u2605</span>\u00a0"], ["Westview Presbyterian Church", "westview-presbyterian-church.html", ""], ["Wheelhouse", "wheelhouse.html", ""], ["Whispering Pines Pet Resort", "whispering-pines-pet-resort.html", ""], ["Wolf &amp; Wren", "wolf-wren.html", "<span class=\"badge-teal\" aria-hidden=\"true\">\u2605</span>\u00a0"], ["Workforce Boulder County", "workforce-boulder-county.html", ""], ["Wren\u2019s Nest Art Studio", "wrens-nest-art-studio.html", "<span class=\"badge-orange\" aria-hidden=\"true\">\u2605</span>\u00a0<span class=\"badge-teal\" aria-hidden=\"true\">\u2605</span>\u00a0"], ["YA YA Farm &amp; Orchard", "ya-ya-farm-orchard.html", ""], ["Longmont Farmers Market", "longmont-farmers-market.html", ""], ["Duets Bistro &amp; Deli", "duets-bistro-deli.html", ""], ["Longmont Supply", "longmont-supply.html", ""], ["Queso Ra", "queso-ra.html", ""], ["Westside Art Studio", "westside-art-studio.html", ""], ["Two Dog Blooms", "two-dog-blooms.html", ""], ["Splendent Stones Jewelry", "splendent-stones-jewelry.html", ""], ["Nobilette Cycles", "nobilette-cycles.html", ""], ["Socios", "socios.html", ""], ["Abbott &amp; Wallace Distilling", "abbott-wallace-distilling.html", ""], ["Altuza", "altuza.html", ""], ["Bark Me Beautiful", "bark-me-beautiful.html", ""], ["Belle Isa Boutique", "belle-isa-boutique.html", ""], ["Firedrake", "firedrake.html", ""], ["Flour Garden Bakery", "flour-garden-bakery.html", ""], ["Greenfield Architects", "greenfield-architects.html", ""], ["Hisco Screenprint &amp; Embroidery", "hisco-screenprint-embroidery.html", ""], ["Longmont Sign Company", "longmont-sign-company.html", ""], ["Nimbus Coffee Roasters", "nimbus-coffee-roasters.html", ""], ["Plume &amp; Furrow", "plume-furrow.html", ""], ["Premier Touch Detailing", "premier-touch-detailing.html", ""], ["Pumphouse Brewery", "pumphouse-brewery.html", ""], ["Red Mountain Studio", "red-mountain-studio.html", ""], ["resQ Coffees", "resq-coffees.html", ""], ["The Detail Hub", "the-detail-hub.html", ""], ["The Royal Treatment", "the-royal-treatment.html", ""], ["Violet Press", "violet-press.html", ""], ["Yoga Pod Longmont", "yoga-pod-longmont.html", ""], ["Regal Village at the Peaks", "regal-village-at-the-peaks.html", ""], ["Longmont Theatre Company &amp; Trojan Movie House", "longmont-theatre-company.html", ""], ["Centennial Lanes", "centennial-lanes.html", ""], ["Winner\u2019s Circle", "winners-circle.html", ""], ["Get Air Longmont", "get-air-longmont.html", ""], ["Axe Me Out", "axe-me-out.html", ""], ["5280 Staffing Solutions", "5280-staffing-solutions.html", ""], ["Artemis Flower Farm", "artemis-flower-farm.html", ""], ["Bella La Crema", "bella-la-crema.html", ""], ["Biscuit Mike\u2019s", "biscuit-mike-s.html", ""], ["Callahan House", "callahan-house.html", ""], ["Eliot Arts", "eliot-arts.html", ""], ["Elwood Staffing", "elwood-staffing.html", ""], ["Express Employment Professionals", "express-employment-professionals.html", ""], ["Grace Gutierrez", "grace-gutierrez.html", ""], ["Kawaii Konbini", "kawaii-konbini.html", ""], ["Labor Systems", "labor-systems.html", ""], ["LaborMAX Staffing", "labormax-staffing.html", ""], ["Lynon Aksamit", "lynon-aksamit.html", ""], ["Minkler Pottery", "minkler-pottery.html", ""], ["Moroccan Rugs &amp; Gifts", "moroccan-rugs-gifts.html", ""], ["Moxie Bread Co. (Longmont Caf\u00e9)", "moxie-bread-co-longmont-cafe.html", ""], ["Open Theory Cove", "open-theory-cove.html", ""], ["ResourceMFG", "resourcemfg.html", ""], ["ROLINC Staffing &amp; Search", "rolinc-staffing-search.html", ""], ["Salt and Bread", "salt-and-bread.html", ""], ["Animals &amp; Pets", "animals.html", ""], ["Arts &amp; Culture", "arts-crafts-makers.html", ""], ["Community &amp; Resources", "community.html", ""], ["Education &amp; Learning", "classes-learning.html", ""], ["Entertainment &amp; Recreation", "things-to-do.html", ""], ["Farms &amp; Local Essentials", "farms-local-essentials.html", ""], ["Food &amp; Drink", "food-drink.html", ""], ["Health &amp; Wellness", "health-wellness.html", ""], ["Home &amp; Garden", "home-garden-gifts.html", ""], ["Professional Services", "professional-business-services.html", ""], ["Shopping", "shopping-specialty-stores.html", ""], ["Sports &amp; Fitness", "sports-fitness-equipment.html", ""], ["Travel &amp; Outdoors", "outdoor-recreation-adventure.html", ""]]){
 let a=[...lookup.querySelectorAll("a")].find(el=>el.getAttribute("href")===url);
 if(!a){a=document.createElement("a");a.className="card";a.href=url;if(url.startsWith("http")){a.target="_blank";a.rel="noreferrer"}lookup.append(a)}
 a.innerHTML=status+name;a.dataset.key=((a.dataset.key||"")+" "+a.textContent).toLowerCase()
}
function search(){
 const q=input.value.trim().toLowerCase()
 out.replaceChildren()
 if(q)all('template')[0].content.querySelectorAll('a').forEach(a=>{if(a.dataset.key.replace(/[’']/g,'').includes(q.replace(/[’']/g,'')))out.append(a.cloneNode(true))})
 if(q&&!out.children.length)out.innerHTML='<span>Try a business name, pets, events or art.</span>'
}
input.oninput=search
form.onsubmit=e=>{e.preventDefault();search();if(!input.value.trim())out.replaceChildren($('template').content.cloneNode(true));out.querySelector('a')?.focus()}
all('.filters button').forEach(b=>b.onclick=()=>{group=b.textContent;all('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));filter()})
document.addEventListener('keydown',e=>{if(e.key=='Escape'){out.replaceChildren();all('details').forEach(d=>d.open=false)}})
document.addEventListener('click',e=>{if(!form.contains(e.target))out.replaceChildren();if(!e.target.closest('details'))all('details').forEach(d=>d.open=false)})
all('.gallery button').forEach(b=>b.onclick=()=>{const d=$('dialog');d.querySelector('img').replaceWith(b.querySelector('img').cloneNode());d.querySelector('p').textContent=b.parentElement.querySelector('figcaption')?.textContent||'';d.showModal();d.querySelector('button').onclick=()=>d.close()})
function recoverImage(im){
 const replacement=im.dataset.fallback;if(!replacement)return;
 delete im.dataset.fallback;
 if(replacement==='hide'){(im.closest('.gallery figure')||im).remove();return}
 im.alt='';im.closest('figure')?.querySelector('figcaption')?.remove();im.src=replacement
}
document.addEventListener('error',ev=>{if(ev.target instanceof HTMLImageElement)recoverImage(ev.target)},true);
document.querySelectorAll('img[data-fallback]').forEach(im=>{if(im.complete&&!im.naturalWidth)recoverImage(im)});

/* Load shared navigation on older Longmont pages that do not include the network script. */
;(function(){
  const source=document.currentScript?.src;
  if(!source||/\/(?:archive|archives|design-draft|backup)(?:\/|$)/i.test(location.pathname))return;
  if(!document.querySelector('header.lln-header')||document.querySelector('script[src*="network-navigation.js"]')||window.__mktNetworkNavigationLoaded)return;
  const script=document.createElement('script');
  script.src=new URL('network-navigation.js?v=20261229-longmont-brand-sync',source).href;
  script.dataset.mktNetworkLoader='true';
  document.head.append(script);
})();
