(() => {
  const root = document.documentElement;
  const body = document.body;
  if (!body) return;
  const initialTitle = document.title;
  const store = (key, value) => { try { localStorage.setItem(key, value); } catch (_) {} };
  const read = (key) => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const preferredLanguage = read('cellmotion-site-language') || 'zh';
  let language = preferredLanguage === 'en' ? 'en' : 'zh';
  const isEditor = body.classList.contains('tc-workspace') || body.dataset.editorStandard === 'true';
  const preferredTheme = isEditor
    ? (read('cellmotion-site-theme') || read('cellmotion-editor-theme') || 'dark')
    : 'light';
  let theme = preferredTheme === 'dark' ? 'dark' : 'light';
  const originals = new WeakMap();
  const dictionary = new Map();
  let phraseTrie = null;
  let englishPhraseTrie = null;
  const skipped = 'script,style,textarea,input,output,code,pre,svg,.no-translate,[data-no-translate],.site-preferences,.stg-cn-toolbar,.stg-cn-drawer';
  let translating = false;

  const controls = document.createElement('div');
  controls.id = 'site-preferences';
  controls.className = 'site-preferences';
  controls.setAttribute('aria-label', 'Site preferences');
  const themeButton = isEditor ? document.createElement('button') : null;
  if (themeButton) {
    themeButton.type = 'button';
    themeButton.className = 'site-preference-button site-theme-toggle';
  }
  const languageButton = document.createElement('button');
  languageButton.type = 'button';
  languageButton.className = 'site-preference-button site-language-toggle';
  languageButton.dataset.noTranslate = '';
  if (themeButton) controls.append(themeButton);
  controls.append(languageButton);

  const actions = document.querySelector('.header-actions');
  const editorHeader = isEditor ? document.querySelector('.tc-header, .stg-workspace-header') : null;
  if (actions) actions.append(controls);
  else if (editorHeader) {
    editorHeader.append(controls);
    controls.classList.add('site-preferences-inline');
  }
  else {
    const header = document.querySelector('header');
    (header || body).append(controls);
    controls.classList.add('site-preferences-floating');
  }

  function setTheme(next, persist = true) {
    theme = next === 'dark' ? 'dark' : 'light';
    root.dataset.siteTheme = theme;
    if (isEditor) {
      body.dataset.editorTheme = theme;
      root.style.colorScheme = theme;
    }
    if (themeButton) {
      themeButton.textContent = theme === 'dark' ? '☼' : '◐';
      themeButton.setAttribute('aria-label', language === 'en'
        ? (theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme')
        : (theme === 'dark' ? '切换为浅色主题' : '切换为深色主题'));
      themeButton.title = language === 'en'
        ? (theme === 'dark' ? 'Light theme' : 'Dark theme')
        : (theme === 'dark' ? '浅色主题' : '深色主题');
    }
    if (persist && isEditor) {
      store('cellmotion-site-theme', theme);
      store('cellmotion-editor-theme', theme);
    }
  }

  let observer=null, dictionaryPromise=null, translatedOnce=false;
  function setLanguage(next, persist = true) {
    language = next === 'en' ? 'en' : 'zh';
    root.lang = language === 'en' ? 'en' : 'zh-CN';
    root.dataset.siteLanguage = language;
    setTheme(theme, false);
    const titleHasChinese = /[\u3400-\u9fff]/.test(initialTitle);
    document.title = (language === 'en' && titleHasChinese) || (language === 'zh' && !titleHasChinese)
      ? (dictionary.get(initialTitle) || initialTitle)
      : initialTitle;
    languageButton.textContent = language === 'en' ? '中' : 'EN';
    languageButton.setAttribute('aria-label', language === 'en' ? '切换为中文' : 'Switch to English');
    languageButton.title = language === 'en' ? '切换为中文' : 'Switch to English';
    const legacyLanguageButton = document.getElementById('tcLanguageToggle');
    if (legacyLanguageButton && body.dataset.editorLanguage !== language) legacyLanguageButton.click();
    if(language==='zh')observer?.disconnect();
    if(language==='en'||translatedOnce){
    if (!body.classList.contains('tc-workspace')) {
      translateTree(document.head);
      translateTree(body);
    } else {
      const translateVisibleEditorText = () => translateEditorTextTree(body);
      window.requestAnimationFrame(translateVisibleEditorText);
      window.setTimeout(translateVisibleEditorText, 180);
      window.setTimeout(translateVisibleEditorText, 650);
    }
    }
    if(language==='en'){translatedOnce=true;loadDictionary().then(()=>{if(language!=='en')return;document.title=dictionary.get(initialTitle)||initialTitle;if(body.classList.contains('tc-workspace'))translateEditorTextTree(body);else{translateTree(document.head);translateTree(body);observeEnglish();}});}
    if (persist) store('cellmotion-site-language', language);
    document.dispatchEvent(new CustomEvent('cellmotion:languagechange', { detail: { language } }));
  }

  function translateValue(value, node, key) {
    if (!value || node.parentElement?.closest(skipped)) return value;
    const lead = value.match(/^\s*/)?.[0] || '';
    const tail = value.match(/\s*$/)?.[0] || '';
    const core = value.slice(lead.length, value.length - tail.length);
    if (!core) return value;
    const containsChinese = /[\u3400-\u9fff\u3000-\u303f\uff01-\uff0f\uff1a-\uff20\uff3b-\uff40\uff5b-\uff65]/.test(core);
    const punctuation = { '。': '.', '，': ',', '、': ',', '：': ':', '；': ';', '（': '(', '）': ')', '“': '"', '”': '"', '‘': "'", '’': "'", '！': '!', '？': '?' };
    if (language === 'en' && containsChinese && !/[\u3400-\u9fff]/.test(core)) return lead + core.replace(/[。 ，、：；（）“”‘’！？]/g, (character) => punctuation[character] || character) + tail;
    const translated = language === 'en'
      ? (containsChinese ? dictionary.get(core) : null)
      : (!containsChinese ? dictionary.get(core) : null);
    if (translated) return lead + translated + tail;
    if (language === 'zh' && containsChinese && englishPhraseTrie) {
      let composed = '';
      let changed = false;
      for (let index = 0; index < core.length;) {
        let branch = englishPhraseTrie;
        let cursor = index;
        let match = null;
        let matchEnd = index;
        while (cursor < core.length && branch[core[cursor]]) {
          branch = branch[core[cursor++]];
          if (Object.hasOwn(branch, '$')) { match = branch.$; matchEnd = cursor; }
        }
        if (match) { composed += match; changed = true; index = matchEnd; }
        else composed += core[index++];
      }
      if (changed && !/[A-Za-z]/.test(composed)) return lead + composed + tail;
    }
    if (language === 'en') {
      if (containsChinese && phraseTrie) {
        let composed = '';
        let changed = false;
        for (let index = 0; index < core.length;) {
          let branch = phraseTrie;
          let cursor = index;
          let match = null;
          let matchEnd = index;
          while (cursor < core.length && branch[core[cursor]]) {
            branch = branch[core[cursor++]];
            if (Object.hasOwn(branch, '$')) {
              match = branch.$;
              matchEnd = cursor;
            }
          }
          if (match) {
            composed += match;
            changed = true;
            index = matchEnd;
          } else {
            const character = core[index++];
            composed += punctuation[character] || character;
          }
        }
        if (changed && !/[\u3400-\u9fff\u3000-\u303f\uff01-\uff0f\uff1a-\uff20\uff3b-\uff40\uff5b-\uff65]/.test(composed)) return lead + composed + tail;
      }
      const openEditor = core.match(/^打开(.+?)编辑器$/);
      if (openEditor && dictionary.has(openEditor[1])) return `${lead}Open ${dictionary.get(openEditor[1])} editor${tail}`;
      const editEffect = core.match(/^编辑(.+)$/);
      if (editEffect && dictionary.has(editEffect[1])) return `${lead}Edit ${dictionary.get(editEffect[1])}${tail}`;
      const playEffect = core.match(/^播放或暂停(.+?)预览$/);
      if (playEffect && dictionary.has(playEffect[1])) return `${lead}Play or pause ${dictionary.get(playEffect[1])} preview${tail}`;
      const pendingEffect = core.match(/^(.+)，待上新，未完成$/);
      if (pendingEffect && dictionary.has(pendingEffect[1])) return `${lead}${dictionary.get(pendingEffect[1])} · Coming soon${tail}`;
      const seconds = core.match(/^([+\-−]?\d+(?:\.\d+)?)\s*秒$/);
      if (seconds) return `${lead}${seconds[1]} s${tail}`;
      const numbered = core.match(/^([+\-−]?\d+)\s*(帧|项|张|个|段|组)$/);
      if (numbered) return `${lead}${numbered[1]} ${{ 帧: 'frames', 项: 'items', 张: 'images', 个: 'items', 段: 'blocks', 组: 'groups' }[numbered[2]]}${tail}`;
      const effectCount = core.match(/^(\d+)\s*个(动效|图标|字体|项目|结果)$/);
      if (effectCount) return `${lead}${effectCount[1]} ${{ 动效: 'effects', 图标: 'icons', 字体: 'fonts', 项目: 'projects', 结果: 'results' }[effectCount[2]]}${tail}`;
      const ratio = core.match(/^(\d+:\d+)\s*(方形|竖版|全屏|横版)$/);
      if (ratio) return `${lead}${ratio[1]} ${{ 方形: 'Square', 竖版: 'Portrait', 全屏: 'Full screen', 横版: 'Landscape' }[ratio[2]]}${tail}`;
      const phase = core.match(/^阶段\s*(\d+)$/);
      if (phase) return `${lead}Phase ${phase[1]}${tail}`;
      const autoplay = core.match(/^自动轮播\s*[·.、]\s*(开|关)$/);
      if (autoplay) return `${lead}Autoplay · ${autoplay[1] === '开' ? 'On' : 'Off'}${tail}`;
      const counted = core.match(/^(文字排版|图标与图形|图片与媒体|流动与路径|立体空间|物理粒子|待上新)\s*(\d+)\s*个?$/);
      if (counted && dictionary.has(counted[1])) return `${lead}${dictionary.get(counted[1])} ${counted[2]}${tail}`;
    }
    if (key === 'text' && language === 'en') {
      const count = core.match(/^(\d+)\s*(项|个|张|帧|段|组|个图标|张图片)$/);
      if (count) return `${lead}${count[1]} ${count[1] === '1' ? 'item' : 'items'}${tail}`;
      const beat = core.match(/^(\d+)\s*[·.、]\s*(.+)$/);
      if (beat && dictionary.has(beat[2])) return `${lead}${beat[1]} · ${dictionary.get(beat[2])}${tail}`;
    }
    return value;
  }

  function translateNode(node, key = 'text') {
    const current = key === 'text' ? node.nodeValue : node.getAttribute(key);
    if (current == null) return;
    let record = originals.get(node);
    if (!record) { record = {}; originals.set(node, record); }
    const previous = record[key];
    const source = previous && previous.last === current ? previous.source : current;
    const result = language==='zh' ? source : translateValue(source, node, key);
    record[key] = { source, last: result };
    if (result !== current) {
      translating = true;
      if (key === 'text') node.nodeValue = result;
      else node.setAttribute(key, result);
      translating = false;
    }
  }

  function translateTree(node) {
    if (!node || node.nodeType === Node.ELEMENT_NODE && node.matches(skipped)) return;
    if (node.nodeType === Node.TEXT_NODE) { translateNode(node); return; }
    if (node.nodeType !== Node.ELEMENT_NODE && node !== body) return;
    if (node.nodeType === Node.ELEMENT_NODE) {
      for (const attr of ['aria-label', 'title', 'placeholder', 'alt']) if (node.hasAttribute(attr)) translateNode(node, attr);
      if (node.matches('meta[name="description"],meta[property="og:title"],meta[property="og:description"]')) translateNode(node, 'content');
    }
    for (const child of node.childNodes) translateTree(child);
  }

  function translateEditorTextTree(node) {
    if (!node || (node.nodeType === Node.ELEMENT_NODE && node.matches(skipped))) return;
    if (node.nodeType === Node.TEXT_NODE) { translateNode(node); return; }
    if (node.nodeType !== Node.ELEMENT_NODE && node !== body) return;
    for (const child of node.childNodes) translateEditorTextTree(child);
  }

  themeButton?.addEventListener('click', () => {
    root.classList.add('site-theme-transition');
    setTheme(theme === 'dark' ? 'light' : 'dark');
    window.setTimeout(() => root.classList.remove('site-theme-transition'), 760);
  });
  // Language changes breathe: the UI eases out, swaps copy, then eases back in.
  // Editor stages (the live composition) never fade.
  const languageFadeStyle = document.createElement('style');
  const fadeTargets = 'body.tc-workspace > :not(.tc-center):not(script):not(style), body.tc-workspace .tc-center > :not(.gm-stage), body:not(.tc-workspace) > :not(script):not(style)';
  const scoped = (prefix) => fadeTargets.split(', ').map((selector) => `${prefix} ${selector}`).join(', ');
  const gentleBreath = body.dataset.languageMotion === 'breath';
  const fadeOutMs = gentleBreath ? 340 : 220;
  const fadeInMs = gentleBreath ? 460 : 220;
  const fadeOpacity = gentleBreath ? .86 : .06;
  const fadeBlur = gentleBreath ? 0 : 3;
  languageFadeStyle.textContent = `${scoped('html.cm-language-anim')} { transition: opacity var(--cm-language-fade-duration,220ms) cubic-bezier(.22,.7,.2,1), filter var(--cm-language-fade-duration,220ms) cubic-bezier(.22,.7,.2,1) !important; }`
    + `${scoped('html.cm-language-fading')} { opacity: ${fadeOpacity} !important; filter: blur(${fadeBlur}px) !important; }`;
  document.head.append(languageFadeStyle);
  let languageFadeTimer = 0;
  let languageTarget = language;
  function switchLanguage(next) {
    languageTarget = next;
    window.clearTimeout(languageFadeTimer);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.remove('cm-language-anim','cm-language-fading');setLanguage(next);return;
    }
    root.style.setProperty('--cm-language-fade-duration',fadeOutMs+'ms');
    root.classList.add('cm-language-anim');
    requestAnimationFrame(() => root.classList.add('cm-language-fading'));
    languageFadeTimer = window.setTimeout(() => {
      setLanguage(next);
      requestAnimationFrame(() => {
        root.style.setProperty('--cm-language-fade-duration',fadeInMs+'ms');
        root.classList.remove('cm-language-fading');
        languageFadeTimer = window.setTimeout(() => root.classList.remove('cm-language-anim'), fadeInMs+40);
      });
    }, fadeOutMs+20);
  }
  languageButton.addEventListener('click', () => switchLanguage(languageTarget === 'en' ? 'zh' : 'en'));
  setTheme(theme, false);
  const dictionaryURL=new URL('site-locale-dictionary.json?v=20261208-perf1', document.currentScript?.src || location.href);
  function loadDictionary(){return dictionaryPromise ||= fetch(dictionaryURL)
    .then((response) => response.ok ? response.json() : {})
    .then((entries) => {
      for (const [source, translated] of Object.entries(entries)) dictionary.set(source, translated);
      phraseTrie = {};
      englishPhraseTrie = {};
      for (const [term, translated] of dictionary) {
        if (term.length < 2) continue;
        if (/[\u3400-\u9fff]/.test(term) && !/[\u3400-\u9fff]/.test(translated)) {
          let branch = phraseTrie;
          for (const character of term) branch = branch[character] || (branch[character] = {});
          branch.$ = translated;
        } else if (!/[\u3400-\u9fff]/.test(term) && /[\u3400-\u9fff]/.test(translated)) {
          let branch = englishPhraseTrie;
          for (const character of term) branch = branch[character] || (branch[character] = {});
          branch.$ = translated;
        }
      }
    }).catch(()=>{dictionaryPromise=null;});}
  function observeEnglish(){
      observer ||= new MutationObserver((records) => {
        if (body.classList.contains('tc-workspace')) return;
        if (translating) return;
        for (const record of records) {
          if (record.type === 'childList') record.addedNodes.forEach(translateTree);
          else if (record.type === 'characterData') translateNode(record.target);
          else if (record.type === 'attributes') translateNode(record.target, record.attributeName);
        }
      });
      if (!body.classList.contains('tc-workspace')) {
        observer.observe(body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'title', 'placeholder', 'alt'] });
      }
  }
  setLanguage(language,false);
})();
