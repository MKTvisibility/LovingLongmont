import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const read=p=>fs.readFileSync(p,'utf8');
const rows=JSON.parse(read(process.argv[2]));
const tmp=fs.mkdtempSync('pilot-fixtures-');
function run(data,ok=true){
 const file=tmp+'/input.json';fs.writeFileSync(file,JSON.stringify(data));
 const r=spawnSync(process.execPath,['pilot/build.mjs',file],{encoding:'utf8'});
 assert.equal(r.status===0,ok,r.stderr);return r.stdout.trim()
}
const first=run(rows),files=fs.readdirSync(first);
assert.equal(files.length,5);
const snapshot=dir=>files.map(p=>read(dir+'/'+p));
const baseline=snapshot(first);
for(const h of baseline){
 assert.equal(h.match(/<h1\b/g)?.length,1);
 assert.equal(h.match(/class="bp-profile"/g)?.length,1);
 assert(!h.includes('Loading business information'));
 assert(JSON.parse(h.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]).description);
 const main=h.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
 for(const img of main.match(/<img[^>]+>/g)||[])assert(/alt="[^"]+"/.test(img));
}
run([],false);run([...rows.slice(1),rows[1]],false);
const copy=structuredClone(rows);copy[0].content.description='';run(copy,false);
assert.deepEqual(snapshot(first),baseline);
const edited=structuredClone(rows);edited[0].content.private_notes='TEST PRIVATE';
assert.deepEqual(snapshot(run(edited)),baseline);
edited[0].content.description+=' <test>';
const changed=snapshot(run(edited));assert.equal(changed.filter((x,i)=>x!==baseline[i]).length,1);
assert(changed.some(h=>h.includes('&lt;test&gt;')));
console.log('Passed',files);