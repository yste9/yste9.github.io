/**
 * Interactions : menu mobile, ombre d'en-tête, navigation active, filtres de projets,
 * apparition au défilement. Tout est optionnel : sans JavaScript, le contenu reste entièrement visible.
 */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Menu mobile ───────────────────────────────────────────── */
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const nav = document.querySelector<HTMLElement>('[data-nav]');
const header = document.querySelector<HTMLElement>('[data-header]');

function setMenu(open: boolean) {
  if (!toggle || !nav) return;
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
}
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
nav?.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia('(min-width: 861px)').addEventListener('change', () => setMenu(false));

/* ── En-tête : fine ligne ombrée après défilement ───────────── */
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ── Apparition au défilement ──────────────────────────────── */
const reveals = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
if (reduceMotion || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  reveals.forEach((el) => io.observe(el));
}

/* ── Navigation active (page d'accueil) ────────────────────── */
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
const sections = links
  .map((l) => document.getElementById(l.dataset.navLink ?? ''))
  .filter((s): s is HTMLElement => Boolean(s));
if (sections.length && 'IntersectionObserver' in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((l) => {
          if (l.dataset.navLink === entry.target.id) l.setAttribute('aria-current', 'true');
          else l.removeAttribute('aria-current');
        });
      }
    },
    { rootMargin: '-35% 0px -55% 0px' },
  );
  sections.forEach((s) => spy.observe(s));
}

/* ── Filtres de projets : « Tous » actif au départ, ordre inchangé ── */
const filterBar = document.querySelector<HTMLElement>('[data-filters]');
if (filterBar) {
  filterBar.hidden = false;
  const buttons = Array.from(filterBar.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const domains = Array.from(document.querySelectorAll<HTMLElement>('.domain[data-domain]'));
  const status = document.querySelector<HTMLElement>('[data-filter-status]');

  const apply = (value: string) => {
    buttons.forEach((b) => {
      const on = b.dataset.filter === value;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('is-active', on);
    });
    let shown = 0;
    domains.forEach((d) => {
      const show = value === 'all' || d.dataset.domain === value;
      d.hidden = !show;
      if (show) shown += d.querySelectorAll('.card').length;
    });
    if (status) status.textContent = `${shown} projet${shown > 1 ? 's' : ''} affiché${shown > 1 ? 's' : ''}.`;
  };
  buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter ?? 'all')));
}

/* ── Impression du CV ──────────────────────────────────────── */
document.querySelector('[data-print]')?.addEventListener('click', () => window.print());
