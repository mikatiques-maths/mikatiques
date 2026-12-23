// Écrit la progression de l'élève sur un chapitre (livre ou planète) et sur sa fiche.
import { exercicesManquants } from '../rpg/objets.js';
import type { Progression } from './progression';

export const s = (n: number) => (n > 1 ? 's' : '');

/** « etape » : le livre ou la planète. « fiche » : la fenêtre du chapitre, qui porte data-exos et data-piece. */
export function remplirChapitre(p: Progression, id: string, etape: HTMLElement, fiche: HTMLElement) {
  const exos: string[] = JSON.parse(fiche.dataset.exos!), faits = exos.filter((x) => p.reussis[x]).length, fini = !!p.travailles[id], part = exos.length ? faits / exos.length : 0;
  etape.classList.toggle('fini', fini);
  etape.style.setProperty('--p', String(part));
  fiche.style.setProperty('--p', String(part));
  etape.querySelector('.etat')!.textContent = (p.favoris.includes(id) ? '♥︎ ' : '') + (fini ? 'travaillé' : faits ? `${faits} exercice${s(faits)} sur\u00a0${exos.length}` : p.vus[id] ? 'déjà ouvert' : `${exos.length} exercice${s(exos.length)}`);
  const texte = fiche.querySelector('[data-faits]');
  if (texte) texte.textContent = `${faits} exercice${s(faits)} réussi${s(faits)} sur ${exos.length}`;
  const piece = fiche.querySelector('[data-piece-texte]');
  if (piece) {
    const gagnee = !!p.objets[fiche.dataset.piece!], reste = exercicesManquants(exos, p.reussis);
    fiche.classList.toggle('piece-gagnee', gagnee);
    fiche.querySelector('[data-piece-titre]')!.textContent = gagnee ? 'Gagnée' : 'À gagner';
    piece.textContent = gagnee ? 'Elle est dans ton sac.' : reste ? `Encore ${reste} exercice${s(reste)}${fini ? '' : ', puis marque le chapitre comme travaillé'}.` : fini ? 'Ouvre le chapitre pour la recevoir.' : 'Marque le chapitre comme travaillé pour la gagner.';
  }
  return { faits, fini };
}
/** Ctrl, Maj ou Cmd + clic gardent le lien normal. */
export const clicSimple = (e: MouseEvent) => !e.ctrlKey && !e.metaKey && !e.shiftKey;
/** Une fiche se ferme par sa croix ou par un clic à côté. fermer : pour la fermer autrement (animation). */
export const fermetures = (fiches: Iterable<HTMLDialogElement>, dehors = '', fermer = (d: HTMLDialogElement) => d.close()) => { for (const d of fiches) d.addEventListener('click', (e) => { const cible = e.target as Element; if (cible === d || cible.closest('.fermer') || (dehors && cible.matches(dehors))) fermer(d); }); };
