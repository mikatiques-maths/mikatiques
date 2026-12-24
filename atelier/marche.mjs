// Marche et course, 8 images par cycle (deux pas), vers la droite : ce fichier ajoute leurs articulations à JOINTS. Leurs réglages (angle, couches, hauteur du sol) sont dans poses.js.
// Le tronc et la tête ne bougent pas : c'est le sol qui monte de CREUX[i] sous les pieds ; le navigateur redescend l'image d'autant (CREUX, dans poses.js).
import { JOINTS } from './poses.mjs'; import { axe } from './base.mjs';
const { sin, cos, PI, hypot, sqrt, max, min } = Math, N = 8, PAS = 10.5, APPUI = .6, rad = PI / 180, mix = (a, b, t) => a + (b - a) * min(1, max(0, t)), lisse = (t) => t * t * (3 - 2 * t);
const creux = (f) => 2.2 * (1 + cos(4 * PI * f)) / 2;
/** Une jambe à l'instant f (0 : le talon touche devant). */
function jambe(h, f, s) { f = ((f % 1) + 1) % 1; let z, y = 7 + creux(f), r;
  if (f < APPUI) { z = PAS - 2 * PAS * f / APPUI; r = f < .12 ? mix(-16, 0, f / .12) : mix(0, 30, (f - .36) / (APPUI - .36)); }
  else { const u = (f - APPUI) / (1 - APPUI); z = -PAS + 2 * PAS * lisse(u); r = mix(30, -16, u * 1.15); y += 3.4 * sin(PI * u); }
  y += r > 0 ? 9.5 * sin(r * rad) : 0;
  const p = [s * 5.6, y, z], d = p.map((v, i) => v - h[i]), l = min(hypot(...d), 46), a = 23.1, m = h.map((v, i) => v + d[i] / 2), k = sqrt(max(0, a * a - l * l / 4)), g = hypot(d[1], d[2]); // le genou plie vers l'avant
  return { p, g: [m[0] + s * .5, m[1] + k * d[2] / g, m[2] - k * d[1] / g], r }; }
function bras(e, f, s, q) { const t = 26 * cos(2 * PI * f) * rad, c = t + (20 + 10 * cos(2 * PI * f)) * rad, u = [s * 5.6, -11.6 * cos(t), 11.6 * sin(t)], v = [s * .6, -11.6 * cos(c), 11.6 * sin(c)], co = e.map((w, i) => w + u[i] * q), m = co.map((w, i) => w + v[i] * q); return { c: co, m, main: axe(co, m) }; }
export const CREUX = Array.from({ length: N }, (_, i) => +creux(i / N).toFixed(2));
for (let i = 0; i < N; i++) { const nom = `marcheD${i}`, f = i / N;
  JOINTS[nom] = { J: (J0, G) => { const q = G ? 1 : .93, D = jambe(J0.hD, f, 1), L = jambe(J0.hG, f + .5, -1), bD = bras(J0.eD, f + .5, 1, q), bG = bras(J0.eG, f, -1, q); return { gD: D.g, pD: D.p, rD: D.r, gG: L.g, pG: L.p, rG: L.r, yG: -7, yD: 7, cD: bD.c, mD: bD.m, mainD: bD.main, cG: bG.c, mG: bG.m, mainG: bG.main }; } }; }
// Course, vers la droite, pour le personnage de l'élève. Les pieds quittent le sol deux fois par cycle : CREUX_COURSE est alors négatif.
const creuxC = (f) => 3.6 * cos(4 * PI * (f - .18)), SOL = .36, VOL = [[0, -17, 11, 38], [.25, -19, 20, 62], [.5, -7, 22, 44], [.75, 8, 16, 4], [1, 9, 8, -10]]; // instant du vol, z, y, inclinaison du pied
function jambeC(h, f, s) { f = ((f % 1) + 1) % 1; let z, y, r;
  if (f < SOL) { const t = f / SOL; z = mix(9, -17, t); r = t < .2 ? mix(-10, 0, t / .2) : mix(0, 38, (t - .5) / .5); y = 7 + creuxC(f) + (r > 0 ? 9.5 * sin(r * rad) : 0); }
  else { const u = (f - SOL) / (1 - SOL), i = min(3, Math.floor(u * 4)), [a, b] = [VOL[i], VOL[i + 1]], t = lisse((u - a[0]) * 4); [z, y, r] = [1, 2, 3].map((k) => mix(a[k], b[k], t)); }
  const p = [s * 5.4, y, z], d = p.map((v, i) => v - h[i]), l = min(hypot(...d), 46), m = h.map((v, i) => v + d[i] / 2), k = sqrt(max(0, 23.1 ** 2 - l * l / 4)), g = hypot(d[1], d[2]);
  return { p, g: [m[0] + s * .5, m[1] + k * d[2] / g, m[2] - k * d[1] / g], r }; }
function brasC(e, f, s, q) { const t = (-8 + 44 * cos(2 * PI * f)) * rad, c = t + 88 * rad, u = [s * 6, -11.4 * cos(t), 11.4 * sin(t)], v = [-s * 1.6, -11.4 * cos(c), 11.4 * sin(c)], co = e.map((w, i) => w + u[i] * q), m = co.map((w, i) => w + v[i] * q); return { c: co, m, main: axe(co, m) }; }
export const CREUX_COURSE = Array.from({ length: N }, (_, i) => +creuxC(i / N).toFixed(2));
for (let i = 0; i < N; i++) { const nom = `courseD${i}`, f = i / N;
  JOINTS[nom] = { J: (J0, G) => { const q = G ? 1 : .93, D = jambeC(J0.hD, f, 1), L = jambeC(J0.hG, f + .5, -1), bD = brasC(J0.eD, f + .5, 1, q), bG = brasC(J0.eG, f, -1, q); return { gD: D.g, pD: D.p, rD: D.r, gG: L.g, pG: L.p, rG: L.r, yG: -5, yD: 5, cD: bD.c, mD: bD.m, mainD: bD.main, cG: bG.c, mG: bG.m, mainG: bG.main }; } }; }
