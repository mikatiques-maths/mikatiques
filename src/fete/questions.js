// Les questions des jeux de la fête, tirées au hasard. Aucun affichage ici : tout est vérifié par questions.test.mjs.
export const hasard = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const melanger = (t) => { const r = [...t]; for (let i = r.length - 1; i > 0; i--) { const k = hasard(0, i); [r[i], r[k]] = [r[k], r[i]]; } return r; };
export const fr = (n) => String(n).replace('.', ',').replace('-', '−');

/** Calcul mental : chaque niveau fabrique un calcul, [texte, résultat]. */
export const CALCULS = {
  1: () => {
    if (Math.random() < 0.5) { const a = hasard(2, 60), b = hasard(2, 40); return [`${a} + ${b}`, a + b]; }
    const a = hasard(10, 99), b = hasard(2, a - 1); return [`${a} − ${b}`, a - b];
  },
  2: () => {
    const a = hasard(2, 10), b = hasard(2, 10);
    if (Math.random() < 0.25) return [`${a * b} ÷ ${a}`, b];
    return [`${a} × ${b}`, a * b];
  },
  3: () => {
    const t = hasard(1, 6);
    if (t === 1) { const a = hasard(11, 25), b = hasard(3, 9); return [`${a} × ${b}`, a * b]; }
    if (t === 2) { const a = hasard(1, 99) / 10, b = hasard(1, 99) / 10; return [`${fr(a)} + ${fr(b)}`, Math.round((a + b) * 10) / 10]; }
    if (t === 3) { const a = hasard(2, 99) / 10, p = [10, 100][hasard(0, 1)]; return [`${fr(a)} × ${p}`, Math.round(a * p)]; }
    if (t === 4) { const a = hasard(2, 9), b = hasard(2, 9), c = hasard(2, 20); return [`${c} + ${a} × ${b}`, c + a * b]; }
    if (t === 5) { const a = hasard(-15, 15), b = hasard(-15, 15); return [`(${fr(a)}) + (${fr(b)})`, a + b]; }
    const a = hasard(2, 12); return [`${a}²`, a * a];
  },
};

/** Saute-multiples : un nombre, multiple de k une fois sur deux. */
export function nombreAAttraper(k) {
  const bon = Math.random() < 0.5, v = k * hasard(2, 10);
  return { v: bon ? v : v + hasard(1, k - 1), bon };
}

/** Ballons : de la plus simple à la plus difficile. */
const FRACTIONS = [[1, 2], [1, 4], [1, 3], [3, 4], [2, 3], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [3, 2], [5, 4]];
export const valeurDe = (texte) => { const [n, d = '1'] = texte.split('/'); return Number(n.replace(',', '.')) / Number(d); };
/** Une manche : la fraction visée et 8 ballons, dont 4 bons. Les mauvais viennent d'erreurs courantes (ajouter en haut et en bas, retourner, lire « 1/2 » comme « 1,2 »…). */
export function mancheDeFractions(numero, avant = '') {
  const possibles = FRACTIONS.slice(0, Math.min(FRACTIONS.length, 3 + numero * 2)).filter(([a, b]) => `${a}/${b}` !== avant), [a, b] = possibles[hasard(0, possibles.length - 1)];
  const facteurs = melanger(numero < 2 ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10]), decimal = Number.isInteger(a * 100 / b);
  const bons = facteurs.slice(0, decimal ? 3 : 4).map((k) => `${a * k}/${b * k}`);
  if (decimal) bons.push(fr(a / b));
  const pieges = [`${a + 1}/${b + 1}`, `${b}/${a}`, `${a},${b}`, ...facteurs.flatMap((k) => [`${a * k}/${b * (k + 1)}`, `${a * (k + 1)}/${b * k}`, `${a + k}/${b + k}`])];
  const mauvais = melanger([...new Set(pieges.slice(0, 3)), ...melanger(pieges.slice(3))].filter((x, i, t) => t.indexOf(x) === i && Math.abs(valeurDe(x) - a / b) > 0.03 && !/^(\d+)\/\1$/.test(x)).slice(0, 6)).slice(0, 4);
  return { cible: `${a}/${b}`, ballons: melanger([...bons.map((texte) => ({ texte, bon: true })), ...mauvais.map((texte) => ({ texte, bon: false }))]) };
}
/** Pourquoi ce ballon est bon, ou ne l'est pas. */
export function expliquer(texte, cible, bon) {
  const [n, d] = texte.split('/').map(Number), [a, b] = cible.split('/').map(Number);
  const division = (x) => { const [p, q] = x.split('/'); if (!q) return ''; const v = valeurDe(x), arrondi = Math.round(v * 100) / 100; return `${p} ÷ ${q} ${Math.abs(arrondi - v) < 1e-9 ? '=' : '≈'} ${fr(arrondi)}`; };
  if (!bon) return `${texte} ≠ ${cible}, car ${[division(texte), division(cible)].filter(Boolean).join(' et ')}`;
  return d ? `${texte} = ${cible} : on multiplie ${a} et ${b} par ${n / a}` : `${texte} = ${cible}, car ${division(cible)}`;
}

/** Memory : 100 points si on ne se trompe jamais, 4 de moins par essai en trop. */
export const pointsMemory = (essais, paires) => Math.max(10, 100 - 4 * (essais - paires));
