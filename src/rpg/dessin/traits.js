// Traits du visage humain, choisis séparément.
// Les neuf visages de VISAGES restent des modèles : en choisir un remplit tous les traits d'un coup.
// « pour » : réservé à la fille ou au garçon ; sans « pour », le trait va aux deux.
import { ENCRE, piece } from './base.js';
import { BANDEAUX, BOUCHES, FORMES, HAUT_CRANE, LEVRE, MARQUES, NEZ, PEAU_OMBRE, SUR_YEUX, VISAGES, fin } from './visages.js';

const LANGUE = '<path d="M288 290C288 312 312 312 312 290C304 294 296 294 288 290Z" fill="#e57b74" stroke="#4a1d18" stroke-width="2.4" stroke-linejoin="round"/><path d="M300 293V302" stroke="#b5485a" stroke-width="1.8" stroke-linecap="round"/>';
Object.assign(FORMES, {
  triangle: `M223 178C220 224 228 254 246 278L280 312C288 320 294 323 300 323C306 323 312 320 320 312L354 278C372 254 380 224 377 178C374 ${HAUT_CRANE} 223 178Z`,
  pleine: `M217 188C211 236 218 268 243 292C262 309 283 319 300 319C317 319 338 309 357 292C382 268 389 236 383 188C379 ${HAUT_CRANE} 217 188Z`,
});
Object.assign(NEZ, {
  bouton: `<ellipse cx="300" cy="259" rx="8" ry="6.5" fill="#d9543f" fill-opacity=".28"/>` + fin('M293 262C296 267 304 267 307 262') + '<ellipse cx="297" cy="256" rx="2.8" ry="1.8" fill="#fff" opacity=".6"/>',
  large: `<path d="M302 226C306 244 320 254 317 264C312 271 304 270 298 269C304 256 304 242 302 226Z" fill="${PEAU_OMBRE}" fill-opacity=".28"/>` + fin('M281 262C279 270 287 272 292 268C297 273 303 273 308 268C313 272 321 270 319 262', 2.8),
  bosse: `<path d="M306 208C304 222 314 230 312 242C312 250 320 258 314 266C308 271 300 270 295 268C304 252 302 230 306 208Z" fill="${PEAU_OMBRE}" fill-opacity=".34"/>` + fin('M307 212C305 222 314 230 312 241C313 250 320 258 314 265C307 271 296 271 289 263', 2.6),
});
Object.assign(BOUCHES, {
  moue: fin('M286 295Q293 288 300 292Q307 288 314 295', 3, LEVRE) + '<path d="M290 298Q300 304 310 298" fill="none" stroke="#c4604f" stroke-width="3.4" stroke-opacity=".6" stroke-linecap="round"/>',
  dents: `<path d="M276 284Q300 292 324 284C322 299 311 303 300 303C289 303 278 299 276 284Z" fill="#fff" stroke="${LEVRE}" stroke-width="3" stroke-linejoin="round"/><path d="M288 288V301M300 289V303M312 288V301" stroke="${LEVRE}" stroke-opacity=".35" stroke-width="1.6"/>`,
  surprise: `<ellipse cx="300" cy="294" rx="7" ry="9" fill="#7a2230" stroke="${LEVRE}" stroke-width="3"/>`,
  langue: LANGUE + fin('M278 287Q300 298 322 287', 3.2, LEVRE),
});
Object.assign(MARQUES, {
  grain: `<circle cx="333" cy="281" r="2.8" fill="#4a2620"/>`,
  etoile: '<path transform="translate(-10 2)" d="M352 252L355 261L364 262L357 268L360 277L352 272L344 277L347 268L340 262L349 261Z" fill="var(--bandeau)" stroke="#1d1420" stroke-width="2" stroke-linejoin="round"/>',
  traits: '<path d="M232 260L258 265M234 270L256 272M368 260L342 265M366 270L344 272" stroke="var(--bandeau)" stroke-width="5" stroke-linecap="round"/>',
  pi: '<g transform="translate(-10 0)" fill="none" stroke="#3a1a14" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M337 263Q340 259 345 260H363M345 261C345 269 343 274 339 279M356 261C355 270 355 277 361 277"/></g>',
});

/** Lunettes et cache-œil, posés sur le visage, sous les mèches. */
const verre = (d) => `<path d="${d}" fill="#dff3f5" fill-opacity=".28" stroke="${ENCRE}" stroke-width="7.500"/><path d="${d}" fill="none" stroke="var(--bandeau)" stroke-width="3.6"/>`.replace('7.500', '7.5');
const branches = fin('M291 228Q300 221 309 228', 6.5, ENCRE) + fin('M291 228Q300 221 309 228', 3, 'var(--bandeau)') + fin('M233 226L218 222M367 226L382 222', 6, ENCRE) + fin('M233 226L218 222M367 226L382 222', 2.8, 'var(--bandeau)');
const reflets = '<path d="M246 216L254 210M250 224L264 213M322 216L330 210M326 224L340 213" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/>';
Object.assign(SUR_YEUX, {
  rondes: verre('M291 231A29 29 0 1 1 233 231A29 29 0 1 1 291 231Z') + verre('M367 231A29 29 0 1 1 309 231A29 29 0 1 1 367 231Z') + branches + reflets,
  carrees: verre('M238 208H284Q291 208 291 216V244Q290 253 281 253H243Q234 253 233 244V216Q232 208 238 208Z') + verre('M316 208H362Q368 208 367 216V244Q366 253 357 253H319Q310 253 309 244V216Q309 208 316 208Z') + branches + reflets,
  monocle: verre('M367 231A29 29 0 1 1 309 231A29 29 0 1 1 367 231Z') + `<path d="M364 246C376 270 370 296 382 322" fill="none" stroke="${ENCRE}" stroke-width="5"/><path d="M364 246C376 270 370 296 382 322" fill="none" stroke="var(--or2)" stroke-width="2.4" stroke-dasharray="4 3"/>` + '<path d="M322 216L330 210M326 224L340 213" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/>',
  bandeauOeil: `<path d="M222 186L374 252" stroke="${ENCRE}" stroke-width="7"/>` + piece('M308 212C324 204 352 206 364 216C368 236 360 254 340 260C320 258 306 238 308 212Z', 'var(--cuir)', { s: 6, w: 3.6, t: 'M318 220C330 214 346 216 354 222' }),
});

const deModeles = (cle, noms) => Object.fromEntries(Object.entries(noms).map(([k, nom]) => [k, { nom, pour: VISAGES[k].pour, valeur: VISAGES[k][cle], leve: VISAGES[k].leve }]));
export const TRAITS = {
  forme: { nom: 'Forme', options: {
    douce: { nom: 'Ronde', pour: 'fille' }, coeur: { nom: 'En cœur', pour: 'fille' }, fine: { nom: 'Fine', pour: 'fille' }, ovale: { nom: 'Ovale' },
    anguleuse: { nom: 'Anguleuse', pour: 'garcon' }, carree: { nom: 'Carrée', pour: 'garcon' }, triangle: { nom: 'Triangle', pour: 'garcon' }, pleine: { nom: 'Joues pleines' },
  } },
  yeux: { nom: 'Yeux', gros: true, options: {
    ...deModeles('yeux', { franche: 'Grands', farouche: 'Perçants', baroudeuse: 'Francs', lumineuse: 'Étincelants', malicieuse: 'Mi-clos', reserve: 'Calmes', determine: 'Décidés', bonvivant: 'Ouverts', tenebreux: 'Plissés' }),
    tendres: { nom: 'Tendres', pour: 'fille', valeur: { l: 24, h: 22, incl: -7, ri: 16, rj: 20, trait: 6, aile: 5, cils: true, eclat: true } },
    rieurs: { nom: 'Rieurs', pour: 'fille', ferme: true, cils: true },
    vifs: { nom: 'Vifs', pour: 'garcon', valeur: { l: 21, h: 19.5, incl: 3, ri: 13.5, rj: 17, trait: 5, aile: 3, eclat: true } },
    las: { nom: 'Fatigués', pour: 'garcon', valeur: { l: 22, h: 11, incl: -5, ri: 11, rj: 13, dy: -1, trait: 6.5, aile: 2 } },
    joyeux: { nom: 'Rieurs', pour: 'garcon', ferme: true },
  } },
  sourcils: { nom: 'Sourcils', gros: true, options: {
    ...deModeles('sourcils', { franche: 'Droits', farouche: 'Froncés', baroudeuse: 'Un levé', lumineuse: 'Fins', malicieuse: 'Malicieux', reserve: 'Sérieux', determine: 'Obliques', bonvivant: 'Broussailleux', tenebreux: 'Sévères' }),
    arques: { nom: 'Arqués', pour: 'fille', valeur: { ext: 200, int: 202, arc: 24, ep: 6 } },
    inquiets: { nom: 'Inquiets', valeur: { ext: 208, int: 194, arc: 8, ep: 7 } },
    plats: { nom: 'Plats', pour: 'garcon', valeur: { ext: 206, int: 206, arc: 2, ep: 9 } },
  } },
  nez: { nom: 'Nez', gros: true, options: { petit: { nom: 'Petit' }, bouton: { nom: 'Bouton' }, fin: { nom: 'Fin' }, retrousse: { nom: 'Retroussé' }, droit: { nom: 'Droit' }, large: { nom: 'Large' }, bosse: { nom: 'À bosse' }, rond: { nom: 'Gros' } } },
  bouche: { nom: 'Bouche', gros: true, options: { doux: { nom: 'Douce' }, coin: { nom: 'En coin' }, franc: { nom: 'Grand sourire' }, joie: { nom: 'Rire' }, dents: { nom: 'Toutes dents' }, malice: { nom: 'Petit croc' }, serieux: { nom: 'Sérieuse' }, farouche: { nom: 'Boudeuse' }, moue: { nom: 'Moue' }, surprise: { nom: 'Surprise' }, langue: { nom: 'Langue tirée' } } },
  marque: { nom: 'Marques', gros: true, options: { aucune: { nom: 'Aucune' }, rousseurs: { nom: 'Rousseurs' }, grain: { nom: 'Grain de beauté' }, cicatrice: { nom: 'Cicatrice' }, pansement: { nom: 'Pansement' }, guerre: { nom: 'Peintures' }, traits: { nom: 'Traits peints' }, etoile: { nom: 'Étoile' }, pi: { nom: 'Signe pi' } } },
  accessoire: { nom: 'Accessoires', options: { aucun: { nom: 'Aucun' }, rondes: { nom: 'Lunettes rondes' }, carrees: { nom: 'Lunettes carrées' }, monocle: { nom: 'Monocle' }, bandeauOeil: { nom: 'Cache-œil' }, anneau: { nom: 'Anneau' }, tribal: { nom: 'Bandeau à motifs' }, tissu: { nom: 'Bandeau noué' } } },
};
export const traitsDe = (cle, sexe) => Object.keys(TRAITS[cle].options).filter((k) => (TRAITS[cle].options[k].pour ?? sexe) === sexe);
/** Les traits qui composent un des neuf modèles. */
export function traitsDuModele(id) {
  const v = VISAGES[id];
  return { forme: v.forme, yeux: id, sourcils: id, nez: v.nez, bouche: v.bouche, marque: v.pansement ? 'pansement' : v.marque ?? 'aucune', accessoire: v.bandeau ?? (v.anneau ? 'anneau' : 'aucun') };
}
/** Assemble des traits en un visage que composerTete sait dessiner ; « modele » fournit oreilles et joues. */
export function composerVisage(modele, traits) {
  const y = TRAITS.yeux.options[traits.yeux], s = TRAITS.sourcils.options[traits.sourcils], a = traits.accessoire;
  return { ...VISAGES[modele], forme: traits.forme, nez: traits.nez, bouche: traits.bouche, marque: traits.marque, pansement: false,
    yeux: y.valeur, ferme: y.ferme, cilsFermes: y.cils, sourcils: s.valeur, leve: s.leve, bandeau: BANDEAUX[a] ? a : null, anneau: a === 'anneau', surYeux: a };
}
