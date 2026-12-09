"""Build the two static CellMotion screening-room pages from their public Markdown."""
import html
from pathlib import Path

import markdown

directory = Path(__file__).resolve().parents[1] / "site" / "screening-room"
base = "https://cellmotion.cn/screening-room/"
b2w = "https://opc8838-hub.github.io/movie/work/virtual-screening.html"

PAGES = (
    {
        "lang": "zh-CN", "file": "index.html", "suffix": "",
        "title": "一段影片如何照亮放映厅", "headline": "一段影片<br>如何照亮放映厅",
        "description": "银幕亮起来，墙上有了光，地板上有了倒影。整个房间跟着影片一帧一帧变化。",
        "home": "CellMotion 首页", "nav": "案例导航", "cases": "成片案例",
        "case": "制作案例", "rules": "制作规则", "language": "语言",
        "preview": "12 秒无声预览", "watch": "去 Back to Work 看完整影片",
        "method": "完整制作方法", "try": "用你的影片试做",
        "instructions": "复制的是一份完整执行说明，包含搭景、校准、渲染路线和验收。把片源和输出路径换成自己的，再交给能操作 Blender 的 AI。",
        "copy": "复制给 AI", "copied": "已复制中文完整指令，可以粘贴给 AI。",
        "selected": "已选中中文指令，请使用系统的复制操作。",
        "details": "展开查看完整指令", "textarea": "中文完整执行指令",
        "download": "下载中文指令", "kit": "下载制作资料包",
    },
    {
        "lang": "en", "file": "en.html", "suffix": ".en",
        "title": "How a film lights a screening room", "headline": "How a film lights<br>a screening room",
        "description": "The screen brightens, light reaches the walls and the floor picks up a reflection. The whole room changes frame by frame with the film.",
        "home": "CellMotion home", "nav": "Case study navigation", "cases": "Case studies",
        "case": "Production case study", "rules": "AI brief", "language": "Language",
        "preview": "12-second silent preview", "watch": "Watch the full film on Back to Work",
        "method": "Full production method", "try": "Try it with your own film",
        "instructions": "Copy the full brief for scene setup, calibration, rendering and verification. Fill in your source and output paths, then give it to an AI that can run Blender.",
        "copy": "Copy for AI", "copied": "English brief copied. You can now paste it into your AI.",
        "selected": "English brief selected. Use your system’s copy command.",
        "details": "Read the full brief", "textarea": "Full English production brief",
        "download": "Download English brief", "kit": "Download production kit",
    },
)


def language_links(english, anchor=""):
    if english:
        return f'<a lang="zh-CN" hreflang="zh-CN" href="./?lang=zh{anchor}">中文</a><span lang="en" aria-current="page">English</span>'
    return f'<span lang="zh-CN" aria-current="page">中文</span><a lang="en" hreflang="en" href="en.html?lang=en{anchor}">English</a>'


def build(page):
    lang = page["lang"]
    english = lang == "en"
    suffix = page["suffix"]
    source = (directory / f"guide{suffix}.md").read_text(encoding="utf-8")
    guide = markdown.markdown(source.split("\n\n", 1)[1], extensions=["fenced_code", "sane_lists"])
    prompt_name = f"ai-prompt{suffix}.txt"
    prompt = html.escape((directory / prompt_name).read_text(encoding="utf-8"))
    url = base + ("en.html" if english else "")
    page_html = f"""<!doctype html>
<html lang="{lang}" data-cellmotion-case>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{page["title"]} · CellMotion</title>
  <meta name="description" content="{page["description"]}">
  <meta property="og:title" content="{page["title"]} · CellMotion">
  <meta property="og:image" content="{base}poster.jpg">
  <link rel="canonical" href="{url}">
  <link rel="alternate" hreflang="zh-CN" href="{base}">
  <link rel="alternate" hreflang="en" href="{base}en.html">
  <link rel="icon" href="../assets/cellmotion/logo-web.webp" type="image/webp">
  <link rel="stylesheet" href="../cellmotion.css">
  <link rel="stylesheet" href="case.css?v=20261208-guide">
  <script type="module" src="copy-rules.js?v=20261208-guide"></script>
</head>
<body>
  <header class="header wrap screening-header">
    <a class="brand" href="../" aria-label="{page["home"]}"><img class="logo-source" src="../assets/cellmotion/logo-web.webp" alt="CellMotion"></a>
    <nav aria-label="{page["nav"]}"><a class="cases-link" href="../#stories">{page["cases"]}</a><a href="#ai-rules">{page["rules"]}</a><span class="screening-lang" aria-label="{page["language"]}">{language_links(english)}</span></nav>
  </header>
  <main class="wrap">
    <div class="screening-intro">
      <p class="eyebrow">Blender / Python · {page["case"]}</p>
      <h1>{page["headline"]}</h1>
      <p>{page["description"]}</p>
    </div>
    <figure class="screening-film">
      <video controls playsinline preload="metadata" poster="poster.jpg" width="1280" height="720" src="excerpt.mp4" aria-label="{page["preview"]}"></video>
      <figcaption><span>{page["preview"]}</span><a href="{b2w}">{page["watch"]} ↗</a></figcaption>
    </figure>
    <div class="screening-notes">
      <article class="screening-article" aria-label="{page["method"]}">
        {guide}
      </article>
      <section class="rules-panel" id="ai-rules" data-ai-rules aria-labelledby="rules-title">
        <h2 id="rules-title">{page["try"]}</h2>
        <p>{page["instructions"]}</p>
        <p class="screening-lang" aria-label="{page["language"]}">{language_links(english, "#ai-rules")}</p>
        <button class="button dark" type="button" data-copy-rules hidden>{page["copy"]}</button>
        <p role="status" aria-live="polite" data-copied="{page["copied"]}" data-selected="{page["selected"]}"></p>
        <details>
          <summary>{page["details"]}</summary>
          <textarea aria-label="{page["textarea"]}" readonly rows="12">{prompt}</textarea>
        </details>
        <footer>
          <a href="{prompt_name}" download>{page["download"]}</a>
          <a href="screening-room-kit.zip" download>{page["kit"]}</a>
        </footer>
      </section>
    </div>
  </main>
</body>
</html>
"""
    (directory / page["file"]).write_text(page_html, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    for page in PAGES:
        build(page)
