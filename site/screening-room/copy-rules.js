const rulePanel = document.querySelector("[data-ai-rules]");
if (rulePanel) {
  const button = rulePanel.querySelector("[data-copy-rules]");
  const text = rulePanel.querySelector("textarea");
  const status = rulePanel.querySelector("[role=status]");
  button.hidden = false;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text.value);
      status.textContent = "已复制，可以粘贴给 AI。";
    } catch {
      text.focus();
      text.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {
        // Keep the rules selected so the reader can copy them manually.
      }
      status.textContent = copied ? "已复制，可以粘贴给 AI。" : "已选中规则，请使用系统的复制操作。";
    }
  });
}
