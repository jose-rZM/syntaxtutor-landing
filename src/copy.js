// «Copiar» buttons next to the SHA-256 hashes. They stay hidden unless the
// Clipboard API is available (it needs a secure context); the hash itself is
// always visible and selectable, so nothing depends on the button.

const RESET_MS = 2000;

export function setupCopyButtons(doc = document, clipboard = navigator.clipboard) {
  if (!clipboard?.writeText) return;
  const buttons = doc.querySelectorAll('[data-copy]');
  if (!buttons.length) return;
  // Created up front: screen readers may ignore a live region that appears
  // at the same moment as its first message.
  const region = doc.createElement('p');
  region.className = 'visually-hidden';
  region.setAttribute('role', 'status');
  doc.body.append(region);

  for (const button of buttons) {
    const source = doc.querySelector(`[data-hash="${button.dataset.copy}"]`);
    if (!source) continue;
    const label = button.textContent;
    let timer = 0;
    button.hidden = false;

    button.addEventListener('click', async () => {
      let ok = true;
      try {
        await clipboard.writeText(source.textContent.trim());
      } catch {
        ok = false;
      }
      // Visible feedback on the button, spoken feedback through the region.
      button.textContent = ok ? 'Copiado' : 'No se pudo copiar';
      announce(region, ok ? 'SHA-256 copiado' : 'No se pudo copiar; selecciona el código');
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.textContent = label;
      }, RESET_MS);
    });
  }
}

function announce(region, text) {
  // Cleared first so that the same message is announced again on a repeat.
  region.textContent = '';
  setTimeout(() => {
    region.textContent = text;
  }, 50);
}
