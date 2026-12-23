// Repères d'un visage : les marques et les accessoires s'y accrochent, pour tomber juste sur toutes les têtes.
// Tout est symétrique autour de x = 300, et compté comme dans les dessins de visages.js et creatures.js.
import { suivant } from './base.js';
import { FORMES } from './visages.js';

/**
 * contour : bord du visage, que les marques ne dépassent pas ; coque : bord suivi par les masques, s'il est différent (barbe, boîtier d'écran) ;
 * yeux : écart au centre, hauteur, rayon ; nez : hauteur, rayon ; bouche : hauteur ; oreille : point où pend une boucle, à gauche ;
 * joues : décalage des marques vers le bas ; menton : y a-t-il la place d'y dessiner ? ; sombre : un trait noir ne s'y verrait pas ; carre : tête à angles, qui demande un chapeau plus large ; humain : la tartine a besoin d'une bouche dessinée.
 */
const DEPART = { yeux: { x: 38, y: 231, r: 17 }, nez: { y: 260, r: 19 }, bouche: 292, oreille: [211, 252], joues: 0, menton: true };
export const reperes = (r) => ({ ...DEPART, coque: r.contour, ...r });
export const reperesHumain = (v) => reperes({ contour: FORMES[v.forme], yeux: { ...DEPART.yeux, x: v.ecart ?? 38 }, oreille: v.oreilles === 'grande' ? [207, 257] : DEPART.oreille, humain: true });

const connus = new Map();
/** Un contour en liste de points (M, L, H, V, C, Z absolus). */
export function pointsDe(d) {
  if (connus.has(d)) return connus.get(d);
  const points = [];
  let x = 0, y = 0;
  for (const [, lettre, suite] of d.matchAll(/([MLHVCZ])([^MLHVCZ]*)/g)) {
    const n = (suite.match(/-?\d*\.?\d+/g) ?? []).map(Number);
    if (lettre === 'H') points.push([x = n[0], y]);
    else if (lettre === 'V') points.push([x, y = n[0]]);
    else if (lettre === 'C') for (let i = 0; i < n.length; i += 6) {
      const [a, b, c, e, f, g] = n.slice(i, i + 6), [x0, y0] = [x, y];
      for (let k = 1; k <= 12; k++) { const t = k / 12, u = 1 - t; points.push([u ** 3 * x0 + 3 * u * u * t * a + 3 * u * t * t * c + t ** 3 * f, u ** 3 * y0 + 3 * u * u * t * b + 3 * u * t * t * e + t ** 3 * g]); }
      [x, y] = [f, g];
    } else for (let i = 0; i < n.length; i += 2) points.push([x = n[i], y = n[i + 1]]);
  }
  connus.set(d, points);
  return points;
}
/** Demi-largeur d'un contour à une hauteur donnée ; 0 en dehors. */
export function demiLargeur(d, y) {
  const p = pointsDe(d);
  let large = 0;
  p.forEach(([x1, y1], i) => {
    const [x2, y2] = p[(i + 1) % p.length];
    if ((y1 - y) * (y2 - y) <= 0 && y1 !== y2) large = Math.max(large, Math.abs(300 - (x1 + (x2 - x1) * (y - y1) / (y2 - y1))));
  });
  return large;
}
/** Ne garde d'un dessin que ce qui est sur le visage. */
export const surVisage = (v, dessin) => { const n = 'v' + suivant(); return `<clipPath id="${n}"><path d="${v.contour}"/></clipPath><g clip-path="url(#${n})">${dessin}</g>`; };
/** Le tour du visage agrandi de « marge », sous la hauteur y (à droite seulement si demi) : pour les masques. De droite à gauche, en passant par le menton. */
export function sousLeVisage(v, y, marge, demi = false) {
  const p = pointsDe(v.coque).map(([a, b]) => [300 + (a - 300) * (1 + marge / 80), 215 + (b - 215) * (1 + marge / 105)]).filter(([a, b]) => b > y + 1 && (!demi || a > 300));
  const large = demiLargeur(v.coque, y) * (1 + marge / 80), droite = p.filter(([a]) => a >= 300).sort((a, b) => a[1] - b[1]), gauche = p.filter(([a]) => a < 300).sort((a, b) => b[1] - a[1]);
  return { large, trace: [[300 + large, y], ...droite, ...(demi ? [] : [...gauche, [300 - large, y]])].map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L') };
}
