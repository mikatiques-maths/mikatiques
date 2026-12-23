// Le personnage de l'élève : ce qui est enregistré, les choix possibles et le dessin final.
// Seuls des identifiants et des couleurs sont enregistrés, jamais de dessin.
import { OBJETS, nettoyerEquipement } from './objets.js';
import { PALIERS } from './exploits.js';
import { VISAGE_VITRINE, cacheYeux, estDeBase, habiller, objetSeul } from './dessin/tenue.js';
import { reperesHumain } from './dessin/reperes.js';
import { PEINTURE, melanger, nuances } from './couleurs.js';
import { COUCHE_OBJET, ENCRE, ORDRE_COUCHES, dessinerHeros } from './dessin/base.js';
import { CHEVELURES, VISAGES, composerTete, sourcil } from './dessin/visages.js';
import './dessin/chevelures.js'; // ajoute 17 coiffures à CHEVELURES
import { CORPS } from './dessin/corps.js';
import { CREATURES, choixDuModele, composerCreature } from './dessin/creatures.js';
import { CADRE_SCENE, SCENES, membresHumains, mettreEnScene } from './dessin/scenes.js';
import { TRAITS, composerVisage, traitsDe, traitsDuModele } from './dessin/traits.js';

export const ORDRE_ESPECES = ['humain', 'robot', 'nain', 'golem', 'zombie'];
/** Espèces retirées en décembre 2026 : l'élève en choisit une autre, et garde son équipement et son titre. */
export const ANCIENNES_ESPECES = ['lapin', 'chat', 'renard', 'dragon'];
const TISSUS = ['#c9a35c', '#4f7f78', '#a8453c', '#3f6f9a', '#5b4a8a', '#5f8a68', '#d9d2c2', '#3b3a45'];
const SOMBRES = ['#544c62', '#5a4238', '#3f4650', '#5d5a4a', '#2f4a48', '#6b4a3a'];
const IRIS = ['#2f9a78', '#4fae62', '#3f86a6', '#8a5a34', '#c8922e', '#9a4fd0', '#5d6b7a', '#c2453a'];
const MAGIES = ['#5fd3e0', '#f2b84a', '#f08cc0', '#9be06a', '#c58cf0', '#ff7a4a'];
/** Couleurs proposées par zone ; « sage » : le hasard n'en sort pas ; « equipement » : visible seulement avec l'équipement. */
const PALETTES = {
  peauHumaine: { choix: ['#fbdcc4', '#f3c6a2', '#e9a578', '#d9935f', '#b36f47', '#8a5538', '#65402d', '#8fb7a0'], sage: true },
  peau: { choix: ['#c58f45', '#c8764a', '#9aa7b0', '#7d6aa6', '#5f8a8a', '#a8453c', '#e6e2d8'] },
  pierre: { choix: ['#9aa09c', '#8d8a78', '#a9b4d8', '#5a4a4a', '#c0a07a', '#8a6a5a', '#6f8a80'] },
  peauVerte: { choix: ['#8fc4a8', '#a9c98a', '#8fb0c8', '#b3a6c8', '#c4c0a0', '#7fa890'], sage: true },
  clair: { choix: ['#4f9088', '#7b5a2e', '#c9a35c', '#a8453c', '#3f6f9a', '#5b4a8a', '#efe3cb'] },
  cheveux: { choix: ['#6b4430', '#2f2b38', '#e6c678', '#9a4526', '#8e2440', '#3fa3a0', '#9068c0', '#d9d4cc'] },
  yeux: { choix: IRIS }, haut: { choix: TISSUS }, bas: { choix: SOMBRES }, chemise: { choix: ['#efe3cb', '#ffffff', '#c9d6d8', '#d8b9a0', '#5c5866', '#e8c9d2'] },
  cuir: { choix: ['#7b4a2e', '#4a332c', '#9a6a3c', '#5c5a5a', '#7a2f2a', '#2f3a4a'] }, bandeau: { choix: ['#b8402f', '#e1a93f', '#3f6f9a', '#5f8a68', '#8a4f9a', '#efe3cb'] },
  motif: { choix: ['#4d5560', '#7aa048', '#3a3450', '#4f7f5a', '#8a6a3a', '#b0563a', '#a3a7ad'] },
  lueur: { choix: ['#5fe0ea', '#ffe04a', '#ff9a3a', '#7dff9a', '#ff7ac0', '#b99cff', '#ff5a4a'] }, cristal: { choix: ['#8f9cf0', '#b98cf0', '#5fd3c8', '#f08cb0', '#f2b84a', '#9be06a'] },
  cape: { choix: TISSUS, equipement: true }, magie: { choix: MAGIES, equipement: true },
};
const PEAUX = { humain: 'peauHumaine', nain: 'peauHumaine', robot: 'peau', golem: 'pierre', zombie: 'peauVerte' };
const NOMS_HUMAIN = { peau: 'Peau', cheveux: 'Cheveux', yeux: 'Yeux', haut: 'Tunique', chemise: 'Chemise', bas: 'Pantalon', cuir: 'Cuir', bandeau: 'Rubans et lunettes', cape: 'Cape', magie: 'Magie' };
export const BASE_HUMAIN = { garcon: { haut: '#c9a35c', bas: '#544c62', cape: '#2f7468', magie: '#5fd3e0' }, fille: { haut: '#4f7f78', bas: '#5a4238', cape: '#a8453c', magie: '#f2b84a' } };
export const BASE = { chemise: '#efe3cb', cuir: '#7b4a2e', bandeau: '#b8402f', or2: '#e9b64f', rose: '#e8a79a', ombre: '#8a2b34' };

export const visagesDe = (sexe) => Object.keys(VISAGES).filter((k) => VISAGES[k].pour === sexe);
export const coiffuresDe = (sexe) => Object.keys(CHEVELURES).filter((k) => CHEVELURES[k].pour === sexe);

/** Un personnage neuf. Il ne retient que ce que l'élève a choisi ; le reste vient du visage ou de l'espèce. */
const neuf = () => ({
  version: 1, espece: 'humain', sexe: 'fille',
  equipement: {}, // objets portés, communs à toutes les espèces (rangement : mettre(), dans objets.js)
  titre: '', // titre porté, gagné par un exploit (voir exploits.js)
  humain: { fille: { visage: 'franche', traits: {}, coiffure: null, couleurs: {} }, garcon: { visage: 'determine', traits: {}, coiffure: null, couleurs: {} } },
  creatures: Object.fromEntries(Object.keys(CREATURES).map((k) => [k, { ...choixDuModele(k), couleurs: {} }])),
});
/**
 * Relit un personnage enregistré ou importé. Un code de sauvegarde peut venir de n'importe où : on ne garde
 * que les identifiants connus et les vraies couleurs, et on remplace le reste par les valeurs de départ.
 * Renvoie null si ce n'est pas un personnage.
 */
export function nettoyer(brut) {
  if (!brut || typeof brut !== 'object' || ![...ORDRE_ESPECES, ...ANCIENNES_ESPECES].includes(brut.espece)) return null;
  const p = neuf(), connu = (v, liste) => typeof v === 'string' && liste.includes(v);
  const couleurs = (c) => Object.fromEntries(Object.entries(c && typeof c === 'object' ? c : {}).filter(([k, v]) => Object.hasOwn(PALETTES, k) && typeof v === 'string' && /^#[0-9a-f]{6}$/.test(v)));
  if (ORDRE_ESPECES.includes(brut.espece)) p.espece = brut.espece;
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
  for (const [e, c] of Object.entries(CREATURES)) {
    const b = brut.creatures?.[e] ?? {}, a = p.creatures[e];
    if (connu(b.modele, Object.keys(c.modeles))) Object.assign(a, choixDuModele(e, b.modele));
    for (const [k, l] of Object.entries(c.listes)) if (connu(b[k], Object.keys(l.options))) a[k] = b[k];
    a.couleurs = couleurs(b.couleurs);
  }
  return p;
}
/** Le personnage affiché en ce moment par la page. */
export const perso = neuf();
export const charger = (brut) => Object.assign(perso, nettoyer(brut) ?? neuf());
/** Description du personnage en cours, prête à dessiner. */
export const actuel = (e = perso.espece) => (e === 'humain' ? { espece: e, sexe: perso.sexe, visage: choixDe(e).visage, traits: traitsActuels(), coiffure: coiffureDe() } : { espece: e, choix: choixDe(e) });
export const choixDe = (espece = perso.espece, sexe = perso.sexe) => (espece === 'humain' ? perso.humain[sexe] : perso.creatures[espece]);
/** Couleurs de départ : l'espèce et son modèle, ou le visage et la tenue. */
export function couleursOrigine(espece = perso.espece, sexe = perso.sexe) {
  if (espece === 'humain') return { ...BASE, ...BASE_HUMAIN[sexe], ...VISAGES[choixDe(espece, sexe).visage].couleurs };
  return couleursDuModele(espece, choixDe(espece).modele);
}
/** Couleurs d'un modèle de robot, nain, golem ou zombie. */
export const couleursDuModele = (espece, modele) => ({ ...BASE, ...Object.fromEntries(Object.entries(CREATURES[espece].couleurs).map(([k, [, c]]) => [k, c])), ...(espece === 'zombie' ? { ombre: '#2f4a6a' } : {}), ...CREATURES[espece].modeles[modele].couleurs });
export const couleursDe = (espece, sexe) => ({ ...couleursOrigine(espece, sexe), ...choixDe(espece, sexe).couleurs });
export const coiffureDe = (sexe = perso.sexe) => perso.humain[sexe].coiffure ?? VISAGES[perso.humain[sexe].visage].coiffure;
/** Traits du visage : ceux du modèle, remplacés par ceux que l'élève a changés. */
export const traitsActuels = (sexe = perso.sexe) => ({ ...traitsDuModele(perso.humain[sexe].visage), ...perso.humain[sexe].traits });
/** Les zones à colorer de l'espèce en cours. La cape et la magie n'y sont que si un objet porté les utilise (ou toujours, avec tout = true). */
export function zones(tout) {
  const portees = Object.values(perso.equipement).flatMap((id) => OBJETS[id].couleurs ?? []);
  const creature = CREATURES[perso.espece], origine = couleursOrigine(), actuelles = couleursDe();
  const noms = creature ? Object.fromEntries(Object.entries(creature.couleurs).map(([k, [n]]) => [k, n])) : NOMS_HUMAIN, inutiles = creature?.inutiles?.(choixDe()) ?? [];
  return Object.entries(noms).map(([id, nom]) => ({ id, nom, ...PALETTES[id === 'peau' ? PEAUX[perso.espece] : id], origine: origine[id], couleur: actuelles[id] }))
    .filter((z) => (tout || !z.equipement || portees.includes(z.id) || creature?.toujours?.includes(z.id)) && (!inutiles.includes(z.id) || portees.includes(z.id)));
}
/** Traduit les couleurs choisies en variables CSS, ombres comprises. */
function variables(couleurs) {
  const { cheveux = '#6b4430', yeux = '#3f86a6', cuir, ...reste } = couleurs, [, ch2, ch3, sourcil] = nuances(cheveux);
  return { ...reste, ch2, ch3, sourcil, ...PEINTURE.yeux(yeux), cuir, cuir2: melanger(cuir, '#e8a050', 0.36), gant: melanger(cuir, '#1c0d14', 0.32), paupiere: melanger(couleurs.peau, '#2a1c30', 0.24) };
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
export const nomListe = (l) => ({ visage: 'Modèles', modele: 'Modèles' })[l] ?? CREATURES[perso.espece]?.listes[l].nom ?? TRAITS[l]?.nom ?? 'Coiffure';
export function rubriquesDe(espece) {
  if (espece === 'humain') return RUBRIQUES_HUMAIN;
  const { visage, cheveux: [nom, ...cheveux], style } = CREATURES[espece].rubriques;
  return RUBRIQUES_HUMAIN.map((r) => ({ ...r, ...({ visage: { listes: visage }, cheveux: { nom, listes: cheveux }, style: { listes: style } })[r.id] }));
}
/** Cadrage du personnage pendant qu'on règle une liste. */
export const zoomDe = (liste) => (perso.espece === 'humain' ? ZOOM[liste] : liste === 'modele' || CREATURES[perso.espece].listes[liste]?.corps ? 'corps' : perso.espece === 'nain' ? 'bas' : 'buste') ?? 'corps';
const ZOOM = { visage: 'tete', forme: 'tete', yeux: 'tete', sourcils: 'tete', nez: 'tete', bouche: 'tete', marque: 'tete', accessoire: 'tete', coiffure: 'buste' };
/** Options d'un onglet : [identifiant, nom]. */
export function optionsDe(onglet) {
  const c = CREATURES[perso.espece];
  if (c) return Object.entries(onglet === 'modele' ? c.modeles : c.listes[onglet].options).map(([k, o]) => [k, o.nom]);
  if (TRAITS[onglet]) return traitsDe(onglet, perso.sexe).map((k) => [k, TRAITS[onglet].options[k].nom]);
  return onglet === 'visage' ? visagesDe(perso.sexe).map((k) => [k, VISAGES[k].nom]) : coiffuresDe(perso.sexe).map((k) => [k, CHEVELURES[k].nom]);
}
const PORTRAIT = ['cheveuxDos', 'cou', 'tunique', 'cheveuxDevant', 'oreilles', 'tete', 'marque', 'cheveux', 'accessoire'];
const GROS = ['cheveuxDos', 'cou', 'oreilles', 'tete', 'marque', 'cheveux', 'accessoire'];
const LUNETTES = ['rondes', 'carrees', 'monocle', 'bandeauOeil']; // à la création : jamais deux paires l'une sur l'autre
const SANS_PORTRAIT = ['capeDos', 'baton', 'bouclier', 'mainG'];
/** Cadre du buste, avec tout l'équipement (accueil : le cercle coupe le reste). */
const BUSTE = { humain: '55 -45 490 490', robot: '55 -30 490 490', nain: '55 80 490 490', golem: '40 0 520 520', zombie: '55 -30 490 490' };
/** Dessine un personnage. equipement : objets portés { clé: objet }, ou true pour montrer la tenue d'exemple ; portrait : true (tête), 'gros' (traits du visage) 'corps' ou 'buste' pour une vignette ; scene : une clé de SCENES (position et décor). */
export function dessinerPerso({ espece, sexe, visage, traits, coiffure, choix }, prefixe, { equipement = {}, portrait = false, scene = null } = {}) {
  const c = CREATURES[espece], coupe = c ? 'garcon' : sexe;
  const options = c ? { carrure: c.carrure, taille: c.taille, echelle: c.tete, inclinaison: c.inclinaison } : {};
  const v = c ? null : composerVisage(visage, Object.values(equipement).some(cacheYeux) && LUNETTES.includes(traits.accessoire) ? { ...traits, accessoire: 'aucun' } : traits);
  const corps = c ? composerCreature(espece, choix) : { ...CORPS[sexe], ...composerTete(v, coiffure) };
  const tenue = habiller(corps, equipement === true ? Object.keys(OBJETS).filter(estDeBase) : Object.values(equipement), coupe, c ? corps.reperes : reperesHumain(v));
  if (corps.epauleNue && !tenue.visibles.has('epaule')) { tenue.propre.epaule = corps.epauleNue; tenue.visibles.add('epaule'); }
  if (corps.mainLibre && !tenue.visibles.has('baton')) tenue.propre.mainG = corps.mainLibre;
  options.propre = tenue.propre;
  const portee = (x) => !COUCHE_OBJET[x] || tenue.visibles.has(x);
  if (scene) {
    const { propre, couches, sol, tete } = mettreEnScene(scene, tenue.propre, c ? c.membres(choix) : membresHumains(sexe), coupe, (c?.taille ?? 1) / (c?.carrure ?? 1));
    return dessinerHeros(`Ton personnage ${SCENES[scene].nom}`, prefixe, { ...options, propre, sol, inclinaison: (options.inclinaison ?? 0) + tete, couches: couches.filter(portee) })
      .replace(/viewBox="[^"]*"/, `viewBox="${CADRE_SCENE}"`).replace(/<ellipse cx="312"[^>]*>/, '');
  }
  const enPied = ORDRE_COUCHES.filter(portee);
  const couches = !portrait || portrait === 'corps' || portrait === 'buste' ? enPied : c ? enPied.filter((x) => !SANS_PORTRAIT.includes(x)) : portrait === 'gros' ? GROS : PORTRAIT;
  const svg = dessinerHeros(c?.nom ?? 'Ton personnage', prefixe, { ...options, couches, haut: -75 });
  if (!portrait) return svg;
  const cadre = portrait === 'buste' ? BUSTE[espece] : portrait === 'corps' ? '-190 -80 980 980' : c?.portrait ?? (portrait === 'gros' ? '196 158 208 172' : '110 -26 380 400');
  return svg.replace(/viewBox="[^"]*"/, `viewBox="${cadre}"`).replace(/<ellipse cx="312"[^>]*>/, '').replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"');
}
/** Dessine un objet seul, pour sa vignette, dans la coupe du personnage. « cadre » : viewBox, si la page ne peut pas la calculer. */
export function dessinerObjet(id, prefixe, { espece, sexe } = actuel(), cadre = null) {
  const coupe = espece === 'vitrine' ? 'neutre' : espece === 'humain' ? sexe : 'garcon'; // vitrine : objet montré hors du personnage
  let options;
  if (estDeBase(id)) options = { propre: CORPS[coupe] ?? {}, couches: ORDRE_COUCHES.filter((c) => COUCHE_OBJET[c] === OBJETS[id].emplacement) };
  else {
    const couches = Object.entries(objetSeul(id, coupe));
    options = { propre: Object.fromEntries(couches.map(([c, d]) => [c, () => d])), couches: couches.map(([c]) => c) };
    if (OBJETS[id].emplacement === 'marque') { const d = options.propre.marque; options.propre.marque = () => `<path d="${VISAGE_VITRINE.contour}" fill="var(--peau)" stroke="${ENCRE}" stroke-width="4"/>${d()}`; } // une marque seule se comprend mieux sur un visage
  }
  const svg = dessinerHeros('', prefixe, options).replace(/<ellipse cx="312"[^>]*>/, '').replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"');
  return cadre ? svg.replace(/viewBox="[^"]*"/, `viewBox="${cadre}"`) : svg;
}
/** Ajuste le cadre d'une vignette affichée : l'objet la remplit ; des longs bâtons, on ne montre que le haut. */
export function cadrerObjet(svg, id) {
  const b = svg.getBBox(), hauteur = { fleuret: 4.2, lance: 4.6, crayon: 3, regle: 4.2, 'epee-partage': 3.2, 'epee-heros': 3.2 }[id] ?? 1.5;
  svg.setAttribute('viewBox', `${b.x - 12} ${b.y - 12} ${b.width + 24} ${Math.min(b.height, b.width * hauteur) + 24}`);
}
