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

export const alphabetical=(a,b)=>String(a.public_content?.name||a.name||'').localeCompare(String(b.public_content?.name||b.name||''),'en',{sensitivity:'base',numeric:true})||String(a.business_id||'').localeCompare(String(b.business_id||''));
const normalize=s=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]/g,'');
export async function loadCategoryDirectory(doc=document,fetcher=fetch){
 const page=doc.defaultView.location.pathname.split('/').pop()||'index.html';
 const root=doc.querySelector('[data-category-directory]');if(!root)return;
 if(!doc.querySelector('link[data-ll-category-tile-styles]')){
  const style=doc.createElement('link');
  style.rel='stylesheet';
  style.href=new URL('./directory-tiles.css',import.meta.url).href;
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
 const publications=(results[1].status==='fulfilled'?results[1].value:[]).filter(row=>row.business_id!=='b8d00942-eb87-5cb3-bb6b-1e34daa74b9b');
 const visual=results[2].status==='fulfilled'?results[2].value:{};
 const routes=results[3].status==='fulfilled'?results[3].value:{};
 const knownRoutes=new Set(catalog.filter(item=>item.route).map(item=>item.route));
 const tile=row=>profileTile(doc,row,visual,routes,knownRoutes);
 const published=new Map(publications.map(r=>[r.business_id,r]));
 const entries=new Map();
 for(const item of catalog){if(published.has(item.business_id)||!item.pages.includes(page))continue;entries.set(item.business_id,{...item,public_content:{name:item.name,description:item.description,gallery:item.gallery||[]},pageRoute:item.route||item.source});}
 for(const row of publications){
  const pages=row.site_placements?.['Loving Longmont']||row.spotlight_pages||[];
  if(row.active&&(row.sites||['Loving Longmont']).includes('Loving Longmont')&&pages.includes(page))entries.set(row.business_id,row);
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
  if(seenListings.has(item.business_id)){card.remove();continue;}seenListings.add(item.business_id);
  const row=item.public_content?item:{...item,pageRoute:item.route||item.source,public_content:{name:item.name,description:item.description,gallery:item.gallery||[]}};
  const replacement=tile(row);if(card.id)replacement.id=card.id;card.replaceWith(replacement);
 }
 const existing=new Set([...doc.querySelectorAll('main h2,main h3,main h4,section h2,section h3,section h4')].filter(h=>!root.contains(h)).map(h=>normalize(h.textContent.trim())));
 root.replaceChildren();
 const rows=[...entries.values()].filter(r=>!seenListings.has(r.business_id)&&!existing.has(normalize(r.public_content.name))).sort(alphabetical);
 if(rows.length){const grid=doc.createElement('div');grid.className='ll-connected-grid ll-compact-grid';grid.dataset.llPreserveLayout='';for(const row of rows){
  const card=tile(row);
  // Static listings without a profile link back to their existing guide.
  if(row.source&&!row.route)for(const a of card.querySelectorAll('a'))if(a.getAttribute('href')===row.source)a.textContent=a.closest('h3')?row.name:'Read more →';
  grid.append(card);
 }root.append(grid);}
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
