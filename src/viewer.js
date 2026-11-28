// Screenshot viewer built on the native <dialog>: showModal() makes the rest
// of the page inert, Escape closes it, and focus is returned to the image the
// visitor opened. Without JavaScript the screenshots stay as plain images.

// Largest candidate of a srcset with width descriptors ("a.webp 720w, ...").
export function largestSource(srcset, fallback = '') {
  let best = { url: fallback, width: 0 };
  for (const part of (srcset || '').split(',')) {
    const [url, descriptor = ''] = part.trim().split(/\s+/);
    const width = Number.parseInt(descriptor, 10);
    if (url && Number.isFinite(width) && width > best.width) best = { url, width };
  }
  return best.url;
}

// Caption shown in the viewer: the figure's own caption, otherwise the
// heading of the feature it illustrates.
function captionFor(img) {
  const figure = img.closest('figure');
  const own = figure?.querySelector('figcaption');
  if (own) return own.textContent.replace(/\s+/g, ' ').trim();
  const heading = figure?.parentElement?.querySelector('h3');
  return heading ? heading.textContent.trim() : 'Captura de SyntaxTutor';
}

// Magnifier with a plus sign, the usual "zoom in" symbol (decorative).
const MAGNIFIER =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" ' +
  'stroke-linecap="round" focusable="false"><circle cx="10.5" cy="10.5" r="6.5"/>' +
  '<path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6"/></svg>';

export function setupViewer(doc = document) {
  const dialog = doc.querySelector('[data-viewer]');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const view = dialog.querySelector('[data-viewer-img]');
  const caption = dialog.querySelector('[data-viewer-caption]');
  const sizeBtn = dialog.querySelector('[data-viewer-size]');
  const closeBtn = dialog.querySelector('[data-viewer-close]');
  const stage = dialog.querySelector('[data-viewer-stage]');
  let opener = null;

  function setRealSize(on) {
    dialog.classList.toggle('is-real-size', on);
    sizeBtn.setAttribute('aria-pressed', String(on));
    sizeBtn.textContent = on ? 'Ajustar a la pantalla' : 'Tamaño real';
    stage.scrollTo(0, 0);
  }

  function open(img, button) {
    opener = button;
    view.src = largestSource(img.getAttribute('srcset'), img.currentSrc || img.src);
    view.alt = img.alt;
    caption.textContent = captionFor(img);
    setRealSize(false);
    dialog.showModal();
    closeBtn.focus();
  }

  for (const img of doc.querySelectorAll('.shot img')) {
    const button = doc.createElement('button');
    button.type = 'button';
    button.className = 'shot-zoom';
    // The visible label is part of the accessible name (WCAG 2.5.3).
    button.setAttribute('aria-label', `Ampliar imagen: ${img.alt}`);
    const hint = doc.createElement('span');
    hint.className = 'shot-zoom-hint';
    hint.setAttribute('aria-hidden', 'true');
    hint.innerHTML = MAGNIFIER;
    hint.append('Ampliar imagen');
    img.replaceWith(button);
    button.append(img, hint);
    button.addEventListener('click', () => open(img, button));
  }

  sizeBtn.addEventListener('click', () => setRealSize(!dialog.classList.contains('is-real-size')));
  closeBtn.addEventListener('click', () => dialog.close());
  // A click on the backdrop (the dialog element itself, outside its content).
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    view.removeAttribute('src');
    opener?.focus();
    opener = null;
  });
}
