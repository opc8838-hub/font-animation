const messages = {
  "zh": {
    "mainTitle": "黑胶唱机 · CellMotion",
    "guideTitle": "黑胶唱机 · For AI · CellMotion",
    "mainDescription": "在 CellMotion 比较三款黑胶唱机，或放大单独一款播放。",
    "guideDescription": "黑胶唱机的制作方法、AI 提示词和网页嵌入示例。",
    "skip": "跳到内容",
    "library": "组件库",
    "home": "首页",
    "vinyl": "黑胶唱机",
    "subtitle": "点击机身放大查看，也可用下方按钮直接试听。",
    "detailSubtitle": "播放、暂停或退碟。续播会接上原进度。",
    "viewDeck": "放大查看",
    "backToDecks": "返回三款唱机",
    "card": "唱片弹卡",
    "cardTip": "显示唱片弹卡",
    "ai": "For AI",
    "graphite": "石墨黑",
    "acrylic": "透明亚克力",
    "walnut": "胡桃木",
    "eject": "退碟",
    "progress": "播放进度",
    "audio": "更换音轨",
    "cover": "更换封面",
    "controls": "唱片内容",
    "licence": "MIT 许可证",
    "play": "播放",
    "pause": "暂停",
    "resume": "继续播放",
    "cancel": "取消播放",
    "cueing": "唱臂就位中",
    "playDisc": "点击播放",
    "untitled": "未命名音轨",
    "notFound": "找不到音轨",
    "playing": "正在播放",
    "paused": "已暂停",
    "ended": "播放结束",
    "loadedAudio": "已载入音轨",
    "loadedCover": "已载入封面",
    "playerError": "无法播放或载入素材，请检查音轨和文件格式。",
    "back": "返回黑胶唱机",
    "guideHeading": "黑胶唱机 · For AI",
    "guideIntro": "制作方法、可复制提示词和接入示例。三种材质共用同一个播放器。",
    "descriptor": "下载组件说明 JSON",
    "preview": "返回交互预览",
    "method": "制作方法",
    "renderHeading": "01　Blender 渲染",
    "renderBody": "锁定同一正交机位、灯光和裁切。石墨黑保留首版外观，透明亚克力做出折射和可见传动结构，胡桃木保留顶面纹理和侧面端纹。",
    "layerHeading": "02　分层和唱臂姿态",
    "layerBody": "将底座、唱片、盘标、高光、轴钉和唱臂分层。预渲染 211 个唱臂姿态，浏览器按唱臂角度和针尖高度混合相邻图层。",
    "motorHeading": "03　网页播放",
    "motorBody": "CSS 负责定位、投影和旋转。音频进度带动唱针内移。暂停会收碟并让唱臂回到支架，续播会放回黑胶并恢复上次进度。退碟后可从头播放。固定控制条和唱片弹卡共用播放状态。",
    "promptHeading": "制作提示词",
    "copyPrompt": "复制提示词",
    "embedHeading": "嵌入代码",
    "copyCode": "复制代码",
    "embedHelp": "把 vinyl-deck 目录放在静态网站根目录，保留资源路径。将示例音轨、封面路径换成自己的文件。材质目录可选 graphite、acrylic 或 walnut。要直接分享单机预览，可在展示页地址末尾加 ?finish=walnut。",
    "timing": "参考时序",
    "timingBody": "点击后约 0.12–0.70 秒放碟，0.60–1.60 秒加速至 33⅓ 转/分，0.95–1.65 秒落针。播放随后随实际音频准备状况开始。",
    "sources": "素材与许可",
    "project": "上游 vinyl-deck 源码",
    "assets": "渲染与素材说明",
    "copied": "已复制",
    "selectToCopy": "已选中文字，请手动复制。",
    "prompt": "制作一个可嵌入网站的写实黑胶唱机。先在 Blender 中锁定同一正交机位、灯光和裁切，渲染三套同尺寸机身。第一套石墨黑使用拉丝金属细节，第二套透明亚克力能看见折射、马达和皮带，第三套胡桃木保留顶面纵纹和侧面端纹。输出底座、唱片、盘标、固定高光、轴钉和唱臂的独立透明图层。唱臂按转角和针尖高度预渲染并在网页里混合相邻姿态。\n\n使用原生 Web Component 和 CSS 合成。悬停时唱臂移向盘边，点击后落碟、加速至 33⅓ 转/分并落针。暂停时唱臂回架并收碟。续播重新放碟，回到原槽位。退碟后从头播放。允许更换音轨与封面。三种材质同尺度对齐，窄屏纵排。提供固定控制条和可选唱片弹卡，完整支持中文、英文、键盘和减少动态。使用当前组件和明确授权的素材，并实测放碟、暂停、续播及手机布局。"
  },
  "en": {
    "mainTitle": "Vinyl Deck · CellMotion",
    "guideTitle": "Vinyl Deck · For AI · CellMotion",
    "mainDescription": "Compare the three CellMotion turntable finishes or open one for a closer look and interactive playback.",
    "guideDescription": "Vinyl Deck rendering workflow, AI production prompt, and web embed code.",
    "skip": "Skip to content",
    "library": "Component library",
    "home": "Home",
    "vinyl": "Vinyl Deck",
    "subtitle": "Select a turntable for a closer look, or use the button below it to listen.",
    "detailSubtitle": "Play, pause, or eject. Resume picks up where you left off.",
    "viewDeck": "View turntable",
    "backToDecks": "Back to all three finishes",
    "card": "Now-playing card",
    "cardTip": "Show the now-playing card",
    "ai": "For AI",
    "graphite": "Graphite",
    "acrylic": "Clear acrylic",
    "walnut": "Walnut",
    "eject": "Eject",
    "progress": "Playback progress",
    "audio": "Replace audio",
    "cover": "Replace artwork",
    "controls": "Record media",
    "licence": "MIT license",
    "play": "Play",
    "pause": "Pause",
    "resume": "Resume",
    "cancel": "Cancel playback",
    "cueing": "Cueing the tonearm",
    "playDisc": "Click to play",
    "untitled": "Untitled track",
    "notFound": "Track not found",
    "playing": "Playing",
    "paused": "Paused",
    "ended": "Playback ended",
    "loadedAudio": "Audio loaded",
    "loadedCover": "Artwork loaded",
    "playerError": "The deck or track could not load. Check the audio and file format.",
    "back": "Back to Vinyl Deck",
    "guideHeading": "Vinyl Deck · For AI",
    "guideIntro": "The rendering workflow, a copyable production prompt, and an embed example. All three finishes share one player.",
    "descriptor": "Download descriptor JSON",
    "preview": "Open the interactive preview",
    "method": "How it was made",
    "renderHeading": "01　Blender renders",
    "renderBody": "Lock the orthographic camera, lighting, and crop. Graphite retains the original finish. Clear acrylic shows refraction and the drive assembly. Walnut shows straight grain on top and end grain on the sides.",
    "layerHeading": "02　Layers and tonearm poses",
    "layerBody": "Render the plinth, record, label, sheen, spindle, and tonearm separately. Pre-render 211 tonearm poses and blend adjacent frames by arm angle and stylus height in the browser.",
    "motorHeading": "03　Web playback",
    "motorBody": "CSS positions, projects, and spins the layers. The stylus moves inward with the audio. Pause parks the arm and clears the platter. Resume reloads the record at the saved groove. Eject lets listeners start again from the beginning. The fixed controls and optional now-playing card share playback state.",
    "promptHeading": "Production prompt",
    "copyPrompt": "Copy prompt",
    "embedHeading": "Embed code",
    "copyCode": "Copy code",
    "embedHelp": "Place the vinyl-deck folder at your static site root and keep its asset paths intact. Replace the track and cover URLs. Choose graphite, acrylic, or walnut as the finish. Add ?finish=walnut to the showcase URL to share the single-turntable view.",
    "timing": "Reference timing",
    "timingBody": "The record settles 0.12–0.70 s after the click, accelerates to 33⅓ rpm over 0.60–1.60 s, and the stylus drops over 0.95–1.65 s. The audio starts once it is ready.",
    "sources": "Assets and licenses",
    "project": "Upstream vinyl-deck source",
    "assets": "Render and asset notes",
    "copied": "Copied",
    "selectToCopy": "Text selected. Copy it manually.",
    "prompt": "Build a photoreal turntable as an embeddable web component. Lock a single orthographic Blender camera, lighting setup, and crop for three identical chassis footprints. Use a graphite finish with brushed-metal details, a clear acrylic finish with visible refraction, motor, and belt, and a walnut finish with straight top grain and pronounced end grain. Output separate transparent layers for the chassis, record, label, fixed reflections, spindle, and tonearm. Pre-render the arm at multiple yaw angles and stylus heights, then blend the neighboring poses in the browser.\n\nCompose the layers with a native Web Component and CSS. Hover cues the arm. Clicking drops the record, ramps to 33⅓ rpm, and lowers the stylus. Pause parks the arm and clears the platter. Resume reloads the record and returns to the saved groove. Eject resets playback. Support replacement audio and artwork. Keep the three finishes equally scaled and stack them on narrow screens. Offer fixed controls and an optional now-playing card, with complete Chinese and English copy, keyboard support, and reduced motion. Reuse the existing component and properly licensed assets, and test cueing, pause, resume, and the mobile layout."
  }
};

function initialLanguage() {
  let saved = document.documentElement.dataset.siteLanguage;
  if (!saved) {
    try { saved = window.localStorage.getItem('cellmotion-site-language'); } catch { /* Use the browser language. */ }
  }
  return saved === 'zh' || (!saved && navigator.language.toLowerCase().startsWith('zh')) ? 'zh' : 'en';
}

let language = initialLanguage();

export function t(key) {
  return messages[language][key];
}

export function bindVinylLanguage(onChange = () => {}) {
  const apply = () => {
    const page = document.body.dataset.vinylPage;
    document.title = t(page === 'guide' ? 'guideTitle' : 'mainTitle');
    const description = document.querySelector('meta[name="description"]');
    description.content = t(page === 'guide' ? 'guideDescription' : 'mainDescription');
    document.querySelectorAll('[data-vinyl-text]').forEach(element => {
      element.textContent = t(element.dataset.vinylText);
    });
    document.querySelectorAll('[data-vinyl-label]').forEach(element => {
      element.setAttribute('aria-label', t(element.dataset.vinylLabel));
    });
    onChange();
  };

  document.addEventListener('cellmotion:languagechange', event => {
    language = event.detail.language;
    apply();
  });
  apply();
}
