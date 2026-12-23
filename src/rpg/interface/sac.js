// Les vignettes du sac, communes à la page de création (ecran.js) et à l'inventaire de l'accueil (inventaire.js).
import { OBJETS } from '../objets.js';
import { cadrerObjet, dessinerObjet, perso } from '../personnage.js';

/** Les dessins sont nombreux : chacun n'est fait que lorsque sa vignette devient visible. */
const vue = new IntersectionObserver((vus) => vus.forEach(({ isIntersecting, target: b }) => {
  if (!isIntersecting) return;
  vue.unobserve(b);
  b.querySelector('svg').outerHTML = dessinerObjet(b.dataset.equiper, `s-${b.dataset.equiper}-`);
  cadrerObjet(b.querySelector('svg'), b.dataset.equiper);
}));

/** Les objets gagnés, qu'on met ou qu'on enlève, puis ceux qui restent à gagner. emplacement : tri (vide : tout) ; chapitres : { identifiant: titre } ; essai : les objets à gagner restent cliquables, pour un aperçu. */
export function afficherSac(bloc, emplacement, possedes, chapitres, essai = false) {
  const aGagner = (o) => (o.niveau ? `Niveau ${o.niveau}` : chapitres[o.chapitre] ?? o.exploit ?? (o.quete ? 'Quêtes de la semaine' : `Coffre, ${o.rarete}`));
  const liste = Object.entries(OBJETS).filter(([, o]) => !emplacement || o.emplacement === emplacement);
  bloc.innerHTML = liste.sort(([a], [b]) => possedes.includes(b) - possedes.includes(a)).map(([id, o]) =>
    `<button type="button" class="vignette objet${possedes.includes(id) ? '' : ' a-gagner'}" data-equiper="${id}"${essai || possedes.includes(id) ? '' : ' disabled'}><svg></svg><span>${o.nom}${possedes.includes(id) ? '' : `<b>${aGagner(o)}</b>`}</span></button>`).join('');
  vue.disconnect();
  bloc.querySelectorAll('button').forEach((b) => vue.observe(b));
}
/** Met l'objet, ou l'enlève s'il est déjà porté. */
export function basculerObjet(id) {
  const place = OBJETS[id].emplacement;
  if (perso.equipement[place] === id) delete perso.equipement[place]; else perso.equipement[place] = id;
}
/** Coche les vignettes des objets portés. */
export const marquerSac = (bloc) => bloc.querySelectorAll('[data-equiper]').forEach((b) => b.setAttribute('aria-pressed', perso.equipement[OBJETS[b.dataset.equiper].emplacement] === b.dataset.equiper));
