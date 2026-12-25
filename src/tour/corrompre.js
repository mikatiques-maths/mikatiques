// La corruption : les monstres du site repeints dans des couleurs qu'ils n'ont nulle part ailleurs, avec des veines qui brillent.
import { NOMS, image3d } from '../duel/anime';
import { CADRES } from '../duel/cadres.js';
/** rampe : de l'ombre à la lumière ; veine : ce qui brille (veines, yeux) ; reste : part de la couleur d'origine gardée. */
export const CORRUPTIONS = {
  venin: { nom: 'Venin', rampe: ['#060a10', '#13282f', '#2c5458', '#5b9184', '#d3efb8'], veine: '#c8ff2a', reste: .1 },
  rose: { nom: 'Rose', rampe: ['#12060f', '#3d1433', '#742655', '#b54a7c', '#ffd9e6'], veine: '#ff4f9e', reste: .05 },
  noir: { nom: 'Noir', rampe: ['#050409', '#120e1c', '#241d37', '#483c66', '#c3b2ea'], veine: '#a964ff', reste: .05, ciel: '#4b3f70' },
  spectre: { nom: 'Spectre', rampe: ['#151325', '#5a5878', '#a3a3bd', '#dcdcea', '#ffffff'], veine: '#17e0d0', reste: .06 },
};
/** Une corruption par classe. */
export const DE_CLASSE = { '6e': 'venin', '5e': 'rose', '4e': 'noir', '3e': 'spectre', '2de': 'venin', '1re': 'rose', tle: 'noir' };
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const tables = {};
function table(cle) {
  return tables[cle] ??= (() => { const { rampe } = CORRUPTIONS[cle], r = rampe.map(rgb), p = [0, .16, .42, .72, 1], t = new Uint8Array(768); for (let i = 0; i < 256; i++) { const x = i / 255; let k = 0; while (k < 3 && x > p[k + 1]) k++; const f = (x - p[k]) / (p[k + 1] - p[k]); for (let j = 0; j < 3; j++) t[i * 3 + j] = r[k][j] + (r[k + 1][j] - r[k][j]) * f; } return t; })();
}
// Un bruit doux, pour dessiner les veines
const alea = (x, y, g) => { let n = (x * 374761393 + y * 668265263 + g * 1274126177) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
const bruit = (x, y, g) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), w = b * b * (3 - 2 * b); return (alea(i, j, g) * (1 - u) + alea(i + 1, j, g) * u) * (1 - w) + (alea(i, j + 1, g) * (1 - u) + alea(i + 1, j + 1, g) * u) * w; };
const cartes = new Map();
/** La carte des veines d'un monstre, en pixels de son cadre (1 = au cœur d'une veine). */
function veines(m, L, H) {
  const cle = `${m}${L}`; if (cartes.has(cle)) return cartes.get(cle);
  const g = [...m].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7), t = new Uint8Array(L * H), e = 5.6 / L;
  for (let y = 0; y < H; y++) for (let x = 0; x < L; x++) {
    const X = x * e, Y = y * e, dx = bruit(X * 1.6, Y * 1.6, g) * 1.3, dy = bruit(X * 1.6 + 9, Y * 1.6, g) * 1.3;
    const r = Math.abs(bruit(X * 1.5 + dx, Y * 1.5 + dy, g + 1) - .5) * 2, r2 = Math.abs(bruit(X * 3.4 + dy, Y * 3.4 + dx, g + 2) - .5) * 2, zone = Math.min(1, Math.max(0, (bruit(X * .8 + 4, Y * .8, g + 3) - .4) * 5));
    t[y * L + x] = 255 * zone * Math.max(Math.max(0, 1 - r / .15), .8 * Math.max(0, 1 - r2 / .1) * (r < .5 ? 1 : 0));
  }
  cartes.set(cle, t); return t;
}
/** Repeint un morceau d'image. (x0, y0) : sa place dans le cadre du monstre, large de L et haut de H. */
export function corrompre(c, x, y, l, h, m, x0, y0, L, H, cle, pouls = 1) {
  const im = c.getImageData(x, y, l, h), d = im.data, T = table(cle), { veine, reste } = CORRUPTIONS[cle], [vr, vg, vb] = rgb(veine), W = veines(m, L, H), clair = cle === 'spectre';
  for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < l; k++, i += 4) {
    if (d[i + 3] < 4) continue;
    const r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), lu = (r * .34 + g * .5 + b * .16) | 0, s = mx ? (mx - mn) / mx : 0, q = lu * 3;
    let R = T[q] + (r - T[q]) * reste, G = T[q + 1] + (g - T[q + 1]) * reste, B = T[q + 2] + (b - T[q + 2]) * reste;
    // les jaunes vifs (yeux, flammes) deviennent la couleur de la corruption
    const jaune = s > .5 && r > 200 && g > 130 && b < 150 ? Math.min(1, (s - .5) * 4) * .85 : 0, X = x0 + k, Y = y0 + j;
    const ve = X >= 0 && Y >= 0 && X < L && Y < H && lu > 26 ? W[Y * L + X] / 255 * pouls : 0, f = Math.max(jaune, Math.min(1, ve * 1.7)), coeur = ve > .72 ? (ve - .72) * 2.4 : 0;
    if (clair && ve > .02 && ve < .5) { R *= .45; G *= .45; B *= .5; }
    R += (vr - R) * f; G += (vg - G) * f; B += (vb - B) * f;
    d[i] = R + (255 - R) * coeur; d[i + 1] = G + (255 - G) * coeur; d[i + 2] = B + (255 - B) * coeur;
  }
  c.putImageData(im, x, y);
}
/** La planche « repos » d'un monstre, réduite et corrompue : { p, x, y, w, h, L, H, pied }. */
const petites = new Map(), GARDEES = 8;
export function petite(id, chef, cle) {
  const m = NOMS[id] ?? id, nom = m + cle;
  if (petites.has(nom)) { const deja = petites.get(nom); petites.delete(nom); petites.set(nom, deja); return deja; } // la plus récente en dernier
  petites.set(nom, (async () => {
    const img = new Image(); img.src = image3d(m, 'vie0'); await img.decode();
    const f = chef ? .5 : .44, [x, y, w, h] = CADRES[m].vie0.map((v) => Math.round(v * f)), p = document.createElement('canvas'), c = p.getContext('2d', { willReadFrequently: true }), L = Math.round((chef ? 880 : 680) * f), H = Math.round((chef ? 840 : 680) * f);
    p.width = w * 6; p.height = h * 4; c.imageSmoothingQuality = 'high'; c.drawImage(img, 0, 0, p.width, p.height);
    const px = c.getImageData(0, 0, w, h).data; let pied = h - 1; for (; pied > 0; pied--) { let n = 0; for (let i = 0; i < w; i++) n += px[(pied * w + i) * 4 + 3] > 200; if (n > w * .12) break; }
    for (let k = 0; k < 24; k++) { corrompre(c, (k % 6) * w, Math.floor(k / 6) * h, w, h, m, x, y, L, H, cle, .8 + .2 * Math.sin(k / 24 * 6.283)); if (k % 6 === 5) await new Promise((r) => setTimeout(r)); }
    return { p, x, y, w, h, L, H, pied: y + pied, f };
  })().catch(() => { petites.delete(nom); return null; }));
  if (petites.size > GARDEES) { const [vieille, pr] = petites.entries().next().value; petites.delete(vieille); pr.then((s) => s?.tex?.dispose()); } // les plus anciennes laissent leur place en mémoire
  return petites.get(nom);
}
