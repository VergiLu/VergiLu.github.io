import { gsap } from 'gsap';

const motion = matchMedia('(prefers-reduced-motion: no-preference)');

function readSetting(key: string, storage: Storage) {
  try { return storage.getItem(key); } catch { return null; }
}

function saveSetting(key: string, value: string, storage: Storage) {
  try { storage.setItem(key, value); } catch { /* The page can run without persistence. */ }
}

function setupSound() {
  const control = document.querySelector<HTMLButtonElement>('[data-sound]');
  if (!control || typeof AudioContext === 'undefined') return;
  const label = control.querySelector('[data-sound-label]')!;
  const offIcon = control.querySelector<HTMLElement>('[data-sound-off]')!;
  const onIcon = control.querySelector<HTMLElement>('[data-sound-on]')!;
  let enabled = readSetting('vl-archive-sound', localStorage) === 'on';
  let audio: AudioContext | undefined;

  function displaySetting() {
    control!.setAttribute('aria-pressed', String(enabled));
    label.textContent = enabled ? 'ON' : 'OFF';
    offIcon.hidden = enabled;
    onIcon.hidden = !enabled;
  }

  function playFeedback() {
    if (!enabled) return;
    audio ??= new AudioContext();
    const context = audio;
    void context.resume().then(() => {
      if (!enabled || context.state !== 'running') return;
      const now = context.currentTime;
      const tone = context.createOscillator();
      const level = context.createGain();
      tone.type = 'sine';
      tone.frequency.setValueAtTime(380, now);
      tone.frequency.exponentialRampToValueAtTime(190, now + .07);
      level.gain.setValueAtTime(.0001, now);
      level.gain.exponentialRampToValueAtTime(.085, now + .008);
      level.gain.exponentialRampToValueAtTime(.0001, now + .08);
      tone.connect(level).connect(context.destination);
      tone.start(now);
      tone.stop(now + .085);
    }).catch(() => { /* Browsing remains available if playback is blocked. */ });
  }

  control.hidden = false;
  displaySetting();
  control.addEventListener('click', () => {
    enabled = !enabled;
    saveSetting('vl-archive-sound', enabled ? 'on' : 'off', localStorage);
    displaySetting();
    playFeedback();
  });
  document.addEventListener('click', (event) => {
    if (event.isTrusted && event.target instanceof Element && event.target.closest('main a, main summary, .site-header a')) {
      playFeedback();
    }
  });
}

function setupHome() {
  const stage = document.querySelector<HTMLElement>('[data-stage]');
  const portrait = document.querySelector<HTMLElement>('[data-portrait] .portrait-window');
  if (!stage || !portrait) return;

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    if (readSetting('vl-archive-opened', sessionStorage) === null) {
      saveSetting('vl-archive-opened', '1', sessionStorage);
      stage.classList.add('archive-boot');
      const timer = window.setTimeout(() => stage.classList.remove('archive-boot'), 540);
      gsap.from('[data-enter]', {
        y: 9, opacity: .65, duration: .38, stagger: .07, ease: 'power2.out', clearProps: 'opacity,transform',
      });
      return () => {
        window.clearTimeout(timer);
        stage.classList.remove('archive-boot');
      };
    }
  });

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
    const toX = gsap.quickTo(portrait, 'x', { duration: .55, ease: 'power3.out' });
    const toY = gsap.quickTo(portrait, 'y', { duration: .55, ease: 'power3.out' });

    function move(event: PointerEvent) {
      const bounds = stage!.getBoundingClientRect();
      toX((event.clientX - bounds.left - bounds.width / 2) / 68);
      toY((event.clientY - bounds.top - bounds.height / 2) / 95);
    }
    function reset() { toX(0); toY(0); }
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', reset);
    return () => {
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', reset);
    };
  });
}

function setupProjects() {
  const projects = document.querySelector<HTMLElement>('[data-projects]');
  if (!projects) return;
  const panels = Array.from(projects.querySelectorAll<HTMLElement>('[data-project-panel]'));
  const links = Array.from(projects.querySelectorAll<HTMLAnchorElement>('[data-project-link]'));
  const first = panels[0];
  if (!first) return;
  let active: HTMLElement | undefined;
  projects.dataset.enhanced = '';

  function select(hash: string, animate = false) {
    // Keep old bookmarks working for projects that now have a dedicated page.
    const detail = links.find((link) => '#' + link.dataset.projectLink === hash && !link.hash);
    if (detail) location.replace(detail.href);
    const panel = panels.find((item) => '#' + item.id === hash) ?? first;
    if (panel === active) return panel;
    if (active) {
      gsap.killTweensOf(active);
      gsap.set(active, { clearProps: 'opacity,transform' });
    }
    panels.forEach((item) => { item.hidden = item !== panel; });
    links.forEach((link) => {
      if (link.dataset.projectLink === panel.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    active = panel;
    if (animate && motion.matches) {
      gsap.fromTo(panel, { x: 13, opacity: .45 }, { x: 0, opacity: 1, duration: .24, overwrite: true, clearProps: 'opacity,transform' });
    }
    return panel;
  }

  select(location.hash);
  window.addEventListener('hashchange', () => select(location.hash));
  window.addEventListener('popstate', () => select(location.hash));
  for (const link of links) {
    if (!link.hash) continue;
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      const panel = select(link.hash, true);
      if (matchMedia('(max-width: 780px)').matches) {
        panel.scrollIntoView({ behavior: motion.matches ? 'smooth' : 'instant', block: 'start' });
      }
    });
  }
}

function revealResearchRecord() {
  const record = document.getElementById(location.hash.slice(1));
  if (record instanceof HTMLDetailsElement && record.classList.contains('record-disclosure')) {
    record.open = true;
  }
}

setupSound();
setupHome();
setupProjects();
revealResearchRecord();
window.addEventListener('hashchange', revealResearchRecord);
