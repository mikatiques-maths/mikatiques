// Page Niveaux : le personnage attend assis sur un livre. Il saute sur le livre qu'on vise, s'y assoit et salue. Images : rpg/dessin/surLivre.js ; styles : styles/niveaux.css
import { DESCENTE } from '../rpg/dessin/surLivre.js';

const calme = matchMedia('(prefers-reduced-motion: reduce)'), toucher = matchMedia('(hover: none)');
const PLACE = 0.77; // où il se pose, en largeurs de livre : le numéro du chapitre reste lisible
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** perso : un point posé sur le bord du livre ; ses images sont placées par rapport à lui. */
export function creerSauteur(perso: HTMLElement) {
  let livre: HTMLElement | null = null, cible: HTMLElement | null = null, vol: Promise<void> | null = null;
  let dessin = '', pretes = false, minuteur = 0, tour = 0; // tour change quand on le déplace d'office : le saut en cours s'arrête là

  const montrer = (nom: string) => perso.querySelectorAll('canvas').forEach((c) => c.classList.toggle('vu', c.dataset.image === nom || (c.className.includes('dos') && nom.startsWith('bord'))));
  /** Il attend : les jambes balancent, sauf si l'élève préfère sans mouvement. */
  function attendre() {
    clearTimeout(minuteur);
    if (calme.matches || !pretes) return montrer('bord2');
    const images = ['bord1', 'bord2', 'bord3', 'bord2'];
    let i = 0;
    const pas = () => { montrer(images[i]); minuteur = window.setTimeout(pas, i % 2 ? 170 : 520); i = (i + 1) % 4; };
    pas();
  }
  function saluer() {
    if (!pretes || vol) return;
    clearTimeout(minuteur);
    montrer('bord4');
    minuteur = window.setTimeout(attendre, 1500);
  }
  /** Le met dans le livre : il le suit partout, et son dos passe derrière la couverture. */
  function installer(l: HTMLElement) {
    document.querySelectorAll('.livre.porte').forEach((x) => x.classList.toggle('porte', x === l));
    livre = l;
    l.classList.add('porte');
    perso.style.cssText = `left:${PLACE * 100}%`;
    l.append(perso);
  }
  async function sauter(l: HTMLElement) {
    const n = tour, de = livre!, trajet = de.closest<HTMLElement>('.trajet')!, large = de.offsetWidth, vite = toucher.matches ? 0.6 : 1; // au doigt, le livre attend le saut pour s'ouvrir
    if (calme.matches || !pretes) return installer(l);
    clearTimeout(minuteur);
    const point = (x: HTMLElement) => [x.offsetLeft + x.offsetWidth * PLACE, x.offsetTop]; // offsetLeft : ne dépend pas des animations en cours
    const [x0, y0] = point(de), [x1, y1] = point(l), dx = x1 - x0, dy = y1 - y0, loin = Math.hypot(dx, dy), sens = dx < 0 ? 'G' : 'D', bas = DESCENTE * large;
    const glisser = (a: number, b: number, duration: number) => perso.animate([{ translate: `0 ${a}px` }, { translate: `0 ${b}px` }], { duration, easing: 'ease-in-out' }).finished.catch(() => {});
    montrer('bord2');
    await glisser(0, -bas, 150 * vite); // il se lève
    if (n !== tour) return;
    de.classList.remove('porte');
    l.classList.add('porte');
    trajet.append(perso);
    perso.style.cssText = `--l:${large}px;left:${x0}px;top:${y0}px`;
    montrer('plie' + sens);
    await pause(150 * vite);
    if (n !== tour) return;
    montrer('saut' + sens);
    const haut = Math.min(1, 0.45 + loin / 1900) * large + Math.max(0, -dy) * 0.24;
    const arc = Array.from({ length: 25 }, (_, k) => { const t = k / 24; return { translate: `${dx * t}px ${dy * t - 4 * haut * t * (1 - t)}px` }; });
    await perso.animate(arc, { duration: Math.min(850, 400 + loin * 0.28) * vite }).finished.catch(() => {});
    if (n !== tour) return;
    installer(l);
    montrer('plie' + sens);
    l.animate([{ translate: '0 0' }, { translate: '0 5px' }, { translate: '0 0' }], { duration: 340, easing: 'ease-out' }); // le livre plie sous son poids
    await pause(170 * vite);
    if (n !== tour) return;
    montrer('bord2');
    await glisser(-bas, 0, 200 * vite); // il s'assoit
  }
  /** L'envoie sur un livre. S'il est déjà en l'air, il se pose, puis repart vers le dernier livre visé. */
  function aller(l: HTMLElement): Promise<void> {
    cible = l;
    if (!livre || perso.hidden) return Promise.resolve();
    if (vol) return vol;
    if (l === livre) { saluer(); return Promise.resolve(); }
    const n = tour;
    vol = (async () => {
      while (n === tour && cible !== livre) await sauter(cible!);
      if (n !== tour) return;
      vol = null;
      attendre();
      saluer();
    })();
    return vol;
  }
  /** Le pose d'office, sans saut (page ouverte, classe changée), et le redessine s'il a changé. Sans livre, il disparaît. */
  async function poser(l: HTMLElement | null | undefined, personnage: unknown) {
    perso.hidden = !l;
    if (!l) return;
    tour++;
    vol = null;
    cible = l;
    perso.getAnimations().forEach((a) => a.cancel());
    installer(l);
    attendre();
    const voulu = JSON.stringify(personnage ?? null);
    if (dessin === voulu) return;
    dessin = voulu;
    pretes = false;
    try {
      const { dessinerSurLivre } = await import('../rpg/avatar.js');
      const premieres = await Promise.all([dessinerSurLivre(personnage, 'bord2', true), dessinerSurLivre(personnage, 'bord2')]);
      if (dessin !== voulu) return; // il a encore changé entre-temps
      perso.replaceChildren(...premieres);
      attendre();
      const suite = await Promise.all(['bord1', 'bord3', 'bord4', 'plieD', 'sautD', 'plieG', 'sautG'].map((nom) => dessinerSurLivre(personnage, nom)));
      if (dessin !== voulu) return;
      perso.append(...suite);
      pretes = true;
      attendre();
    } catch { if (dessin === voulu) dessin = ''; } // images pas arrivées : il sera redessiné la prochaine fois
  }
  return { aller, poser, ou: () => livre };
}
