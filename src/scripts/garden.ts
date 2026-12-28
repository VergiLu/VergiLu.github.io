const root = document.documentElement;
const motion = document.querySelector<HTMLButtonElement>('.motion')!;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const clips = new Set<HTMLVideoElement>();
const menuLinks = [...document.querySelectorAll<HTMLAnchorElement>('.choices a')];

function syncClips() {
  const stopped = root.classList.contains('still') || document.hidden || document.querySelector('dialog[open]');
  for (const clip of clips) {
    if (stopped) clip.pause();
    else void clip.play().catch(() => { /* Leave the captured frame visible. */ });
  }
}

function setMotion(paused: boolean) {
  root.classList.toggle('still', paused);
  root.classList.toggle('allow-motion', !paused && reduce.matches);
  motion.title = paused ? 'Resume animations' : 'Pause animations';
  motion.setAttribute('aria-label', motion.title);
  syncClips();
}

setMotion(reduce.matches);
motion.hidden = false;
motion.addEventListener('click', () => setMotion(!root.classList.contains('still')));
reduce.addEventListener('change', () => setMotion(reduce.matches));
document.addEventListener('visibilitychange', syncClips);

const visibility = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (target instanceof HTMLVideoElement) {
      if (isIntersecting) clips.add(target);
      else {
        clips.delete(target);
        target.pause();
      }
    } else if (isIntersecting) {
      target.classList.add('arrived');
      target.querySelectorAll<HTMLImageElement>('.page img').forEach((img) => { img.loading = 'eager'; });
      visibility.unobserve(target);
    }
  }
  syncClips();
}, { threshold: 0.12 });
document.querySelectorAll('.footage video, [data-reveal]').forEach((element) => visibility.observe(element));

for (const dialog of document.querySelectorAll('dialog')) {
  new MutationObserver(syncClips).observe(dialog, { attributes: true, attributeFilter: ['open'] });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
      dialog.close();
    }
  });
}

// Keep the title screen operable with the game's up/down controls.
menuLinks.forEach((link, index) => {
  link.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const step = event.key === 'ArrowUp' ? -1 : 1;
    menuLinks[(index + step + menuLinks.length) % menuLinks.length].focus();
  });
});

const reader = document.querySelector<HTMLDialogElement>('.reader')!;
const original = reader.querySelector<HTMLAnchorElement>('.original')!;
const slot = document.querySelector<HTMLElement>('.book-slot')!;
const book = slot.querySelector<HTMLElement>('.book')!;
const pages = [...book.querySelectorAll<HTMLAnchorElement>('.page')];
const pager = book.querySelector('figcaption')!;
const [previous, next] = pager.querySelectorAll('button');
let current = 0;

function flip(step: number) {
  const focused = document.activeElement === pages[current];
  pages[current].hidden = true;
  current = (current + step + pages.length) % pages.length;
  pages[current].hidden = false;
  original.href = pages[current].href;
  book.classList.toggle('reverse', step < 0);
  pager.querySelector('b')!.textContent = String(current + 1);
  if (focused) pages[current].focus({ preventScroll: true });
}

pager.hidden = false;
previous.addEventListener('click', () => flip(-1));
next.addEventListener('click', () => flip(1));
function handlePageTurn(event: KeyboardEvent) {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  flip(event.key === 'ArrowLeft' ? -1 : 1);
}
slot.addEventListener('keydown', handlePageTurn);
reader.addEventListener('keydown', handlePageTurn);

for (const page of pages) {
  page.addEventListener('click', (event) => {
    if (!reader.showModal || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (reader.open) {
      reader.close();
      return;
    }
    slot.style.height = slot.getBoundingClientRect().height + 'px';
    reader.append(book);
    pages.forEach((item) => item.setAttribute('aria-label', 'Close enlarged comic'));
    reader.showModal();
  });
}
reader.addEventListener('close', () => {
  slot.append(book);
  slot.style.height = '';
  pages.forEach((item, i) => item.setAttribute('aria-label', 'Enlarge comic page ' + (i + 1)));
  pages[current].focus({ preventScroll: true });
});
