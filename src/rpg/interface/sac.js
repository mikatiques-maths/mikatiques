// Les vignettes du sac, communes à la page de création (ecran.js) et à l'inventaire de l'accueil (inventaire.js).
import { OBJETS } from '../objets.js';
import { cadrerObjet, dessinerObjet, perso } from '../personnage.js';

/** Les objets gagnés, qu'on met ou qu'on enlève, puis ceux qui restent à gagner. emplacement : tri (vide : tout) ; chapitres : { identifiant: titre }. */
export function afficherSac(bloc, emplacement, possedes, chapitres) {
  const aGagner = (o) => (o.niveau ? `Niveau ${o.niveau}` : chapitres[o.chapitre] ?? o.exploit ?? (o.quete && 'Quêtes de la semaine')); // vide pour les coffres : leur contenu reste une surprise
  const liste = Object.entries(OBJETS).filter(([id, o]) => (!emplacement || o.emplacement === emplacement) && (possedes.includes(id) || aGagner(o)));
  bloc.innerHTML = liste.sort(([a], [b]) => possedes.includes(b) - possedes.includes(a)).map(([id, o]) =>
    `<button type="button" class="vignette objet" data-equiper="${id}"${possedes.includes(id) ? '' : ' disabled'}>${dessinerObjet(id, `s-${id}-`)}<span>${o.nom}${possedes.includes(id) ? '' : `<b>${aGagner(o)}</b>`}</span></button>`).join('');
  bloc.querySelectorAll('svg').forEach((s) => cadrerObjet(s, s.closest('button').dataset.equiper));
}
/** Met l'objet, ou l'enlève s'il est déjà porté. */
export function basculerObjet(id) {
  const place = OBJETS[id].emplacement;
  if (perso.equipement[place] === id) delete perso.equipement[place]; else perso.equipement[place] = id;
}
/** Coche les vignettes des objets portés. */
export const marquerSac = (bloc) => bloc.querySelectorAll('[data-equiper]').forEach((b) => b.setAttribute('aria-pressed', perso.equipement[OBJETS[b.dataset.equiper].emplacement] === b.dataset.equiper));
