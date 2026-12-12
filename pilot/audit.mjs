import {groupDirectory} from '../assets/local-directory.mjs';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8'),json=p=>JSON.parse(read(p));
const html=read('businesses.html'),map=read('sitemap.xml');
const seed=JSON.parse(html.match(/id="local-directory-seed">([\s\S]*?)<\/script>/)[1]);
const items=groupDirectory(seed,json('assets/category-listings.json'),json(process.argv[2]),json('assets/live/business-routes.json')).flatMap(g=>g.items);
const paths=new Set(items.map(x=>x.route));
console.log(items.length,paths.size,[...paths].filter(x=>!map.includes('/'+x+'<')),[...paths].filter(x=>!html.includes('href="'+x+'"')).length);