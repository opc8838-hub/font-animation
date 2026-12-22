const $ = (selector) => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const categoryNames = {all:'全部动效',type:'文字排版',graphic:'图标与图形',media:'图片与媒体',flow:'流动与路径',space:'立体空间',physics:'物理粒子',pending:'待上新'};
const isPending = (effect) => effect?.status === 'pending';
function inCategory(effect, category) {
  if (category === 'pending') return isPending(effect);
  if (isPending(effect)) return false;
  return category === 'all' || effect.category === category;
}
const escapeHTML = (text) => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const mediaURL = (url) => (/(?:[?&])v=/.test(url) ? url : `${url}${url.includes('?') ? '&' : '?'}v=20261208-perf1`);
const posterURL = url => window.CellMotionMedia?.posters?.[url] || window.CellMotionMedia?.posters?.[url.split('?')[0]] || url;
// Native lazy loading may fetch images several screens ahead; keep previews close to view.
const posterObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const image = entry.target;
    if (!image.isConnected) { posterObserver.unobserve(image); continue; }
    if (!entry.isIntersecting) continue;
    image.src = image.dataset.posterSrc;
    delete image.dataset.posterSrc;
    posterObserver.unobserve(image);
  }
}, { rootMargin: '160px 0px' });
function observePosters(root) {
  root.querySelectorAll('img[data-poster-src]').forEach(image => posterObserver.observe(image));
}
const previewLastUsed=new WeakMap();
const play = async (video) => { try {
  previewLastUsed.set(video,performance.now());
  if (!video.getAttribute('src') && video.dataset.src) video.src = mediaURL(video.dataset.src);
  if (!video.getAttribute('poster') && video.dataset.poster) video.poster = video.dataset.poster;
  await video.play(); return true;
} catch { return false; } };
let effects = [], featured = [], recent = [], activeCategory = 'all', limit = 12;
let activeUsage = 'all';
const ribbonSeed = [
  {id:'typegarden',name:'字园',href:'typegarden.html?from=gallery&v=20261006-1',poster:'assets/cellmotion/poster-typegarden.jpg?v=20261020-white-covers1',video:'assets/previews/typegarden-card.mp4?v=20261020-white-covers1'},
  {id:'letterpulse',name:'字阶',href:'letterpulse.html',poster:'final_letterpulse.svg',video:'assets/previews/letterpulse-1920x1080.mp4'},
  {id:'iconburst',name:'图标爆发',href:'iconburst.html',poster:'assets/cellmotion/poster-iconburst.jpg?v=20260926-5',video:'assets/previews/iconburst-card.mp4?v=20260926-5'},
  {id:'typecascade',name:'字倾',href:'typecascade.html',poster:'assets/cellmotion/poster-typecascade.jpg',video:'assets/previews/typecascade-wide-card.mp4'},
  {id:'dotresolve',name:'点解',href:'dotresolve.html',poster:'assets/cellmotion/poster-dotresolve.jpg',video:'assets/previews/dotresolve-wide-card.mp4'},
  {id:'glyphmorph',name:'字融',href:'glyphmorph.html',poster:'assets/cellmotion/poster-glyphmorph.jpg',video:'assets/previews/glyphmorph-card.mp4'},
  {id:'currentwall',name:'水流',href:'currentwall.html',poster:'assets/cellmotion/poster-currentwall.jpg',video:'assets/previews/water-flow-card.mp4'},
  {id:'pathwriter',name:'轨书',href:'pathwriter.html',poster:'assets/cellmotion/poster-pathwriter.jpg',video:'assets/previews/pathwriter-card.mp4'},
  {id:'sproutshift',name:'字芽',href:'sproutshift.html',poster:'assets/cellmotion/poster-sproutshift.jpg',video:'assets/previews/sproutshift-wide-card.mp4'},
  {id:'spotlight',name:'聚光',href:'spotlight.html?from=gallery&v=20261010-1',poster:'assets/cellmotion/poster-spotlight.jpg',video:'assets/previews/spotlight-card.mp4'},
  {id:'citystack',name:'城市字塔',href:'citystack.html?from=gallery&v=20261006-1',poster:'assets/cellmotion/poster-citystack.jpg',video:'assets/previews/citystack-card.mp4'},
  {id:'ribbonink',name:'流彩笔迹',href:'ribbonink.html',poster:'assets/cellmotion/poster-ribbonink.jpg',video:'assets/previews/ribbon-ink-card.mp4'},
  {id:'prosvg',name:'彩铸',href:'prosvg.html?from=gallery',poster:'final_prosvg.png',video:'assets/previews/prosvg-card.mp4'}
];
const homePreview = $('#catalog-grid')?.dataset.homePreview === 'true';
const capabilityLabels = $('#catalog-grid')?.dataset.capabilityLabels === 'true';
let selected = 0, autoRotate = !reduced.matches, featuredIntent = !reduced.matches, featureVisible = false;
const hero = $('#hero-video'), featureVideo = $('#featured-video');
let heroIntent=!reduced.matches, heroVisible=false;

if (hero) {
  if (matchMedia('(max-width: 760px)').matches && hero.dataset.mobileSrc) hero.dataset.src = hero.dataset.mobileSrc;
  if(reduced.matches)hero.pause();
  const sync=()=>{$('#hero-toggle').textContent=hero.paused?'▶':'Ⅱ';$('#hero-toggle').setAttribute('aria-label',hero.paused?'播放品牌视频':'暂停品牌视频');};
  hero.addEventListener('play',sync);hero.addEventListener('pause',sync);sync();
  $('#hero-toggle').addEventListener('click',()=>{heroIntent=hero.paused;heroIntent?play(hero):hero.pause();});
  new IntersectionObserver(([entry])=>{heroVisible=entry.isIntersecting;if(heroVisible&&heroIntent&&!document.hidden)play(hero);else hero.pause();},{threshold:.15}).observe(hero);
}

function initRibbon() {
  const ribbon=$('#motion-ribbon');if(!ribbon)return;
  if(ribbon.dataset.ready==='true')return;
  ribbon.dataset.ready='true';
  const items=ribbonSeed.map(seed=>effects.find(effect=>effect.id===seed.id)||seed).filter(effect=>effect?.video && !isPending(effect));
  $('#ribbon-track').innerHTML=items.map(effect=>`<a class="ribbon-card${effect.id==='iconburst'?' is-landscape':''}" href="${effect.href}" aria-label="打开${escapeHTML(effect.name)}${effect.showcase ? '展示页' : '编辑器'}"><span class="ribbon-placeholder" aria-hidden="true">${escapeHTML(effect.name)}</span><img data-poster-src="${posterURL(effect.poster)}" decoding="async" loading="lazy" alt="${escapeHTML(effect.name)}动效"><video data-src="${effect.video}" muted loop playsinline preload="none" aria-hidden="true"></video><span class="ribbon-name">${escapeHTML(effect.name)} ↗</span></a>`).join('');
  const cards=[...ribbon.querySelectorAll('.ribbon-card')];
  let width=ribbon.clientWidth, cardWidth=0, cardSizes=[], total=0, centers=[], offset=0, previous=0, raf=0, visible=false, hovered=false, focused=false, enabled=!reduced.matches;
  const videos=cards.map(card=>card.querySelector('video'));
  videos.forEach((video,index)=>{
    const card=cards[index];
    video.addEventListener('playing',()=>{if(video.dataset.active==='true')card.classList.add('is-playing');});
    ['waiting','stalled','error','emptied'].forEach(type=>video.addEventListener(type,()=>card.classList.remove('is-playing')));
  });
  const running=()=>enabled&&visible&&!hovered&&!focused&&!document.hidden;
  function size(){width=ribbon.clientWidth;const maxHeight=Math.max(100,ribbon.clientHeight-28);cardWidth=Math.max(225,Math.min(370,width*.235));cardSizes=cards.map(card=>{const isLandscape=card.classList.contains('is-landscape');const height=Math.min(isLandscape?cardWidth*9/16:cardWidth*.64,maxHeight);const cardWidthForCard=isLandscape?height*16/9:height/.64;card.style.width=`${cardWidthForCard}px`;card.style.height=`${height}px`;card.style.top=`${Math.max(8,(ribbon.clientHeight-height)/2)}px`;return {width:cardWidthForCard,height};});let cursor=0;centers=cardSizes.map(size=>{const center=cursor+size.width/2;cursor+=size.width+18;return center;});total=cursor;}
  function update(time=0){
    raf=0;
    const active=running();
    if(active&&previous)offset+=(Math.min(50,time-previous)/1000)*25;
    previous=time;
    cards.forEach((card,i)=>{
      const size=cardSizes[i];
      const x=((centers[i]-offset+total/2)%total+total)%total-total/2;
      const n=x/(width*.5), visibleCard=Math.abs(x)<width*.5+size.width*.6;
      card.style.visibility=visibleCard?'visible':'hidden';
      card.style.transform=`translate3d(${x-size.width/2}px,${-Math.min(1.8,n*n)*17}px,0) perspective(1050px) rotateY(${-n*19}deg) scaleY(${1+Math.min(1.8,n*n)*.23})`;
      const video=videos[i], shouldPlay=visibleCard&&enabled&&visible&&!document.hidden;
      if(shouldPlay&&video.dataset.active!=='true'){
        video.dataset.active='true';if(!video.getAttribute('src'))video.src=mediaURL(video.dataset.src);
        play(video).then(()=>{if(video.dataset.active!=='true')video.pause();trimPreviews();});
      }else if(!shouldPlay&&video.dataset.active==='true'){video.dataset.active='false';video.pause();card.classList.remove('is-playing');trimPreviews();}
    });
    if(active)raf=requestAnimationFrame(update);
  }
  function refresh(){cancelAnimationFrame(raf);previous=0;update();}
  const toggle=$('#ribbon-toggle');
  toggle.textContent=enabled?'Ⅱ 暂停轮转':'▶ 播放轮转';toggle.setAttribute('aria-pressed',String(enabled));
  toggle.addEventListener('click',()=>{enabled=!enabled;toggle.textContent=enabled?'Ⅱ 暂停轮转':'▶ 播放轮转';toggle.setAttribute('aria-pressed',String(enabled));refresh();});
  ribbon.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){hovered=true;refresh();}});
  ribbon.addEventListener('pointerleave',()=>{hovered=false;refresh();});
  ribbon.addEventListener('focusin',()=>{focused=true;refresh();});
  ribbon.addEventListener('focusout',event=>{if(!ribbon.contains(event.relatedTarget)){focused=false;refresh();}});
  new ResizeObserver(()=>{size();refresh();}).observe(ribbon);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh();},{threshold:.1}).observe(ribbon);
  document.addEventListener('visibilitychange',refresh);
  reduced.addEventListener('change',()=>{if(reduced.matches){enabled=false;toggle.textContent='?';toggle.setAttribute('aria-pressed','false');}refresh();});
  size();refresh();
  observePosters(ribbon);
}

function syncFeatureControls() {
  $('#featured-toggle').textContent=featureVideo.paused?'▶':'Ⅱ';
  $('#featured-toggle').setAttribute('aria-label',featureVideo.paused?'播放精选预览':'暂停精选预览');
  $('#rotation-toggle').textContent=`自动轮播 · ${autoRotate?'开':'关'}`;
  $('#rotation-toggle').setAttribute('aria-pressed',String(autoRotate));
}
function selectFeature(index, manual=false) {
  selected=(index+featured.length)%featured.length;
  const effect=featured[selected];
  if(manual){autoRotate=false;featuredIntent=true;}
  featureVideo.pause();
  featureVideo.src=mediaURL(effect.video);
  featureVideo.removeAttribute('poster');
  if(effect.poster)featureVideo.dataset.poster=posterURL(effect.poster);else delete featureVideo.dataset.poster;
  $('#featured-name').textContent=effect.name;
  $('#featured-en').textContent=effect.english.toUpperCase();
  $('#featured-description').textContent=effect.description;
  $('#featured-open').href=effect.href;
  featureVideo.setAttribute('aria-label',`${effect.name}动效预览`);
  $('#featured-progress').style.width='0%';
  $('#featured-error').hidden=true;
  document.querySelectorAll('.featured-choice').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===selected)));
  if(featuredIntent&&(featureVisible||manual)&&!document.hidden)play(featureVideo);
  syncFeatureControls();
}
function initFeatured() {
  if(!featureVideo)return;
  $('#featured-list').innerHTML=featured.map((effect,i)=>`<button class="featured-choice" data-index="${i}" aria-pressed="${i===0}"><span class="choice-number">${String(i+1).padStart(2,'0')}</span><span><span class="choice-name">${escapeHTML(effect.name)}</span><span class="choice-en">${escapeHTML(effect.english)}</span></span><span class="choice-arrow" aria-hidden="true">↗</span></button>`).join('');
  $('#featured-list').addEventListener('click',event=>{const button=event.target.closest('[data-index]');if(button)selectFeature(Number(button.dataset.index),true);});
  featureVideo.addEventListener('ended',()=>{if(autoRotate){selectFeature(selected+1);}else{featuredIntent=false;syncFeatureControls();}});
  featureVideo.addEventListener('timeupdate',()=>{$('#featured-progress').style.width=`${Number.isFinite(featureVideo.duration)?100*featureVideo.currentTime/featureVideo.duration:0}%`;});
  featureVideo.addEventListener('play',syncFeatureControls);featureVideo.addEventListener('pause',syncFeatureControls);
  featureVideo.addEventListener('error',()=>{$('#featured-error').hidden=false;featuredIntent=false;syncFeatureControls();});
  $('#featured-toggle').addEventListener('click',()=>{featuredIntent=featureVideo.paused;if(featuredIntent){if(featureVideo.ended)featureVideo.currentTime=0;play(featureVideo);}else featureVideo.pause();});
  $('#rotation-toggle').addEventListener('click',()=>{autoRotate=!autoRotate;if(autoRotate){featuredIntent=true;if(featureVideo.ended)selectFeature(selected+1);else play(featureVideo);}syncFeatureControls();});
  selectFeature(0);
  new IntersectionObserver(([entry])=>{featureVisible=entry.isIntersecting;if(featureVisible&&featuredIntent&&!document.hidden)play(featureVideo);else featureVideo.pause();},{threshold:.2}).observe(featureVideo);
}

const activePreviews = new Set();
const loadingPreviews = new Set();
const previewLimit=()=>navigator.connection?.saveData?4:innerWidth<=760?8:18;
const loadLimit=()=>navigator.connection?.saveData?2:innerWidth<=760?2:4;
function trimPreviews(){
  const loaded=[...document.querySelectorAll('.catalog-preview video[src],.recent-preview video[src],.ribbon-card video[src]')];
  const budget=innerWidth<=760?14:28;
  const distance=video=>{const r=video.getBoundingClientRect();return Math.max(0,-r.bottom,r.top-innerHeight,-r.right,r.left-innerWidth);};
  const idle=loaded.filter(v=>v.paused&&v.dataset.active!=='true'&&v.closest('[data-visible]')?.dataset.visible!=='true').sort((a,b)=>distance(b)-distance(a)||(previewLastUsed.get(a)||0)-(previewLastUsed.get(b)||0));
  for(let n=loaded.length-budget;n>0&&idle.length;n--){const v=idle.shift();v.removeAttribute('src');v.load();}
}
function refillPreviews() {
  if (document.hidden || reduced.matches) return;
  for (const preview of document.querySelectorAll('.catalog-preview[data-visible="true"],.recent-preview[data-visible="true"]')) {
    if (activePreviews.size >= previewLimit()) break;
    if (activePreviews.has(preview) || preview.dataset.userPaused === 'true' || Number(preview.dataset.previewRetries||0)>=3) continue;
    const video=preview.querySelector('video');
    if(!video)continue;
    const needsLoad=video.readyState<2;
    if(needsLoad && loadingPreviews.size>=loadLimit())continue;
    startCard(preview);
  }
}
function syncCard(preview,playing) {
  preview.classList.toggle('playing',playing);
  const button=preview.querySelector('.card-play');
  if(button){button.textContent=playing?'Ⅱ':'▶';button.setAttribute('aria-pressed',String(playing));}
}
function stopCard(preview,{remember=false}={}) {
  if(!preview)return;
  activePreviews.delete(preview);
  loadingPreviews.delete(preview);
  preview.dataset.playRequest=String(Number(preview.dataset.playRequest||0)+1);
  if(remember)preview.dataset.userPaused='true';
  preview.querySelector('video')?.pause();syncCard(preview,false);
}
function stopAllCards() {
  document.querySelectorAll('.catalog-preview').forEach(preview=>stopCard(preview));
}
async function startCard(preview,{manual=false}={}) {
  const video=preview?.querySelector('video');if(!video)return;
  if(manual){delete preview.dataset.userPaused;delete preview.dataset.previewRetries;}
  if(!manual&&!activePreviews.has(preview)&&activePreviews.size>=previewLimit())return;
  if(!manual&&(reduced.matches||preview.dataset.userPaused==='true'||preview.dataset.visible!=='true'||document.hidden))return;
  activePreviews.add(preview);
  const needsLoad=video.readyState<2;
  let releaseTimer=0;
  const releaseLoad=()=>{if(releaseTimer){clearTimeout(releaseTimer);releaseTimer=0;}if(loadingPreviews.delete(preview))refillPreviews();};
  if(needsLoad){loadingPreviews.add(preview);releaseTimer=setTimeout(releaseLoad,4000);}
  const request=String(Number(preview.dataset.playRequest||0)+1);preview.dataset.playRequest=request;
  if(!video.getAttribute('src'))video.src=mediaURL(video.dataset.src);
  const success=await play(video);
  releaseLoad();
  if(preview.dataset.playRequest!==request||(!manual&&preview.dataset.visible!=='true')){video.pause();return;}
  if(success){syncCard(preview,true);trimPreviews();}else{preview.dataset.previewRetries=String(Number(preview.dataset.previewRetries||0)+1);stopCard(preview);if(Number(preview.dataset.previewRetries)<3){video.load();setTimeout(refillPreviews,500);}}
}
const cardsObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
    const preview=entry.target;preview.dataset.visible=String(entry.isIntersecting);
    if(!entry.isIntersecting){stopCard(preview);delete preview.dataset.previewRetries;}
  }
  refillPreviews();
},{threshold:.18});
// 最近上新: a dense grid so many recent previews are visible at once. Videos load and play only on screen.
reduced.addEventListener('change',()=>{if(reduced.matches){for(const preview of [...activePreviews])stopCard(preview);}else refillPreviews();});
const recentObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
    const preview=entry.target;preview.dataset.visible=String(entry.isIntersecting);
    if(!entry.isIntersecting){stopCard(preview);delete preview.dataset.previewRetries;}
  }
  refillPreviews();
},{threshold:.18});
function recentCard(item,index) {
  const effect=item.effect, [, month, day]=item.date.split('-');
  const image=effect.poster?`<img data-poster-src="${posterURL(effect.poster)}" decoding="async" alt="${escapeHTML(effect.name)}动效封面" loading="lazy">`:`<span class="poster-fallback">${escapeHTML(effect.name)}</span>`;
  const video=effect.video?`<video data-src="${effect.video}" muted loop playsinline preload="none" aria-hidden="true"></video>`:'';
  return `<a class="recent-card${index===0?' is-newest':''}" href="${effect.href}" aria-label="打开${escapeHTML(effect.name)}${effect.showcase ? '展示页' : '编辑器'}"><span class="recent-preview">${image}${video}<span class="recent-badge">${item.date===recent[0]?.date?'NEW · ':''}${month}.${day}</span></span><span class="recent-caption"><strong>${escapeHTML(effect.name)}</strong><span data-no-translate>${escapeHTML(effect.english)}</span></span></a>`;
}
function initRecent() {
  const grid=$('#recent-grid');if(!grid)return;
  recentObserver.disconnect();
  grid.innerHTML=recent.map(recentCard).join('');
  observePosters(grid);
  grid.querySelectorAll('.recent-preview').forEach(preview=>{if(preview.querySelector('video'))recentObserver.observe(preview);});
}
function catalogCard(effect) {
  const pending=isPending(effect);
  const image=effect.poster?`<img data-poster-src="${posterURL(effect.poster)}" decoding="async" alt="${escapeHTML(effect.name)}动效封面" loading="lazy">`:`<span class="poster-fallback">${escapeHTML(effect.name)}</span>`;
  const category=`<span class="card-category">${categoryNames[effect.category]||''}</span>`;
  if(pending){
    return `<article class="catalog-card is-pending" aria-disabled="true" aria-label="${escapeHTML(effect.name)}，待上新，未完成"><div class="catalog-preview">${image}${category}<span class="pending-cover">待上新，未完成</span></div><div class="card-caption"><div><h3>${escapeHTML(effect.name)}</h3><p>${escapeHTML(effect.english)}</p></div></div></article>`;
  }
  const video=effect.video?`<video data-src="${effect.video}" muted loop playsinline preload="none" aria-label="${escapeHTML(effect.name)}预览"></video>`:'';
  const play=effect.video?`<button class="card-play" aria-label="播放或暂停${escapeHTML(effect.name)}预览" aria-pressed="false">▶</button>`:'';
  return `<article class="catalog-card"><div class="catalog-preview"><a href="${effect.href}" aria-label="打开${escapeHTML(effect.name)}${effect.showcase ? '展示页' : '编辑器'}">${image}${video}${category}</a>${play}</div><div class="card-caption"><a href="${effect.href}"><h3>${escapeHTML(effect.name)}</h3><p>${escapeHTML(effect.english)}</p></a><a href="${effect.href}" aria-label="${effect.showcase ? '观看' : '编辑'}${escapeHTML(effect.name)}">↗</a></div></article>`;
}
function renderCatalog() {
  stopAllCards();cardsObserver.disconnect();
  const query=($('#search')?.value||'').trim().toLocaleLowerCase();
  // Only explicitly verified components enter Web; a preview MP4 is not an SDK.
  const matches=effects.filter(effect=>(activeUsage!=='video'||!effect.showcase)&&(activeUsage!=='web'||!!effect.webComponent)&&inCategory(effect,activeCategory)&&`${effect.name} ${effect.english} ${effect.id} ${effect.description}`.toLocaleLowerCase().includes(query));
  const homeIds=['prosvg','sproutshift','iconburst','shutterafter','currentwall','impactbuild','pathwriter'];
  const showing=homePreview?homeIds.map(id=>effects.find(effect=>effect.id===id)).filter(effect=>effect && !isPending(effect)):matches.slice(0,limit);
  if($('#result-count'))$('#result-count').textContent=activeUsage==='web'?`${matches.length} 个已适配组件`:`${matches.length} 个动效`;
  if($('#catalog-empty'))$('#catalog-empty').hidden=matches.length>0||activeUsage==='web';
  if($('#web-planned'))$('#web-planned').hidden=activeUsage!=='web'||matches.length>0;
  if($('#load-more'))$('#load-more').hidden=matches.length<=limit;
  if($('#usage-note'))$('#usage-note').textContent=activeUsage==='web'?'已适配组件可从编辑器右上角 For AI 预览并复制配置代码；使用同一动效渲染器，不是嵌入 MP4。':activeUsage==='video'?'选择动效，进入工作台编辑，再使用该编辑器提供的导出功能。视频拼接器尚未开放。':'提供独立编辑器与导出。翻牌登录、卡牌剧场已支持 For AI 网页组件，其余组件逐步适配。';
  $('#catalog-grid').innerHTML=showing.map(catalogCard).join('');
  observePosters($('#catalog-grid'));
  $('#catalog-grid').querySelectorAll('.catalog-preview').forEach(preview=>{
    const pending=preview.closest('.catalog-card')?.classList.contains('is-pending');
    if(pending)return;
    if(capabilityLabels){const badges=document.createElement('div');badges.className='card-capabilities';const href=preview.querySelector('a')?.getAttribute('href'),effect=effects.find(e=>e.href===href);badges.innerHTML=effect?.showcase ? `<span>${effect.showcase==='video'?'展示作品':'实时展示页'}</span>${effect.descriptor?'<span>For AI 描述</span>':''}` : `<span>独立编辑器</span><span>${effect?.webComponent?'AI 组件可用':'网页待适配'}</span>`;preview.closest('.catalog-card').append(badges);}
    preview.querySelector('.card-play')?.addEventListener('click',()=>{
      const video=preview.querySelector('video');
      if(video&&!video.paused)stopCard(preview,{remember:true});else startCard(preview,{manual:true});
    });
    cardsObserver.observe(preview);
  });
}
function initCatalog() {
  if(!$('#catalog-grid'))return;
  const ids=['all',...Object.keys(categoryNames).filter(id=>id!=='all'&&effects.some(effect=>inCategory(effect,id)))];
  const count=id=>effects.filter(effect=>inCategory(effect,id)).length;
  if(homePreview){$('#category-links').innerHTML=ids.filter(id=>id!=='all').map(id=>`<a href="cellmotion-components.html?category=${id}">${categoryNames[id]}<span>${count(id)}</span></a>`).join('');renderCatalog();return;}
  const params=new URLSearchParams(location.search);
  activeCategory=ids.includes(params.get('category'))?params.get('category'):'all';
  activeUsage=$('#usage-filters')&&['video','web'].includes(params.get('use'))?params.get('use'):'all';
  $('#search').value=params.get('q')||'';
  const syncURL=()=>{const url=new URL(location.href);for(const [key,value]of [['category',activeCategory],['use',activeUsage],['q',$('#search').value.trim()]]){if(!value||value==='all')url.searchParams.delete(key);else url.searchParams.set(key,value);}history.replaceState(null,'',url);};
  $('#filters').innerHTML=ids.map(id=>`<button class="filter" data-category="${id}" aria-pressed="${id===activeCategory}">${categoryNames[id]}${capabilityLabels?`<span class="filter-count">${count(id)}</span>`:''}</button>`).join('');
  $('#filters').addEventListener('click',event=>{const button=event.target.closest('[data-category]');if(!button)return;activeCategory=button.dataset.category;limit=12;$('#filters').querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));syncURL();renderCatalog();});
  const syncUsage=()=>{$('#usage-filters')?.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.usage===activeUsage)));};
  $('#usage-filters')?.addEventListener('click',event=>{const button=event.target.closest('[data-usage]');if(!button)return;activeUsage=button.dataset.usage;limit=12;syncUsage();syncURL();renderCatalog();});
  $('#show-video-effects')?.addEventListener('click',()=>{activeUsage='video';activeCategory='all';$('#search').value='';limit=12;$('#filters').querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.category==='all')));syncUsage();syncURL();renderCatalog();});
  $('#search').addEventListener('input',()=>{limit=12;syncURL();renderCatalog();});
  $('#load-more').addEventListener('click',()=>{limit+=12;renderCatalog();});
  syncUsage();
  renderCatalog();
}

let storyURL=null, storyPreviewWasPlaying=false;
function initStory() {
  const videos=[...document.querySelectorAll('.case-video')];if(!videos.length)return;
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    const video=entry.target;
    if(entry.isIntersecting){
      if(video.dataset.poster&&!video.getAttribute('poster'))video.poster=video.dataset.poster;
      if(!document.hidden&&!reducedMotion)play(video);
    }
    else video.pause();
  }),{threshold:.2});
  videos.forEach(video=>observer.observe(video));
  document.querySelectorAll('.case-phone-card').forEach(card=>{
    const video=card.querySelector('video'),button=card.querySelector('.case-toggle');
    const sync=()=>{button.textContent=video.paused?'▶':'Ⅱ';button.setAttribute('aria-label',video.paused?'播放视频案例':'暂停视频案例');button.setAttribute('aria-pressed',String(!video.paused));};
    video.addEventListener('play',sync);video.addEventListener('pause',sync);sync();
    button.addEventListener('click',()=>{
      if(video.paused)play(video);else video.pause();
    });
  });
  const preview=$('#story-video');
  $('#case-file').addEventListener('change',event=>{
    const file=event.target.files[0];if(!file)return;
    if(file.type&&!file.type.startsWith('video/')){$('#case-status').textContent='请选择视频文件。';return;}
    if(storyURL)URL.revokeObjectURL(storyURL);
    storyURL=URL.createObjectURL(file);preview.src=storyURL;preview.hidden=false;preview.load();
    preview.play().catch(()=>{});
    $('#case-status').textContent=`已载入 ${file.name}。仅在本机预览，不上传。`;
  });
  preview.addEventListener('play',()=>{storyPreviewWasPlaying=true;});
  preview.addEventListener('pause',()=>{storyPreviewWasPlaying=false;});
  addEventListener('pagehide',()=>{observer.disconnect();if(storyURL)URL.revokeObjectURL(storyURL);});
}
document.addEventListener('visibilitychange',()=>{
  const caseVideos=[...document.querySelectorAll('.case-video')];
  if(document.hidden){hero?.pause();featureVideo?.pause();$('#story-video')?.pause();caseVideos.forEach(video=>video.pause());stopAllCards();document.querySelectorAll('.recent-preview').forEach(preview=>stopCard(preview));}
  else{if(heroIntent&&heroVisible&&hero)play(hero);if(featuredIntent&&featureVisible&&featureVideo)play(featureVideo);if(storyPreviewWasPlaying)$('#story-video')?.play().catch(()=>{});caseVideos.forEach(video=>{if(video.getBoundingClientRect().top<innerHeight&&video.getBoundingClientRect().bottom>0&&!matchMedia('(prefers-reduced-motion: reduce)').matches)video.play().catch(()=>{});});refillPreviews();}
});
async function loadCatalogData() {
  try {
    const [catalog,media]=await Promise.all([
      window.CellMotionCatalog || fetch('cellmotion-catalog.json?v=20261222-perf1').then(response=>{if(!response.ok)throw new Error(`Catalog HTTP ${response.status}`);return response.json();}),
      window.CellMotionMedia || fetch('assets/cellmotion/home-media.json?v=20261222-perf1').then(response=>response.ok?response.json():null).catch(()=>null)
    ]);
    if(media)window.CellMotionMedia=media;
    effects=document.body.classList.contains('editors-page')
      ? catalog.effects.filter(effect=>!effect.showcase)
      : catalog.effects;
    featured=catalog.featured.map(id=>effects.find(effect=>effect.id===id)).filter(effect=>effect?.video && !isPending(effect));
    // This is editorial ordering only, never a claim that all effects passed review.
    effects.sort((a,b)=>{const ai=catalog.featured.indexOf(a.id),bi=catalog.featured.indexOf(b.id);return(ai<0?999:ai)-(bi<0?999:bi);});
    recent=(catalog.recent||[]).map(item=>({...item,effect:effects.find(effect=>effect.id===item.id)})).filter(item=>item.effect && !isPending(item.effect));
    initRibbon();initRecent();initCatalog();initFeatured();initStory();
  } catch(error) {
    if($('#catalog-error'))$('#catalog-error').hidden=false;
    console.error('CellMotion catalog:',error);
  }
}

loadCatalogData();

const contactDialog = document.querySelector("#contact-dialog");
document.querySelector("[data-contact-open]")?.addEventListener("click", () => {
  const card = document.querySelector("#contact-wechat");
  if (card) card.hidden = true;
  contactDialog?.showModal();
});
contactDialog?.querySelector("[data-contact-close]")?.addEventListener("click", () => contactDialog.close());
contactDialog?.addEventListener("click", (event) => { if (event.target === contactDialog) contactDialog.close(); });
document.querySelector("[data-contact-wechat]")?.addEventListener("click", () => {
  const card = document.querySelector("#contact-wechat");
  if (card) card.hidden = !card.hidden;
});
