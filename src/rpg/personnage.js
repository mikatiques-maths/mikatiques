// Le personnage de l'élève : ce qui est enregistré et les choix possibles. Le dessin est dans dessin/assembler.js.
// Seuls des identifiants, des réglages et des couleurs sont enregistrés, jamais d'image.
import { convertir } from './conversion.js';
import { PALIERS } from './exploits.js';
import { OBJETS, PLACES_VISAGE, nettoyerEquipement } from './objets.js';
import { zonesDe } from './dessin/assembler.js';
import { pieces } from './dessin/pieces.js';
import { ENSEMBLES, TENUE } from './dessin/tenue.js';
import { MODELES, REGLAGES, TRAITS, modele } from './dessin/visage.js';

/** Espèces retirées en décembre 2026 : l'élève crée un nouveau personnage, et garde son équipement et son titre. */
export const ANCIENNES_ESPECES = ['robot', 'nain', 'golem', 'zombie', 'lapin', 'chat', 'renard', 'dragon'];
const SEXES = ['fille', 'garcon'];

// ---------- Les choix ----------
const sans = (o, k) => Object.fromEntries(Object.entries(o).filter(([x]) => x !== k));
/** Toutes les listes : { liste: { option: nom } }. Un nom double [garçon, fille] : même habit, deux coupes. */
export const LISTES = {
  ...Object.fromEntries(Object.entries(TRAITS).map(([k, [, options]]) => [k, options])),
  cheveux: { pics: ['En bataille', 'Coupe mutine'], queue: ['Catogan', 'Queue de cheval'], carre: ['Mèches rideau', 'Carré'], couettes: ['Dégradé', 'Couettes'], nattes: ['Locks', 'Nattes'], cascade: ['Crinière', 'Cascade'], boucles: ['Frisé court', 'Boucles'], crete: ['Crête', 'Macarons'],
    cote: ['Mulet', 'Queue sur l’épaule'], ondule: ['Coupe au bol', 'Carré ondulé'], couronne: ['Mèche balayée', 'Couronne tressée'], ondes: ['Banane', 'Grandes ondes'], nounours: ['Hérisson', 'Nounours'], plongeant: ['Boule à zéro', 'Carré plongeant'] },
  coiffe: { aucune: 'Rien', rapporteur: 'Rapporteur', equerres: 'Équerres', lunettes: 'Lunettes d’atelier', cone: 'Chapeau cône', de: 'Dé géant' },
  ...TENUE, ceinture: sans(TENUE.ceinture, 'corde'), // la corde est un objet à gagner
};
export const nomDe = (nom, sexe) => (Array.isArray(nom) ? nom[sexe === 'fille' ? 1 : 0] : nom);
/** Curseurs du visage, de -3 à 3. */
const CURSEURS = Object.values(REGLAGES).flat().map(([k]) => k), MAX = 3;
export const VISAGES = (sexe) => Object.keys(MODELES).filter((k) => k[0] === sexe[0]);
export const TRAITS_VISAGE = Object.keys(modele('g1'));

const PEAUX = ['#fbdcc4', '#f4cda4', '#e9b384', '#d99a6c', '#b97848', '#8a5634', '#5f3a26'], CHEVEUX = ['#2fb3a8', '#c8502a', '#e8b84a', '#7a4a2c', '#2f2a34', '#efe6d4', '#8a5ac0', '#e07a9a'];
const TISSUS = ['#d8a23e', '#2fa7a0', '#c8502a', '#6f8f4a', '#5a6fae', '#8a5a8a', '#e8dcc0', '#4a4450'];
/** Zones à colorer : nom et couleurs proposées ; « sage » : le hasard n'en sort pas ; « equipement » : visible seulement si un objet porté l'utilise. */
export const COULEURS = {
  peau: { nom: 'Peau', choix: PEAUX, sage: true }, cheveux: { nom: 'Cheveux', choix: CHEVEUX }, sourcils: { nom: 'Sourcils', choix: CHEVEUX }, iris: { nom: 'Yeux', choix: ['#e2822b', '#2f9a6a', '#3f8fd0', '#7a4a2c', '#8a5ac0', '#c84a4a'] },
  tissu1: { nom: 'Haut', choix: TISSUS }, bas: { nom: 'Bas', choix: ['#c9b184', '#d9a441', '#4a5a7a', '#6a4a3a', '#6f8f4a', '#4a4450', '#9a4a3a', '#e8dcc0'] },
  cuir: { nom: 'Cuir', choix: ['#7a5236', '#b98a58', '#4a3428', '#3a3440', '#8a2f2a', '#2f5a56', '#c8502a', '#d8c8a8'] }, tissu2: { nom: 'Détails', choix: TISSUS },
  cape: { nom: 'Cape', choix: ['#27786f', '#8a2f2a', '#3a4a7a', '#5a3a6a', '#6a5a2a', '#3a3440'], equipement: true }, magie: { nom: 'Magie', choix: ['#5fd3e0', '#f2b84a', '#b48ae0', '#7fe08a', '#f07a9a', '#ff8a4a'], equipement: true },
};
const DEPART = {
  garcon: { modele: 'g1', ensemble: 'arpenteur', plus: { cheveux: 'pics', coiffe: 'rapporteur' }, couleurs: { peau: '#e9b384', cheveux: '#2fb3a8', iris: '#e2822b' } },
  fille: { modele: 'f1', ensemble: 'boulier', plus: { cheveux: 'queue', coiffe: 'equerres' }, couleurs: { peau: '#d99a6c', cheveux: '#c8502a', iris: '#2f9a6a' } },
};
/** L'apparence de départ. Pas de couleur de sourcils : ils suivent alors les cheveux. */
export function apparenceDeDepart(sexe) {
  const d = DEPART[sexe], tenue = ENSEMBLES[d.ensemble][sexe];
  return { ...modele(d.modele), ...tenue.pieces, ...d.plus, couleurs: { ...tenue.couleurs, ...d.couleurs, cape: '#27786f', magie: '#5fd3e0' } };
}

// ---------- L'enregistrement ----------
const neuf = (sexe = 'fille') => ({
  version: 2, espece: 'humain', sexe,
  equipement: {}, // objets portés (rangement : mettre(), dans objets.js)
  titre: '', // titre porté, gagné par un exploit (voir exploits.js)
  apparence: apparenceDeDepart(sexe),
});
/**
 * Relit un personnage enregistré ou importé. Un code de sauvegarde peut venir de n'importe où : on ne garde
 * que les identifiants connus, les réglages possibles et les vraies couleurs, et on remplace le reste par les valeurs de départ.
 * Un personnage d'avant le nouveau style (version 1) est converti. Renvoie null si ce n'est pas un personnage.
 */
export function nettoyer(brut) {
  if (!brut || typeof brut !== 'object' || !['humain', ...ANCIENNES_ESPECES].includes(brut.espece)) return null;
  const p = neuf(SEXES.includes(brut.sexe) ? brut.sexe : 'fille'), a = p.apparence, b = (brut.version === 2 ? brut.apparence : convertir(brut)) ?? {};
  p.equipement = nettoyerEquipement(brut.equipement);
  if (PALIERS.some((x) => x.id === brut.titre)) p.titre = brut.titre;
  for (const [k, options] of Object.entries(LISTES)) if (typeof b[k] === 'string' && Object.hasOwn(options, b[k])) a[k] = b[k];
  for (const k of CURSEURS) if (Number.isInteger(b[k]) && Math.abs(b[k]) <= MAX) a[k] = b[k];
  for (const k of Object.keys(COULEURS)) if (typeof b.couleurs?.[k] === 'string' && /^#[0-9a-f]{6}$/.test(b.couleurs[k])) a.couleurs[k] = b.couleurs[k];
  return p;
}
/** Le personnage affiché en ce moment par la page. */
export const perso = neuf();
export const charger = (brut) => Object.assign(perso, nettoyer(brut) ?? neuf());
/** Ce que l'élève a déjà réglé suit quand il passe de fille à garçon ; le reste prend les valeurs de départ de l'autre. */
export function changerSexe(p, sexe) {
  const x = apparenceDeDepart(sexe), d = apparenceDeDepart(p.sexe), a = p.apparence, egal = (k) => JSON.stringify(a[k]) === JSON.stringify(d[k]);
  for (const groupe of [TRAITS_VISAGE, Object.keys(TENUE), ['cheveux'], ['coiffe'], ['couleurs']]) if (!groupe.every(egal)) for (const k of groupe) x[k] = a[k];
  return { ...p, sexe, apparence: x };
}

// ---------- Pour le dessin ----------
/** Un personnage prêt à dessiner : son apparence, où chaque objet porté prend la place de ce qu'il recouvre. */
export function aspect(p = perso, equipement = p.equipement) {
  const { tete, ceintures, haut, bas, pieds, cape = 'aucune', epaule = 'aucune', bouclier = 'aucun', baton: arme = 'aucune' } = equipement, a = p.apparence;
  return { ...a, sexe: p.sexe, coiffe: tete ?? a.coiffe, ceinture: ceintures ?? a.ceinture, haut: haut ?? a.haut, bas: bas ?? a.bas, pieds: pieds ?? a.pieds, cape, epaule, bouclier, arme, porte: Object.values(equipement).filter((id) => PLACES_VISAGE.includes(OBJETS[id].emplacement)) };
}
/** Les zones à colorer. La cape et la magie n'y sont que si un objet porté les utilise. */
export function zones(p = perso, equipement = p.equipement) {
  const vues = new Set(pieces(aspect(p, equipement)).flatMap(zonesDe)), c = p.apparence.couleurs, depart = apparenceDeDepart(p.sexe).couleurs;
  return Object.entries(COULEURS).filter(([id, z]) => !z.equipement || vues.has(id))
    .map(([id, z]) => ({ id, ...z, couleur: c[id] ?? c.cheveux, origine: depart[id] ?? c.cheveux }));
}
