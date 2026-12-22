// Le personnage de l'élève : ce qui est enregistré, les choix possibles et le dessin final.
// Seuls des identifiants et des couleurs sont enregistrés, jamais de dessin.
import { OBJETS, nettoyerEquipement } from './objets.js';
import { PALIERS } from './exploits.js';
import { estDeBase, habiller, objetSeul } from './dessin/tenue.js';
import { PEINTURE, melanger, nuances } from './couleurs.js';
import { COUCHE_OBJET, ORDRE_COUCHES, dessinerHeros } from './dessin/base.js';
import { CHEVELURES, VISAGES, composerTete, sourcil } from './dessin/visages.js';
import { CORPS } from './dessin/corps.js';
import { ANIMAUX } from './dessin/animaux.js';
import { CATEGORIES, DEPART, composerAnimal, zonesAnimal } from './dessin/variantes.js';
import { TRAITS, composerVisage, traitsDe, traitsDuModele } from './dessin/traits.js';

export const ORDRE_ESPECES = ['humain', 'lapin', 'chat', 'renard', 'dragon'];
const TISSUS = ['#c9a35c', '#4f7f78', '#a8453c', '#3f6f9a', '#5b4a8a', '#5f8a68', '#d9d2c2', '#3b3a45'];
const SOMBRES = ['#544c62', '#5a4238', '#3f4650', '#5d5a4a', '#2f4a48', '#6b4a3a'];
const IRIS = ['#2f9a78', '#4fae62', '#3f86a6', '#8a5a34', '#c8922e', '#9a4fd0', '#5d6b7a', '#c2453a'];
const MAGIES = ['#5fd3e0', '#f2b84a', '#f08cc0', '#9be06a', '#c58cf0', '#ff7a4a'];
/** Couleurs proposées par zone ; « sage » : le hasard n'en sort pas ; « equipement » : visible seulement avec l'équipement. */
const PALETTES = {
  peauHumaine: { choix: ['#fbdcc4', '#f3c6a2', '#e9a578', '#d9935f', '#b36f47', '#8a5538', '#65402d', '#8fb7a0'], sage: true },
  peau: { choix: ['#c99a6c', '#8d8a9a', '#e58543', '#4f9478', '#efe4d6', '#5a4a42', '#5b6aa0', '#c4683f'] },
  clair: { choix: ['#fff1dd', '#f1eef2', '#fff0da', '#f3e7bd', '#ffe3c4', '#dcd6e8'], sage: true },
  cheveux: { choix: ['#6b4430', '#2f2b38', '#e6c678', '#9a4526', '#8e2440', '#3fa3a0', '#9068c0', '#d9d4cc'] },
  yeux: { choix: IRIS }, haut: { choix: TISSUS }, bas: { choix: SOMBRES }, chemise: { choix: ['#efe3cb', '#ffffff', '#c9d6d8', '#d8b9a0', '#5c5866', '#e8c9d2'] },
  cuir: { choix: ['#7b4a2e', '#4a332c', '#9a6a3c', '#5c5a5a', '#7a2f2a', '#2f3a4a'] }, bandeau: { choix: ['#b8402f', '#e1a93f', '#3f6f9a', '#5f8a68', '#8a4f9a', '#efe3cb'] },
  bouts: { choix: ['#4a2620', '#24232c', '#8496a8', '#fff0da'] }, motif: { choix: ['#4c4960', '#6a4a30', '#2a2830', '#b06a34', '#ffffff'] },
  membrane: { choix: ['#e0944a', '#b06ac0', '#5fa8b8', '#c2453a', '#e8d07a'] }, corne: { choix: ['#e8d5a4', '#4a4350', '#d9d9e2', '#c98a5a'] },
  cape: { choix: TISSUS, equipement: true }, magie: { choix: MAGIES, equipement: true },
};
const NOMS_HUMAIN = { peau: 'Peau', cheveux: 'Cheveux', yeux: 'Yeux', haut: 'Tunique', chemise: 'Chemise', bas: 'Pantalon', cuir: 'Cuir', bandeau: 'Rubans et lunettes', cape: 'Cape', magie: 'Magie' };
export const BASE_HUMAIN = { garcon: { haut: '#c9a35c', bas: '#544c62', cape: '#2f7468', magie: '#5fd3e0' }, fille: { haut: '#4f7f78', bas: '#5a4238', cape: '#a8453c', magie: '#f2b84a' } };
export const BASE = { chemise: '#efe3cb', cuir: '#7b4a2e', bandeau: '#b8402f', or2: '#e9b64f', rose: '#e8a79a', clair: '#fff1dd', bouts: '#4a2620' };

export const visagesDe = (sexe) => Object.keys(VISAGES).filter((k) => VISAGES[k].pour === sexe);
export const coiffuresDe = (sexe) => Object.keys(CHEVELURES).filter((k) => CHEVELURES[k].pour === sexe);

/** Un personnage neuf. Il ne retient que ce que l'élève a choisi ; le reste vient du visage ou de l'espèce. */
const neuf = () => ({
  version: 1, espece: 'humain', sexe: 'fille',
  equipement: {}, // objets portés, communs à toutes les espèces : { emplacement: objet }
  titre: '', // titre porté, gagné par un exploit (voir exploits.js)
  humain: { fille: { visage: 'franche', traits: {}, coiffure: null, couleurs: {} }, garcon: { visage: 'determine', traits: {}, coiffure: null, couleurs: {} } },
  animaux: Object.fromEntries(Object.keys(ANIMAUX).map((k) => [k, { ...DEPART[k], couleurs: {} }])),
});
/**
 * Relit un personnage enregistré ou importé. Un code de sauvegarde peut venir de n'importe où : on ne garde
 * que les identifiants connus et les vraies couleurs, et on remplace le reste par les valeurs de départ.
 * Renvoie null si ce n'est pas un personnage.
 */
export function nettoyer(brut) {
  if (!brut || typeof brut !== 'object' || !ORDRE_ESPECES.includes(brut.espece)) return null;
  const p = neuf(), connu = (v, liste) => typeof v === 'string' && liste.includes(v);
  const couleurs = (c) => Object.fromEntries(Object.entries(c && typeof c === 'object' ? c : {}).filter(([k, v]) => Object.hasOwn(PALETTES, k) && typeof v === 'string' && /^#[0-9a-f]{6}$/.test(v)));
  p.espece = brut.espece;
  p.equipement = nettoyerEquipement(brut.equipement);
  if (PALIERS.some((x) => x.id === brut.titre)) p.titre = brut.titre;
  if (connu(brut.sexe, ['fille', 'garcon'])) p.sexe = brut.sexe;
  for (const s of ['fille', 'garcon']) {
    const b = brut.humain?.[s] ?? {}, h = p.humain[s];
    if (connu(b.visage, visagesDe(s))) h.visage = b.visage;
    if (connu(b.coiffure, coiffuresDe(s))) h.coiffure = b.coiffure;
    for (const k of Object.keys(TRAITS)) if (connu(b.traits?.[k], traitsDe(k, s))) h.traits[k] = b.traits[k];
    h.couleurs = couleurs(b.couleurs);
  }
  for (const e of Object.keys(ANIMAUX)) {
    const b = brut.animaux?.[e] ?? {}, a = p.animaux[e];
    for (const [k, c] of Object.entries(CATEGORIES[e])) if (connu(b[k], Object.keys(c.options))) a[k] = b[k];
    a.couleurs = couleurs(b.couleurs);
  }
  return p;
}
/** Le personnage affiché en ce moment par la page. */
export const perso = neuf();
export const charger = (brut) => Object.assign(perso, nettoyer(brut) ?? neuf());
/** Description du personnage en cours, prête à dessiner. */
export const actuel = (e = perso.espece) => (e === 'humain' ? { espece: e, sexe: perso.sexe, visage: choixDe(e).visage, traits: traitsActuels(), coiffure: coiffureDe() } : { espece: e, animal: choixDe(e) });
export const choixDe = (espece = perso.espece, sexe = perso.sexe) => (espece === 'humain' ? perso.humain[sexe] : perso.animaux[espece]);
/** Couleurs de départ : l'espèce ou le visage, puis la tenue. */
function couleursOrigine(espece = perso.espece, sexe = perso.sexe) {
  if (espece === 'humain') return { ...BASE, ...BASE_HUMAIN[sexe], ...VISAGES[choixDe(espece, sexe).visage].couleurs };
  return { ...BASE, ...Object.fromEntries(Object.entries(ANIMAUX[espece].couleurs).map(([k, [, c]]) => [k, c])) };
}
export const couleursDe = (espece, sexe) => ({ ...couleursOrigine(espece, sexe), ...choixDe(espece, sexe).couleurs });
export const coiffureDe = (sexe = perso.sexe) => perso.humain[sexe].coiffure ?? VISAGES[perso.humain[sexe].visage].coiffure;
/** Traits du visage : ceux du modèle, remplacés par ceux que l'élève a changés. */
export const traitsActuels = (sexe = perso.sexe) => ({ ...traitsDuModele(perso.humain[sexe].visage), ...perso.humain[sexe].traits });
/** Les zones à colorer de l'espèce en cours. La cape et la magie n'y sont que si un objet porté les utilise (ou toujours, avec tout = true). */
export function zones(tout) {
  const portees = Object.values(perso.equipement).flatMap((id) => OBJETS[id].couleurs ?? []);
  const humain = perso.espece === 'humain', origine = couleursOrigine(), actuelles = couleursDe();
  const noms = humain ? NOMS_HUMAIN : { ...Object.fromEntries(Object.entries(ANIMAUX[perso.espece].couleurs).map(([k, [n]]) => [k, n])), chemise: 'Chemise', cuir: 'Cuir' };
  return Object.entries(noms).map(([id, nom]) => ({ id, nom, ...PALETTES[humain && id === 'peau' ? 'peauHumaine' : id], origine: origine[id], couleur: actuelles[id] }))
    .filter((z) => (tout || !z.equipement || portees.includes(z.id)) && (humain || zonesAnimal(perso.espece, choixDe())[z.id] !== false));
}
/** Traduit les couleurs choisies en variables CSS, ombres comprises. */
function variables(couleurs) {
  const { cheveux, yeux, cuir, ...reste } = couleurs, [, ch2, ch3, sourcil] = nuances(cheveux);
  return { ...reste, ch2, ch3, sourcil, ...PEINTURE.yeux(yeux), cuir, cuir2: melanger(cuir, '#e8a050', 0.36), gant: melanger(cuir, '#1c0d14', 0.32) };
}
/** Style « --peau:#… » pour colorer un dessin sans page autour (image). */
export const styleDe = (couleurs) => Object.entries(variables(couleurs)).map(([k, c]) => `--${k}:${c}`).join(';');
export const peindre = (el, couleurs) => Object.entries(variables(couleurs)).forEach(([k, c]) => el.style.setProperty('--' + k, c));

/** Cinq rubriques par espèce ; chacune contient une ou plusieurs listes. « Couleurs » et « Sac » n'ont pas de liste. */
const RUBRIQUES_HUMAIN = [
  { id: 'visage', nom: 'Visage', listes: ['visage', 'forme', 'yeux', 'sourcils', 'nez', 'bouche'] },
  { id: 'cheveux', nom: 'Coiffure', listes: ['coiffure'] },
  { id: 'style', nom: 'Style', listes: ['accessoire', 'marque'] },
  { id: 'couleurs', nom: 'Couleurs', listes: [] },
  { id: 'sac', nom: 'Sac', listes: [] },
];
const RUBRIQUES_ANIMAL = [
  { id: 'visage', nom: 'Visage', listes: ['regard', 'motif'] },
  { id: 'cheveux', nom: 'Tête', listes: ['oreilles', 'coupe'] },
  { id: 'style', nom: 'Corps', listes: ['queue', 'ailes'] },
  { id: 'couleurs', nom: 'Couleurs', listes: [] },
  { id: 'sac', nom: 'Sac', listes: [] },
];
export const nomListe = (l) => ({ visage: 'Modèles', coiffure: 'Coiffure' })[l] ?? TRAITS[l]?.nom ?? CATEGORIES[perso.espece][l].nom;
export const rubriquesDe = (espece) => (espece === 'humain' ? RUBRIQUES_HUMAIN : RUBRIQUES_ANIMAL.map((r) => ({ ...r, listes: r.listes.filter((l) => CATEGORIES[espece][l]) })));
/** Cadrage du personnage pendant qu'on règle une liste. */
export const ZOOM = { visage: 'tete', forme: 'tete', yeux: 'tete', sourcils: 'tete', nez: 'tete', bouche: 'tete', marque: 'tete', accessoire: 'tete', regard: 'tete', motif: 'tete', coiffure: 'buste', coupe: 'buste', oreilles: 'buste' };
/** Options d'un onglet : [identifiant, nom]. */
export function optionsDe(onglet) {
  if (perso.espece !== 'humain') return Object.entries(CATEGORIES[perso.espece][onglet].options).map(([k, o]) => [k, o.nom]);
  if (TRAITS[onglet]) return traitsDe(onglet, perso.sexe).map((k) => [k, TRAITS[onglet].options[k].nom]);
  return onglet === 'visage' ? visagesDe(perso.sexe).map((k) => [k, VISAGES[k].nom]) : coiffuresDe(perso.sexe).map((k) => [k, CHEVELURES[k].nom]);
}
const CORPS_VIGNETTE = { gros: ['cheveuxDos', 'cou', 'oreilles', 'tete', 'cheveux'], queue: ['queue', 'jambes', 'tunique', 'brasG', 'mainG'], ailes: ['ailes', 'brasD', 'cou', 'tunique', 'brasG', 'mainG', 'oreilles', 'tete', 'cheveux'] };
const CADRE_VIGNETTE = { gros: '196 158 208 172', queue: '-20 272 470 440', ailes: '0 60 600 500' };
const PORTRAIT = ['cheveuxDos', 'cou', 'tunique', 'cheveuxDevant', 'oreilles', 'tete', 'cheveux'];
/** Dessine un personnage. equipement : objets portés { emplacement: objet }, ou true pour montrer la tenue d'exemple ; portrait : true (tête), 'gros' (traits du visage), 'queue' ou 'ailes' pour une vignette. */
export function dessinerPerso({ espece, sexe, visage, traits, coiffure, animal }, prefixe, { equipement = {}, portrait = false } = {}) {
  const humain = espece === 'humain', a = ANIMAUX[espece];
  const options = humain ? { propre: { ...CORPS[sexe], ...composerTete(composerVisage(visage, traits), coiffure) } } : { propre: composerAnimal(espece, animal), carrure: a.carrure, inclinaison: a.inclinaison };
  const tenue = habiller(options.propre, equipement === true ? Object.keys(OBJETS).filter(estDeBase) : Object.values(equipement), humain ? sexe : 'neutre');
  options.propre = tenue.propre;
  const couches = CORPS_VIGNETTE[portrait] ?? (portrait ? PORTRAIT : ORDRE_COUCHES.filter((c) => (COUCHE_OBJET[c] ? tenue.visibles.has(c) : !(tenue.dos && c === a?.masque?.cape))));
  const svg = dessinerHeros(humain ? 'Ton personnage' : a.nom, prefixe, { ...options, couches, haut: -75 });
  if (!portrait) return svg;
  return svg.replace(/viewBox="[^"]*"/, `viewBox="${CADRE_VIGNETTE[portrait] ?? (humain ? '110 -26 380 400' : '96 -76 408 430')}"`).replace(/<ellipse cx="312"[^>]*>/, '').replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"');
}
/** Dessine un objet seul, pour sa vignette, dans la coupe du personnage. « cadre » : viewBox, si la page ne peut pas la calculer. */
export function dessinerObjet(id, prefixe, { espece, sexe } = actuel(), cadre = null) {
  const coupe = espece === 'humain' ? sexe : 'neutre';
  let options;
  if (estDeBase(id)) options = { propre: coupe === 'neutre' ? {} : CORPS[sexe], couches: ORDRE_COUCHES.filter((c) => COUCHE_OBJET[c] === OBJETS[id].emplacement) };
  else {
    const couches = Object.entries(objetSeul(id, coupe));
    options = { propre: Object.fromEntries(couches.map(([c, d]) => [c, () => d])), couches: couches.map(([c]) => c) };
  }
  const svg = dessinerHeros('', prefixe, options).replace(/<ellipse cx="312"[^>]*>/, '').replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"');
  return cadre ? svg.replace(/viewBox="[^"]*"/, `viewBox="${cadre}"`) : svg;
}
/** Ajuste le cadre d'une vignette affichée : l'objet la remplit ; des longs bâtons, on ne montre que le haut. */
export function cadrerObjet(svg, id) {
  const b = svg.getBBox(), hauteur = { fleuret: 4.2, lance: 4.6, crayon: 3, regle: 4.2, 'epee-partage': 3.2, 'epee-heros': 3.2 }[id] ?? 1.5;
  svg.setAttribute('viewBox', `${b.x - 12} ${b.y - 12} ${b.width + 24} ${Math.min(b.height, b.width * hauteur) + 24}`);
}
