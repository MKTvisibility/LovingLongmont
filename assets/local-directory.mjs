const categories = [
  ['animals-pets', 'Animals & Pets', ['animals.html'], /pet|animal|veterinar|groom/],
  ['arts-crafts-classes', 'Arts, Crafts & Classes', ['arts-crafts-makers.html', 'classes-learning.html'], /art studio|craft|pottery|ceramic|textile|woodwork|letterpress|glass art/],
  ['books-records-media', 'Books, Records & Media', ['books-comics-games.html'], /book|record store|vinyl|comic/],
  ['food-drink-restaurants', 'Food, Drink & Restaurants', ['food-drink.html', 'food-assistance-basic-needs.html'], /food|restaurant|tavern|barcade|arcade bar|bakery|roaster|coffee|brew|drink|distill|cater|bistro|chocolate/],
  ['health-wellness', 'Health & Wellness', ['health-wellness.html'], /wellness|massage|spa|chiropract/],
  ['home-gifts-shopping', 'Home, Gifts & Shopping', ['home-garden-gifts.html', 'shopping-specialty-stores.html'], /flori|gift|boutique|apparel|shopping|market|jewel|candle|garden|retail/],
  ['music-entertainment', 'Music & Entertainment', ['music-entertainment.html'], /music|singer|recording studio|entertainment/],
  ['outdoor-sports-recreation', 'Outdoor, Sports & Recreation', ['sports-fitness-equipment.html', 'outdoor-recreation-adventure.html', 'farms-local-essentials.html'], /bicycl|cycl|skate|fitness|yoga|sport|farm|recreation|dance/],
  ['photography', 'Photography', [], /photograph/],
  ['marketing-business-services', 'Professional & Business Services', ['professional-business-services.html', 'jobs.html'], /business service|marketing|architecture|staffing|printing|design service|detail/],
  ['services-other-local-businesses', 'Other Local Businesses', [], /./]
];

const validRoute = route => typeof route === 'string' && (
  /^[a-z0-9]+(?:-[a-z0-9]+)*\.html$/.test(route) && !['businesses.html','directory.html','index.html','business.html'].includes(route) ||
  /^business\.html#id=[0-9a-f-]{36}$/i.test(route)
);

const categoryOverrides = {
  'absolute-vinyl-records-stereo.html':'books-records-media',
  'agricultural-heritage-center.html':'outdoor-sports-recreation',
  'barbed-wire-books.html':'books-records-media',
  'bricks-on-main.html':'music-entertainment',
  'juniper-goods.html':'home-gifts-shopping',
  'kawaii-konbini.html':'food-drink-restaurants',
  'loco-skateshop.html':'outdoor-sports-recreation',
  'longmont-bicycle-company.html':'outdoor-sports-recreation',
  'longmont-public-library.html':'books-records-media',
  'longmont-yarn-shoppe.html':'arts-crafts-classes',
  'maker-general.html':'arts-crafts-classes',
  'mile-hi-skydiving-center.html':'outdoor-sports-recreation',
  'mkt-visibility.html':'marketing-business-services',
  'quarters-bar-arcade.html':'food-drink-restaurants',
  'red-mountain-studio.html':'photography',
  'retail-therapy-vendor-market.html':'home-gifts-shopping',
  'simply-bulk-market.html':'food-drink-restaurants',
  'the-bee-hugger-farm.html':'outdoor-sports-recreation',
  'wax-crescent.html':'home-gifts-shopping',
  'wolf-wren.html':'home-gifts-shopping'
};

function categoryFor(item) {
  const override = categoryOverrides[item.route];
  if (override) return override;
  const context = [item.route, item.name, item.categories?.join(' '), item.seedType].filter(Boolean).join(' ').toLowerCase().replace(/-/g,' ');
  if (/agricultural heritage center|skydiving/.test(context)) return 'outdoor-sports-recreation';
  if (/photograph/.test(context)) return 'photography';
  const selected = categories.find(([, , pages]) => pages.some(page => item.pages?.includes(page)));
  return (selected || categories.find(([, , , terms]) => terms.test(context)) || categories.at(-1))[0];
}

export function groupDirectory(seeds, catalog, publications, routeMap) {
  const byId = new Map(seeds.map(item => [item.id, item]));
  for (const item of catalog) {
    if (!item.pages?.includes('businesses.html') && !byId.has(item.business_id)) continue;
    const old = byId.get(item.business_id);
    const route = item.route || old?.route;
    if (validRoute(route)) byId.set(item.business_id, {...old, id:item.business_id, name:item.name, route, pages:item.pages});
  }
  for (const row of publications) {
    const id = row.business_id;
    if (id === 'b8d00942-eb87-5cb3-bb6b-1e34daa74b9b') continue;
    const old = byId.get(id);
    if (!row.active || !(row.sites || ['Loving Longmont']).includes('Loving Longmont')) {
      byId.delete(id);
      continue;
    }
    const pages = row.site_placements?.['Loving Longmont'] || row.spotlight_pages || [];
    const inDirectory = row.directory || pages.includes('businesses.html');
    if (!old && !inDirectory) continue;
    const name = row.public_content?.name;
    const route = [routeMap[id], old?.route, row.route, 'business.html#id='+id]
      .find(candidate => validRoute(candidate) && !/^business-[0-9a-f-]{36}\.html$/i.test(candidate));
    if (!name || !route) continue;
    byId.set(id,{...old,id,name,route,categories:row.public_content.categories,pages:[...new Set([...pages,...(old?.pages||[])])]});
  }
  const unique = new Map();
  for (const item of byId.values()) if (validRoute(item.route) && item.name) unique.set(item.route,item);
  const sorted = [...unique.values()].sort((a,b)=>a.name.localeCompare(b.name,'en',{sensitivity:'base',numeric:true}));
  const grouped = new Map(categories.map(([id,title])=>[id,{id,title,items:[]}]));
  for (const item of sorted) grouped.get(categoryFor(item)).items.push(item);
  return [...grouped.values()].filter(group=>group.items.length);
}

const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export function directoryMarkup(groups) {
  return '<nav class="ll-directory-jump" aria-label="Jump to a business category"><ul>'+
    groups.map(g=>'<li><a href="#'+g.id+'">'+escape(g.title)+'</a></li>').join('')+
    '</ul></nav>'+groups.map(g=>'<section id="'+g.id+'" class="ll-name-category" aria-labelledby="'+g.id+'-title"><h2 id="'+g.id+'-title">'+escape(g.title)+'</h2><ul>'+
      g.items.map(item=>'<li'+(item.route==='mkt-visibility.html'?' id="mkt-visibility"':'')+'><a href="'+escape(item.route)+'">'+escape(item.name)+'</a></li>').join('')+
      '</ul></section>').join('');
}

async function read(url, options) {
  const response = await fetch(url,options);
  if (!response.ok) throw new Error('Directory feed unavailable');
  return response.json();
}

async function refreshDirectory() {
  const root = document.querySelector('#local-business-directory');
  const seed = document.querySelector('#local-directory-seed');
  if (!root || !seed) return;
  const request = {cache:'no-store'};
  const base = 'https://gvmwkltwrlqwbqegieum.supabase.co/rest/v1/';
  const key = 'sb_publishable_SFIrQ_kqkLQJdBNMnaRr3g_w6XWKaBJ';
  const [catalog, rows, routes] = await Promise.all([
    read(new URL('./category-listings.json',import.meta.url),request),
    read(base+'cc_ll_live_publications?select=business_id,route,public_content,directory,spotlight_pages,active,sites,site_placements',
         {...request,headers:{apikey:key}}),
    read(new URL('./live/business-routes.json',import.meta.url),request)
  ]);
  const groups = groupDirectory(JSON.parse(seed.textContent),catalog,rows,routes);
  const markup = directoryMarkup(groups);
  if (root.innerHTML !== markup && !root.contains(document.activeElement)) root.innerHTML = markup;
}

if (typeof document !== 'undefined') refreshDirectory().catch(()=>{ /* Keep the rendered directory available. */ });
