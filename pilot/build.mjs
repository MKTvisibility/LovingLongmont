// Offline five-page build. Run from repository root with node pilot/build.mjs approved.json
// Input is an array of {business_id, content} from active Loving Longmont publications only.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {renderProfile} from '../assets/live/profile-view.mjs';
const read=p=>fs.readFileSync(p,'utf8'), json=p=>JSON.parse(read(p));
const pages=["open-theory-cove.html","barbed-wire-books.html","scoops-on-the-corner.html","5280-staffing-solutions.html","shoes-brews.html"];
const fields=["name","description","story","categories","tagline","website","phone","address","email","gallery","image_url","services","social_urls","service_area","photographer"];
const pick=(o,keys)=>Object.fromEntries(keys.filter(k=>o[k]!=null).map(k=>[k,o[k]]));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
class Element{
 constructor(tag){this.tag=tag;this.dataset={};this.childNodes=[]}
 get ownerDocument(){return {createElement:t=>new Element(t)}}
 get classList(){return {add:c=>this.className=[this.className,c].filter(Boolean).join(' ')}}
 append(...nodes){this.childNodes.push(...nodes)}
 replaceChildren(){this.childNodes=[]}
 addEventListener(){} // Browser-only handlers require separate interaction QA.
 html(){
 const attrs=Object.entries(pick(this,['className','id','src','href','target','rel','alt','loading']));
 for(const [k,v] of Object.entries(this.dataset))attrs.push(['data-'+k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()),v]);
 const open='<'+this.tag+attrs.map(([k,v])=>' '+(k==='className'?'class':k)+'="'+esc(v)+'"').join('')+'>';
 return this.tag==='img'?open:open+esc(this.textContent??'')+this.childNodes.map(n=>n.html()).join('')+'</'+this.tag+'>'
 }}
const rows=json(process.argv[2]),catalog=json('assets/visual-catalog.json'),verified=Object.values(json('assets/live/verified-profiles.json'));
assert.equal(rows.length,pages.length);
const output=new Map(),seen=new Set();
for(const page of pages){
 let html=read(page);
 const id=html.match(/data-ll-profile="([^"]+)"/)[1];
 assert(!seen.has(id));seen.add(id);
 const matches=rows.filter(r=>r.business_id===id);assert.equal(matches.length,1);
 const b={...pick(verified.find(x=>x.id===id)||{},['visit_url','visit_label','contact_url','events_url','phone_contact_mode','logo_background','logo_alt']),...pick(matches[0].content,fields),id};
 assert(b.name.trim()&&b.description.trim());
 b.gallery=(b.gallery||[]).map(x=>pick(x,['url','alt','caption','enabled']));
 const root=new Element('main');root.dataset.llProfile=id;root.className='bp-main';root.id='business-profile';
 renderProfile(root,b,catalog);
 const body=root.html();assert(body.includes(esc(b.description))&&!body.includes('file:///'));
 const url='https://lovinglongmont.com/'+page;
 const schema={'@context':'https://schema.org','@type':page==='open-theory-cove.html'?'Organization':page==='barbed-wire-books.html'?'BookStore':'LocalBusiness',name:b.name,url,description:b.description};
 if(b.address)schema.address=b.address;
 if(b.phone)schema.telephone=b.phone;
 let head='<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>';
 if(!html.includes('rel="canonical"'))head+='<link rel="canonical" href="'+url+'">';
 if(!/name="description"/i.test(html))head+='<meta name="description" content="'+esc(b.description)+'">';
 html=html.replace(/<main\b[^>]*data-ll-profile[^>]*>[\s\S]*?<\/main>/,()=>body)
 .replace(/<script[^>]*src="assets\/live\/live-page\.mjs[^"]*"[^>]*><\/script>/,'')
 .replace('</head>',()=>head+'</head>');
 assert(html.includes(body)&&!html.includes('live-page.mjs')&&html.includes(url));
 assert.equal((html.match(/<video\b/g)||[]).length,(read(page).match(/<video\b/g)||[]).length);
 output.set(page,html);
}
const dir=fs.mkdtempSync('pilot-output-');
for(const [p,h] of output)fs.writeFileSync(dir+'/'+p,h);
console.log(dir);