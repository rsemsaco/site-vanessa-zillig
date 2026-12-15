const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const hero = document.querySelector('[data-hero]');
const coverScene = hero.querySelector('.hero-scene');
const spread = document.querySelector('[data-spread]');
const collage = document.querySelector('[data-collage]');
const covers = collage.querySelectorAll('.format-cover');
const clamp = (value) => Math.min(1, Math.max(0, value));
const visibleScenes = new Set();
let frame = 0;
let stopMotion = () => {};

function scheduleFrame() {
  if (!frame) frame = requestAnimationFrame(updateScenes);
}

function updateScenes() {
  frame = 0;
  const viewport = window.innerHeight;
  for (const scene of visibleScenes) {
    const { top, height } = scene.getBoundingClientRect();
    if (scene === spread) {
      const progress = clamp((viewport * .97 - top) / Math.min(height * .88, viewport * .62));
      const opening = progress * progress * (3 - 2 * progress);
      scene.style.setProperty('--turn', `${-18 - 156 * opening}deg`);
    } else if (scene === hero) {
      const progress = clamp(-top / height);
      scene.style.setProperty('--book-y', `${70 * progress}px`);
      scene.style.setProperty('--book-roll', `${-16 * progress}deg`);
    } else {
      const offset = clamp((viewport - top) / (viewport + height)) - .5;
      const amplitude = window.innerWidth <= 760 ? 42 : 104;
      covers[0].style.setProperty('--cover-sway', `${offset * amplitude}px`);
      covers[1].style.setProperty('--cover-sway', `${-offset * amplitude}px`);
    }
  }
}

function initMotion() {
  stopMotion();
  if (motionPreference.matches || !('IntersectionObserver' in window)) return;

  const controller = new AbortController();
  const { signal } = controller;
  const sceneObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) visibleScenes.add(entry.target);
      else visibleScenes.delete(entry.target);
    }
    scheduleFrame();
  }, { rootMargin: '24px' });
  [hero, spread, collage].forEach((scene) => sceneObserver.observe(scene));

  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: .18 });
  document.querySelectorAll('[data-reveal]:not(.revealed)').forEach((node) => revealObserver.observe(node));

  window.addEventListener('scroll', scheduleFrame, { passive: true, signal });
  window.addEventListener('resize', scheduleFrame, { passive: true, signal });
  coverScene.addEventListener('pointermove', (event) => {
    if (!finePointer.matches || event.pointerType === 'touch') return;
    const box = coverScene.getBoundingClientRect();
    hero.style.setProperty('--pitch', `${(clamp((event.clientY - box.top) / box.height) - .5) * -9}deg`);
    hero.style.setProperty('--yaw', `${(clamp((event.clientX - box.left) / box.width) - .5) * 13}deg`);
  }, { passive: true, signal });
  const resetTilt = () => {
    hero.style.removeProperty('--pitch');
    hero.style.removeProperty('--yaw');
  };
  coverScene.addEventListener('pointerleave', resetTilt, { signal });

  stopMotion = () => {
    controller.abort();
    sceneObserver.disconnect();
    revealObserver.disconnect();
    visibleScenes.clear();
    cancelAnimationFrame(frame);
    frame = 0;
    resetTilt();
  };
}

const chapterNav = document.querySelector('[data-chapters]');
const chapterTabs = Array.from(chapterNav.querySelectorAll('a'));
const chapterPanels = chapterTabs.map((tab) => document.getElementById(tab.hash.slice(1)));
chapterNav.setAttribute('role', 'tablist');
chapterNav.setAttribute('aria-label', 'Etapas do acompanhamento');
chapterNav.setAttribute('aria-orientation', 'vertical');
chapterNav.closest('.chapter').classList.add('is-tabbed');

function selectChapter(index, focus = false) {
  chapterTabs.forEach((tab, position) => {
    const selected = position === index;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    chapterPanels[position].hidden = !selected;
  });
  if (focus) chapterTabs[index].focus();
}

chapterTabs.forEach((tab, index) => {
  const panel = chapterPanels[index];
  tab.id = `chapter-tab-${index + 1}`;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
  tab.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectChapter(index);
    history.replaceState(null, '', tab.hash);
  });
  tab.addEventListener('keydown', (event) => {
    if (event.key === ' ') {
      event.preventDefault();
      tab.click();
      return;
    }
    const destinations = {
      ArrowUp: (index + chapterTabs.length - 1) % chapterTabs.length,
      ArrowDown: (index + 1) % chapterTabs.length,
      Home: 0,
      End: chapterTabs.length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    selectChapter(destinations[event.key], true);
    history.replaceState(null, '', chapterTabs[destinations[event.key]].hash);
  });
});

function followChapterHash() {
  const index = chapterTabs.findIndex((tab) => tab.hash === location.hash);
  if (index !== -1) selectChapter(index);
  return index;
}

const initialChapter = followChapterHash();
if (initialChapter === -1) selectChapter(0);
window.addEventListener('hashchange', followChapterHash);

const dialog = document.querySelector('.notebook-dialog');
const dialogTrigger = document.querySelector('[data-open-notebook]');
if (typeof dialog.showModal === 'function') {
  dialogTrigger.setAttribute('aria-haspopup', 'dialog');
  dialogTrigger.setAttribute('aria-controls', 'notebook-index');
  dialog.id = 'notebook-index';
  dialogTrigger.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
  });
  dialog.querySelectorAll('nav a').forEach((link) => {
    link.addEventListener('click', () => {
      dialog.close();
      const section = document.getElementById(link.hash.slice(1));
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    });
  });
}

motionPreference.addEventListener('change', initMotion);
window.addEventListener('pagehide', () => stopMotion());
window.addEventListener('pageshow', (event) => {
  if (event.persisted) initMotion();
});
initMotion();
