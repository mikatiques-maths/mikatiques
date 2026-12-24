// Accueil, case « S'entraîner » : « C'est parti ! » change la case en cahier fermé, qui se pose sur le bureau et s'ouvre. La page qui arrive remplit les feuilles (styles « Arrivée » de global.css).
import { partirApres } from './depart';

const DUREE = 1050;
const boite = (classe: string, ...dedans: Node[]) => { const d = document.createElement('div'); d.className = classe; d.append(...dedans); return d; };

/** etiquette : les lignes écrites sur la couverture. */
export function ouvrirCahier(menu: HTMLElement, adresse: string, etiquette: string[]) {
  if (document.querySelector('.vers-cahier')) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { location.href = adresse; return; }
  fetch(adresse).catch(() => { /* la page se chargera normalement */ }); // le navigateur la prépare pendant l'animation
  const entete = document.querySelector<HTMLElement>('.site-head')!, tete = entete.offsetHeight, pied = document.querySelector<HTMLElement>('.site-foot')!.offsetHeight, seul = matchMedia('(max-width: 860px)').matches; // seul : le cahier n'a qu'une page à la fois
  const cahier = boite('cahier', boite('feuille gauche'), boite('feuille droite')), spirale = boite('spirale');
  const titre = Object.assign(document.createElement('b'), { textContent: 'Mon cahier d’entraînement' }), nom = boite('nom-cahier', titre, ...etiquette.map((textContent) => Object.assign(document.createElement('span'), { textContent })));
  const couverture = boite('couverture', boite('recto', nom), boite('verso', boite('feuille gauche'))), ferme = boite('cahier-ferme', cahier, couverture, spirale);
  const bureau = boite('bureau', ferme), sol = boite('sol', boite('bureau')), voile = boite('vers-cahier', sol, bureau);
  if (seul) cahier.style.minHeight = `${innerHeight}px`;
  bureau.style.top = `${tete}px`;
  sol.style[seul ? 'paddingTop' : 'top'] = `${tete}px`;
  if (seul) { const copie = entete.cloneNode(true) as HTMLElement; copie.style.cssText = 'position:absolute;inset:0 0 auto'; sol.append(copie); } // téléphone : la page d'accueil a défilé, on montre déjà le menu
  voile.inert = true;
  document.body.append(voile);
  for (const b of [bureau, sol.firstElementChild as HTMLElement]) b.style.minHeight = `${Math.max(innerHeight - tete - pied, bureau.offsetHeight)}px`;

  // La couverture part exactement de la place de la case
  const c = couverture.getBoundingClientRect(), f = ferme.getBoundingClientRect(), m = menu.getBoundingClientRect(), x = c.x - f.x;
  const depart = `translate(${m.x - f.x - x * m.width / c.width}px, ${m.y - f.y}px) scale(${m.width / c.width}, ${m.height / c.height})`;
  const pose = `translate(${f.width / 2 - .8 * (x + c.width / 2)}px, ${.07 * Math.min(f.height, innerHeight)}px) scale(.8)`; // fermé, au milieu du bureau
  const reglage: KeyframeAnimationOptions = { duration: DUREE, fill: 'both' };
  const anims = [
    ferme.animate([{ transform: depart, easing: 'cubic-bezier(.4,0,.2,1)' }, { transform: pose, offset: .4, easing: 'linear' }, { transform: pose, offset: .5, easing: 'cubic-bezier(.4,0,.2,1)' }, { transform: 'translate(0px, 0px) scale(1)' }], reglage),
    ferme.animate([{ opacity: 0 }, { opacity: 1, offset: .13 }, { opacity: 1 }], reglage),
    menu.animate([{ opacity: 1 }, { opacity: 0, offset: .16 }, { opacity: 0 }], reglage),
    sol.animate([{ opacity: 0 }, { opacity: 0, offset: .08 }, { opacity: 1, offset: .4 }, { opacity: 1 }], reglage),
    couverture.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(0deg)', offset: .48, easing: 'cubic-bezier(.45,.05,.35,1)' }, { transform: 'rotateY(-180deg)', offset: .97 }, { transform: 'rotateY(-180deg)' }], reglage),
    spirale.animate([{ opacity: 0 }, { opacity: 0, offset: .72 }, { opacity: 1, offset: .92 }, { opacity: 1 }], reglage),
  ];
  if (seul) anims.push(couverture.animate([{ opacity: 1 }, { opacity: 1, offset: .8 }, { opacity: 0, offset: .95 }, { opacity: 0 }], reglage)); // elle sort de l'écran
  partirApres(voile, anims, 'cahier-ouvert', adresse, () => voile.remove());
  addEventListener('pageshow', (e) => { if (e.persisted) voile.dispatchEvent(new Event('close')); }, { once: true }); // retour en arrière
}
