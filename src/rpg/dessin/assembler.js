// Assemble un personnage à partir de ses calques (public/perso) : chaque image connaît ses couleurs et sa profondeur, le navigateur les mélange point par point.
// Un calque est une colonne d'images de même taille : les couleurs de base, la part de chaque zone à colorer (peau, haut, cuir…), puis la profondeur.
// Le visage est à part : la tête, le nez et les oreilles sont des calques, mais les yeux, les sourcils et la bouche sont dessinés en direct (visage.js).
import { CALQUES } from './calques.js';
import { POSES, SANS_NEZ, VERRES, pieces, piecesPose } from './pieces.js';
import { traits } from './visage.js';

/** Le personnage est photographié sous 8 angles, en degrés. */
const ANGLES = [-30, -75, -120, -165, 150, 105, 60, 15];
export const VUES = ['3/4 avant', 'Profil', '3/4 arrière', 'Dos', '3/4 arrière', 'Profil', '3/4 avant', 'Face'];
/** c : corps entier ; p : portrait, deux fois plus fin. k : finesse ; cadre et tete : x, y, largeur, hauteur. */
export const PLANS = { c: { k: 1, cadre: [0, 0, 500, 760], tete: [120, 110, 260, 240] }, p: { k: 2, cadre: [180, 100, 640, 568], tete: [240, 220, 520, 448] } };
const PLONGEE = 24 * Math.PI / 180; // la caméra regarde un peu d'en haut
const DOSSIER = `${(import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '')}/perso/`;
const rvb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

// ---------- Images ----------
const memoire = new Map();
/** Garde les dernières images lues. Une image qui n'a pas pu être chargée sera redemandée. */
function garder(cle, lire) {
  if (!memoire.has(cle)) {
    const promesse = lire();
    promesse.catch(() => memoire.delete(cle));
    memoire.set(cle, promesse);
    if (memoire.size > 160) memoire.delete(memoire.keys().next().value);
  }
  return memoire.get(cle);
}
async function pixels(src) {
  const image = new Image();
  image.src = src;
  await image.decode();
  const x = new OffscreenCanvas(image.width, image.height).getContext('2d', { willReadFrequently: true });
  x.drawImage(image, 0, 0);
  return x.getImageData(0, 0, image.width, image.height);
}
/** Zones de couleur d'une pièce. */
export const zonesDe = (nom) => { const z = CALQUES[nom]?.split('|')[0]; return z ? z.split(' ') : []; };
/** Place d'une pièce : [x, y, largeur, hauteur], ou null si elle ne se voit pas sous cet angle. */
export function place(plan, nom, angle) {
  const p = CALQUES[nom]?.split('|')[1].split(';')[(plan === 'p' ? 8 : 0) + angle];
  return p ? [0, 2, 4, 6].map((i) => parseInt(p.slice(i, i + 2), 36) - 200) : null;
}
function calque(plan, nom, angle) {
  const p = place(plan, nom, angle), cle = `${plan}-${nom}-${angle}`;
  return p && garder(cle, async () => ({ d: (await pixels(`${DOSSIER}${cle}.webp`)).data, x: p[0], y: p[1], l: p[2], h: p[3] }));
}
/** Où se trouve chaque point du visage (x, y, z de la tête), tous les 4 pixels. Rien quand on le voit de dos. */
function carte(nom, angle) {
  if ([2, 3, 4].includes(angle)) return null;
  return garder(`carte-${nom}-${angle}`, async () => {
    const { data: d, width: l, height } = await pixels(`${DOSSIER}carte-${nom}-${angle}.webp`), n = l * height / 2, P = [0, 1, 2].map(() => new Float32Array(n));
    for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) P[c][i] = (d[i * 4 + c] * 4 + d[(i + n) * 4 + c] / 64) / 1023 * 40 + [-20, 80, -20][c];
    return { P, l };
  });
}
const dessin = (svg, px) => pixels('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${32 * px}" height="${32 * px}" viewBox="-16 -112 32 32">${svg}</svg>`));
/** Charge d'avance les images d'un angle : la rotation est alors immédiate. */
export function precharger(e, angle, plan) {
  for (const nom of [...pieces(e), `tete-${e.forme}-${e.sexe}`]) calque(plan, nom, angle)?.catch(() => {});
  carte(`${e.forme}-${e.sexe}`, angle)?.catch(() => {});
}

// ---------- La tête ----------
/** Forme, nez et oreilles, puis les traits posés dessus. Renvoie deux calques : le second (les sourcils) passe devant les mèches. */
async function tete(e, a, plan) {
  const { k, tete: [x0, y0, l, h] } = PLANS[plan], n = l * h, px = 10 * k, T = 32 * px, [bas, haut] = traits(e, e.couleurs);
  const sansNez = e.porte.some((x) => SANS_NEZ.has(x)), surNez = e.marque === 'traits' || e.porte.includes('marque-chat');
  const [nu, nez, oreilles, M, A, B] = await Promise.all([calque(plan, `tete-${e.forme}-${e.sexe}`, a), sansNez ? null : calque(plan, `nez-${e.forme}-${e.nez}-${e.sexe}`, a), calque(plan, `oreilles-${e.forme}-${e.oreilles}-${e.sexe}`, a), carte(`${e.forme}-${e.sexe}`, a), dessin(bas, px), dessin(haut, px)]);
  // F : base, part de peau et profondeur de la tête complète ; nue : profondeur sans le nez ni les oreilles
  const F = new Uint8ClampedArray(n * 12), S = new Uint8ClampedArray(n * 8), O = new Uint8ClampedArray(n * 8), nue = new Uint8Array(n);
  for (const c of [nu, nez, oreilles]) if (c) for (let y = 0, t = c.l * c.h * 4; y < c.h; y++) for (let x = 0; x < c.l; x++) {
    const p = (y * c.l + x) * 4, q = ((y + c.y - y0) * l + x + c.x - x0) * 4;
    if (!c.d[p + t * 2 + 3]) continue;
    for (let s = 0; s < 3; s++) for (let i = 0; i < 4; i++) F[q + n * 4 * s + i] = c.d[p + t * s + i];
    if (c === nu) nue[q / 4] = c.d[p + t * 2];
  }
  const peau = rvb(e.couleurs.peau).map((v) => v * 255), lu = [0, 0, 0, 0];
  /** Lit le dessin des traits au point (X, Y) du visage, en moyenne sur 4 points : g et h disent comment X et Y changent d'un pixel à l'autre. */
  const lire = (I, X, Y, gx, gy, hx, hy) => {
    let r = 0, g = 0, b = 0, al = 0;
    for (const [u, v] of [[-.3, -.1], [.1, -.3], [.3, .1], [-.1, .3]]) {
      const i = Math.floor((X + u * gx + v * hx + 16) * px), j = Math.floor((112 - Y - u * gy - v * hy) * px);
      if (i < 0 || j < 0 || i >= T || j >= T) continue;
      const q = (j * T + i) * 4, w = I[q + 3];
      r += I[q] * w; g += I[q + 1] * w; b += I[q + 2] * w; al += w;
    }
    lu[3] = al / 1020;
    if (al) { lu[0] = r / al; lu[1] = g / al; lu[2] = b / al; }
  };
  // Le nez avance par rapport à la tête nue : on suit le regard (vx, vy) pour savoir quel point du dessin tombe dessus.
  const vx = -Math.cos(PLONGEE) * Math.sin((ANGLES[a] + 6) * Math.PI / 180), vy = Math.sin(PLONGEE), e4 = 1 / 4 / k;
  for (let y = 0; y < h; y++) for (let x = 0; x < l; x++) {
    const p = y * l + x, q = p * 4;
    if (!F[q + 3]) continue;
    let c0 = peau[0], c1 = peau[1], c2 = peau[2], couvert = 0;
    if (M && nue[p]) {
      const u = (x + .5) / k / 4, v = (y + .5) / k / 4, i = u | 0, j = v | 0, f = u - i, g = v - j, m = j * M.l + i, [X, Y, Z] = M.P;
      const val = (P) => (P[m] * (1 - f) + P[m + 1] * f) * (1 - g) + (P[m + M.l] * (1 - f) + P[m + M.l + 1] * f) * g;
      if (val(Z) > 1.5) {
        const gx = (X[m + 1] - X[m]) * e4, gy = (Y[m + 1] - Y[m]) * e4, hx = (X[m + M.l] - X[m]) * e4, hy = (Y[m + M.l] - Y[m]) * e4;
        const relief = F[q + n * 8] - nue[p], avance = relief > 2 ? relief * 120 / 254 : 0, xx = val(X) + avance * vx, yy = val(Y) + avance * vy;
        if (avance && (!surNez || yy > 95.5)) lu[3] = 0; // sur le nez, seul le trait peint continue
        else lire(A.data, xx, yy, gx, gy, hx, hy);
        if (lu[3]) { c0 += (lu[0] - c0) * lu[3]; c1 += (lu[1] - c1) * lu[3]; c2 += (lu[2] - c2) * lu[3]; couvert = lu[3]; }
        lire(B.data, xx, yy, gx, gy, hx, hy);
        if (lu[3] && !avance) { O[q] = lu[0]; O[q + 1] = lu[1]; O[q + 2] = lu[2]; O[q + 3] = lu[3] * F[q + 3]; O[q + n * 4] = Math.min(255, F[q + n * 8] + 26); }
      }
    }
    const clair = F[q + n * 4] > 120 ? couvert * .45 : 0, part = (z) => (z + (255 - z) * clair) / 255; // les traits s'assombrissent moins que la peau
    S[q] = F[q] + c0 * part(F[q + n * 4]); S[q + 1] = F[q + 1] + c1 * part(F[q + n * 4 + 1]); S[q + 2] = F[q + 2] + c2 * part(F[q + n * 4 + 2]); S[q + 3] = F[q + 3];
    S[q + n * 4] = F[q + n * 8];
  }
  return [{ d: S, x: x0, y: y0, l, h, C: [] }, { d: O, x: x0, y: y0, l, h, C: [] }];
}

// ---------- Tout le personnage ----------
/**
 * Dessine un aspect et renvoie son image (ImageData).
 * angle : numéro de vue ; plan : c ou p ; cadre : partie à montrer ; pose : une clé de POSES (l'angle est alors le sien) ;
 * garde(genre) : n'en dessiner qu'une partie (« tete », « dos », « mains »…) ; seule : une seule pièce, sans le personnage.
 */
export async function assembler(e, { angle = 0, plan = 'c', cadre = PLANS[plan].cadre, pose = null, garde = () => true, seule = null } = {}) {
  const [x0, y0, l, h] = cadre, a = pose ? POSES[pose].j : angle;
  const vu = ([x, y, w, k]) => x < x0 + l && y < y0 + h && x + w > x0 && y + k > y0;
  const L = (seule ? [seule].flat().map((nom) => ({ nom })) : pose ? piecesPose(e, pose) : pieces(e).map((nom) => ({ nom, genre: nom.replace('x-repos-', '').split('-')[0] })))
    .filter((p) => (seule || garde(p.genre)) && place(plan, p.nom, a) && vu(place(plan, p.nom, a)));
  const opacite = (nom) => (nom.startsWith('x-enigme-verre') ? .4 : nom.endsWith('-verre') ? VERRES[nom.slice(5, -6)] : 1);
  const G = (await Promise.all([
    ...L.map(async ({ nom }) => ({ ...(await calque(plan, nom, a)), o: opacite(nom), C: zonesDe(nom).map((z) => rvb(e.couleurs[z] ?? '#888888')) })),
    !seule && garde('tete') && vu(PLANS[plan].tete) ? tete(e, a, plan) : [],
  ])).flat();
  const N = G.length, image = new ImageData(l, h), o = image.data, ordre = new Int32Array(N), prof = new Float32Array(N), ou = new Int32Array(N);
  for (let y = 0; y < h; y++) {
    const ligne = [], debut = [];
    let xa = l, xb = 0;
    for (let i = 0; i < N; i++) {
      const g = G[i], Y = y + y0 - g.y;
      if (Y < 0 || Y >= g.h) continue;
      ligne.push(i); debut.push((Y * g.l + x0 - g.x) * 4);
      xa = Math.min(xa, g.x - x0); xb = Math.max(xb, g.x + g.l - x0);
    }
    for (let x = Math.max(0, xa); x < Math.min(l, xb); x++) {
      let n = 0; // les calques présents en ce point, du plus proche au plus lointain
      for (let j = 0; j < ligne.length; j++) {
        const i = ligne[j], g = G[i], X = x + x0 - g.x;
        if (X < 0 || X >= g.l) continue;
        const q = debut[j] + x * 4;
        if (!g.d[q + 3]) continue;
        const z = g.d[q + g.l * g.h * 4 * (g.C.length + 1)];
        let k = n++;
        while (k > 0 && prof[k - 1] < z) { prof[k] = prof[k - 1]; ordre[k] = ordre[k - 1]; ou[k] = ou[k - 1]; k--; }
        prof[k] = z; ordre[k] = i; ou[k] = q;
      }
      let r = 0, v = 0, b = 0, reste = 1;
      for (let k = 0; k < n && reste > .004; k++) {
        const { d, C, l: gl, h: gh, o: opaque = 1 } = G[ordre[k]], q = ou[k], s = gl * gh * 4, al = d[q + 3] / 255 * reste * opaque;
        let R = d[q], V = d[q + 1], B = d[q + 2];
        for (let z = 0; z < C.length; z++) { const w = q + s * (z + 1), c = C[z]; R += d[w] * c[0]; V += d[w + 1] * c[1]; B += d[w + 2] * c[2]; }
        r += R * al; v += V * al; b += B * al; reste -= al;
      }
      const p = (y * l + x) * 4, A = 1 - reste;
      if (A > .004) { o[p] = r / A; o[p + 1] = v / A; o[p + 2] = b / A; o[p + 3] = A * 255; }
    }
  }
  return image;
}
/** Cadre du portrait rond, vu de face : assez large pour que cheveux et coiffe tiennent dans le cercle. */
export async function cadreBuste(e) {
  const angle = 7, X = 250, BAS = 334, L = PLANS.c.cadre[2]; // centre et bas du cercle, en pixels du plan c
  const { data } = await assembler(e, { angle, seule: pieces(e).filter((n) => /^(cheveux|sous|cache|coiffe)-/.test(n)) });
  let c = 230;
  for (let p = 3; p < data.length; p += 4) {
    const i = (p - 3) / 4, x = i % L - X, h = BAS - Math.floor(i / L);
    if (data[p] && h > 125) c = Math.max(c, Math.ceil((x * x + h * h) / h) + 8); // plus petit cercle posé en (X, BAS) qui contient ce point ; le bas des mèches peut dépasser
  }
  const [x, y] = [X - c / 2, BAS - c], [px, py, pl] = PLANS.p.cadre;
  const fin = 2 * x >= px && 2 * y >= py && 2 * (x + c) <= px + pl; // le plan p, plus fin, ne montre pas tout
  return fin ? { angle, plan: 'p', cadre: [2 * x, 2 * y, 2 * c, 2 * c] } : { angle, plan: 'c', cadre: [Math.floor(x), y, c, c] };
}
/** Partie d'une image qui n'est pas vide : [x, y, largeur, hauteur]. */
function contenu({ data, width: l, height: h }) {
  let x0 = l, y0 = h, x1 = 0, y1 = 0;
  for (let y = 0, p = 3; y < h; y++) for (let x = 0; x < l; x++, p += 4) if (data[p]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = y; }
  return x0 > x1 ? [0, 0, l, h] : [x0, y0, x1 - x0 + 1, y1 - y0 + 1];
}
/** Dessine un aspect, sans vide autour, dans un <canvas>. */
export async function peindreRogne(toile, e, options) {
  const image = await assembler(e, options), [x, y, l, h] = contenu(image);
  toile.width = l; toile.height = h;
  toile.getContext('2d').putImageData(image, -x, -y);
}
/** Dessine un aspect dans un <canvas>, à sa taille ou réduit à celle d'une vignette (largeur). */
export async function peindre(toile, e, options, largeur) {
  const image = await assembler(e, options);
  if (!largeur) { toile.width = image.width; toile.height = image.height; toile.getContext('2d').putImageData(image, 0, 0); return; }
  const grand = new OffscreenCanvas(image.width, image.height), x = toile.getContext('2d');
  grand.getContext('2d').putImageData(image, 0, 0);
  toile.width = largeur; toile.height = Math.round(largeur * image.height / image.width);
  x.imageSmoothingQuality = 'high';
  x.drawImage(grand, 0, 0, toile.width, toile.height);
}
