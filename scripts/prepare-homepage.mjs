// Keep editable CSS files as the source; inline homepage styles in the published artifact.
import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const siteRoot = path.resolve(process.argv[2] || 'site');
const media = JSON.parse(await readFile(path.join(siteRoot, 'assets/cellmotion/home-media.json'), 'utf8'));
const catalog = JSON.parse(await readFile(path.join(siteRoot, 'cellmotion-catalog.json'), 'utf8'));
const inline = value => JSON.stringify(value).replace(/</g, '\\u003c');
for (const name of ['index.html','cellmotion-components.html','cellmotion-editors.html']) {
  const entry=path.join(siteRoot,name); let html=await readFile(entry,'utf8');
  const links=[...html.matchAll(/<link\s+rel="stylesheet"\s+href="([^"?]+)(?:\?[^"\s]*)?"\s*\/?>(?:\r?\n)?/g)];
  for(const [tag,href] of links){
    const file=path.resolve(siteRoot,href);
    if(!file.startsWith(siteRoot+path.sep))throw new Error('Stylesheet outside site: '+href);
    const css=await readFile(file,'utf8');
    if(/<\/style/i.test(css))throw new Error('Unsafe style terminator: '+href);
    html=html.replace(tag,`<style data-source="${href}">\n${css}\n</style>\n`);
  }
  html=html.replace(/<script data-home-media>[\s\S]*?<\/script>\s*/g,'').replace(/<link data-card-preload[^>]*>\s*/g,'').replace(/<script data-sw-register>[\s\S]*?<\/script>\s*/g,'');
  const first=name.includes('components')||name.includes('editors') ? catalog.featured.slice(0,6) : catalog.recent.slice(0,6).map(e=>e.id);
  const preloads=first.map(id=>catalog.effects.find(e=>e.id===id)?.poster).filter(Boolean).map(url=>media.posters[url]||media.posters[url.split('?')[0]]||url);
  if(name==='index.html')preloads.unshift('assets/cellmotion/hero-poster.jpg');
  const markup=[...new Set(preloads)].map(url=>`<link data-card-preload rel="preload" as="image" href="${url.replace(/&/g,'&amp;')}">`).join('\n');
  html=html.replace('</head>',`<script data-home-media>window.CellMotionMedia=${inline(media)};window.CellMotionCatalog=${inline(catalog)};</script>\n${markup}\n<script data-sw-register>if('serviceWorker' in navigator&&!new URLSearchParams(location.search).has('nosw'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));</script>\n</head>`);
  await writeFile(entry,html); console.log(name+': inlined '+links.length+' stylesheets');
}
async function files(dir){const result=[];for(const entry of await readdir(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory())result.push(...await files(file));else result.push(file);}return result;}
// Apply lightweight shared dependencies to every root editor in the published artifact.
for (const file of await files(siteRoot)) {
  if (!file.endsWith('.html')) continue;
  const prefix=path.relative(path.dirname(file),siteRoot).split(path.sep).join('/');
  const lazy=(prefix?prefix+'/':'')+'js/lazy-h264-mp4-encoder.js?v=20261208-perf1';
  const original = await readFile(file, 'utf8');
  let ready = original
    .replace(/src=(["'])[^"']*h264-mp4-encoder\.web\.js(?:\?[^"']*)?\1/g, `src="${lazy}"`)
    .replace(/assets\/cellmotion\/logo-original-transparent\.png(?:\?[^"'\s<>]*)?/g, 'assets/cellmotion/logo-web.webp?v=20261028-ready1')
    .replace(/assets\/cellmotion\/logo-dark-original\.png(?:\?[^"'\s<>]*)?/g, 'assets/cellmotion/logo-dark-web.webp?v=20261028-ready1')
    .replace(/(cellmotion|site-preferences)\.js(?:\?[^"'\s<>]*)?/g, '$1.js?v=20261222-perf2')
    .replace(/shared-fonts\.css(?:\?[^"'\s<>]*)?/g, source => source.includes('?') ? source : 'shared-fonts.css?v=20261208-perf1')
    .replace(/shared-font-library\.js(?:\?[^"'\s<>]*)?/g, 'shared-font-library.js?v=20261108-papyrus-release1')
    .replace(/href=(["'])([^"'<>\s]+\.css)(\?[^"']*)?\1/g, (tag, quote, css, revision) => `href="${css}${revision || '?v=20261028-ready1'}"`);
  // These editors have only ordered external scripts in their bodies; secure-context head scripts remain synchronous.
  if(['oddball.html','dither-ascii.html','video-compare.html','typecascade.html','paper-type.html'].includes(path.basename(file))){
    const body=ready.indexOf('<body');if(body>=0)ready=ready.slice(0,body)+ready.slice(body).replace(/<script\b(?=[^>]*\bsrc=)(?![^>]*\b(?:defer|async)\b)/g,'<script defer');
  }
  if (!ready.includes('data-https-upgrade')) ready = ready.replace('<head>', '<head>\n<script data-https-upgrade>if(location.protocol==="http:" && /(^|\\.)cellmotion\\.cn$/.test(location.hostname))location.replace("https://"+location.host+location.pathname+location.search+location.hash);</script>');
  if (!ready.includes('data-pulse')) ready = ready.replace('</head>', '<script defer data-pulse src="/pulse.js"></script>\n</head>');
  if (ready !== original) await writeFile(file, ready);
}

// Legacy CSS aliases must use the same progressive fonts as the shared catalog.
const fontMap = JSON.parse(await readFile(path.join(siteRoot, 'assets/fonts/editor-font-map.json'), 'utf8'));
for (const name of await readdir(siteRoot)) {
  if (!name.endsWith('.css')) continue;
  const file = path.join(siteRoot, name), original = await readFile(file, 'utf8');
  const ready = original.replace(/@font-face\s*\{[^}]+\}/g, face => {
    const source = face.match(/src\s*:\s*url\(["']?([^"')]+)["']?\)/)?.[1];
    const font = fontMap[source];
    if (!font) return face;
    const clean = face.replace(/unicode-range\s*:[^;}]+;?/g, '').replace(/font-display\s*:[^;}]+;?/g, '');
    return [[font.preview,font.previewRange],[font.full,font.fullRange]].filter(([url,range])=>url&&range).map(([url,range]) =>
      clean.replace(/src\s*:[^;}]+/, 'src:url("'+url+'") format("'+(url.endsWith('.woff2')?'woff2':url.endsWith('.ttf')?'truetype':'opentype')+'")')
        .replace(/;?\s*\}$/, ';font-display:swap;unicode-range:'+range+'}')
    ).join('\n');
  });
  if (ready !== original) await writeFile(file, ready);
}

// Fail before either GitHub Pages or Cloudflare Pages attempts to upload an oversized file.
for(const file of await files(siteRoot)){const {size}=await stat(file);if(size>25*1024*1024)throw new Error(`Cloudflare Pages 25 MiB limit exceeded: ${path.relative(siteRoot,file)} (${size} bytes)`);}
