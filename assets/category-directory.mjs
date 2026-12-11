import {applyPublicationCorrections} from './live/publication-corrections.mjs';
import {renderBusinessCard} from './live/profile-view.mjs?v=20261018-listing-photos';
import {directoryTileMarkup,installDirectoryImageFallback} from './local-directory.mjs?v=20261206-category-tiles';

function profileTile(doc,row,visual,routes,knownRoutes) {
 const b=row.public_content;
 const mapped=routes[row.business_id];
 const named=row.pageRoute||row.route;
 const generatedPage=/^business-[0-9a-f-]{36}\.html$/i.test(named||'');
 const route=mapped||(!generatedPage&&named)||(row.active?'business.html#id='+row.business_id:'');
 // A static guide link can point back to the category itself or to a resource page.
 // Keep its resource description and calls to action in that case.
 if (!route || (!row.active&&!knownRoutes.has(route))) return renderBusinessCard(doc,row,'spotlight');
 const template=doc.createElement('template');
 template.innerHTML=directoryTileMarkup({id:row.business_id,name:b.name,route,gallery:b.gallery,image:b.image_url,logo:b.logo_url,pages:row.pages,categories:b.categories},visual);
 if(!template.content.firstElementChild)return renderBusinessCard(doc,row,'spotlight');
 const card=doc.createElement('article');
 card.className='ll-category-tile';
 card.dataset.ccBusiness=row.business_id;
 card.append(template.content);
 return card;
}

const typeRules = {
 'music-entertainment.html': [
  ['Movie Theaters',/movie|cinema|rpx/],
  ['Arcades & Entertainment Centers',/arcade|entertainment center|mini golf/],
  ['Bowling',/bowling|bowling center/],
  ['Indoor Recreation',/indoor recreation|trampoline|axe throwing|escape room|rage room/],
  ['Live Music Venues',/bricks on main|drifters|music venue|live entertainment/],
  ['Musicians & Bands',/queso ra|band|musician|singer|songwriter/],
  ['Music Lessons & Studios',/lessons|music studio|recording studio/],
  ['Records & Audio',/vinyl|stereo|record store|audio/],
  ['Theaters & Performing Arts',/theatr|performing arts/]
 ],
 'food-drink.html': [
  ['Bakeries & Sweets',/bakery|bread|cake|dessert|ice cream|chocolate|sweets/],
  ['Breweries, Distilleries & Wine Bars',/brewery|brewing|distill|taproom|wine bar|cidery/],
  ['Coffee Shops & Roasters',/coffee|café|cafe|roaster/],
  ['Markets & Specialty Foods',/grocery|specialty food|market|cheese importers/],
  ['Catering',/cater|private dining/],
  ['Restaurants & Bars',/restaurant|bistro|deli|kitchen|pizz|food|bar|dining/]
 ],
 'animals.html': [
  ['Veterinary Care',/veterinar|animal hospital|pet hospital|pet clinic/],
  ['Grooming, Boarding & Training',/groom|boarding|kennel|training|daycare|pet resort|pet sitt/],
  ['Pet Supplies',/pet supplies|pet store/],
  ['Rescues, Shelters & Animal Services',/rescue|shelter|animal control|humane|wildlife|refuge/]
 ],
 'arts-crafts-makers.html': [
  ['Art Studios & Galleries',/art studio|gallery|art collective|art center/],
  ['Pottery, Ceramics & Glass',/potter|ceramic|glass|clay/],
  ['Craft Supplies & Workshops',/supplies|classes|workshop|yarn|textile/],
  ['Makers & Handmade Goods',/jewel|handmade|maker|furniture|letterpress|woodwork/]
 ],
 'sports-fitness-equipment.html': [
  ['Bike Shops & Services',/bicycl|cycl|bike|suspension/],
  ['Fitness, Yoga & Dance',/fitness|yoga|dance|gym|pilates/],
  ['Recreation Facilities',/recreation|skating|rink|batting|climb/],
  ['Sporting Goods',/sporting goods|equipment|skate shop/]
 ],
 'professional-business-services.html': [
  ['Architecture & Design',/architect|interior design/],
  ['Marketing, Print & Signs',/marketing|print|embroidery|sign company/],
  ['Photography',/photograph/],
  ['Auto Services',/detail|automotive|auto repair/],
  ['Staffing & Employment',/staffing|employment|personnel/]
 ],
 'home-garden-gifts.html': [
  ['Florists & Garden Shops',/florist|flower|garden|plant/],
  ['Home Décor & Furnishings',/furniture|furnish|decor|décor|rugs/],
  ['Gifts & Specialty Shops',/gift|boutique|jewel|candle|shopping/]
 ],
 'shopping-specialty-stores.html': [
  ['Apparel & Boutiques',/apparel|clothing|boutique/],
  ['Books, Records & Games',/book|comics|game|vinyl|records/],
  ['Food & Specialty Markets',/market|grocery|cheese|food/],
  ['Gifts, Décor & Handmade Goods',/gift|jewel|candle|handmade|home décor/],
  ['Outdoor & Sporting Goods',/bike|bicycle|skate|sport/]
 ],
 'books-comics-games.html': [['Bookshops & Libraries',/book|librar/],['Comics & Games',/comic|game|card/],['Records & Media',/record|vinyl|media/]],
 'classes-learning.html': [['Arts, Crafts & Music',/art|craft|pottery|music|studio/],['Fitness, Dance & Recreation',/dance|recreation|yoga|fitness/],['Training & Education',/learn|class|school|education|training/]],
 'faith-spirituality.html': [['Churches & Congregations',/church|parish|congregation/],['Meditation & Spiritual Centers',/meditation|buddhist|temple|spiritual/]],
 'farms-local-essentials.html': [['Farms & Orchards',/farm|orchard|ranch/],['Farmers Markets & Local Food',/market|local food|produce/],['Garden & Farm Supplies',/garden|supply|nursery/]],
 'food-assistance-basic-needs.html': [['Food Pantries & Meals',/pantry|meal|food bank|food rescue/],['Community Assistance',/assistance|resource|outreach|community|center/]],
 'health-wellness.html': [['Fitness & Movement',/fitness|yoga|movement|pilates/],['Wellness & Personal Care',/wellness|massage|spa/],['Healthcare & Counseling',/clinic|health|counsel/]],
 'outdoor-recreation-adventure.html': [['Parks, Trails & Open Space',/park|trail|open space|pond|reservoir/],['Outdoor Experiences',/farm|skydiv|adventure|outdoor/],['Outdoor Gear & Services',/bike|gear|equipment|rental/]],
 'jobs.html': [['Staffing Agencies',/staff|employment professional|personnel|labor/],['Career Resources',/career|workforce|training|jobs/]],
 'community.html': [['Community Resources',/library|resource|community|senior/],['Nonprofits & Services',/nonprofit|assistance|rescue|outreach|volunteer/],['Local Attractions',/museum|farm|historic|heritage/]],
 'things-to-do.html': [['Entertainment & Indoor Fun',/arcade|entertainment|theat|bowling|trampoline/],['Arts, Culture & History',/art|museum|historic|history|culture/],['Outdoor & Family Activities',/farm|park|recreation|outdoor/]]
};

function listingType(row,page) {
 const content=row.public_content;
 const details=[content.name,...(content.categories||[]),content.description].filter(Boolean).join(' ');
 return row.listing_type_by_page?.[page] || typeRules[page]?.find(([,pattern])=>pattern.test(details))?.[0] || 'Other Listings';
}

function renderGroups(doc,root,rows,tile,page) {
 const groups=new Map();
 for(const row of rows){
  const label=listingType(row,page);
  if(!groups.has(label))groups.set(label,[]);
  groups.get(label).push(row);
 }
 if(!groups.size)return;
 const nav=doc.createElement('nav'); nav.className='ll-category-jump'; nav.setAttribute('aria-label','Jump to a listing type');
 const flow = page==='music-entertainment.html';
 const listingGrid = flow ? doc.createElement('div') : root;
 if(flow){listingGrid.className='ll-category-flow';root.append(listingGrid);}
 const order=[...groups.keys()].sort((a,b)=>a==='Other Listings'?1:b==='Other Listings'?-1:a.localeCompare(b,'en'));
 for(const label of order){
  const id=label.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
  const section=doc.createElement('section'); section.id=id; section.className='ll-category-group';
  const heading=doc.createElement('h2'); heading.textContent=label; heading.id=id+'-heading'; section.setAttribute('aria-labelledby',heading.id);
  const link=doc.createElement('a'); link.href='#'+id; link.textContent=label; nav.append(link);
  const listings=groups.get(label).sort(alphabetical);
  if(flow){
   section.classList.add('ll-category-flow-group');
   section.removeAttribute('id');
   heading.id=id;
   section.setAttribute('aria-labelledby',id);
   for(const [index,row] of listings.entries()){
    const cell=doc.createElement('div');cell.className='ll-category-flow-cell';
    const labelSlot=index===0?heading:doc.createElement('span');
    if(index!==0)labelSlot.setAttribute('aria-hidden','true');
    cell.append(labelSlot,tile(row));section.append(cell);
   }
   listingGrid.append(section);
  }else{
   const grid=doc.createElement('div'); grid.className='ll-connected-grid ll-compact-grid'; grid.dataset.llPreserveLayout='';
   for(const row of listings)grid.append(tile(row));
   section.append(heading,grid);root.append(section);
  }
 }
 if(order.length>1)root.prepend(nav);
}

export const alphabetical=(a,b)=>String(a.public_content?.name||a.name||'').localeCompare(String(b.public_content?.name||b.name||''),'en',{sensitivity:'base',numeric:true})||String(a.business_id||'').localeCompare(String(b.business_id||''));
const normalize=s=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]/g,'');
export async function loadCategoryDirectory(doc=document,fetcher=fetch){
 const page=doc.defaultView.location.pathname.split('/').pop()||'index.html';
 const root=doc.querySelector('[data-category-directory]');if(!root)return;
 if(!doc.querySelector('link[data-ll-category-tile-styles]')){
  const style=doc.createElement('link');
  style.rel='stylesheet';
  style.href=new URL('./directory-tiles.css?v=20261207-flow',import.meta.url).href;
  style.dataset.llCategoryTileStyles='';
  doc.head.append(style);
  installDirectoryImageFallback(doc);
 }
 const readAsset=name=>fetcher(new URL(name,import.meta.url),{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Directory asset unavailable');return r.json()});
 const base='https://gvmwkltwrlqwbqegieum.supabase.co';
 const results=await Promise.allSettled([
  readAsset('./category-listings.json'),
  fetcher(base+'/rest/v1/cc_ll_live_publications?select=business_id,route,public_content,directory,spotlight_pages,active,sites,site_placements',{headers:{apikey:'sb_publishable_SFIrQ_kqkLQJdBNMnaRr3g_w6XWKaBJ'},cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Live updates unavailable');return r.json()}),
  readAsset('./visual-catalog.json'),
  readAsset('./live/business-routes.json')
 ]);
 if(results.slice(0,2).every(r=>r.status==='rejected')){root.textContent='Listings could not load. Please refresh.';return;}
 const catalog=results[0].status==='fulfilled'?results[0].value:[];
 const publications=(results[1].status==='fulfilled'?applyPublicationCorrections(results[1].value):[]).filter(row=>row.business_id!=='b8d00942-eb87-5cb3-bb6b-1e34daa74b9b');
 const visual=results[2].status==='fulfilled'?results[2].value:{};
 const routes=results[3].status==='fulfilled'?results[3].value:{};
 const catalogById=new Map(catalog.map(item=>[item.business_id,item]));
 const knownRoutes=new Set(catalog.filter(item=>item.route).map(item=>item.route));
 const tile=row=>profileTile(doc,row,visual,routes,knownRoutes);
 const published=new Map(publications.map(r=>[r.business_id,r]));
 const entries=new Map();
 for(const item of catalog){if(published.has(item.business_id)||!item.pages.includes(page))continue;entries.set(item.business_id,{...item,public_content:{name:item.name,description:item.description,gallery:item.gallery||[]},pageRoute:item.route||item.source});}
 for(const row of publications){
  const pages=row.site_placements?.['Loving Longmont']||row.spotlight_pages||[];
  const configured=catalogById.get(row.business_id);
  if(row.active&&(row.sites||['Loving Longmont']).includes('Loving Longmont')&&(pages.includes(page)||configured?.listing_type_by_page?.[page]))entries.set(row.business_id,{...configured,...row});
 }
 if(page==='jobs.html'){
  const resources=doc.querySelector('#job-search .resource-grid');
  const staffing=doc.querySelector('#temp-work .resource-grid');
  const training=doc.querySelector('#training .resource-grid');
  if(resources&&staffing&&training){
   const existing=new Set([...doc.querySelectorAll('section h2,section h3,section h4')].filter(h=>!root.contains(h)).map(h=>normalize(h.textContent.trim())));
   for(const row of [...entries.values()].sort(alphabetical)){
    const name=normalize(row.public_content.name);
    if(existing.has(name))continue;
    const hiring=listingType(row,page)==='Staffing Agencies'||/staffing|employment professionals|labor systems|resourcemfg|labor ?max/i.test(row.public_content.name);
    const learning=/library|training|apprenticeship/i.test(row.public_content.name);
    const grid=hiring?staffing:learning?training:resources;
    grid.append(tile(row));
    existing.add(name);
   }
   root.hidden=true;
   return;
  }
 }
 // Bring older guide cards into the same compact presentation without changing their surrounding guide text.
 const lookup=new Map(catalog.map(item=>[normalize(item.name),item]));
 const routeLookup=new Map(catalog.filter(item=>item.route).map(item=>[item.route,item]));
 for(const row of publications)if(row.active&&(row.sites||['Loving Longmont']).includes('Loving Longmont'))lookup.set(normalize(row.public_content.name),row);
 const converted=new Set(),seenListings=new Set();
 for(const title of [...doc.querySelectorAll('.grid h3,.resource-grid h3,.business-grid h3,.ll-connected-grid h3,.history-grid h3,.places-grid h3')]){
  if(root.contains(title))continue;
  const named=routeLookup.get((title.querySelector('a')?.getAttribute('href')||'').split(/[?#]/)[0]);
  const item=lookup.get(normalize(title.textContent.trim()))||(named&&lookup.get(normalize(named.name)));if(!item)continue;
  const card=title.closest('article')||title.closest('.resource-card,.business-card,.history-card,.ll-connected-card');
  if(!card||converted.has(card))continue;converted.add(card);
  const publication=published.get(item.business_id);
  if(publication&&(!publication.active||!(publication.sites||['Loving Longmont']).includes('Loving Longmont'))){card.remove();continue;}
  if(entries.has(item.business_id)){card.remove();continue;}
  if(seenListings.has(item.business_id)){card.remove();continue;}seenListings.add(item.business_id);
  const row=item.public_content?item:{...item,pageRoute:item.route||item.source,public_content:{name:item.name,description:item.description,gallery:item.gallery||[]}};
  const replacement=tile(row);if(card.id)replacement.id=card.id;card.replaceWith(replacement);
 }
 const existing=new Set([...doc.querySelectorAll('main h2,main h3,main h4,section h2,section h3,section h4')].filter(h=>!root.contains(h)).map(h=>normalize(h.textContent.trim())));
 root.replaceChildren();
 const rows=[...entries.values()].filter(r=>!seenListings.has(r.business_id)&&!existing.has(normalize(r.public_content.name))).sort(alphabetical);
 renderGroups(doc,root,rows,tile,page);
 // Remove the legacy wrapper after its qualifying listings have moved into the directory.
 for(const section of doc.querySelectorAll('section.ll-connected-spotlights:not([data-category-directory])')){
  if(section.querySelector('h2')?.textContent.trim().toLowerCase()!=='business spotlights')continue;
  if(!section.querySelector('.ll-category-tile,.business-card,.ll-connected-card,.resource-card'))section.remove();
 }
 if(doc.defaultView.location.hash){
  const id=doc.defaultView.location.hash.slice(1);
  doc.getElementById(id)?.scrollIntoView?.({block:'start'});
 }
 // Sort within existing sections, preserving headings and other guide content.
 for(const grid of doc.querySelectorAll('.grid,.resource-grid,.activity-grid,.business-grid,.ll-connected-grid,.history-grid,.places-grid')){
  const label=n=>n.querySelector('.ll-directory-tile span,h3,h4');
  const cards=[...grid.children].filter(n=>label(n)&&!/^H[1-6]$/.test(n.tagName));
  if(cards.length>1){const slots=cards.map(c=>{const slot=doc.createComment('listing');c.before(slot);return slot});cards.sort((a,b)=>alphabetical({name:label(a).textContent},{name:label(b).textContent}));slots.forEach((slot,i)=>slot.replaceWith(cards[i]));}
 }
}
if(typeof document!=='undefined'){
 const run=()=>loadCategoryDirectory().catch(()=>{const root=document.querySelector('[data-category-directory]');if(root)root.textContent='Listings could not load. Please refresh.'});
 // The existing renderer publishes this event after updating legacy cards.
 if(document.querySelector('script[src*="live-page.mjs"]'))document.addEventListener('ll-businesses-updated',run,{once:true});else run();
}
