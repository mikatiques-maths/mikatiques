// Calculs de couleur : à partir d'UNE couleur choisie, on fabrique la version claire, l'ombre et le contour.
const versRvb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const versHex = (rvb) => '#' + rvb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('');
export const melanger = (a, b, t) => { const x = versRvb(a), y = versRvb(b); return versHex(x.map((v, i) => v + (y[i] - v) * t)); };
/** Luminosité perçue, de 0 (noir) à 1 (blanc). */
export const clarte = (hex) => { const [r, v, b] = versRvb(hex); return (0.299 * r + 0.587 * v + 0.114 * b) / 255; };

export function hslVersHex(h, s, l) {
  s /= 100; l /= 100;
  const f = (n) => { const k = (n + h / 30) % 12; return 255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))); };
  return versHex([f(0), f(8), f(4)]);
}
export function hexVersHsl(hex) {
  const [r, v, b] = versRvb(hex).map((x) => x / 255), max = Math.max(r, v, b), d = max - Math.min(r, v, b), l = max - d / 2;
  const h = !d ? 0 : max === r ? ((v - b) / d + 6) % 6 : max === v ? (b - r) / d + 2 : (r - v) / d + 4;
  return [h * 60, d ? (100 * d) / (1 - Math.abs(2 * l - 1)) : 0, l * 100];
}
/** Lit « 186279 », « #186279 » ou « #abc » ; renvoie null si ce n'est pas une couleur. */
export function lireHex(texte) {
  let t = texte.trim().replace(/^#/, '').toLowerCase();
  if (/^[0-9a-f]{3}$/.test(t)) t = t.replace(/./g, '$&$&');
  return /^[0-9a-f]{6}$/.test(t) ? '#' + t : null;
}

/** [clair, base, ombre, contour]. Une couleur claire reçoit des ombres plus douces. */
export function nuances(hex) {
  // Les ombres gardent la teinte (un peu plus chaude) au lieu de virer au gris
  const [h, s, l] = hexVersHsl(hex), vif = s * (1 - 0.7 * Math.max(0, l / 100 - 0.5)), teinte = (h + 356) % 360;
  return [melanger(hex, '#fff8ea', 0.2 + 0.2 * clarte(hex)), hex, hslVersHex(teinte, vif, l * (0.6 + 0.2 * (l / 100))), hslVersHex(teinte, vif * 0.7, l * 0.42)];
}

/** Ce que chaque zone colore dans le dessin (variables CSS). */
export const PEINTURE = {
  base: (h) => { const [a, b, c, d] = nuances(h); return { p1: a, p2: b, p3: c, p4: d }; },
  peau: (h) => { const [a, b, c, d] = nuances(h); return { p1: a, p2: b, p3: c, p4: d, p5: melanger(a, b, 0.3) }; },
  clair: (h) => ({ p5: h }),
  oreille: (h) => ({ p6: h, p8: nuances(h)[2] }),
  bouts: (h) => ({ p7: h }),
  rayures: (h) => ({ r1: h }),
  cornes: (h) => { const [a, b, c] = nuances(h); return { c1: a, c2: b, c3: c }; },
  yeux: (hex) => { const [h, s, l] = hexVersHsl(hex); return { y1: hslVersHex(h, Math.min(100, s * 1.25), Math.min(88, l + 22)), y2: hslVersHex((h + 350) % 360, s, l * 0.62) }; },
  cheveux: (h) => { const [a, b, c, d] = nuances(h); return { h1: a, h2: b, h3: melanger(c, d, 0.6) }; },
  haut: (h) => { const [a, b, c, d] = nuances(h); return { t1: a, t2: b, t3: c, t4: d }; },
  bas: (h) => { const [a, b, c, d] = nuances(h); return { s1: a, s2: b, s3: c, s4: d }; },
  chaussures: (h) => { const [a, b, c, d] = nuances(h); return { b1: a, b2: b, b3: c, b4: d }; },
};
