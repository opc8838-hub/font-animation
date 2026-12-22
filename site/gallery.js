const effects = [
  ["vinyl-deck", "黑胶唱机", "Vinyl Deck", "graphic", "石墨黑、亚克力、胡桃木 · 放碟、点播与退碟"],
  ["film-editions", "专辑展示", "Film Editions", "graphic", "40 套工作室唱片 · 波浪陈列 · 三维开盒"],
  ["hand-catch", "接住", "Hand Catch", "graphic", "AI 关键帧 · 首尾帧补帧 · 代码剪辑丝滑"],
  ["prism-road", "流光赛道", "Prism Road", "graphic", "整带涌动 · 原图车漆反射 · 高速轮毂"],
  ["paper-type", "纸上字样", "Paper Type", "type", "Papyrus · 三块同屏 · 独立纸纹背景"],
  ["glasswalkers", "玻璃漫步", "Glass Walkers", "graphic", "磨砂玻璃 · 自然步态 · 代码追踪"],
  ["letter-slices", "字形切片", "Letter Slices", "type", "玻璃折射 · 多文字排版 · 蓝橙色散"],
  ["live-portal", "立体世界卡片", "Live Portal", "graphic", "实况照片 · 陀螺仪立体 · 点开走进画面"],
  ["dither-ascii", "网格显影", "Dither / ASCII", "graphic", "蝴蝶振翅 · Bayer 抖动 · ASCII 字符画"],
  ["metallic-text", "金属流光", "Metallic Text", "type", "宽扁银字 · 冷暖反光 · 金属流光"],
  ["bubble-frame", "流体泡泡", "Bubble Fluid", "type", "软体字流动 · 荧光配色 · 舞台光影"],
  ["glass-icon-reveal", "玻璃显标", "Glass Icon Reveal", "graphic", "水滴凝结 · 玻璃折射 · 标志显现"],
  ["fluedit", "流彩", "Fluedit", "graphic", "有机形状 · 流动色谱 · 局部调色"],
  ["ascii-sharks", "字符海洋", "ASCII Ocean", "graphic", "鲨鲸与鳐 · 可选水墨手写 · 字符巡游"],
  ["botvoice","Bot 语音","Bot Voice","graphic","手机唤醒 · 方块流动 · 语音展开"],
  ["blockflow","方块流动","Block Flow","flow","单块展开 · 蓝色律动 · 收拢归一"],
  ["patentwall","作品展示 1","Artwork Showcase 1","space","封面翻转 · 作品特写 · 墙面铺展"],
  ["patentcount","作品展示 2","Artwork Showcase 2","space","主卡拉远 · 弧墙铺展 · 数字显现"],
  ["animalwave","动物浪潮","Animal Wave","flow","头像递增 · 波浪队列 · 品牌收尾"],
  ["thermal-profile", "热感", "Thermal Profile", "graphic", "人像轮廓 · 热色流动 · 文字浮现"],
  ["video-compare", "视频对比", "Video Compare", "graphic", "双视频同步对比 · 黑白版式 · B2W 署名"],
  ["typepour", "字水", "Type Pour", "physics", "字体如水 · 透明玻璃杯 · 同步倒水声"],
  ["oddball", "墨写", "Oddball Ink", "type", "英文逐字水墨晕染"],

  ["card-login", "翻牌登录", "Card Login", "space", "同尺寸衔接 · 丝滑旋转变白 · 登录显现"],
  ["carddeck", "卡牌剧场", "Card Deck", "space", "表情卡牌 · 展开交错 · 收拢归位"],
  ["spotlight", "聚光", "Spotlight", "graphic", "光球绽放 · 收成光锥 · 光柱射下"],
  ["curvedgallery", "弧廊归标", "Curved Gallery", "space", "弯曲图片旋转 · 压窄归标 · 左移揭字"],
  ["prosvg", "彩铸", "PRO SVG Lab", "type", "流动色谱 · SVG 材质"],
  ["coil", "线圈", "Coil", "flow", "波形流动"],
  ["continuation", "续句", "Continuation", "type", "匹配切换"],
  ["split-flip", "上下翻转", "Split Flip", "space", "整块旋转 · 覆盖层上下扫"],
  ["zerogflip", "无重力翻转", "Zero-G Flip", "space", "爆炸拆解 · 无重力翻转 · 收尾切换"],
  ["currentwall", "水流", "Water Flow", "flow", "多行水流"],
  ["verticalwall", "纵跃", "Vertical Rise", "flow", "纵向弹出"],
  ["creatorstudio", "汇聚", "Creator Merge", "type", "字位重组"],
  ["focuswheel", "焦轮", "Focus Wheel", "flow", "纵向焦点滚轮"],
  ["gradienttype", "渐字", "Gradient Type", "type", "流动渐变逐字输入"],
  ["glyphrelay", "字标接力", "Glyph Relay", "type", "字位图标与颜色接力"],
  ["wordgather", "词序汇聚", "Word Gather", "type", "分散词组汇合与彩幕收尾"],
  ["focusportal", "焦点转场", "Focus Portal", "type", "字母或图标放大旋转转场"],
  ["rapidsequence", "速序轮播", "Rapid Sequence", "flow", "逐行滚入与快速文字轮播"],
  ["citystack", "城市字塔", "City Stack", "type", "港版黑体中英文字逐项点亮叠满"],
  ["typegarden", "字园", "Type Garden", "type", "打字即生长 · 花茎玫瑰从字母里长出"],
  ["colorcanvas", "彩幕组句", "Color Canvas", "type", "逐行弹出与彩色弧面"],
  ["liquidtype", "散", "Scatter", "type", "花粒 · 蓝胶 · 横向散尘"],
  ["scrapbin", "Delete 删除", "Delete", "physics", "真实揉纸与重力入桶"],
  ["terminalbrand", "终端署名", "Terminal Brand", "type", "输入回删与图标签名"],
  ["slotstories", "字位剧场", "Slot Stories", "graphic", "字位图标与角色表演"],
  ["mediacascade", "镜头铺展", "Media Cascade", "space", "媒体复制与全屏展开"],
  ["colorrecompose", "彩组", "Color Recompose", "type", "彩色重组"],
  ["glyphmorph", "字融", "Glyph Morph", "type", "逐字匹配变形"],
  ["sproutshift", "字芽", "Sprout Shift", "type", "逐字生长变形"],
  ["mistlift", "雾升", "Mist Lift", "type", "升散浮入"],
  ["typecascade", "字倾", "Type Cascade", "type", "倾倒坠落"],
  ["letterpulse", "字阶", "Letter Pulse", "type", "逐字放大接力与缩散重组"],
  ["dotresolve", "点解", "Dot Resolve", "type", "像素解析"],
  ["glyphreveal", "字现", "Glyph Reveal", "type", "逐字缩放显现"],
  ["phrasebuild", "组句", "Phrase Build", "type", "累计组词"],
  ["switchdrop", "降临", "Switch Drop", "graphic", "主体降临 × 聚光关灯"],
  ["searchtyping", "搜写", "Search Typing", "type", "搜索框逐字打入"],
  ["beforeafter", "图片对比", "Before After", "type", "原图对比 · 生成切成片"],
  ["shutterafter", "快门对比", "Shutter After", "type", "原图快门 · 划过成片"],
  ["verbcue", "动令", "Verb Cue", "type", "短句打散 · 像素扫清"],
  ["tighten", "收距", "Tighten", "type", "词距先松后紧"],
  ["titlecard", "标卡", "Title Card", "type", "主副标题再切标志"],
  ["lockup", "夹图", "Lockup", "type", "左右字夹中间物"],
  ["pullback", "退远", "Pullback", "type", "标题缓慢退远"],
  ["textswell", "胀句", "Text Swell", "type", "首词推近 · 后词顶入"],
  ["impactbuild", "冲击接句", "Impact Build", "type", "巨字冲击 · 横向拖影接句"],
  ["wordflip", "翻词", "Word Flip", "type", "打字后立体翻词"],
  ["textbuild", "垒词", "Text Build", "type", "一词入场 · 让位居中"],
  ["textswap", "换句", "Text Swap", "type", "旧句冲镜换新句"],
  ["textreveal", "显句", "Text Reveal", "type", "首词特写再组句"],
  ["phoneframe", "机框", "Phone Frame", "graphic", "手机框摆正亮屏"],
  ["laptopframe", "本框", "Laptop Frame", "graphic", "笔记本打开钻屏"],
  ["orbitgallery", "旋廊", "Orbit Gallery", "graphic", "照片螺旋进中心"],
  ["followerrush", "涌粉", "Follower Rush", "graphic", "关注通知叠头像"],
  ["logoassemble", "标聚", "Logo Assemble", "graphic", "卡片塌成品牌"],
  ["moodboard", "图墙", "Moodboard", "graphic", "散图推进主图"],
  ["pathwriter", "轨书", "Path Writer", "type", "路径书写"],
  ["ribbonink", "流彩笔迹", "Ribbon Ink", "flow", "手写彩带纹理"],
  ["construct", "构筑", "Construct", "graphic", "图形系统"],
  ["crash", "碰撞", "Crash", "physics", "物理粒子"],
  ["crashclock", "碰撞时钟", "Crash Clock", "physics", "物理粒子"],
  ["danger", "警示", "Danger", "type", "排版实验"],
  ["field", "场域", "Field", "flow", "波形流动"],
  ["iconburst", "图标爆发", "Icon Burst", "graphic", "文字 × 图标 × 硬切换色"],
  ["flash", "闪光", "Flash", "type", "排版实验"],
  ["index", "圆柱", "Cylinder", "space", "立体空间"],
  ["layers", "层叠", "Layers", "type", "排版实验"],
  ["morisawa", "森泽", "Morisawa", "type", "排版实验"],
  ["pow", "砰", "Pow", "graphic", "图形系统"],
  ["prism", "棱镜", "Prism", "space", "色散纵深"],
  ["ribbon", "丝带", "Ribbon", "flow", "波形流动"],
  ["shine", "闪耀", "Shine", "graphic", "图形系统"],
  ["snap", "吸附", "Snap", "physics", "物理粒子"],
  ["string", "琴弦", "String", "flow", "波形流动"],
  ["vessel", "器皿", "Vessel", "space", "立体空间"],
];

// Unfinished effects stay in `effects` with their real category.
// The website hides them from 全部动效 and that category, and lists them under 待上新.
// Remove a slug from this list when the effect is ready, then rebuild the catalog.
const pendingRelease = [
  "coil",
  "liquidtype",
  "slotstories",
  "mediacascade",
  "verbcue",
  "tighten",
  "titlecard",
  "lockup",
  "pullback",
  "wordflip",
  "textbuild",
  "textswap",
  "textreveal",
  "phoneframe",
  "laptopframe",
  "orbitgallery",
  "followerrush",
  "logoassemble",
  "moodboard",
  "crashclock",
  "danger",
  "field",
  "flash",
  "index",
  "morisawa",
  "pow",
  "prism",
  "ribbon",
  "shine",
  "string",
  "vessel",
  "layers"
];
const pendingReleaseSet = new Set(pendingRelease);

const grid = document.querySelector("#effectGrid");
const searchInput = document.querySelector("#searchInput");
const count = document.querySelector("#visibleCount");
const emptyState = document.querySelector("#emptyState");
const filterButtons = [...document.querySelectorAll(".filter")];
let activeFilter = "all";
const livePreviews = new Set(["textswell"]);
const featuredPreviews = new Set(["paper-type", "glasswalkers", "thermal-profile","typepour", "spotlight", "switchdrop", "citystack", "zerogflip", "prosvg", "textswell", "impactbuild", "currentwall", "verticalwall", "iconburst", "glyphmorph", "sproutshift", "mistlift", "typecascade", "dotresolve", "glyphreveal", "continuation", "split-flip", "beforeafter", "shutterafter", "pathwriter", "ribbonink", "scrapbin"]);
const liveObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const frame = entry.target;
    if (entry.isIntersecting) {
      if (frame.dataset.src && frame.getAttribute("src") !== frame.dataset.src) {
        frame.src = frame.dataset.src;
      }
    } else if (frame.getAttribute("src")) {
      frame.removeAttribute("src");
    }
  });
}, { rootMargin: "120px 0px", threshold: 0.15 });

function render() {
  const query = searchInput.value.trim().toLocaleLowerCase("zh-CN");
  const visible = effects.filter(([slug, zh, en, category, categoryName]) => {
    const pending = pendingReleaseSet.has(slug);
    const matchesFilter = activeFilter === "pending"
      ? pending
      : !pending && (activeFilter === "all" || category === activeFilter);
    const haystack = `${slug} ${zh} ${en} ${categoryName}`.toLocaleLowerCase("zh-CN");
    return matchesFilter && (!query || haystack.includes(query));
  });

  grid.innerHTML = visible.map(([slug, zh, en, , categoryName]) => {
    const index = effects.findIndex((effect) => effect[0] === slug) + 1;
    const imageName = slug === "fluedit" ? "fluedit/preview.png" : slug === "oddball" ? "final_oddball.png?v=20261020-ink2" : slug === "crashclock" ? "final_crashclock.png" : ["letterpulse", "iconburst", "focuswheel", "gradienttype", "glyphrelay", "glyphmorph", "wordgather", "focusportal", "rapidsequence", "citystack", "colorcanvas", "liquidtype", "scrapbin", "terminalbrand", "slotstories", "mediacascade", "colorrecompose", "phrasebuild", "switchdrop", "searchtyping", "beforeafter", "shutterafter", "assemble", "verbcue", "tighten", "titlecard", "lockup", "promptcue", "pullback", "textswell", "impactbuild", "wordflip", "textbuild", "textswap", "textreveal", "phoneframe", "laptopframe", "orbitgallery", "followerrush", "logoassemble", "moodboard"].includes(slug) ? `final_${slug}.svg` : `final_${slug}.png`;
    const target = slug === "paper-type" ? "paper-type.html?from=gallery&v=20261108-release1" : slug === "oddball" ? "oddball.html?from=gallery&v=20261107-entry1" : slug === "glasswalkers" ? "glasswalkers.html?from=gallery&tracking=feet&v=20261103-release-ai1" : slug === "letter-slices" ? "letter-slices.html?from=gallery&v=20261103-layout-ai1" : slug === "live-portal" ? "live-portal.html?from=gallery&v=20261030" : slug === "metallic-text" ? "metallic-text.html?from=gallery&v=20261116-water1" : slug === "bubble-frame" ? "bubble-frame.html?from=gallery&v=20261104-bubble-release1" : slug === "fluedit" ? "fluedit/?from=gallery&v=20261023-motion1" : ["ascii-sharks"].includes(slug) ? `${slug}.html?from=gallery&v=20261021-ocean-ink1` : ["botvoice","blockflow","patentwall","patentcount","animalwave"].includes(slug) ? `${slug}.html?from=gallery&v=${slug==='patentcount'?'20261019-white3':(slug==='blockflow'?'20261127-upright1':slug==='patentwall'?'20261019-review2':'20261019-archive4')}` : ["card-login","carddeck"].includes(slug) ? `${slug}.html?from=gallery&v=20261010-cards1` : slug === "switchdrop" ? "switchdrop.html?from=gallery&v=20261012-round-hold1" : slug === "spotlight" ? "spotlight.html?from=gallery&v=20261010-1" : slug === "curvedgallery" ? "curvedgallery.html?from=gallery&v=20261010-ai1" : slug === "citystack" ? "citystack.html?from=gallery&v=20261006-1" : slug === "prosvg" ? "prosvg.html?from=gallery&v=20261005-1" : slug === "flash" ? "flash-scenes.html" : slug === "iconburst" ? "iconburst.html?from=gallery&v=20260925-default1" : slug === "glyphmorph" ? "glyphmorph.html?from=gallery&v=20260904-4" : ["sproutshift", "mistlift", "typecascade", "dotresolve", "glyphreveal"].includes(slug) ? `${slug}.html?from=gallery&v=20260909-1` : slug === "continuation" ? "continuation.html?from=gallery&v=20260904-center1" : slug === "split-flip" ? "split-flip.html?from=gallery&v=20260907-1" : slug === "currentwall" ? "currentwall.html?from=gallery&v=20260830-28" : slug === "verticalwall" ? "verticalwall.html?from=gallery&v=20260901-57" : slug === "beforeafter" ? "beforeafter.html?from=gallery&v=20260825-latest1" : slug === "shutterafter" ? "shutterafter.html?from=gallery&v=20260827-1" : slug === "pathwriter" ? "pathwriter.html?from=gallery&v=20260827-default2" : slug === "ribbonink" ? "ribbonink.html?from=gallery&v=20260909-1" : slug === "impactbuild" ? "impactbuild.html?from=gallery&v=20260901-final2" : slug === "scrapbin" ? "scrapbin.html?from=gallery&v=20260826-delete11" : slug === "liquidtype" ? "liquidtype.html?from=gallery&v=20260824-scatter3" : `${slug}.html`;
    const detail = slug === "flash" ? "13 个独立子风格" : categoryName;
    const preview = ["oddball", "dither-ascii", "video-compare", "creatorstudio", "focuswheel", "gradienttype", "glyphrelay", "wordgather", "focusportal", "rapidsequence", "colorcanvas", "terminalbrand", "phrasebuild", "searchtyping", "textswell", "construct", "crash", "snap"].includes(slug)
      ? `<video class="effect-loop" src="assets/previews/${slug}-card.mp4?v=20261208-perf1" poster="${imageName}" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动效预览"></video>`
      : slug === "vinyl-deck"
      ? `<video class="effect-loop" src="vinyl-deck/card.mp4" poster="final_vinyl-deck.png" autoplay muted loop playsinline preload="metadata" aria-label="黑胶唱机动效预览"></video>`
      : slug === "letterpulse"
      ? `<video class="effect-loop" src="assets/previews/letterpulse-1920x1080.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh} preview"></video>`
      : slug === "film-editions"
      ? `<video class="effect-loop" src="film-editions/previews/card.mp4?v=20261208-perf1" poster="film-editions/previews/poster.jpg" autoplay muted loop playsinline preload="metadata" aria-label="专辑展示动效预览"></video>`
      : slug === "hand-catch"
      ? `<video class="effect-loop" src="hand-catch/previews/hand-catch-card.mp4?v=20261208-perf1" poster="hand-catch/previews/hand-catch-poster.png" autoplay muted loop playsinline preload="metadata" aria-label="接住动效预览"></video>`
      : slug === "prism-road"
      ? `<video class="effect-loop" src="prism-road/previews/prism-road-card.mp4?v=20261208-perf1" poster="prism-road/previews/prism-road-poster.jpg" autoplay muted loop playsinline preload="metadata" aria-label="流光赛道动效预览"></video>`
      : slug === "paper-type"
      ? `<video class="effect-loop" src="assets/previews/paper-type-card.mp4?v=20261208-perf1" poster="final_paper-type.png?v=20261105-1" autoplay muted loop playsinline preload="metadata" aria-label="纸上字样动效预览"></video>`
      : slug === "glasswalkers"
      ? `<video class="effect-loop" src="assets/previews/glasswalkers-card.mp4?v=20261208-perf1" poster="final_glasswalkers.png?v=20261103-knee5" autoplay muted loop playsinline preload="metadata" aria-label="玻璃漫步动效预览"></video>`
      : slug === "live-portal"
      ? `<video class="effect-loop" src="live-portal/previews/live-portal-card.mp4?v=20261208-perf1" poster="live-portal/previews/live-portal-poster.png?v=20261030" autoplay muted loop playsinline preload="metadata" aria-label="立体世界卡片动效预览"></video>`
      : slug === "letter-slices"
      ? `<video class="effect-loop" src="assets/previews/letter-slices-card.mp4?v=20261208-perf1" poster="final_letter-slices.png?v=20261102-refraction1" autoplay muted loop playsinline preload="metadata" aria-label="字形切片动效预览"></video>`
      : slug === "metallic-text"
      ? `<video class="effect-loop" src="assets/previews/metallic-text-card.mp4?v=20261208-perf1" poster="final_metallic-text.png?v=20261028-metal2" autoplay muted loop playsinline preload="metadata" aria-label="金属流光动效预览"></video>`
      : slug === "bubble-frame"
      ? `<video class="effect-loop" src="assets/previews/bubble-frame-card.mp4?v=20261208-perf1" poster="final_bubble-frame.png?v=20261104-bubble-release1" autoplay muted loop playsinline preload="metadata" aria-label="流体泡泡动效预览"></video>`
      : slug === "fluedit"
      ? `<video class="effect-loop" src="assets/previews/fluedit-card.mp4?v=20261208-perf1" poster="fluedit/preview.png" autoplay muted loop playsinline preload="metadata" aria-label="流彩动态预览"></video>`
      : slug === "glass-icon-reveal"
      ? `<video class="effect-loop" src="assets/previews/glass-icon-reveal-card.mp4?v=20261208-perf1" poster="final_glass-icon-reveal.png?v=20261023-glass2" autoplay muted loop playsinline preload="metadata" aria-label="玻璃显标动效预览"></video>`
      : ["ascii-sharks"].includes(slug)
      ? `<video class="effect-loop" src="assets/previews/${slug}-card.mp4?v=20261208-perf1" poster="final_${slug}.png?v=20261021-ocean-ink1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动效预览"></video>`
      : ["botvoice","blockflow","patentwall","patentcount","animalwave"].includes(slug)
      ? `<video class="effect-loop ${['botvoice','blockflow'].includes(slug)?'effect-loop-portrait':''}" src="assets/previews/${slug}-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "thermal-profile"
      ? `<video class="effect-loop" src="assets/previews/thermal-profile-card.mp4?v=20261208-perf1" poster="final_thermal-profile.png" autoplay muted loop playsinline preload="metadata" aria-label="热感动效预览"></video>`
      : slug === "typepour"
      ? `<video class="effect-loop" src="assets/previews/typepour-card.mp4?v=20261208-perf1" poster="final_typepour.png?v=20261020-wide1" autoplay muted loop playsinline preload="metadata" aria-label="Type Pour"></video>`
      : ["card-login","carddeck","typegarden"].includes(slug)
      ? `<video class="effect-loop" src="assets/previews/${slug}-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "switchdrop"
      ? `<video class="effect-loop" src="assets/previews/switchdrop-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "spotlight"
      ? `<video class="effect-loop" src="assets/previews/spotlight-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "curvedgallery"
      ? `<video class="effect-loop" src="assets/previews/curvedgallery-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "citystack"
      ? `<video class="effect-loop" src="assets/previews/citystack-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "zerogflip"
      ? `<video class="effect-loop" src="assets/previews/zerogflip-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "prosvg"
      ? `<video class="effect-loop" src="assets/previews/prosvg-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "split-flip"
      ? `<video class="effect-loop" src="assets/previews/split-flip-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "continuation"
      ? `<video class="effect-loop" src="assets/previews/continuation-card-centered.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "iconburst"
      ? `<video class="effect-loop" src="assets/previews/iconburst-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "glyphmorph"
        ? `<video class="effect-loop" src="assets/previews/glyphmorph-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : ["sproutshift", "mistlift", "typecascade", "dotresolve", "glyphreveal"].includes(slug)
        ? `<video class="effect-loop" src="assets/previews/${slug}-wide-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "currentwall"
        ? `<video class="effect-loop" src="assets/previews/water-flow-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "verticalwall"
        ? `<video class="effect-loop" src="assets/previews/vertical-rise-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "beforeafter"
        ? `<video class="effect-loop effect-loop-portrait" src="assets/previews/beforeafter-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "shutterafter"
        ? `<video class="effect-loop effect-loop-portrait" src="assets/previews/shutterafter-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "pathwriter"
        ? `<video class="effect-loop" src="assets/previews/pathwriter-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "ribbonink"
        ? `<video class="effect-loop" src="assets/previews/ribbon-ink-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "scrapbin"
        ? `<video class="effect-loop" src="assets/previews/delete-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "colorrecompose"
        ? `<video class="effect-loop" src="assets/previews/color-recompose-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : slug === "impactbuild"
        ? `<video class="effect-loop" src="assets/previews/impactbuild-card.mp4?v=20261208-perf1" autoplay muted loop playsinline preload="metadata" aria-label="${zh}动态效果预览"></video>`
      : livePreviews.has(slug)
        ? `<iframe class="effect-live" title="${zh}实时预览" data-src="${slug}.html?preview=1&amp;v=${slug === "currentwall" ? "20260824-ui10" : "20260824-37"}" loading="lazy" tabindex="-1"></iframe>`
        : `<img src="${imageName}" alt="${zh}动态字体效果预览" ${index > 8 ? 'loading="lazy"' : ""}>`;
    const pending = pendingReleaseSet.has(slug);
    if (pending) {
      return `
      <article class="effect-card is-pending" data-effect="${slug}" aria-disabled="true" aria-label="${zh}，待上新，未完成">
        <div class="effect-link">
          <div class="effect-preview">
            <img src="${imageName}" alt="${zh}动态字体效果预览" ${index > 8 ? 'loading="lazy"' : ""}>
            <span class="pending-cover">待上新，未完成</span>
            <span class="effect-number">${String(index).padStart(2, "0")}</span>
          </div>
          <div class="effect-body">
            <div><h2>${zh}</h2><p>${en} / ${detail}</p></div>
          </div>
        </div>
      </article>`;
    }
    return `
      <article class="effect-card${featuredPreviews.has(slug) ? " has-live-preview" : ""}" data-effect="${slug}">
        <a class="effect-link" href="${target}" aria-label="打开${zh}效果">
          <div class="effect-preview">
            ${preview}
            <span class="effect-number">${String(index).padStart(2, "0")}</span>
          </div>
          <div class="effect-body">
            <div><h2>${zh}</h2><p>${en} / ${detail}</p></div>
            <span class="effect-arrow" aria-hidden="true">→</span>
          </div>
        </a>
      </article>`;
  }).join("");

  if (count) count.textContent = String(visible.length);
  grid.hidden = visible.length === 0;
  emptyState.hidden = visible.length !== 0;
  liveObserver.disconnect();
  grid.querySelectorAll("iframe.effect-live").forEach((frame) => liveObserver.observe(frame));
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    render();
  });
});

searchInput.addEventListener("input", render);
render();
