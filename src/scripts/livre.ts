// Pages Niveaux et accueil : le livre cliqué quitte sa place, va au centre en grandissant, et s'ouvre pendant le trajet (couverture, puis deux feuilles). À la fermeture, le film passe à l'envers.
// Le film se joue avec des copies posées sur la fiche ; la vraie fiche apparaît à la fin, exactement au même endroit. Styles : fin de styles/niveaux.css
import { entrer } from './entrer';
import { clicSimple, fermetures, remplirChapitre } from './fiches';
import type { Progression } from './progression';

const OUVRIR = 1050, FERMER = 750;
const calme = matchMedia('(prefers-reduced-motion: reduce)');
const films = new WeakMap<HTMLElement, Animation[]>();

const boite = (classe: string, ...dedans: Node[]) => { const d = document.createElement('div'); d.className = classe; d.append(...dedans); return d; };
function copier(x: Element) {
  const c = x.cloneNode(true) as HTMLElement;
  [c, ...c.querySelectorAll('[id]:not(svg *)')].forEach((e) => e.removeAttribute('id'));
  return c;
}
/** Enlève les copies et rend le livre du chemin. */
export function ranger(fiche: HTMLElement, livre: HTMLElement) {
  films.delete(fiche);
  fiche.querySelector('.film')?.remove();
  fiche.classList.remove('en-film');
  if (!fiche.hasAttribute('open')) livre.classList.remove('parti');
}

function filmer(fiche: HTMLDialogElement, livre: HTMLElement, ouvre: boolean) {
  const depart = livre.getBoundingClientRect(), pages = fiche.querySelector<HTMLElement>('.pages')!, [gauche, droite] = [...pages.querySelectorAll('.page-livre')];
  const seul = innerWidth <= 640, l = pages.offsetWidth, h = seul ? Math.min(pages.offsetHeight, fiche.clientHeight) : pages.offsetHeight, large = seul ? l : l / 2; // téléphone : une seule page, la reliure est au bord gauche
  const cadre = fiche.getBoundingClientRect();
  fiche.scrollTop = 0;

  const couverture = copier(livre.querySelector('.couv')!), garde = copier(livre.querySelector('.signe') ?? document.createElement('i'));
  couverture.style.setProperty('zoom', String(large / livre.offsetWidth)); // la même couverture, en grand
  const face = (classe: string, ...dedans: Node[]) => boite(`face ${classe}`, ...dedans, boite('ombre'));
  const volet = boite('volet', face('recto', couverture), face('verso doublure'));
  const feuilles = [boite('feuille-livre', face('recto', boite('garde', garde)), face('verso')), boite('feuille-livre', face('recto'), face('verso', ...(seul ? [] : [copier(gauche)])))];
  const relie = boite('relie', boite('tranche'), boite('fond-livre', ...(seul ? [copier(gauche)] : []), copier(droite)), ...feuilles.toReversed(), volet);
  const film = boite(`film${seul ? ' seul' : ''}`, relie);
  film.inert = true;
  film.setAttribute('aria-hidden', 'true');
  Object.assign(film.style, { width: `${l}px`, height: `${h}px` });
  fiche.append(film);
  fiche.classList.add('en-film');
  livre.classList.add('parti');

  const x = depart.left - cadre.left - (l - large) * (depart.width / large), y = depart.top - cadre.top; // place la moitié droite pile sur le livre du chemin
  const surLeChemin = `translate(${x}px, ${y}px) scale(${depart.width / large}, ${depart.height / h})`, ouvert = 'translate(0px, 0px) scale(1, 1)';
  const reglage: KeyframeAnimationOptions = { duration: ouvre ? OUVRIR : FERMER, fill: 'both', direction: ouvre ? 'normal' : 'reverse' };
  const doux = 'cubic-bezier(.45,.05,.3,1)';
  /** Une feuille tourne entre les instants a et b (de 0 à 1) ; z : sa place dans l'épaisseur du livre. */
  const tourner = (e: HTMLElement, a: number, b: number, z: number, debut = 0) => [
    e.animate([{ transform: `rotateY(${debut}deg) translateZ(${z}px)` }, { transform: `rotateY(${debut}deg) translateZ(${z}px)`, offset: a, easing: doux }, { transform: `rotateY(-180deg) translateZ(${z}px)`, offset: b }, { transform: `rotateY(-180deg) translateZ(${z}px)` }], reglage),
    ...[...e.querySelectorAll('.ombre')].map((o) => o.animate([{ opacity: 0 }, { opacity: 0, offset: a }, { opacity: 1, offset: (a + b) / 2 }, { opacity: 0, offset: b }, { opacity: 0 }], reglage)),
  ];
  const anims = [
    relie.animate([{ transform: surLeChemin, easing: 'cubic-bezier(.35,.1,.25,1)' }, { transform: ouvert, offset: .92 }, { transform: ouvert }], reglage),
    ...tourner(volet, .04, .72, 3, ouvre && livre.matches(':hover:not(.porte)') ? -30 : 0), // au survol, la couverture est déjà entrouverte
    ...tourner(feuilles[0], .16, .86, 2),
    ...tourner(feuilles[1], .28, .99, 1),
    relie.querySelector('.tranche')!.animate([{ opacity: 1 }, { opacity: 1, offset: .15 }, { opacity: 0, offset: .5 }, { opacity: 0 }], reglage),
  ];
  films.set(fiche, anims);
  return anims;
}

export function ouvrirLivre(fiche: HTMLDialogElement, livre: HTMLElement) {
  fiche.addEventListener('close', () => ranger(fiche, livre), { once: true });
  fiche.showModal();
  fiche.querySelector('h2')!.focus({ preventScroll: true });
  if (!calme.matches) filmer(fiche, livre, true)[0].onfinish = () => ranger(fiche, livre);
}
/** Referme le livre, puis la fiche. S'il est encore en train de s'ouvrir, il repart de là où il en est. */
export function fermerLivre(fiche: HTMLDialogElement, livre: HTMLElement) {
  if (fiche.classList.contains('ferme-livre') || calme.matches) return fiche.close();
  fiche.classList.add('ferme-livre');
  const anims = films.get(fiche) ?? filmer(fiche, livre, false);
  if (anims[0].effect!.getTiming().direction === 'normal') anims.forEach((a) => { a.updatePlaybackRate(-OUVRIR / FERMER); });
  anims[0].onfinish = () => fiche.close();
  fiche.addEventListener('close', () => fiche.classList.remove('ferme-livre'), { once: true });
}

// ---------- Les livres d'une page (Niveaux, accueil) : chaque [data-etape] contient un livre, et a sa fiche [data-fiche] ----------
export const ficheDe = (livre: HTMLElement) => document.querySelector<HTMLDialogElement>(`[data-fiche="${CSS.escape(livre.closest<HTMLElement>('[data-etape]')!.dataset.etape!)}"]`)!;
const livreDe = (fiche: HTMLElement) => document.querySelector<HTMLElement>(`[data-etape="${CSS.escape(fiche.dataset.fiche!)}"] .livre`)!;

/** Écrit la progression de l'élève sur les livres d'une classe. Renvoie le nombre de chapitres travaillés. */
export function remplirLivres(p: Progression, classe: HTMLElement) {
  const etapes = [...classe.querySelectorAll<HTMLElement>('[data-etape]')], ici = etapes.find((e) => !p.travailles[e.dataset.etape!]);
  for (const e of etapes) {
    const { faits, fini } = remplirChapitre(p, e.dataset.etape!, e, ficheDe(e));
    e.classList.toggle('ici', e === ici);
    e.querySelector<HTMLElement>('.ruban')!.hidden = !faits;
    e.querySelector<HTMLElement>('.medaille')!.hidden = !fini;
  }
  return etapes.filter((e) => p.travailles[e.dataset.etape!]).length;
}
/** Fermeture des livres ouverts, et passage animé vers la page choisie. */
export function brancherFiches() {
  const fermer = (fiche: HTMLDialogElement) => (fiche.classList.contains('part') ? fiche.close() : fermerLivre(fiche, livreDe(fiche)));
  const fiches = document.querySelectorAll<HTMLDialogElement>('dialog.ouvert');
  fiches.forEach((d) => d.addEventListener('cancel', (e) => { e.preventDefault(); fermer(d); })); // touche Échap
  fermetures(fiches, '', fermer);
  fiches.forEach((d) => d.addEventListener('click', (e) => {
    const lien = (e.target as Element).closest('a');
    if (!lien || !clicSimple(e) || calme.matches) return;
    e.preventDefault();
    ranger(d, livreDe(d)); // le livre n'avait peut-être pas fini de s'ouvrir
    entrer(d, lien);
  }));
  addEventListener('pageshow', (e) => { if (e.persisted) fiches.forEach((d) => { if (d.open) d.close(); }); }); // retour en arrière
}
