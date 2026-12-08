const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'cellmotion-publish-cache-'));
try {
  const write = (name, text) => { const file = path.join(root, name); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); };
  write('index.html', '<head><link rel="stylesheet" href="home.css"></head>');
  write('cellmotion-components.html', '<head><link rel="stylesheet" href="home.css"></head>');
  write('cellmotion-editors.html', '<head><link rel="stylesheet" href="home.css"></head>');
  write('cellmotion-catalog.json', '{"effects":[],"featured":[],"recent":[]}');
  write('nested/index.html', '<head></head><body><script src="../js/h264-mp4-encoder.web.js"></script></body>');
  write('home.css', 'body{margin:0}');
  write('assets/cellmotion/home-media.json', '{}');
  write('assets/fonts/editor-font-map.json', '{}');
  write('metallic-text.html', '<head><link rel="stylesheet" href="shared-fonts.css?v=spacing-fix"><link rel="stylesheet" href="metallic-text.css?v=approved"><link rel="stylesheet" href="unversioned.css"></head>');
  execFileSync(process.execPath, [path.resolve(__dirname, '../scripts/prepare-homepage.mjs'), root]);
  const published = fs.readFileSync(path.join(root, 'metallic-text.html'), 'utf8');
  assert.ok(published.includes('shared-fonts.css?v=spacing-fix'), 'Publishing must preserve an explicit font cache revision');
  assert.ok(published.includes('metallic-text.css?v=approved'), 'Publishing must preserve an explicit editor CSS revision');
  assert.ok(published.includes('unversioned.css?v=20261028-ready1'), 'Unversioned CSS retains the publication fallback');
  for(const page of ['index.html','cellmotion-components.html','cellmotion-editors.html']){const html=fs.readFileSync(path.join(root,page),'utf8');assert.ok(html.includes('window.CellMotionCatalog='));assert.ok(html.includes('window.CellMotionMedia='));assert.ok(html.includes('<style data-source="home.css">'));}
  const nested=fs.readFileSync(path.join(root,'nested/index.html'),'utf8');assert.ok(nested.includes('../js/lazy-h264-mp4-encoder.js'));
  execFileSync(process.execPath,[path.resolve(__dirname,'../scripts/prepare-homepage.mjs'),root]);assert.equal(fs.readFileSync(path.join(root,'metallic-text.html'),'utf8'),published);
  console.log('PASS: publication retains explicit font/editor cache revisions and versions unversioned CSS');
} finally { fs.rmSync(root, { recursive: true, force: true }); }
