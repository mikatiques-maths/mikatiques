// Poses de combat (page Défis), tourné vers la droite : en garde et en train de frapper, aux poings (poings, coup) ou avec l'arme (garde, frappe). Réglages du navigateur : poses.js.
import { JOINTS } from './poses.mjs'; import { axe } from './base.mjs'; const { hypot, sqrt, max, min } = Math;
/** Une jambe : la hanche et le pied sont connus, le genou plie vers l'avant. r : talon levé. */
const jambe = (h, p, s) => { const d = p.map((v, i) => v - h[i]), l = min(hypot(...d), 46), m = h.map((v, i) => v + d[i] / 2), k = sqrt(max(0, 23.1 ** 2 - l * l / 4)), g = hypot(d[1], d[2]); return [m[0] - s * .4, m[1] + k * d[2] / g, m[2] - k * d[1] / g]; };
const pose = ({ g, d, pG, pD, rG = 0, rD = 0, yG = -14, yD = 14, ...plus }) => ({ jupe: 4, ...plus, J: (J0, G) => { const q = G ? 1 : .93, R = { pG, pD, rG, rD, yG, yD, gG: jambe(J0.hG, pG, -1), gD: jambe(J0.hD, pD, 1) }; for (const [k, [u, v, o]] of [['G', g], ['D', d]]) { const c = J0['e' + k].map((w, i) => w + u[i] * q), m = c.map((w, i) => w + v[i] * q); Object.assign(R, { ['c' + k]: c, ['m' + k]: m, ['main' + k]: axe(c, m, o) }); } return R; } });
Object.assign(JOINTS, {
  poings: pose({ g: [[-5.4, -8.8, 4.6], [3, 9.6, 6.6]], d: [[3, -5.6, 9.6], [-3.4, 5.6, 9.8]], pG: [-9.4, 17, -17], rG: 20, pD: [6.8, 14, 16] }),
  coup: pose({ g: [[1.4, -1, 11.5], [2.6, 1.4, 11.2]], d: [[5, -9, 1.6], [-3, 9.4, 6]], pG: [-9, 19, -23], rG: 34, pD: [6.8, 15, 19] }),
  garde: pose({ g: [[-5.4, -6.6, 7.8], [-.6, 2.6, 11.2]], d: [[4.8, -8, 5.4], [-2.4, 6, 9.6]], pG: [-6.6, 14, 16], pD: [7.8, 17, -17], rD: 20, prise: { rx: 40, ry: 0, rz: 4, tour: -50, y: 40 } }),
  frappe: pose({ g: [[-.6, -1.6, 11.5], [1, -2, 11.3]], d: [[5.4, -10, -1.4], [-3, 6.4, 8.8]], pG: [-6.4, 15, 19], pD: [7.8, 19, -23], rD: 34, prise: { rx: 80, ry: 4, rz: 0, tour: -50, y: 40 } }),
});
