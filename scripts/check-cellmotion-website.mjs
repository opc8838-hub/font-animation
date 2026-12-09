// Scoped static checks for the new website shell, not an effect/export audit.
import assert from 'node:assert/strict';
import {readFile,stat,readdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const site=new URL('../site/',import.meta.url);
const pages=['index.html','cellmotion-components.html','cellmotion-editors.html'];
let checked=0;
for(const page of pages){
  const html=await readFile(new URL(page,site),'utf8');
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
  assert.equal(new Set(ids).size,ids.length,`${page}: duplicate IDs`);
  for(const id of ['main','catalog-grid','catalog-error'])assert(ids.includes(id),`${page}: missing ${id}`);
  for(const [,value]of html.matchAll(/\b(?:src|href)="([^"]+)"/g)){
    if(/^(?:https?:|data:|#)/.test(value)||value==='./')continue;
    const target=new URL(value,site);target.search='';target.hash='';
    if(target.pathname.endsWith('/'))target.pathname+='index.html';
    assert((await stat(fileURLToPath(target))).isFile(),`${page}: missing ${value}`);checked++;
  }
  assert(html.includes('site-preferences.js'),`${page}: missing global language/theme controls`);
  assert(html.includes('cellmotion.js'),`${page}: missing shared website script`);
  assert(/assets\/cellmotion\/logo-(?:web\.webp|original-transparent\.png)/.test(html),`${page}: transparent logo required`);
}
const home=await readFile(new URL(pages[0],site),'utf8');
assert(home.includes('data-home-preview="true"'),'Homepage must remain a small preview, not full catalog');
assert(home.includes('hero-immersive'),'Full-screen Hero missing');
assert(!home.includes('id="search"'),'Full search belongs in the separate library');
const library=await readFile(new URL(pages[1],site),'utf8');
assert(library.includes('id="web-planned"'),'Do not imply unshipped web components are available');
const catalog=JSON.parse(await readFile(new URL('cellmotion-catalog.json',site),'utf8'));
assert.equal(new Set(catalog.effects.map(effect=>effect.id)).size,catalog.effects.length);
const gallerySource=await readFile(new URL('gallery.js',site),'utf8');
const pendingLiteral=gallerySource.match(/const pendingRelease = (\[[\s\S]*?\n\]);/)?.[1];
assert(pendingLiteral,'gallery.js is missing pendingRelease');
const pendingIds=JSON.parse(pendingLiteral.replace(/,\s*]/g,']'));
const categories=new Set(['type','graphic','media','flow','space','physics']);
for(const effect of catalog.effects){
  assert(categories.has(effect.category),`${effect.id}: category must stay a real content category`);
  assert(effect.status==='pending'||effect.status==='ready',`${effect.id}: missing release status`);
}
assert.deepEqual(catalog.effects.filter(effect=>effect.status==='pending').map(effect=>effect.id).sort(),[...pendingIds].sort(),'Catalog pending set must match gallery.js pendingRelease');
for(const id of catalog.featured||[]){
  assert.equal(catalog.effects.find(effect=>effect.id===id)?.status,'ready',`${id} is featured while still pending`);
}
for(const effect of catalog.effects){
  if(effect.webComponent)for(const value of Object.values(effect.webComponent)){
    const target=new URL(value,site);target.search='';target.hash='';
    assert((await stat(fileURLToPath(target))).isFile(),`${effect.id}: missing verified web component file`);checked++;
  }
  for(const field of ['href','poster','video'])if(effect[field]){
    const target=new URL(effect[field],site);target.search='';target.hash='';
    const targetStat=await stat(fileURLToPath(target));
    assert(targetStat.isFile()||(targetStat.isDirectory()&&(await stat(fileURLToPath(new URL('index.html',target)))).isFile()),`${effect.id}: missing ${field}`);checked++;
  }
}
console.log(`PASS: ${pages.length} pages, ${catalog.effects.length} catalog entries, ${checked} file references. Browser and export behavior are separate checks.`);

const ready=catalog.effects.filter(e=>e.status==='ready');assert(ready.length>0);
const sizes=[];for(const effect of ready){assert(effect.video,`${effect.id}: video required`);const bytes=(await stat(new URL(effect.video.split('?')[0],site))).size;assert(bytes<=550000,`${effect.id}: video too large (${bytes})`);sizes.push([effect.id,bytes]);}
const total=sizes.reduce((n,[,bytes])=>n+bytes,0);assert(total<=15000000,`Total preview bytes: ${total}`);console.log(`PASS: ${ready.length}/${ready.length} ready videos, ${total} bytes`);console.table(sizes.sort((a,b)=>b[1]-a[1]).slice(0,10));
const media=JSON.parse(await readFile(new URL('assets/cellmotion/home-media.json',site),'utf8'));let thumbnails=0;
for(const effect of catalog.effects){assert(effect.poster,`${effect.id}: no poster`);const bare=effect.poster.split('?')[0];if(bare.endsWith('.svg'))continue;const thumb=media.posters[bare];assert(thumb&&thumb.endsWith('.webp'),`${effect.id}: missing WebP`);assert.equal(media.posters[effect.poster],thumb);assert((await stat(new URL(thumb,site))).size<=80000,`${effect.id}: thumbnail too large`);thumbnails++;}
assert(!/cache\s*:\s*['"]reload['"]/.test(await readFile(new URL('site-preferences.js',site),'utf8')));
for(const name of ['_headers','sw.js'])assert((await stat(new URL(name,site))).isFile());
async function checkSize(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const url=new URL(encodeURIComponent(entry.name)+(entry.isDirectory()?'/':''),dir);if(entry.isDirectory())await checkSize(url);else assert((await stat(url)).size<=25*1024**2,`Pages size limit: ${url.href}`);}}await checkSize(site);console.log(`PASS: ${thumbnails} WebP + ${catalog.effects.length-thumbnails} SVG covers, dictionary, cache files, Pages size limit.`);
