const rules = document.querySelector("[data-ai-rules]");
if (rules) {
  const button = rules.querySelector("[data-copy-rules]");
  const source = rules.querySelector("textarea");
  const status = rules.querySelector("[role=status]");
  button.hidden = false;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(source.value);
      status.textContent = status.dataset.copied;
    } catch {
      const details = source.closest("details");
      if (details) details.open = true;
      source.focus();
      source.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {
        // The selected text remains available for manual copying.
      }
      status.textContent = copied ? status.dataset.copied : status.dataset.selected;
    }
  });
}

if (document.documentElement.hasAttribute("data-cellmotion-case")) {
  const mode = new URL(location.href).searchParams.get("lang");
  try {
    const preference = localStorage.getItem("cellmotion-site-language");
    if (mode === "zh" || mode === "en") {
      localStorage.setItem("cellmotion-site-language", mode);
    } else if (document.documentElement.lang === "zh-CN" && preference === "en") {
      location.replace(new URL("en.html" + location.hash, location.href));
    }
  } catch {
    // The language links work with storage disabled.
  }
}
