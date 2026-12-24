// Range les objets de l'inventaire, emplacement par emplacement. « gagne » : l'élève l'a ; « r » : la rareté, qui donne la couleur ; « comment » : la façon de le gagner.
import { FAMILLES, PALIERS } from '../cadres/regles.js';
import { EMPLACEMENTS, OBJETS } from './objets.js';

export const NOMS = { ...EMPLACEMENTS, cadres: 'Cadres' };
/** Les emplacements autour du personnage : à gauche, à droite, en bas. */
export const PLACES = [['tete', 'marque', 'accessoire', 'epaule', 'cape'], ['haut', 'ceintures', 'bas', 'pieds', 'cadres'], ['baton', 'bouclier']];
const ORDRE = ['légendaire', 'épique', 'rare', 'commun', 'unique'], R_CADRE = ['commun', 'rare', 'rare', 'épique', 'légendaire'];
const A_GAGNER = { niveau: 'En montant de niveau', coffre: 'Dans les coffres', autre: 'Chapitres, quêtes et exploits' };

/** Un objet prêt à afficher. chapitres : { identifiant: titre }. */
export function fiche(id, possedes, chapitres = {}) {
  const o = OBJETS[id];
  return { id, nom: o.nom, r: o.rarete ?? 'unique', etiquette: o.rarete ?? 'unique', gagne: possedes.includes(id), rang: o.niveau ?? 0, image: `objets/${id}.webp`,
    groupe: o.niveau ? 'niveau' : o.rarete ? 'coffre' : 'autre',
    comment: o.niveau ? `atteins le niveau ${o.niveau}` : o.rarete ? `ouvre des coffres (objet ${o.rarete})` : o.chapitre ? `termine le chapitre « ${chapitres[o.chapitre] ?? 'bientôt'} »` : o.exploit ? `exploit « ${o.exploit} »` : 'réussis les quêtes de la semaine' };
}
const cadre = (f, p, niveau) => ({ id: `cadre-${f}-${p}`, famille: f, palier: p, nom: FAMILLES[f].paliers[p], r: R_CADRE[PALIERS.indexOf(p)], etiquette: `niveau ${p}`, gagne: p <= niveau, image: `cadres/${f}-${p}.svg`, comment: `atteins le niveau ${p}` });
const trier = (l) => l.sort((a, b) => ORDRE.indexOf(a.r) - ORDRE.indexOf(b.r) || a.rang - b.rang || a.nom.localeCompare(b.nom, 'fr'));

/**
 * Les objets d'un emplacement, en groupes [titre, fiches] : ceux de l'élève d'abord, puis ceux qui restent, par façon de les gagner. Les cadres : une famille par groupe.
 * filtre : « tous », « gagnes » ou « a-gagner ».
 */
export function ranger(place, { possedes, niveau, chapitres, filtre = 'tous' }) {
  const garde = (x) => filtre === 'tous' || x.gagne === (filtre === 'gagnes');
  if (place === 'cadres') return Object.keys(FAMILLES).map((f) => [FAMILLES[f].nom, PALIERS.map((p) => cadre(f, p, niveau)).filter(garde)]).filter(([, l]) => l.length);
  const l = trier(Object.keys(OBJETS).filter((id) => OBJETS[id].emplacement === place).map((id) => fiche(id, possedes, chapitres)).filter(garde));
  return [['Dans ton sac', l.filter((x) => x.gagne)], ...Object.entries(A_GAGNER).map(([g, nom]) => [nom, l.filter((x) => !x.gagne && x.groupe === g)])].filter(([, x]) => x.length);
}
