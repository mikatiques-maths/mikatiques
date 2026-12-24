// Calculs de couleur : passer du code d'une couleur à sa teinte, son intensité et sa clarté, et retour.
const versRvb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const versHex = (rvb) => '#' + rvb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('');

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
