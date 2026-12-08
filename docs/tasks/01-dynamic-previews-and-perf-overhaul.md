# 任务书 01：CellMotion 全站动态预览补齐 + 百倍性能优化与 Cloudflare Pages 适配

## 背景与目标

对 `CellMotion`（`opc8838-hub/font-animation`）做一次彻底的动态展示补齐与全站性能/稳定性重构，在不购买新服务器的前提下（适配 Cloudflare Pages 免费版 + 未来可无缝切国内边缘节点），达成以下核心目标：

1. **已上线 65 个动效 100% 动态展示**：补齐当前 18 个纯静态动效的真实动态预览视频，并解除「整页最多同时播 2 个视频」的硬限制，让首页「最近上新」、横向轮转带、组件库和编辑器目录的可见卡片全部流畅动态播放。
2. **媒体与资源极致瘦身**：全部 65 个卡片预览视频从 1.8~10.76 MB 统一压制到 ~100~300 KB 级；全部 97 个封面生成 480px WebP 缩略图并在首页/组件库/编辑器目录全站生效；压缩纸纹背景与未分片大字体；清理确认无引用的废弃大视频和重复冗余资产。
3. **砍掉主线程与网络浪费**：默认中文模式零请求、零 DOM 监控（彻底移除每次强制绕过缓存重下 360 KB 字典的 `cache: 'reload'`）；首屏预渲染/直出消除 5 层瀑布流；接入 Service Worker 离线缓存实现复访毫秒秒开；配置 Cloudflare Pages `_headers`（1 年强缓存）并妥善处理超 25 MiB 单文件限制。
4. **门禁防退化 + 完整实测验收**：把「已上线必有动态视频、视频/缩略图体积红线、无 `cache: 'reload'`、无死链」写入自动检查脚本，并用 Playwright 实测桌面端 + 移动端 0 报错、首屏全动态与体积对比。

---

## 本机可用工具路径（无需重复安装）

- Node.js：`D:\node\node.exe`
- Python 3.12：`C:\Users\Administrator\AppData\Local\Programs\Python\Python312\python.exe`
  - 已预装：`playwright`（含 Chromium）、`PIL` (Pillow)、`fontTools`、`brotli`、`imageio_ffmpeg`
- FFmpeg / FFprobe：
  - 优先用 Python `import imageio_ffmpeg; imageio_ffmpeg.get_ffmpeg_exe()`，或使用 `E:\视频拆解\tools\ffmpeg.exe` 与 `E:\视频拆解\tools\ffprobe.exe`

---

## 详细实施要求（按模块执行）

### 模块 1：补齐 18 个已上线纯静态动效的预览视频

以下 **18 个已上线（`status: "ready"`）动效**当前缺少 `video` 字段（永远静止），必须全部补齐真实动态循环预览视频：

- **首页「最近上新」3 个（最高优先级）**：
  1. `oddball`（墨写）
  2. `dither-ascii`（网格显影）
  3. `video-compare`（视频对比）
- **组件库 / 编辑器目录 15 个**：
  4. `creatorstudio`（汇聚）
  5. `focuswheel`（焦轮）
  6. `gradienttype`（渐字）
  7. `glyphrelay`（字标接力）
  8. `wordgather`（词序汇聚）
  9. `focusportal`（焦点转场）
  10. `rapidsequence`（速序轮播）
  11. `colorcanvas`（彩幕组句）
  12. `terminalbrand`（终端署名）
  13. `phrasebuild`（组句）
  14. `searchtyping`（搜写）
  15. `textswell`（胀句）
  16. `construct`（构筑）
  17. `crash`（碰撞）
  18. `snap`（吸附）

**实现要求**：
- 编写可复用脚本 `scripts/capture-card-previews.py`（启动本地静态服务器 + Python Playwright Chromium + FFmpeg）：
  - 逐个打开这 18 个动效页面，定位并裁剪到动效主舞台/画布区域（不能把左侧属性栏/大块无关菜单录进卡片，尽量与现有卡片构图一致）；
  - 录制 3~5 秒真实播放过程（对于需要触发播放或点击开始的页面自动触发播放；对于 `video-compare` 等特殊页确保加载默认演示视频并处于播放对比态）；
  - **防静帧校验**：自动比对录制视频首/中/尾多帧的像素均值差，确认画面确实在动，否则报错并调整录制方式；
  - 输出到 `site/assets/previews/<slug>-card.mp4`，编码符合模块 2 的统一轻量规格。
- **同类同步更新**：
  - 在 `scripts/build-cellmotion-catalog.mjs` 的 `videos` 映射表中补齐这 18 项；
  - 在 `site/gallery.js` 的预览渲染分支中同步支持这 18 项的视频预览；
  - 重新运行 `node scripts/build-cellmotion-catalog.mjs` 重建 `site/cellmotion-catalog.json`。

---

### 模块 2：全量卡片视频压制 + 全量 97 张封面 WebP 缩略图 + 纸纹轻量化

1. **统一压制全部 65 个已上线动效的卡片预览视频**（脚本 `scripts/optimize-card-videos.py`）：
   - 规格：`scale='min(480,iw)':-2`（保持原纵横比、偶数尺寸）、`24fps`、无音轨 `-an`、`libx264`、`-pix_fmt yuv420p`、`-profile:v main`、`-preset slow`、`-movflags +faststart`。
   - **体积控制策略**：默认 `crf=29`；若输出仍 > 320 KB，自动提高 CRF（最高至 35）或限制码率（如 `-maxrate 450k -bufsize 900k`），确保单文件尽量 **≤ 350 KB**（极少数复杂实拍镜头最高不超过 500 KB），全部 65 个卡片视频总体积控制在 **≤ 15 MB**（原 47 个高达 84.58 MB）。
   - 检查并优化首页 `site/assets/cellmotion/hero-web.mp4`（当前 2.98 MB → 目标 ≤ 1.2 MB）、`hero-mobile.mp4`（1.59 MB → ≤ 600 KB）及 `cases/case-1/2/3.mp4`（确保 `+faststart` 且清晰流畅）。
2. **全量 97 张封面 WebP 缩略图（脚本 `scripts/optimize-homepage-posters.py`，使用 Python Pillow）**：
   - 遍历 `site/cellmotion-catalog.json` 全部 97 个动效，为所有 PNG/JPG 封面生成宽度 480px（`quality=80`）的 WebP 缩略图到 `site/assets/cellmotion/thumbnails/`（单张目标 ≤ 40 KB，SVG 封面本就 ~1 KB 保持原样）。
   - 同时把缩略图映射写入 `site/assets/cellmotion/home-media.json`，**键名同时支持「带版本号原路径」和「去 `?v=...` 的裸路径」**，并在 `cellmotion.js` 的 `posterURL(url)` 中先查完整串、再查 `url.split('?')[0]`，彻底杜绝改一次版本号就失效的 Bug。
   - **同类一起改**：`scripts/prepare-homepage.mjs` 不仅给 `index.html` 注入 `window.CellMotionMedia`，**必须同样给 `cellmotion-components.html` 和 `cellmotion-editors.html` 注入**！同时把 `cellmotion-components.html` 和 `cellmotion-editors.html` 的多份 CSS 也在构建时内联或合并，消除 5 次串行 CSS 请求。
3. **纸纹背景轻量化**：
   - 为 `site/assets/backgrounds/paper-series/Paper-1.png`、`Paper-2.png`、`Paper-3.png`（合计 12.85 MB）生成高质量 WebP 版本（`Paper-1/2/3.webp`，1200px 宽、`quality=82`，单张 ≤ 250 KB）。
   - `site/paper-fonts.html`、`site/paper-fonts.css`、`site/paper-fonts.js` 及 `paper-type` 的网页背景展示优先用 `.webp`，下载原图链接保持不变（如果保留原图供下载，确保不影响页面首屏加载）。

---

### 模块 3：重构动态播放调度器（`site/cellmotion.js`）

1. **解除「最多播 2 个」限制，改为视口可见区智能播放池**：
   - 首页「最近上新」、组件库、编辑器目录中，**所有进入视口的动效卡片自动流畅播放**：
     - 桌面端（视口宽 > 760px 且非省流量 `saveData`）：并发播放上限提升至 **18**（足以让一屏全部可见卡片同时在动）；
     - 移动端（≤ 760px）：并发播放上限 **8**；
     - 省流量模式（`navigator.connection?.saveData`）：上限 **4**；
     - `prefers-reduced-motion: reduce`：保持尊重系统设置，不自动播放。
   - **零重下内存管理**：卡片滚出视口时只执行 `video.pause()`，保留已缓冲数据不立刻清空 `src`；维护一个最近使用顺序表，仅当整页已加载 `src` 的 `<video>` 总数超过预算（如桌面 28 个 / 移动 14 个）时，才释放距离视口最远的非可见视频（`pause()` + `removeAttribute('src')` + `load()`）。
2. **优化首页横向轮转带（`initRibbon`）**：
   - 放开「仅播中间 2 张」的限制，视口内所有可见轮转带卡片（4~6 张）均可播放；
   - 卡片移出可视范围时只 `pause()`，**删除每帧暴力执行 `video.removeAttribute('src'); video.load()` 的代码**；
   - 避免每帧重复计算 `cardSizes.reduce(...)`，预缓存 `total` 与 `centers`，使用 `translate3d(...)` 走 GPU 合成层。
3. **修复 3 个稳定性 Bug**：
   - `visibilitychange` 切回前台时，**同时恢复 `.recent-preview[data-visible="true"]` 与 `.catalog-preview[data-visible="true"]`**（调用统一的 `refillPreviews()`）；
   - 移除永久性 `previewFailed='true'` 锁死，改为最多重试 2 次且离开再进入视口后重置状态；
   - 修复 `mediaURL(url)`：如果 URL 本身已经包含 `v=` 参数，**不要再强行拼接 `&v=20261010-spotlight1`**，防止双重 query 污染缓存。

---

### 模块 4：砍掉 360 KB 强刷字典 + 首屏直出 + Service Worker 离线缓存

1. **重构 `site/site-preferences.js`**：
   - **默认中文模式（`language === 'zh'`）零开销**：页面加载时如果目标语言是中文，**完全不 `fetch('site-locale-dictionary.json')`、不建 Trie 树、不遍历 DOM、不启动全站 `MutationObserver`**！
   - 仅当本地记忆为英文或用户点击切换为英文时，才按需加载字典；
   - **彻底删除 `{ cache: 'reload' }`**，使用正常带版本号强缓存；切回中文时断开 `MutationObserver` 恢复原文本。
2. **构建期首屏预渲染（升级 `scripts/prepare-homepage.mjs`）**：
   - 将精简版目录数据（`window.CellMotionCatalog`）直接内联注入 `index.html`、`cellmotion-components.html`、`cellmotion-editors.html`（`cellmotion.js` 优先直接读取内存里的 `window.CellMotionCatalog`，无需多等一轮 `fetch('cellmotion-catalog.json')` 网络往返，若未注入再回退 `fetch` 保持本地直开兼容！）。
   - 同时为首屏关键卡片（首页 Hero 封面图与「最近上新」前 6 张、组件库前 6 张）预渲染或加 `<link rel="preload">` / 高优先级，显著缩短首屏出图时间。
3. **新增 Service Worker（`site/sw.js`）**：
   - 对同源静态资源（`.mp4`、`.webp`、`.woff2`、`.svg`、`.css`、`.js`）启用缓存优先策略（带缓存版本前缀 `cellmotion-v1` 和最大条目清理，避免无限膨胀）；
   - 对 HTML 页面采用 Network-First 回退缓存，保证每次发布都能及时拿到新版页面；
   - 支持 URL 带 `?nosw=1` 跳过注册，方便本地调试；
   - 在 `index.html`、`cellmotion-components.html`、`cellmotion-editors.html` 中注册 `sw.js`。

---

### 模块 5：编辑器页去阻塞 + 全量字体 WOFF2 压缩分片

1. **全量字体瘦身（脚本 `scripts/optimize-fonts.py`，使用 Python `fontTools` + `brotli`）**：
   - 将 `site/shared-fonts.css` 中尚未被 `editor-font-map.json` 覆盖的拉丁 `.ttf`/`.otf` 字体全部转为 `.woff2`（存入 `site/assets/fonts/woff2/`）并更新映射；
   - 对巨型未分片 CJK 字体（`NotoSansHK-Variable.ttf` 11.6 MB、`NotoSansSC-Thin.otf` 7.5 MB、`NotoSansJP-Black.otf` 4.7 MB、`NotoSansKR-Black.otf` 2.5 MB、`DoHyeon-Regular.ttf` 0.84 MB 等）生成常用字预览子集 `.woff2` + 全量 `.woff2`，一并写入 `site/assets/fonts/editor-font-map.json`，确保 `prepare-homepage.mjs` 自动为全部字体生成 `unicode-range` 渐进分片。
2. **编辑器页脚本优化**：
   - 扩展 `scripts/prepare-homepage.mjs`，使其遍历 `site/` 及其子目录（如 `fluedit/`、`live-portal/` 等）的所有 `.html`，确保全站 `h264-mp4-encoder.web.js`（1.62 MB）均被替换为按需加载的 `lazy-h264-mp4-encoder.js`；
   - 审核代表编辑器页的同步阻塞脚本，安全地添加 `defer`（保持执行顺序不变且实测零报错）。

---

### 模块 6：清理确认无引用的冗余资产 + Cloudflare Pages 适配配置

1. **安全清理废弃大文件（清理前必须用脚本全仓检索确认 0 引用）**：
   - 确认 0 引用后删除 `site/assets/cellmotion/hero-11s.mp4`（11.26 MB）及未引用的旧版 `*-card.mp4`（如 `continuation-card.mp4` 6.66 MB、`dotresolve-card.mp4`、`glyphreveal-card.mp4`、`mistlift-card.mp4`、`sproutshift-card.mp4`、`typecascade-card.mp4`、`letterpulse-1620x1080.mp4`、`curvedgallery-portraits-demo.mp4` 等）；
   - 检查 45 个 GIF（总计 104 MB）的重复副本（如 `construct/resources/gifs/7.gif` 与 `images/13waves.gif` 完全一致、16.87 MB）：若两者内容 MD5 完全相同，修改引用指向同一份并删除重复文件；确保 `construct`、`crash` 等相关页面功能与显示完全正常！
   - 清理根目录未引用的 `NotoSansSC-vf.ttf`（16.95 MB）——先全仓检索确认没有任何脚本/页面引用后再决定是否移除或移出发布目录。
2. **Cloudflare Pages 配置文件（`site/_headers`）与 25 MiB 单文件兼容**：
   - 新建 `site/_headers`，配置最优缓存头：
     - `/assets/previews/*`、`/assets/cellmotion/thumbnails/*`、`/assets/fonts/*`、`/*.woff2`、`/*.webp`、`/*-card.mp4`：`Cache-Control: public, max-age=31536000, immutable`
     - `/*.html`、`/`：`Cache-Control: public, max-age=60, stale-while-revalidate=86400`
     - `/sw.js`：`Cache-Control: no-cache, must-revalidate`
   - **关键兼容性处理（Cloudflare Pages 单文件上限 25 MiB）**：
     - 当前 `site/js/vendor/ffmpeg/core/ffmpeg-core.wasm` 为 **30.74 MB**，直接部署到 Cloudflare Pages 会被拒收报错！
     - 查清全站引用该文件的代码（如 `video-compare` / `scripts/video-compare-converter-source.mjs` 等），将其改为「优先加载配置的外部 CDN/R2 地址（默认免费公共 CDN 如 jsdelivr/unpkg 对应版本，支持自定义 R2 地址覆盖），并在本地存在时优先用本地」，同时在构建/部署脚本中支持排除超过 25 MiB 的文件（或在仓库提供清晰说明与自动检查），保证**直接推 Cloudflare Pages 100% 构建成功、绝不因 25 MiB 限制失败**。

---

### 模块 7：质量门禁与自动化实测验收

1. **升级 `scripts/check-cellmotion-website.mjs`**：
   - 检查所有 65 个 `ready` 动效必须全部有 `video` 字段且文件真实存在；
   - 检查任意卡片预览视频体积 ≤ 550 KB（打印前 10 大视频清单与总大小）；
   - 检查全站 WebP 缩略图覆盖全部非 SVG 封面且单张 ≤ 80 KB；
   - 检查 `site/site-preferences.js` 不含 `cache: 'reload'`；
   - 检查 `site/_headers` 与 `site/sw.js` 存在；
   - 检查 `site/` 中无超过 25 MiB 的单文件（保障 Cloudflare Pages 部署兼容性）。
2. **编写并运行端到端验收脚本 `scripts/verify-dynamic-and-perf.py`**：
   - 先运行 `node scripts/build-cellmotion-catalog.mjs` 与 `node scripts/prepare-homepage.mjs`（或在临时拷贝目录跑 `prepare-homepage.mjs`，注意不要污染源码里的可编辑结构，或者检查现有 GitHub Actions 是如何调用 `prepare-homepage.mjs` 的——现有 `.github/workflows/pages.yml` 是在 CI 里运行 `node scripts/prepare-homepage.mjs` 再上传 `site`！因此：
     - 源码里的 `site/index.html`、`site/cellmotion-components.html`、`site/cellmotion-editors.html` 保持干净可编辑，确保 `node scripts/prepare-homepage.mjs` 是**幂等**的，既可以跑在 CI/Cloudflare Pages 构建命令 `node scripts/prepare-homepage.mjs` 中，也可以本地直接验收！
   - 使用 Playwright 启动本地 HTTP 服务，验证构建产物：
     - 桌面端（1440×900）和移动端（390×844）分别打开首页、组件库、编辑器目录、以及抽检 `oddball.html`、`dither-ascii.html`、`video-compare.html`、`typecascade.html`、`paper-fonts.html`；
     - 断言：0 console error、0 pageerror、0 请求 404/500；
     - 断言：中文默认打开时 `site-locale-dictionary.json` 请求次数 === 0；
     - 断言：切换英文能正常翻译，切回中文恢复正常；
     - 断言：首页「最近上新」和组件库首屏**同时正在播放的视频数 ≥ 6 个**（桌面端）；
     - 截图保存到 `docs/verification/`（桌面 + 移动首页、组件库、编辑器目录）并汇总完整的**前后实测对比表**写入 `docs/verification/perf-report.md`。

---

## 不许动的内容与边界

- **严禁**推送远程仓库（`git push`）、**严禁**合并到 `main` 分支，所有改动留在当前分支 `opt/20261208-dynamic-and-perf`；
- **严禁**修改 `D:\font-animation` 目录中的任何文件；
- **严禁**将 32 个 `pendingRelease` 动效改成 `ready`（保持待上新）；
- **严禁**破坏现有动效的视觉风格、编辑功能、PNG/GIF/MP4 导出功能或 For AI 组件功能；
- **严禁**提交测试截图/临时大文件之外的无用垃圾；保留可复用的优化脚本与验证脚本。

---

## 验收标准（全部通过才算完成）

1. `node scripts/check-cellmotion-website.mjs` 退出码为 0，打印 65/65 已上线动效全部具备动态视频。
2. 新录制的 18 个预览视频全部通过非静帧检测且画质清晰、构图居中。
3. 全部 65 个卡片预览视频总大小 ≤ 15 MB（原 47 个为 84.58 MB），无单个 > 550 KB 视频。
4. 全站 97 个封面非 SVG 全部生成 WebP 缩略图并在首页、组件库、编辑器目录全生效。
5. `scripts/verify-dynamic-and-perf.py` 在桌面端和移动端全量通过：0 console error、0 404、中文模式 0 次字典请求、首页「最近上新」与组件库首屏同时动态播放 ≥ 6 个视频。
6. `site/` 中不存在超过 25 MiB 的单文件，且 `node scripts/prepare-homepage.mjs` 幂等可重复运行，直接兼容 GitHub Pages 与 Cloudflare Pages（构建命令 `node scripts/prepare-homepage.mjs`，输出目录 `site`）。
7. 最后在结果中给出清晰的改动文件清单、前后数据对比以及尚未提交的 git status 摘要。
