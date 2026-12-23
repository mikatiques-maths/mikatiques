// Page Niveaux : où poser le personnage sur un livre, pour chaque pose dessinée dans scenes.js.
// Tout est compté en largeurs de livre : « largeur » du dessin (600 unités) ; « livre » : le point du livre où se pose le point « perso » du dessin ; « angle » autour de ce point.
// « derriere » : couches cachées par le livre. « grand » : seulement sur un écran large (à côté ou en dessous, un téléphone n'a pas la place).
const HAUT = 1.39; // hauteur d'un livre
export const POSES = {
  assis: { largeur: 0.84, livre: [0.79, 0], perso: [300, 668], derriere: ['capeDos'] },
  allonge: { largeur: 0.92, livre: [-0.12, 0], perso: [168, 160], angle: -90 },
  cache: { largeur: 0.95, livre: [0.5, 0], perso: [300, 446], derriere: '*' },
  appuye: { largeur: 0.92, livre: [1.36, HAUT], perso: [300, 850], angle: -9, grand: true },
  suspendu: { largeur: 0.64, livre: [0.74, HAUT], perso: [300, 62], grand: true },
};
export const CADRE = '0 -100 600 1000';
/** Styles CSS du dessin ; --l est la largeur du livre. */
export function placerSurLivre({ largeur, livre: [x, y], perso: [px, py], angle = 0 }) {
  const n = (v) => `calc(var(--l) * ${+v.toFixed(4)})`, k = largeur / 600;
  return `left:${n(x - px * k)};top:${n(y - (py + 100) * k)};width:${n(largeur)};height:${n(1000 * k)};transform-origin:${px / 6}% ${(py + 100) / 10}%;--angle:${angle}deg`;
}
