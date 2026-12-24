// Les vignettes du sac, communes à la page de création (ecran.js) et à l'inventaire de l'accueil (inventaire.js).
import { OBJETS, PLACES_VISAGE, enlever, estPorte, mettre } from '../objets.js';
import { perso } from '../personnage.js';

const IMAGES = import.meta.env.BASE_URL.replace(/\/$/, '') + '/objets/';
/** Les objets gagnés, qu'on met ou qu'on enlève, puis ceux qui restent à gagner. emplacement : tri (vide : tout) ; chapitres : { identifiant: titre } ; essai : les objets à gagner restent cliquables, pour un aperçu. */
export function afficherSac(bloc, emplacement, possedes, chapitres, essai = false) {
  const aGagner = (o) => (o.niveau ? `Niveau ${o.niveau}` : chapitres[o.chapitre] ?? o.exploit ?? (o.quete ? 'Quêtes de la semaine' : `Coffre, ${o.rarete}`));
  const liste = Object.entries(OBJETS).filter(([, o]) => !emplacement || o.emplacement === emplacement);
  bloc.innerHTML = liste.sort(([a], [b]) => possedes.includes(b) - possedes.includes(a)).map(([id, o]) =>
    `<button type="button" class="vignette objet${possedes.includes(id) ? '' : ' a-gagner'}" data-equiper="${id}"${essai || possedes.includes(id) ? '' : ' disabled'}><img src="${IMAGES}${id}.webp" alt="" width="288" height="288" loading="lazy"><span>${o.nom}${possedes.includes(id) ? '' : `<b>${aGagner(o)}</b>`}</span></button>`).join('');
}
/** Met l'objet, ou l'enlève s'il est déjà porté. */
export function basculerObjet(id) { perso.equipement = estPorte(perso.equipement, id) ? enlever(perso.equipement, id) : mettre(perso.equipement, id); }
/** Rappel affiché quand on trie par marques ou par accessoires. */
export const aideDuTri = (emplacement) => (PLACES_VISAGE.includes(emplacement) ? 'Tu peux porter plusieurs marques et accessoires à la fois. Au même endroit du visage, le nouveau remplace l’ancien.' : '');
/** Coche les vignettes des objets portés. */
export const marquerSac = (bloc) => bloc.querySelectorAll('[data-equiper]').forEach((b) => b.setAttribute('aria-pressed', estPorte(perso.equipement, b.dataset.equiper)));
