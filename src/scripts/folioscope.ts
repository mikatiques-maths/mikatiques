// Les carnets de la page Animations : les pages qui défilent sous la souris, et la grande feuille où s'ouvre l'animation.
import { scene } from '../data/scenes-animations';
import { habiller } from './habiller-animation';

const calme = matchMedia('(prefers-reduced-motion: reduce)');
const PAGES = 28, ALLER = 3400, RETOUR = 800; // durées en millisecondes

/** Anime un carnet. Le résultat le fait avancer (1) ou revenir à la première page (-1). */
export function feuilleter(carnet: HTMLElement) {
  const page = carnet.querySelector<HTMLElement>('.page-c')!, feuille = carnet.querySelector('i')!, id = carnet.dataset.folio!;
  let t = 0, sens = 0, avant = 0, vue = 0, attente: ReturnType<typeof setTimeout> | undefined;
  function dessiner() {
    const n = Math.round(t * (PAGES - 1));
    if (n === vue) return;
    if (!calme.matches) feuille.animate([{ transform: 'rotateY(-58deg)', opacity: 0 }, { transform: 'rotateY(-78deg)', opacity: 1, offset: .25 }, { transform: 'rotateY(-98deg)', opacity: 0 }], { duration: 130, direction: n > vue ? 'normal' : 'reverse' });
    vue = n;
    carnet.style.setProperty('--t', String(n / (PAGES - 1)));
    page.innerHTML = `${scene(id, n / (PAGES - 1))}<small>${n + 1}</small>`;
  }
  function pas(h: number) {
    t = Math.max(0, Math.min(1, t + sens * (h - avant) / (sens > 0 ? ALLER : RETOUR)));
    avant = h;
    dessiner();
    if (sens > 0 ? t < 1 : t > 0) { requestAnimationFrame(pas); return; }
    // au bout : un arrêt sur la dernière image, puis on recommence tant que la souris est là
    const fini = sens;
    sens = 0;
    if (fini > 0) attente = setTimeout(() => partir(-1), 1200);
    else if (carnet.matches(':hover, :focus-visible')) attente = setTimeout(() => partir(1), 350);
  }
  function partir(s: number) {
    clearTimeout(attente);
    if (calme.matches) { t = s > 0 ? 1 : 0; dessiner(); return; }
    const arret = !sens;
    sens = s;
    if (arret) { avant = performance.now(); requestAnimationFrame(pas); }
  }
  carnet.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') partir(1); }); // au doigt, on ouvre directement
  carnet.addEventListener('pointerleave', () => partir(-1));
  carnet.addEventListener('focus', () => { if (carnet.matches(':focus-visible')) partir(1); });
  carnet.addEventListener('blur', () => partir(-1));
  return partir;
}

/** Ouvre l'animation sur une grande feuille qui part du carnet. */
export function ouvrirAnimation(carnet: HTMLElement) {
  const { fichier, titre, lecon } = carnet.dataset, d = Object.assign(document.createElement('dialog'), { className: 'grande-feuille' });
  d.setAttribute('aria-label', titre!);
  d.innerHTML = `<header>${lecon ? `<a href="${lecon}">Revoir la leçon</a>` : ''}<button type="button" data-fin>Fermer</button></header>`;
  const cadre = Object.assign(document.createElement('iframe'), { src: fichier, title: titre, allow: 'fullscreen' }); // chaque animation a son bouton « Plein écran »
  cadre.addEventListener('load', () => habiller(cadre));
  d.append(cadre);
  document.body.append(d);
  d.showModal();
  const p = carnet.getBoundingClientRect(), g = d.getBoundingClientRect(), petit = { transform: `translate(${p.x + p.width / 2 - g.x - g.width / 2}px, ${p.y + p.height / 2 - g.y - g.height / 2}px) scale(${p.width / g.width}, ${p.height / g.height})`, opacity: .4 };
  const glisser = (direction: PlaybackDirection) => d.animate([petit, { transform: 'none', opacity: 1 }], { duration: calme.matches ? 0 : 380, easing: 'cubic-bezier(.3,.9,.3,1)', direction, fill: 'forwards' });
  const arrivee = glisser('normal');
  arrivee.onfinish = () => arrivee.cancel();
  let ferme = false;
  const fermer = () => { if (ferme) return; ferme = true; glisser('reverse').onfinish = () => { d.close(); d.remove(); carnet.focus({ preventScroll: true }); }; };
  d.addEventListener('click', (e) => { const cible = e.target as Element; if (cible === d || cible.closest('[data-fin]')) fermer(); });
  d.addEventListener('cancel', (e) => { e.preventDefault(); fermer(); });
}
