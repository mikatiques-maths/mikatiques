// Page Niveaux, livre ouvert : on a choisi un bouton. « Leçon », « Exercices », « Fiche » : on plonge dans la page de droite, qui devient la feuille du cours.
// « S'entraîner » : la page se tourne et le livre devient le cahier d'entraînement, à la place exacte où il sera sur la page qui arrive. Styles : fin de niveaux.css, bureau.css
import { partirApres } from './depart';
import { DUREE as TOUR, tourner } from './tourner';

const PLONGEE = 850;
const boite = (classe: string, ...dedans: Node[]) => { const d = document.createElement('div'); d.className = classe; d.append(...dedans); return d; };

export function entrer(fiche: HTMLDialogElement, lien: HTMLAnchorElement) {
  if (fiche.classList.contains('part')) return;
  fetch(lien.href).catch(() => { /* la page se chargera normalement */ }); // le navigateur la prépare pendant l'animation
  lien.classList.add('choisi');
  const [marque, anims, ajouts] = lien.pathname.includes('/entrainement/') ? devenirCahier(fiche) : plongerDansLaPage(fiche, lien);
  fiche.classList.add('part');
  partirApres(fiche, anims, marque, lien.href, () => { ajouts.forEach((x) => x.remove()); fiche.classList.remove('part', 'cachee'); lien.classList.remove('choisi'); });
}

type Depart = [marque: string, anims: Animation[], ajouts: HTMLElement[]];

function plongerDansLaPage(fiche: HTMLDialogElement, lien: HTMLElement): Depart {
  const livre = fiche.querySelector<HTMLElement>('.pages')!, page = innerWidth <= 640 ? livre : livre.querySelector<HTMLElement>('.page-livre:nth-child(2)')!, papier = boite('papier'); // téléphone : le livre n'a qu'une colonne
  const l = livre.getBoundingClientRect(), p = page.getBoundingClientRect(), large = document.documentElement.clientWidth, haut = innerHeight;
  const defile = fiche.scrollTop; // téléphone : la fiche ne défile plus pendant l'animation (.part), on garde sa position
  const k = Math.max(large / p.width, haut / p.height) * 1.03, x = large / 2 - k * p.width / 2, y = haut / 2 - k * p.height / 2; // coin de la page de droite, une fois agrandie
  fiche.append(papier);
  const reglage: KeyframeAnimationOptions = { duration: PLONGEE, easing: 'cubic-bezier(.6,0,.25,1)', fill: 'both' };
  const effacer = (e: Element, a: number, b: number) => e.animate([{ opacity: 1 }, { opacity: 1, offset: a }, { opacity: 0, offset: b }, { opacity: 0 }], { duration: PLONGEE, fill: 'both' });
  const autres = [...livre.querySelectorAll('.page-livre > :not(ul), .page-livre li, .fermer')].filter((e) => !e.contains(lien));
  return ['page', [
    livre.animate([{ transform: `translate(0px, ${-defile}px) scale(1)` }, { transform: `translate(${x - l.x - k * (p.x - l.x)}px, ${y - l.y - defile - k * (p.y - l.y)}px) scale(${k})` }], reglage),
    // le papier du cours suit exactement les bords de la page qui grandit
    papier.animate([{ clipPath: `inset(${p.y}px ${large - p.right}px ${haut - p.bottom}px ${p.x}px round 8px)` }, { clipPath: `inset(${y}px ${large - x - k * p.width}px ${haut - y - k * p.height}px ${x}px round 8px)` }], reglage),
    papier.animate([{ opacity: 0 }, { opacity: 0, offset: .3 }, { opacity: 1, offset: .75 }, { opacity: 1 }], { duration: PLONGEE, fill: 'both' }),
    ...autres.map((e) => effacer(e, 0, .3)), effacer(lien, .25, .6),
  ], [papier]];
}

function devenirCahier(fiche: HTMLDialogElement): Depart {
  const pages = [...fiche.querySelectorAll<HTMLElement>('.page-livre')], [g, d] = pages.map((p) => p.getBoundingClientRect());
  const tete = document.querySelector<HTMLElement>('.site-head')!, pied = document.querySelector<HTMLElement>('.site-foot')!, seul = matchMedia('(max-width: 860px)').matches; // seul : le cahier n'a qu'une page à la fois
  const gauche = boite('feuille gauche'), droite = boite('feuille droite'), spirale = boite('spirale'), cahier = boite('cahier', gauche, spirale, droite);
  const bureau = boite('bureau', cahier), sol = boite('sol', boite('bureau'));
  cahier.style.minHeight = seul ? '1500px' : 'max(765px, min(800px, 100vh - 9rem))'; // la hauteur du vrai cahier (bureau.css), une fois rempli
  if (seul) gauche.style.display = 'none';
  for (const b of [bureau, sol.firstElementChild as HTMLElement]) b.style.minHeight = `${Math.max(innerHeight - tete.offsetHeight - pied.offsetHeight, cahier.offsetHeight)}px`;
  bureau.style.top = `${tete.offsetHeight}px`;
  sol.style[seul ? 'paddingTop' : 'top'] = `${tete.offsetHeight}px`; // téléphone : le menu n'est pas toujours à l'écran, on le couvre et il réapparaît à l'arrivée
  fiche.append(sol, bureau);
  (sol.firstElementChild as HTMLElement).style.minHeight = `${bureau.offsetHeight}px`;

  // Le cahier part de la place du livre, avec les pages du livre posées sur ses feuilles ; ensuite les feuilles sont blanches.
  const c = cahier.getBoundingClientRect(), large = d.right - g.x, haut = d.bottom - g.y, sx = large / c.width, sy = haut / c.height;
  const poser = (feuille: HTMLElement, l: number, ...dedans: Node[]) => {
    const pose = boite('pose', ...dedans);
    Object.assign(pose.style, { width: `${l}px`, height: `${haut}px`, transform: `scale(${1 / sx}, ${1 / sy})` });
    feuille.classList.add('posee');
    feuille.append(pose);
  };
  const [cg, cd] = pages.map((p) => p.cloneNode(true) as HTMLElement), vide = document.createElement('i');
  vide.hidden = true; // la page de droite reste « le deuxième enfant » pour les styles
  if (g.y === d.y) { poser(gauche, large / 2, cg); poser(droite, large / 2, vide, cd); } else poser(droite, large, cg, cd);
  fiche.classList.add('cachee');
  tourner(cahier, () => [gauche, droite].forEach((f) => { f.replaceChildren(); f.classList.remove('posee'); }));

  const reglage: KeyframeAnimationOptions = { duration: TOUR, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' };
  return ['cahier', [
    cahier.animate([{ transformOrigin: '0 0', transform: `translate(${g.x - c.x}px, ${g.y - c.y}px) scale(${sx}, ${sy})`, boxShadow: `0 22px 50px rgba(0,0,0,.42), 0 0 0 ${10 / sx}px ${getComputedStyle(fiche).getPropertyValue('--c')}` }, { transformOrigin: '0 0', transform: 'translate(0px, 0px) scale(1, 1)', boxShadow: getComputedStyle(cahier).boxShadow }], reglage),
    sol.animate([{ opacity: 0 }, { opacity: 1, offset: .7 }, { opacity: 1 }], reglage),
    spirale.animate([{ opacity: 0 }, { opacity: 0, offset: .35 }, { opacity: 1, offset: .8 }, { opacity: 1 }], reglage),
  ], [sol, bureau]];
}
