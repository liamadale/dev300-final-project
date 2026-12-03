// Click (or Enter/Space on) a matching image to see it full screen. Click anywhere or press Esc to close.
// Used by the paper (Base.astro) and the slides (slides.astro); styles are in lightbox.css.
import './lightbox.css';

export function lightbox(selector: string) {
  const images = [...document.querySelectorAll<HTMLImageElement>(selector)];
  if (!images.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.hidden = true;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.innerHTML = '<button class="lightbox-close" aria-label="Close">&times;</button><img alt=""><p class="lightbox-label"></p>';
  document.body.appendChild(overlay);
  const big = overlay.querySelector('img')!;
  const label = overlay.querySelector<HTMLElement>('.lightbox-label')!;
  const closeBtn = overlay.querySelector<HTMLButtonElement>('.lightbox-close')!;
  let opener: HTMLElement | null = null;

  const open = (img: HTMLImageElement) => {
    opener = img;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    // Show the image's label, if it has one: a <figcaption> (slides) or a bold line beside it (paper).
    label.textContent =
      img.closest('figure')?.querySelector('figcaption')?.textContent ??
      img.parentElement?.querySelector(':scope > strong')?.textContent ??
      '';
    label.hidden = !label.textContent;
    overlay.hidden = false;
    document.documentElement.classList.add('lightbox-open');
    closeBtn.focus();
  };
  const close = () => {
    overlay.hidden = true;
    document.documentElement.classList.remove('lightbox-open');
    opener?.focus();
  };

  for (const img of images) {
    img.classList.add('lightbox-target');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `Enlarge: ${img.alt}`);
    img.addEventListener('click', () => open(img));
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation(); // don't let reveal.js read Space as "next slide"
        open(img);
      }
    });
  }
  overlay.addEventListener('click', close);

  // Capture phase on window, so keys never reach the page (reveal.js would turn
  // Esc into the slide overview and arrows into slide changes).
  window.addEventListener(
    'keydown',
    (e) => {
      if (overlay.hidden) return; // all keys stop here, Tab too: focus stays on the close button
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') close();
    },
    true,
  );
}
