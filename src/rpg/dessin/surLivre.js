// Page Niveaux : où se pose chaque image du personnage sur un livre. Les mouvements sont dans scripts/sauteur.ts.
export const CADRE = [-120, -10, 760, 800];
/** Dans chaque image, le point qui touche le bord haut du livre : l'assise, ou les pieds. */
const ASSIS = [260, 466], PIEDS = [252, 636];
export const POINTS = { bord1: ASSIS, bord2: ASSIS, bord3: ASSIS, bord4: ASSIS, plieD: PIEDS, sautD: PIEDS, plieG: PIEDS, sautG: PIEDS };
const LARGEUR = 1.45; // d'une image, en largeurs de livre
/** De combien le corps descend quand il s'assoit, en largeurs de livre. */
export const DESCENTE = (PIEDS[1] - ASSIS[1]) * LARGEUR / CADRE[2];
/** Styles CSS d'une image ; --l est la largeur du livre, l'origine est le point du livre où il se pose. */
export function placerSurLivre(nom) {
  const n = (v) => `calc(var(--l) * ${+v.toFixed(4)})`, k = LARGEUR / CADRE[2], [x, y] = POINTS[nom];
  return `left:${n((CADRE[0] - x) * k)};top:${n((CADRE[1] - y) * k)};width:${n(LARGEUR)};height:${n(CADRE[3] * k)}`;
}
