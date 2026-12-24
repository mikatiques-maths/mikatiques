// Affiche un défi du jour, sur l'accueil et sur la page Défis. Le gabarit et les chapitres viennent de components/ModeleDefi.astro.
import { defiDuJour } from '../entrainement/defi';
import { u } from '../lib/url';
import { AIDES, BAREME, jourLocal } from '../rpg/experience.js';
import { classeDefi } from './classe-defi';
import { brancher, remplir } from './exercices';
import { lire } from './progression';

const cle = (jour: string) => `defi:${jour}:${classeDefi()}`;

/** Où en est l'élève : avenir, reussi, revoir (correction ouverte), jour (à faire aujourd'hui) ou afaire. */
export function etatDefi(jour: string) {
  const p = lire(), auj = jourLocal();
  if (jour > auj) return 'avenir';
  if (p.rattrapages[cle(jour)]) return 'reussi';
  if (p.aides[cle(jour)] === AIDES.correction) return 'revoir';
  return jour === auj ? 'jour' : 'afaire';
}

/** Ce que ce défi peut encore rapporter : une seule fois par jour, quelle que soit la classe. */
export const xpDefi = (jour: string) => (etatDefi(jour) === 'jour' && !lire().gains['defi:' + jour] ? BAREME.defi : 0);

/** Le défi d'un jour, prêt à être résolu. change : appelée quand l'élève répond ou ouvre la correction. */
export function creerDefi(jour: string, change = () => {}) {
  const auj = jourLocal(), cours = (JSON.parse(document.getElementById('cours-defi')!.textContent!) as { id: string; niveau: string; titre: string; url: string }[]).filter((c) => c.niveau === classeDefi());
  const x = defiDuJour(classeDefi(), jour, cours.map((c) => c.id)), chapitre = cours.find((c) => c.id === x.modele.chapitre)!;
  const exo = (document.getElementById('modele-defi') as HTMLTemplateElement).content.firstElementChild!.cloneNode(true) as HTMLElement, etat = etatDefi(jour);
  exo.dataset.defi = cle(jour);
  exo.dataset.chapitre = chapitre.id;
  if (jour !== auj) exo.dataset.sansXp = '1';
  exo.querySelector('h3')!.textContent = x.modele.titre;
  const suivre = () => {
    exo.querySelector('header .muted')!.textContent = chapitre.titre + (xpDefi(jour) ? ` · ${xpDefi(jour)} XP à gagner aujourd'hui` : '');
    change();
  };
  suivre();
  exo.querySelector<HTMLAnchorElement>('[data-cours]')!.href = chapitre.url;
  exo.querySelector<HTMLAnchorElement>('[data-suite]')!.href = u(`/entrainement/?chapitre=${chapitre.id}`);
  remplir(exo, x.question);
  if (etat === 'reussi') exo.classList.add('reussi');
  if (etat === 'revoir') exo.dataset.corrige = '1';
  brancher(exo);
  if (etat === 'reussi') { const fb = exo.querySelector('.feedback')!; fb.className = 'feedback ok'; fb.textContent = 'Tu as réussi ce défi.'; }
  exo.querySelector('form')!.addEventListener('submit', suivre); // après brancher() : l'état est à jour
  exo.querySelector('.correction summary')!.addEventListener('click', suivre);
  return exo;
}
