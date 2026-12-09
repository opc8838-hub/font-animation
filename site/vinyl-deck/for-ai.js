import { bindVinylLanguage, t } from './locale.js';

const embed = "<script type=\"module\" src=\"/vinyl-deck/cellmotion-player.js\"></script>\n<cellmotion-vinyl-deck id=\"deck\" corner=\"inline\" size=\"340\" presentation=\"card\"\n  assets=\"/vinyl-deck/assets/graphite/\"\n  src=\"/vinyl-deck/media/low-tide.mp3\"\n  cover=\"/vinyl-deck/media/cellmotion-label.webp\"\n  title=\"Low Tide\" shadow=\"off\" volume=\"25\">\n</cellmotion-vinyl-deck>\n<button type=\"button\" id=\"eject-record\">__EJECT__</button>\n<script type=\"module\">\n  await customElements.whenDefined('cellmotion-vinyl-deck');\n  document.querySelector('#eject-record').addEventListener('click', () => {\n    document.querySelector('#deck').stop();\n  });\n</script>";
const notices = new Map();

function renderNotices() {
  for (const [status, key] of notices) status.textContent = t(key);
}

bindVinylLanguage(() => {
  document.getElementById('vinyl-embed').textContent = embed.replace('__EJECT__', t('eject'));
  renderNotices();
});

for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    const target = document.getElementById(button.dataset.copy);
    const status = button.parentElement.querySelector('[role="status"]');
    try {
      await navigator.clipboard.writeText(target.textContent);
      notices.set(status, 'copied');
    } catch {
      target.focus();
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      notices.set(status, 'selectToCopy');
    }
    renderNotices();
  });
}
