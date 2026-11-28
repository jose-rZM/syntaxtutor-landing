// Compact header menu for narrow screens. A button with aria-expanded is used
// instead of <details> because on wide screens the same list must be a plain,
// always-visible navigation bar, which a closed <details> cannot show reliably
// with CSS alone. Without JavaScript the toggle stays hidden and every link is
// shown (wrapping onto a second row on narrow screens).

const NARROW = '(max-width: 719px)';

export function setupNav(doc = document, win = window) {
  const nav = doc.querySelector('[data-nav]');
  const toggle = nav?.querySelector('[data-nav-toggle]');
  const list = nav && doc.getElementById(toggle?.getAttribute('aria-controls'));
  if (!nav || !toggle || !list) return;

  nav.classList.add('is-collapsible');
  toggle.hidden = false;

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Choosing a section closes the menu; the anchor navigation is untouched.
  list.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  nav.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Close when focus or a click moves elsewhere on the page.
  doc.addEventListener('click', (event) => {
    if (isOpen() && !nav.contains(event.target)) setOpen(false);
  });
  nav.addEventListener('focusout', (event) => {
    if (isOpen() && event.relatedTarget && !nav.contains(event.relatedTarget)) setOpen(false);
  });

  // Back to a wide screen: the list is a normal bar again.
  win.matchMedia(NARROW).addEventListener?.('change', (event) => {
    if (!event.matches) setOpen(false);
  });
}
