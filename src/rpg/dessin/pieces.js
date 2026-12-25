// Quelles images dessinent un personnage ? Ici, chaque choix devient une liste de pièces (des calques de public/perso, listés dans calques.js).
// Un « aspect » décrit un personnage prêt à dessiner : son visage, ses habits et ce qu'il porte (voir aspect(), dans personnage.js).
import { endroitsDe } from '../objets.js';
import { POSES } from './poses.js';
import { MAINS_COUVERTES } from './tenue.js';

const ens = (texte) => new Set(texte.split(' '));
/** Chapeaux qui couvrent le crâne : on prend les cheveux tassés (« sous-… »). */
const COUVRE = ens('chapeau-aventurier casque-aile chapeau-puissances beret casque-chevalier bonnet paille bandana tricorne champignon haut-de-forme cornes turban m-paille m-renne m-bob m-ombre m-samourai m-tachete detective toque cone de i-dresseur i-lutin i-plume i-cowboy nemes capuche-renard');
/** Ceux-ci se posent sur les cheveux. Une version plus large (« -gros ») existe : LARGE dit quelles coupes, trop amples, la demandent. */
const POSE = ens('couronne-chiffres lunettes-explorateur couronne-flammes fleurs audio diademe m-ninja m-tiare m-oreilles m-aureole laurier rapporteur lunettes couronne-gelee');
const LARGE = {
  boucles: POSE, herisson: POSE, banane: POSE, ondule: ens('audio'), ondes: ens('audio diademe'), couronne: ens('diademe'),
  balayee: ens('diademe lunettes-explorateur lunettes'), nounours: ens('m-aureole m-oreilles equerres'), chignons: ens('equerres'), rideau: ens('lunettes'), locks: ens('lunettes'),
};
/** Celui-ci remplace les cheveux. */
const PERRUQUE = ens('m-guerrier');
/** Casques à protège-nuque, voile ou bord rentrant : cheveux plaqués (« cache-… »). */
const GARDE = ens('casque-chevalier m-samourai turban m-ombre nemes');
/** Moulés sur chaque forme de visage. */
const MOULES = ens('acc-masque-ninja acc-oni acc-os acc-bambou acc-tartine acc-moustache acc-gaulois');
/** Compagnons posés à côté du personnage. */
const COMPAGNONS = ens('m-kitsune m-chat m-dragon i-chien i-chouette i-robot');
/** Ceux-ci cachent le nez. */
export const SANS_NEZ = ens('acc-masque-ninja acc-oni acc-nez-rouge');
/** Parties transparentes et leur opacité. */
export const VERRES = { 'acc-scouter': 0.55, 'acc-lunettes': 0.3 };
export const HABITS = ['haut', 'bas', 'pieds', 'gants', 'ceinture', 'cou'];
const rien = (x) => /^aucun/.test(x);

/** Fille et garçon n'ont aucune coupe en commun : pour un même choix, celle-ci remplace l'autre. */
const AUTRE_COUPE = { fille: { pics: 'mutine', crete: 'chignons' }, garcon: { queue: 'catogan', carre: 'rideau', couettes: 'degrade', nattes: 'locks', cascade: 'criniere', boucles: 'frise', cote: 'mulet', ondule: 'bol', couronne: 'balayee', ondes: 'banane', nounours: 'herisson', plongeant: 'buzz' } };

function debout(e) {
  const { sexe: s } = e, coupe = AUTRE_COUPE[s][e.cheveux] ?? e.cheveux, L = [`peau-${s}`], porte = e.porte.filter((k) => k.startsWith('acc-') && k !== 'acc-virgules');
  for (const k of porte) { L.push(MOULES.has(k) ? `port-${k}-${e.forme}-${s}` : `port-${k}`); if (VERRES[k]) L.push(`port-${k}-verre`); }
  if (!MAINS_COUVERTES.has(e.gants)) L.push(`mains-${s}`);
  for (const h of HABITS) {
    if (rien(e[h]) || (h === 'cou' && e.cape === 'echarpe-rayee')) continue;
    const nue = h === 'haut' && e.haut === 'armure' && !rien(e.epaule) && !COMPAGNONS.has(e.epaule); // l'armure perd ses épaulières sous d'autres épaulières
    L.push(`${h}-${e[h]}${nue ? '-nue' : ''}-${s}`);
  }
  if (!rien(e.accessoire) && !porte.some((k) => endroitsDe(k).includes('yeux'))) L.push(`acc-${e.accessoire}`); // jamais deux paires de lunettes
  if (!PERRUQUE.has(e.coiffe)) L.push(`${GARDE.has(e.coiffe) ? 'cache' : COUVRE.has(e.coiffe) ? 'sous' : 'cheveux'}-${coupe}`);
  if (!rien(e.coiffe)) L.push(`coiffe-${e.coiffe}${LARGE[coupe]?.has(e.coiffe) ? '-gros' : ''}`);
  for (const [k, nom] of [['cape', 'dos'], ['epaule', 'epaule'], ['bouclier', 'bouclier'], ['arme', 'main']]) if (!rien(e[k])) L.push(`${nom}-${e[k]}-${s}`);
  return L;
}
/** Sans arme, le bras pend le long du corps : ces pièces existent en « x-repos-… ». */
const BRAS = /^(peau|mains|haut|gants)-/;
/** Les pièces d'un aspect, sans la tête nue, qui est assemblée à part. */
export const pieces = (e) => debout(e).map((nom) => (rien(e.arme) && BRAS.test(nom) ? `x-repos-${nom}` : nom));
/** Les pièces d'un aspect dans une pose des pages (poses.js) : celles qui changent s'appellent « x-<pose>-… ». */
export function piecesPose(e, pose) {
  const P = POSES[pose], couches = (rien(e.arme) && P.sans) || P.couches, L = [];
  for (const nom of debout(e)) {
    const genre = nom.split('-')[0];
    if ((genre === 'main' && !P.arme) || (genre === 'bouclier' && !P.combat)) continue; // les mains sont prises
    if (genre === 'epaule' && COMPAGNONS.has(e.epaule)) { if ((P.decor || P.combat) && !P.assis) L.push({ nom, genre }); continue; }
    L.push({ nom: couches[genre] ? `x-${couches[genre]}-${nom}` : nom, genre });
  }
  if (P.tenu) L.push({ nom: `x-${pose}-tenu-${e.sexe}`, genre: 'tenu' });
  if (pose === 'enigme') L.push({ nom: `x-enigme-verre-${e.sexe}`, genre: 'tenu' });
  if (P.decor) L.push({ nom: `x-${pose}-decor`, genre: 'decor' });
  return L;
}
export { POSES };
