// La tour aux cent étages (page Défis) : qui garde chaque étage, combien de questions, et ce qu'on y gagne. Aucun affichage ici.
// Une seule montée : un étage gagné le reste. Trois cœurs par étage ; sans cœur, on recommence l'étage, sans rien perdre d'autre.
import { MONSTRES } from './duel.js';
import { coffresUtiles, restants } from './coffres.js';
import { OBJETS } from './objets.js';

export const ETAGES = 100, COEURS = 3;
/** Le monde d'un étage, de 0 à 9 : un tous les dix étages. */
export const mondeDe = (n) => Math.min(9, Math.max(0, Math.floor((n - 1) / 10)));
export const gardien = (n) => n > 0 && n <= ETAGES && n % 10 === 0;
const TOUS = Object.values(MONSTRES).flat(), GARDIENS = ['glouton', 'minotaure', 'sphinx', 'kraken', 'divizero', 'glouton', 'minotaure', 'kraken', 'sphinx', 'dragon'];
export const monstreDeLetage = (n) => (gardien(n) ? GARDIENS[mondeDe(n)] : TOUS[(n * 7) % TOUS.length]);

const A = 'automatisme', P = 'probleme', O = 'ouvert';
/** Une question par coup : son genre et sa difficulté (1 à 3), monde par monde. */
const COUPS = [[[A, 1], [A, 1]], [[A, 1], [A, 2]], [[A, 2], [A, 2]], [[A, 2], [A, 2], [P, 1]], [[A, 2], [A, 3], [P, 2]], [[A, 3], [A, 3], [P, 2]], [[A, 3], [P, 2], [P, 3]], [[A, 3], [P, 3], [P, 3]], [[P, 3], [P, 3], [O, 2]], [[P, 3], [P, 3], [O, 3]]];
/** Les coups à porter à un étage ; un gardien en demande un ou deux de plus. */
export function coupsDe(n) {
  const m = mondeDe(n), d = Math.min(3, 1 + Math.ceil(m / 3));
  return gardien(n) ? [...COUPS[m], [P, d], ...(m ? [[O, d]] : [])] : COUPS[m];
}

/**
 * Les récompenses, tous les dix étages. Les titres et les cadres viennent de l'exploit « tour » (exploits.js) : ils se déduisent des étages vaincus.
 * Ne change pas ce qui est déjà en ligne.
 */
export const RECOMPENSES = {
  10: { genre: 'coffre', nom: 'Un coffre', coffres: 1 }, 20: { genre: 'titre', nom: 'Un nouveau titre' }, 30: { genre: 'coffre', nom: 'Deux coffres', coffres: 2 }, 40: { genre: 'cadre', nom: 'Le cadre « La tour »' }, 50: { genre: 'objet', nom: 'Un objet épique', rarete: 'épique' },
  60: { genre: 'coffre', nom: 'Deux coffres', coffres: 2 }, 70: { genre: 'titre', nom: 'Un nouveau titre' }, 80: { genre: 'coffre', nom: 'Trois coffres', coffres: 3 }, 90: { genre: 'cadre', nom: 'Le cadre « Constellation »' }, 100: { genre: 'legende', nom: 'Le coffre légendaire' },
};

/** Relit la tour. n : étages vaincus ; tirage : questions déjà posées à l'étage en cours (chacune en amène une autre, même en rechargeant la page) ; coffre : l'objet du sommet, « vide » si l'élève les avait tous. */
export function nettoyerTour(brut) {
  const entier = (v, max) => (Number.isInteger(v) && v > 0 ? Math.min(v, max) : 0), n = entier(brut?.n, ETAGES), c = brut?.coffre;
  return { n, tirage: entier(brut?.tirage, 9999), coffre: n === ETAGES && (c === 'vide' || (typeof c === 'string' && Object.hasOwn(OBJETS, c))) ? c : '' };
}
/** Un objet que l'élève n'a pas, de cette rareté si possible, sinon de la plus belle qui reste. */
export function tirerObjet(objets, rarete, hasard = Math.random) {
  const libres = restants(objets), de = (r) => libres.filter((id) => OBJETS[id].rarete === r), choix = [rarete, 'légendaire', 'épique', 'rare', 'commun'].map(de).find((l) => l.length);
  return choix?.[Math.floor(hasard() * choix.length)];
}
/** L'étage suivant est vaincu : range ses récompenses. Renvoie false si ce n'était pas son tour (déjà gagné, dans un autre onglet par exemple). L'XP est donnée par experience.js. */
export function vaincreEtage(p, n, jour, hasard) {
  if (n !== p.tour.n + 1 || n > ETAGES) return false;
  Object.assign(p.tour, { n, tirage: 0 });
  const r = RECOMPENSES[n];
  if (r?.coffres) p.coffres.fermes = Math.max(p.coffres.fermes, Math.min(p.coffres.fermes + r.coffres, coffresUtiles(p.objets))); // jamais de coffre vide
  if (r?.rarete) { const id = tirerObjet(p.objets, r.rarete, hasard); if (id) p.objets[id] = jour; }
  return true;
}
/** Le coffre du sommet, une seule fois. */
export function ouvrirSommet(p, jour, hasard) {
  if (p.tour.n < ETAGES || p.tour.coffre) return;
  const id = tirerObjet(p.objets, 'légendaire', hasard);
  p.tour.coffre = id ?? 'vide';
  if (id) p.objets[id] = jour;
}
