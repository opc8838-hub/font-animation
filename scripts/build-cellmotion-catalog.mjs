// Transitional read-only bridge: the existing gallery remains authoritative.
// Run after gallery entries change. Never executes the gallery's browser code.
import { readFile, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const site = new URL('../site/', import.meta.url);
const source = await readFile(new URL('gallery.js', site), 'utf8');
const literal = source.match(/const effects = (\[[\s\S]*?\n\]);/)?.[1];
if (!literal) throw new Error('Gallery catalog declaration not found');
const rows = JSON.parse(literal.replace(/,\s*]/g, ']'));
const pendingLiteral = source.match(/const pendingRelease = (\[[\s\S]*?\n\]);/)?.[1];
if (!pendingLiteral) throw new Error('pendingRelease list not found');
const pendingIds = JSON.parse(pendingLiteral.replace(/,\s*]/g, ']'));
const pendingRelease = new Set(pendingIds);
if (pendingRelease.size !== pendingIds.length) throw new Error('Duplicate id in pendingRelease');
const knownIds = new Set(rows.map((row) => row[0]));
for (const id of pendingRelease) {
  if (!knownIds.has(id)) throw new Error(`Unknown pending effect: ${id}`);
}
const videos = {
  "oddball":"oddball-card",
  "dither-ascii":"dither-ascii-card",
  "video-compare":"video-compare-card",
  "creatorstudio":"creatorstudio-card",
  "focuswheel":"focuswheel-card",
  "gradienttype":"gradienttype-card",
  "glyphrelay":"glyphrelay-card",
  "wordgather":"wordgather-card",
  "focusportal":"focusportal-card",
  "rapidsequence":"rapidsequence-card",
  "colorcanvas":"colorcanvas-card",
  "terminalbrand":"terminalbrand-card",
  "phrasebuild":"phrasebuild-card",
  "searchtyping":"searchtyping-card",
  "textswell":"textswell-card",
  "construct":"construct-card",
  "crash":"crash-card",
  "snap":"snap-card",
  'paper-type':'paper-type-card',
  glasswalkers:'glasswalkers-card',
  'letter-slices':'letter-slices-card',
  'metallic-text':'metallic-text-card',
  'bubble-frame':'bubble-frame-card',
  fluedit:'fluedit-card',
  'glass-icon-reveal':'glass-icon-reveal-card',
  'ascii-sharks':'ascii-sharks-card',
  blockflow:"blockflow-card",patentcount:"patentcount-card",botvoice:"botvoice-card",patentwall:"patentwall-card",animalwave:"animalwave-card",
  "thermal-profile":"thermal-profile-card",
  typepour: "typepour-card",
  'card-login':'card-login-card', carddeck:'carddeck-card',
  spotlight:'spotlight-card', switchdrop:'switchdrop-card',
  curvedgallery:'curvedgallery-card',
  zerogflip:'zerogflip-card', letterpulse:'letterpulse-1920x1080',
  prosvg:'prosvg-card', citystack:'citystack-card',
  continuation:'continuation-card-centered', 'split-flip':'split-flip-card', iconburst:'iconburst-card', glyphmorph:'glyphmorph-card',
  sproutshift:'sproutshift-wide-card', mistlift:'mistlift-wide-card', typecascade:'typecascade-wide-card',
  dotresolve:'dotresolve-wide-card', glyphreveal:'glyphreveal-wide-card', currentwall:'water-flow-card',
  verticalwall:'vertical-rise-card', beforeafter:'beforeafter-card', shutterafter:'shutterafter-card',
  pathwriter:'pathwriter-card', ribbonink:'ribbon-ink-card', scrapbin:'delete-card',
  colorrecompose:'color-recompose-card', impactbuild:'impactbuild-card', typegarden:'typegarden-card'
};
const media = new Set(['patentcount','botvoice','patentwall','animalwave','video-compare','curvedgallery','mediacascade','beforeafter','shutterafter','phoneframe','laptopframe','orbitgallery','moodboard']);
// Newest releases first, shown on the homepage as 最近上新. Dates are the public release of each editor.
const recent = [
  ["vinyl-deck","2026-12-09"],
  ["film-editions","2026-12-05"],
  ["hand-catch","2026-11-20"],
  ["prism-road","2026-11-19"],
  ["paper-type","2026-11-08"],
  ["oddball","2026-11-07"],
  ["bubble-frame","2026-11-04"],
  ["glasswalkers","2026-11-03"],
  ["letter-slices","2026-11-03"],
  ["live-portal","2026-10-30"],
  ["dither-ascii","2026-10-28"],
  ["metallic-text","2026-10-28"],
  ["glass-icon-reveal","2026-10-23"],
  ["fluedit","2026-10-23"],
  ["ascii-sharks","2026-10-20"], ["blockflow","2026-10-19"], ["patentcount","2026-10-19"],
  ["botvoice","2026-10-19"], ["patentwall","2026-10-19"], ["animalwave","2026-10-19"],
  ["thermal-profile","2026-10-15"],
  ['video-compare','2026-10-14'],
  ["typepour","2026-10-14"],

  ['switchdrop','2026-10-12'],
  ['card-login','2026-10-10'], ['carddeck','2026-10-10'], ['spotlight','2026-10-10'],
  ['curvedgallery','2026-10-09'],
  ['zerogflip','2026-10-06'], ['typegarden','2026-10-06'],
  ['citystack','2026-10-06'], ['prosvg','2026-10-06'], ['letterpulse','2026-09-27'],
  ['split-flip','2026-09-07'], ['glyphreveal','2026-09-04'], ['typecascade','2026-09-02'], ['sproutshift','2026-09-02'],
  ['mistlift','2026-09-02'], ['dotresolve','2026-09-02'], ['ribbonink','2026-09-01'], ['glyphmorph','2026-09-01']
];
for (const [id] of recent) if (!knownIds.has(id)) throw new Error(`Unknown recent effect: ${id}`);
const featured = ['prosvg','sproutshift','typecascade','dotresolve','glyphmorph','iconburst','pathwriter','letterpulse'];
// Keep the existing published entry routes and approved preview revisions when rebuilding.
const entryRoutes = { 'metallic-text':'metallic-text.html?from=gallery&v=20261116-water1', 'bubble-frame':'bubble-frame.html?from=gallery&v=20261104-bubble-release1', fluedit:'fluedit/?from=gallery&v=20261023-motion1', blockflow:'blockflow.html?from=gallery&v=20261127-upright1',patentcount:'patentcount.html?from=gallery&v=20261019-white3', 'ascii-sharks':'ascii-sharks.html?from=gallery&v=20261021-ocean-ink1', botvoice:'botvoice.html?from=gallery&v=20261019-archive4', patentwall:'patentwall.html?from=gallery&v=20261019-review2', animalwave:'animalwave.html?from=gallery&v=20261019-archive4', 'thermal-profile':'thermal-profile.html?from=gallery&v=20261015-release1', 'video-compare':'video-compare.html?v=20261015-vcompare12', index:'cylinder.html', 'card-login':'card-login.html?from=gallery&v=20261010-cards1', carddeck:'carddeck.html?from=gallery&v=20261010-cards1', spotlight:'spotlight.html?from=gallery&v=20261010-1', switchdrop:'switchdrop.html?from=gallery&v=20261012-round-hold1', curvedgallery:'curvedgallery.html?from=gallery&v=20261010-ai1', prosvg:'prosvg.html?from=gallery&v=20261005-1', citystack:'citystack.html?from=gallery&v=20261006-1', typegarden:'typegarden.html?from=gallery&v=20261006-1' };
entryRoutes['letter-slices'] = 'letter-slices.html?from=gallery&v=20261103-layout-ai1';
entryRoutes.oddball = 'oddball.html?from=gallery&v=20261107-entry1';
entryRoutes.glasswalkers = 'glasswalkers.html?from=gallery&tracking=feet&v=20261103-release-ai1';
entryRoutes['paper-type'] = 'paper-type.html?from=gallery&v=20261108-release1';
entryRoutes['live-portal'] = 'live-portal.html?from=gallery&v=20261030';
entryRoutes['dither-ascii'] = 'dither-ascii.html?from=gallery&v=20261029-fullcard1';
const previewRevisions = { 'dither-ascii':'20261029-fullcard1', 'metallic-text':'20261104-laser1', 'bubble-frame':'20261104-bubble-release1', 'glass-icon-reveal':'20261023-glass2', 'ascii-sharks':'20261021-ocean-ink1', oddball:'20261020-ink2',blockflow:'20261127-upright1',patentcount:'20261019-white3', patentwall:'20261019-review2', 'video-compare':'20261015-vcompare12', 'card-login':'20261020-white-covers1',carddeck:'20261020-white-covers1',typegarden:'20261020-white-covers1',typepour:'20261020-wide1',spotlight:'20261010-1',switchdrop:'20261012-round-hold1',curvedgallery:'20261009-4', iconburst:'20260926-5', zerogflip:'20261006' };
previewRevisions['letter-slices'] = '20261102-refraction1';
previewRevisions.glasswalkers = '20261103-knee5';
previewRevisions['paper-type'] = '20261105-1';
const videoRevisions = { switchdrop:'20261012-round-hold1' };
async function exists(path) { try { await access(new URL(path, site)); return true; } catch { return false; } }
const showcases = {
  "vinyl-deck": {
    href: "vinyl-deck.html?from=gallery",
    poster: "final_vinyl-deck.png",
    video: "vinyl-deck/card.mp4",
    showcase: true,
    descriptor: "effects/vinyl-deck.component.json",
    webComponent: { preview: "vinyl-deck.html", descriptor: "effects/vinyl-deck.component.json" }
  },
  "film-editions": {
    "href": "film-editions.html?from=gallery",
    "poster": "film-editions/previews/poster.jpg",
    "video": "film-editions/previews/card.mp4?v=20261208-perf1",
    "showcase": true,
    "descriptor": "effects/film-editions.component.json"
  },
  "hand-catch": {
    "href": "hand-catch.html?from=gallery",
    "poster": "hand-catch/previews/hand-catch-poster.png",
    "video": "hand-catch/previews/hand-catch-card.mp4?v=20261208-perf1",
    "showcase": "video",
    "descriptor": "effects/hand-catch.component.json"
  },
  "prism-road": {
    "href": "prism-road.html?from=gallery",
    "poster": "prism-road/previews/prism-road-poster.jpg",
    "video": "prism-road/previews/prism-road-card.mp4?v=20261208-perf1",
    "showcase": true,
    "descriptor": "effects/prism-road.component.json"
  }
};
const effects = [];
for (const [id,name,english,group,description] of rows) {
  const href = `${id === 'flash' ? 'flash-scenes' : id}.html`;
  if (!await exists(href)) throw new Error(`Missing editor: ${href}`);
  let poster = null;
  if (id === 'fluedit') poster = 'fluedit/preview.png';
  if (id === 'live-portal') poster = 'live-portal/previews/live-portal-poster.png?v=20261030';
  if (await exists(`assets/cellmotion/poster-${id}.jpg`)) poster=`assets/cellmotion/poster-${id}.jpg`;
  for (const ext of ['svg','png']) if (!poster && await exists(`final_${id}.${ext}`)) { poster=`final_${id}.${ext}`; break; }
  let video = videos[id] ? `assets/previews/${videos[id]}.mp4` : null;
  if (id === 'live-portal') video = 'live-portal/previews/live-portal-card.mp4?v=20261030';
  if (video && !await exists(video)) throw new Error(`Missing preview: ${video}`);
  if (previewRevisions[id]) { if (poster) poster += `?v=${previewRevisions[id]}`; if (video) video += `?v=${videoRevisions[id] || previewRevisions[id]}`; }
  if(video) video=video.split("?")[0]+"?v=20261208-perf1";
  effects.push({
    id,name,english,description,
    category:media.has(id)?'media':group,
    href:entryRoutes[id] || href,poster,video,
    ...(['blockflow','patentcount','botvoice','patentwall','animalwave','ascii-sharks','dither-ascii'].includes(id)?{webComponent:{preview:`archive-motion-demo.html?effect=${id}`,descriptor:`effects/${id}.component.json`}}:{}),
    ...(id === 'live-portal'?{webComponent:{preview:'live-portal/index.html?scheme=a',descriptor:'effects/live-portal.component.json'}}:{}),
    ...(['thermal-profile','typepour','video-compare','glass-icon-reveal','metallic-text','letter-slices','glasswalkers'].includes(id)?{webComponent:{preview:`typecascade-component-demo.html?effect=${id}`,descriptor:`effects/${id}.component.json`}}:{}),
    ...(['card-login','carddeck'].includes(id)?{webComponent:{preview:`cardmotion-component-demo.html?effect=${id}`,descriptor:`effects/${id}.component.json`}}:{}),
    ...showcases[id],
    status:pendingRelease.has(id)?'pending':'ready'
  });
}
const catalog = {schemaVersion:1,source:'gallery.js',featured,recent:recent.map(([id,date])=>({id,date})),effects};
await writeFile(new URL('cellmotion-catalog.json',site),JSON.stringify(catalog,null,2)+'\n');
console.log(`Validated ${effects.length} effects → ${fileURLToPath(new URL('cellmotion-catalog.json',site))}`);
