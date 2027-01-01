
/* Loving Colorado / Loving Longmont: four illustrative industry photographs. */
/* Approved banner loader — no banner sections are synthesized. */
;(function lcSupportLocalLoader(){
 const source=document.currentScript?.src;if(!source)return;
 function init(){
  if(window.__lcSupportLocalLoader||document.body?.dataset.lcCustomMasthead==='true'||document.querySelector('.skunk-concert-hero,.motp-showcase,.book-hero,.ms-book-hero'))return;
  if(/\/(?:archive|archives|design-draft|backup|backups|upgrade|upgrade-previews|preview|previews)(?:\/|$)/i.test(location.pathname))return;
  const mast=document.querySelector('.mkt-network-community-mast,.community-mast,.ll-live-banner,.mkt-makers-header');
  if(!mast||mast.hidden||mast.getAttribute('aria-hidden')==='true'||!Array.from(mast.querySelectorAll('img,svg image')).some(node=>!node.closest('.mkt-mast-brand,.community-mast-brand,.colorado-communities-brand')))return;
  window.__lcSupportLocalLoader=true;
  const script=document.createElement('script');script.src=new URL('headers/lc-support-local.js?v=20261231-bold-editorial-sweep',source).href;document.head.append(script);
 }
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
  script.src=new URL('network-navigation.js?v=20261231-longmont-editorial-sweep-v2',source).href;
  script.dataset.mktNetworkLoader='true';
  document.head.append(script);
})();
