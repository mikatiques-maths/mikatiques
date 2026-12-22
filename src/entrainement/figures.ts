// Figures des exercices générés : de petits dessins SVG fabriqués avec les nombres de l'énoncé.
// Une figure n'affiche jamais la réponse : la grandeur cherchée est notée « ? » (vérifié par les tests).
// Les couleurs viennent de global.css (« .figure-exo »), pour suivre le mode clair et le tableau noir.
type P = [number, number];

const n = (x: number) => +x.toFixed(1);
/** Point à la distance r de o, dans la direction a (en degrés, sens inverse des aiguilles d'une montre). */
const pol = ([x, y]: P, r: number, a: number): P => [x + r * Math.cos((a * Math.PI) / 180), y - r * Math.sin((a * Math.PI) / 180)];
const milieu = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const direction = (a: P, b: P) => (Math.atan2(a[1] - b[1], b[0] - a[0]) * 180) / Math.PI;
const distance = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);

const ligne = (a: P, b: P, c = 'trait') => `<path class="${c}" d="M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}"/>`;
const forme = (pts: P[], c = 'fond') => `<path class="${c}" d="M${pts.map((p) => `${n(p[0])} ${n(p[1])}`).join('L')}Z"/>`;
const cercle = (o: P, r: number, c = 'fond') => `<circle class="${c}" cx="${n(o[0])}" cy="${n(o[1])}" r="${n(r)}"/>`;
const mot = ([x, y]: P, t: string) => `<text class="${t.includes('?') ? 'cherche' : ''}" x="${n(x)}" y="${n(y)}">${t}</text>`;
const point = (p: P) => `<circle class="point" cx="${n(p[0])}" cy="${n(p[1])}" r="3.2"/>`;
/** Arc de centre o, de la direction a à la direction b (a < b). */
const arc = (o: P, r: number, a: number, b: number, c = 'arc') => { const [d, f] = [pol(o, r, a), pol(o, r, b)]; return `<path class="${c}" d="M${n(d[0])} ${n(d[1])}A${n(r)} ${n(r)} 0 ${b - a > 180 ? 1 : 0} 0 ${n(f[0])} ${n(f[1])}"/>`; };
const secteur = (o: P, r: number, a: number, b: number, c = 'fond') => { const [d, f] = [pol(o, r, a), pol(o, r, b)]; return `<path class="${c}" d="M${n(o[0])} ${n(o[1])}L${n(d[0])} ${n(d[1])}A${n(r)} ${n(r)} 0 ${b - a > 180 ? 1 : 0} 0 ${n(f[0])} ${n(f[1])}Z"/>`; };
/** Angle marqué d'un arc, avec sa mesure. Un petit angle a un arc plus grand, pour que la mesure tienne. */
const mesure = (o: P, a: number, b: number, t: string, r = b - a < 35 ? 52 : 32) => arc(o, r, a, b) + (t && mot(pol(o, r + (b - a < 35 ? 22 : 20), (a + b) / 2), t));
const angleDroit = (o: P, a: number, k = 13) => { const [p, q, s] = [pol(o, k, a), pol(o, k * Math.SQRT2, a + 45), pol(o, k, a + 90)]; return `<path class="arc" d="M${p.map(n).join(' ')}L${q.map(n).join(' ')}L${s.map(n).join(' ')}"/>`; };
/** Petits traits qui codent des longueurs égales. */
const codage = (a: P, b: P, nb = 1) => { const m = milieu(a, b), d = direction(a, b); return Array.from({ length: nb }, (_, i) => { const c = pol(m, (i - (nb - 1) / 2) * 5, d); return ligne(pol(c, 6, d + 70), pol(c, 6, d + 250), 'code'); }).join(''); };
/** Longueur écrite à côté d'un segment, du côté opposé au point « centre ». */
const longueur = (a: P, b: P, t: string, centre: P, e = 17) => { const m = milieu(a, b), d = direction(a, b) + 90, p = pol(m, e, d), q = pol(m, e, d + 180); return mot(distance(p, centre) > distance(q, centre) ? p : q, t); };
/** Cote : double flèche parallèle à [ab], au-dessous (ou au-dessus) de la figure. */
const cote = (x1: number, x2: number, y: number, t: string, dessus = false) => `<path class="cote" d="M${n(x1)} ${n(y)}H${n(x2)}M${n(x1)} ${n(y - 5)}V${n(y + 5)}M${n(x2)} ${n(y - 5)}V${n(y + 5)}"/>` + mot([(x1 + x2) / 2, y + (dessus ? -13 : 14)], t);

/** Assemble la figure : le cadre est calculé pour contenir tous les points donnés. */
function cadre(contenu: string, pts: P[], marge = 30) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x = Math.min(...xs) - marge, y = Math.min(...ys) - marge, w = Math.max(...xs) + marge - x, h = Math.max(...ys) + marge - y;
  return `<svg viewBox="${n(x)} ${n(y)} ${n(w)} ${n(h)}" width="${n(w)}" height="${n(h)}" role="img" aria-label="Figure de l'exercice, décrite dans l'énoncé">${contenu}</svg>`;
}

// ---------- Angles ----------
/** Demi-droites de même origine. rayons : [direction, nom] ; marques : [de, à, texte, rayon de l'arc]. */
export function angles(rayons: [number, string][], marques: [number, number, string, number?][], sommet = 'O') {
  const o: P = [0, 0], L = 125;
  return cadre(rayons.map(([a, nom]) => ligne(o, pol(o, L, a)) + (nom && mot(pol(o, L + 14, a), nom))).join('') + marques.map(([a, b, t, k]) => mesure(o, a, b, t, k)).join('') + (sommet && mot([-4, 17], sommet)),
    [o, ...rayons.map(([a]) => pol(o, L, a)), ...marques.map(([a, b, , k]) => pol(o, (k ?? 45) + 15, (a + b) / 2))]);
}
/** Deux droites sécantes ; a : un des angles. */
export const secantes = (a: number, t1: string, t2: string, opposes: boolean) => { const o: P = [0, 0], L = 110;
  return cadre(ligne(pol(o, L, 0), pol(o, L, 180)) + ligne(pol(o, L, a), pol(o, L, a + 180)) + mesure(o, 0, a, t1) + (opposes ? mesure(o, 180, 180 + a, t2) : mesure(o, a, 180, t2)), [pol(o, L, 0), pol(o, L, 180), pol(o, L, a), pol(o, L, a + 180)]); };
/** Angle ABC sans mesure. */
export const angleNomme = (A: string, B: string, C: string) => { const o: P = [0, 0], a = pol(o, 95, 58), c = pol(o, 95, 0);
  return cadre(ligne(o, pol(o, 130, 58)) + ligne(o, pol(o, 130, 0)) + arc(o, 30, 0, 58) + point(a) + point(c) + mot(pol(a, 16, 148), A) + mot([-14, 8], B) + mot(pol(c, 17, -90), C), [o, pol(o, 130, 58), pol(o, 130, 0)]); };
/** Part d'un tour complet. */
export const tour = (a: number) => { const o: P = [0, 0]; return cadre(cercle(o, 70, 'vide') + secteur(o, 70, 90 - a, 90) + ligne(o, pol(o, 70, 90)) + arc(o, 24, 90 - a, 90), [[-70, -70], [70, 70]], 12); };
/** Disque partagé en parts égales. */
export const parts = (k: number) => { const o: P = [0, 0]; return cadre(cercle(o, 80, 'vide') + secteur(o, 80, 0, 360 / k) + Array.from({ length: k }, (_, i) => ligne(o, pol(o, 80, (i * 360) / k))).join('') + mot(pol(o, 56, 180 / k), '?'), [[-80, -80], [80, 80]], 12); };
/** Horloge ; balayage : angle parcouru par la grande aiguille depuis le 12. */
export function horloge(heure: number, minute: number, balayage = 0) {
  const o: P = [0, 0], g = 90 - minute * 6, p = 90 - (heure % 12) * 30 - minute / 2;
  return cadre(cercle(o, 82, 'vide') + (balayage ? secteur(o, 49, 90 - balayage, 90) : '') + Array.from({ length: 12 }, (_, i) => ligne(pol(o, 82, i * 30), pol(o, 75, i * 30))).join('') + [12, 3, 6, 9].map((x) => mot(pol(o, 63, 90 - x * 30), String(x))).join('')
    + (balayage ? ligne(o, pol(o, 49, 90), 'cote') : ligne(o, pol(o, 32, p), 'epais')) + ligne(o, pol(o, 49, g)) + point(o), [[-82, -82], [82, 82]], 8);
}
/** Éventail de k plis d'angle a ; t : texte d'un pli, total : texte de l'ensemble. */
export const eventail = (k: number, a: number, t: string, total: string) => { const o: P = [0, 0], d = 90 - (k * a) / 2, L = 125;
  return cadre(secteur(o, L, d, d + k * a) + Array.from({ length: k + 1 }, (_, i) => ligne(o, pol(o, L, d + i * a))).join('') + mot(pol(o, L - 22, d + a / 2), t) + arc(o, L + 12, d, d + k * a, 'cote') + mot(pol(o, L + 28, 90), total), [[0, 8], ...Array.from({ length: k + 1 }, (_, i) => pol(o, L + 14, d + i * a)), [0, -L - 24]], 14); };

// ---------- Triangles et polygones ----------
/** Triangle d'après ses angles [A en haut, B à gauche, C à droite], et ce qu'on écrit dessus. */
export function triangle([A, B, C]: [number, number, number], { noms = ['', '', ''], angles: ta = ['', '', ''], cotes = ['', '', ''], egaux = false, droit = -1 }: { noms?: string[]; angles?: string[]; cotes?: string[]; egaux?: boolean; droit?: number } = {}) {
  const s = (x: number) => Math.sin((x * Math.PI) / 180), L = 200 / Math.max(1, (s(B) * s(C)) / s(A)); // base, pour que rien ne dépasse 200
  const b: P = [0, 0], c: P = [L, 0], a = pol(b, (L * s(C)) / s(A), B), g: P = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3], S = [a, b, c];
  const dir: [number, number][] = [[180 + B, 360 - C], [0, B], [180 - C, 180]];
  return cadre(forme(S) + S.map((p, i) => (i === droit ? angleDroit(p, dir[i][0]) : ta[i] && mesure(p, dir[i][0], dir[i][1], ta[i], [A, B, C][i] < 35 ? 48 : 26)) + (noms[i] && mot(pol(g, distance(g, p) + 15, direction(g, p)), noms[i]))).join('')
    + (cotes[0] && longueur(b, c, cotes[0], g)) + (cotes[1] && longueur(a, c, cotes[1], g, 24)) + (cotes[2] && longueur(a, b, cotes[2], g, 24)) + (egaux ? codage(a, b) + codage(a, c) : ''), S);
}
/** Triangle isocèle ABC avec la bissectrice [BD). x : la moitié de l'angle en B. */
export function bissectrice(x: number) {
  const B: P = [0, 0], C: P = [190, 0], h = (d: number) => Math.tan((d * Math.PI) / 180), A: P = [95, -95 * h(2 * x)], pente = A[1] / (A[0] - C[0]), X = (C[0] * pente) / (pente + h(x)), D: P = [X, -X * h(x)];
  return cadre(forme([A, B, C]) + ligne(B, D, 'cote') + mesure(B, 0, x, '', 40) + mesure(B, x, 2 * x, '', 45) + codage(A, B) + codage(A, C) + mesure(D, direction(D, B) + 360, direction(D, C) + 360, '?', 20) + mot([A[0], A[1] - 13], 'A') + mot([-13, 6], 'B') + mot([203, 6], 'C') + mot([D[0] + 14, D[1] - 6], 'D'), [A, B, C]);
}
/** Quadrilatère quelconque (pas à l'échelle) et ses quatre angles. */
export const quadrilatere = (t: string[]) => { const S: P[] = [[0, 0], [190, 10], [160, -115], [35, -100]], d: [number, number][] = S.map((p, i) => { const u = direction(p, S[(i + 1) % 4]), v = direction(p, S[(i + 3) % 4]); return [u, v < u ? v + 360 : v]; });
  return cadre(forme(S) + ligne(S[0], S[2], 'cote') + S.map((p, i) => mesure(p, d[i][0], d[i][1], '', 20) + mot(pol(p, 19, (d[i][0] + d[i][1]) / 2 + 180), t[i])).join(''), S); };
export const polygone = (k: number, diagonales: boolean) => { const o: P = [0, 0], S = Array.from({ length: k }, (_, i) => pol(o, 88, 90 + (i * 360) / k));
  return cadre(forme(S) + (diagonales ? S.slice(2, -1).map((p) => ligne(S[0], p, 'cote')).join('') : ''), S, 12); };

// ---------- Droites graduées et segments ----------
/** Points alignés. pts : [position, nom] ; cotes : [de, à, texte, étage] (étage 0 : dessous, 1 : dessus). codes : segments égaux. */
export function alignes(pts: [number, string][], cotes: [number, number, string, number?][] = [], { droite = false, codes = [] as [number, number, number?][] } = {}) {
  const xs = pts.map((p) => p[0]).sort((a, b) => a - b), k = 260 / (xs[xs.length - 1] - xs[0]), place = new Map([[xs[0], 0]]), bord = droite ? 28 : 0;
  xs.slice(1).forEach((x, i) => place.set(x, place.get(xs[i])! + Math.max(46, (x - xs[i]) * k))); // au moins 46 entre deux points, pour que les textes tiennent
  const X = (x: number) => place.get(x)!, fin = X(xs[xs.length - 1]);
  return cadre(ligne([-bord, 0], [fin + bord, 0]) + pts.map(([x, nom]) => `<path class="trait" d="M${n(X(x))} -6V6"/>` + mot([X(x), -17], nom)).join('')
    + codes.map(([a, b, c]) => codage([X(a), 0], [X(b), 0], c)).join('') + cotes.map(([a, b, t, e]) => cote(X(a), X(b), e ? -38 : 24, t, !!e)).join(''),
    [[-bord, -14], [fin + bord, 14], ...(cotes.length ? [[0, 34] as P] : []), ...(cotes.some((c) => c[3]) ? [[0, -46] as P] : [])], 14);
}
/** Morceau de droite graduée de « de » à « a », partagé en k parties ; flèche sur la graduation j. */
export const graduation = (de: string, a: string, k: number, j: number) => cadre(`<path class="trait" d="M-22 0H282M274 -5L283 0L274 5"/>` + Array.from({ length: k + 1 }, (_, i) => `<path class="trait" d="M${n((i * 260) / k)} ${i % k ? -7 : -12}V${i % k ? 7 : 12}"/>`).join('') + mot([0, 26], de) + mot([260, 26], a) + `<path class="cle" d="M${n((j * 260) / k)} -34V-13M${n((j * 260) / k - 5)} -20L${n((j * 260) / k)} -12L${n((j * 260) / k + 5)} -20"/>` + mot([(j * 260) / k, -44], '?'), [[-22, -46], [283, 30]], 10);
/** Deux abscisses sur un axe, avec zéro. */
export function axe(a: number, b: number, ta: string, tb: string) {
  const serres = Math.abs(a - b) < 0.17 * (Math.max(a, b, 0) - Math.min(a, b, 0)), z = serres ? a : 0, min = Math.min(a, b, z), max = Math.max(a, b, z), X = (x: number) => ((x - min) / (max - min)) * 260, pt = (x: number, nom: string, t: string) => `<path class="trait" d="M${n(X(x))} -7V7"/>` + mot([X(x), -18], nom) + mot([X(x), 21], t);
  return cadre(`<path class="trait" d="M-22 0H282M274 -5L283 0L274 5"/>` + (!serres && Math.min(Math.abs(X(a) - X(0)), Math.abs(X(b) - X(0))) > 26 ? pt(0, '', '0') : '') + pt(a, 'A', ta) + pt(b, 'B', tb) + cote(X(Math.min(a, b)), X(Math.max(a, b)), -40, '?', true), [[-22, -50], [283, 26]], 12);
}

// ---------- Cercles ----------
/** Cercle avec un rayon ou un diamètre dont on écrit la longueur. */
export const disque = (t: string, quoi: 'rayon' | 'diametre') => { const o: P = [0, 0]; return cadre(cercle(o, 78) + ligne(quoi === 'rayon' ? o : pol(o, 78, 180), pol(o, 78, 0)) + point(o) + mot([quoi === 'rayon' ? 39 : 0, -14], t), [[-78, -78], [78, 78]], 12); };
export const demiDisque = (t: string, quoi: 'rayon' | 'diametre') => { const o: P = [0, 0]; return cadre(secteur(o, 100, 0, 180) + point(o) + (quoi === 'rayon' ? mot([50, 15], t) : cote(-100, 100, 16, t)), [[-100, -100], [100, quoi === 'rayon' ? 10 : 30]], 14); };
export const quartDisque = (t: string) => cadre(secteur([0, 0], 125, 0, 90) + angleDroit([0, 0], 0) + mot([62, 16], t), [[0, -125], [125, 10]], 16);
/** Triangle OAB dont A et B sont sur un cercle. ouverture : angle AOB. */
export function rayons(ouverture: number, A: string, B: string, tr: string, tc: string) {
  const o: P = [0, 0], a = pol(o, 85, 270 - ouverture / 2), b = pol(o, 85, 270 + ouverture / 2);
  return cadre(cercle(o, 85, 'vide') + forme([o, a, b]) + point(o) + mot([0, -13], 'O') + mot(pol(o, 100, 270 - ouverture / 2), A) + mot(pol(o, 100, 270 + ouverture / 2), B) + (tr && longueur(o, a, tr, b, 22)) + (tc && mot([0, a[1] - 12], tc)) + codage(o, a) + codage(o, b), [[-85, -85], [85, 85]], 22);
}
/** Deux disques tangents, l'un à côté de l'autre ou l'un dans l'autre. */
export function tangents(a: number, b: number, ta: string, tb: string, dedans: boolean) {
  const k = dedans ? 85 / a : 125 / (a + b), A: P = [0, 0], B: P = [(dedans ? a - b : a + b) * k, 0], [ra, rb] = [a * k, b * k];
  return cadre(cercle(A, ra) + cercle(B, rb, dedans ? 'vide' : 'fond') + ligne(A, B, 'cote') + point(A) + point(B) + (ta && ligne(A, pol(A, ra, 120)) + longueur(A, pol(A, ra, 120), ta, [999, 0], 22)) + (tb && ligne(B, pol(B, rb, 60)) + mot(pol(B, rb + 20, 60), tb)) + (B[0] > 30 ? mot([B[0] / 2, 15], '?') : ''), [[-ra, -ra], [ra, ra], [B[0] + rb, rb], ...(tb ? [pol(B, rb + 24, 60)] : [])], 16);
}
/** Points placés sur un cercle. */
export const pointsCercle = (k: number) => { const o: P = [0, 0]; return cadre(cercle(o, 80, 'vide') + Array.from({ length: k }, (_, i) => point(pol(o, 80, 90 + (i * 360) / k + (i % 2) * 6))).join(''), [[-80, -80], [80, 80]], 12); };
export const rangee = (t: string, rayon: boolean) => { const r = 28, k = 4; return cadre(Array.from({ length: k }, (_, i) => cercle([i * 2 * r, 0], r)).join('') + ligne([rayon ? 0 : -r, 0], [r, 0]) + mot([rayon ? r / 2 : 0, -11], t) + mot([k * 2 * r - 8, 4], '…'), [[-r, -r], [k * 2 * r, r]], 12); };
/** Médiatrice de [AB], et un de ses points M (facultatif). */
export function mediatrice(A: string, B: string, M: string, t: { ma?: string; mb?: string; ab?: string; ai?: string }) {
  const a: P = [0, 0], b: P = [180, 0], i: P = [90, 0], m: P = [90, -95];
  return cadre(ligne([90, M ? -118 : -70], [90, 15]) + ligne(a, b) + (M ? ligne(m, a, 'cote') + ligne(m, b, 'cote') + point(m) + mot([106, -100], M) : mot([78, -14], 'I')) + angleDroit(i, 0) + codage(a, i, 2) + codage(i, b, 2) + mot([-13, 5], A) + mot([194, 5], B)
    + (t.ma ? mot([26, -58], t.ma) : '') + (t.mb ? mot([156, -58], t.mb) : '') + (t.ab ? cote(0, 180, 24, t.ab) : '') + (t.ai ? cote(0, 90, 24, t.ai) : ''), [[0, M ? -112 : -66], [180, 36]], 24);
}

// ---------- Rectangles et aires ----------
/** Dimensions d'affichage : à l'échelle, sauf si le rectangle serait trop étroit. */
const taille = (L: number, l: number): [number, number] => { const k = Math.max(0.36, Math.min(1.1, l / L)); return [k > 1 ? 190 / k : 210, 210 * Math.min(k, 0.9)]; };
/** Rectangle : longueur dessous, largeur à droite. dedans : dessin ajouté, d'après les dimensions affichées. */
export function rectangle(L: number, l: number, tL: string, tl: string, { carre = false, dedans = (_w: number, _h: number) => '', milieu: tm = '' } = {}) {
  const [w, h] = carre ? [150, 150] : taille(L, l);
  return cadre(forme([[0, 0], [w, 0], [w, h], [0, h]]) + angleDroit([0, h], 0) + dedans(w, h) + (tm && mot([w / 2, h / 2], tm)) + mot([w / 2, h + 17], tL) + mot([w + 8 + tl.length * 4, h / 2], tl) + (carre ? codage([0, 0], [w, 0]) + codage([0, 0], [0, h]) + codage([0, h], [w, h]) + codage([w, 0], [w, h]) : ''), [[0, 0], [w + (tl ? tl.length * 8 : 0), h + 8]], 16);
}
/** À placer dans un rectangle : portail sur le bord du bas, porte, carré intérieur, disque inscrit, carré des milieux. */
export const portail = (g: number, L: number, t: string) => (w: number, h: number) => { const k = Math.max(26, (g / L) * w); return `<path class="ouverture" d="M${n(w - 26 - k)} 0H${n(w - 26)}"/>` + mot([w - 26 - k / 2, 15], t); };
export const porte = () => (w: number, h: number) => forme([[w * 0.62, h], [w * 0.62, h * 0.35], [w * 0.75, h * 0.35], [w * 0.75, h]], 'vide') + mot([w * 0.685, h * 0.23], 'porte');
export const carreInterieur = (t: string) => (w: number, h: number) => { const c = Math.min(w, h) * 0.38; return forme([[14, 14], [14 + c, 14], [14 + c, 14 + c], [14, 14 + c]], 'vide') + mot([14 + c + 8 + t.length * 4, 14 + c / 2], t); };
export const disqueInscrit = () => (w: number, h: number) => cercle([w / 2, h / 2], w / 2, 'vide') + point([w / 2, h / 2]);
export const carreMilieux = () => (w: number, h: number) => forme([[w / 2, 0], [w, h / 2], [w / 2, h], [0, h / 2]], 'cle') + mot([w / 2, h / 2], '?');
/** Rectangle ou carré entouré d'une bande de largeur constante. */
export function bande(L: number, l: number, tL: string, tl: string, te: string, carre = false) {
  const [w, h] = carre ? [110, 110] : taille(L, l), e = 24;
  return cadre(forme([[-e, -e], [w + e, -e], [w + e, h + e], [-e, h + e]]) + forme([[0, 0], [w, 0], [w, h], [0, h]], 'vide') + mot([w / 2, h - 13], tL) + mot([w - 6 - tl.length * 4, h / 2 - 4], tl) + `<path class="cote" d="M${-e} ${n(h / 2)}H0"/>` + mot([-e - 8 - te.length * 4, h / 2], te), [[-e - te.length * 8, -e], [w + e, h + e]], 14);
}
/** Triangle avec sa base et la hauteur relative. */
export const hauteur = (tb: string, th: string) => { const S: P[] = [[0, 0], [200, 0], [70, -115]]; return cadre(forme(S) + ligne(S[2], [70, 0], 'cote') + angleDroit([70, 0], 0) + mot([100, 17], tb) + mot([78 + th.length * 4, -45], th), [...S, [100, 10]], 18); };
export const parallelogramme = (tb: string, th: string) => { const S: P[] = [[0, 0], [180, 0], [220, -85], [40, -85]]; return cadre(forme(S) + ligne(S[3], [40, 0], 'cote') + angleDroit([40, 0], 0) + mot([90, 17], tb) + mot([48 + th.length * 4, -42], th), [...S, [90, 10]], 18); };
/** Façade : un rectangle surmonté d'un triangle. */
export const facade = (ta: string, tb: string, th: string) => cadre(forme([[0, 0], [170, 0], [170, -100], [85, -160], [0, -100]]) + ligne([0, -100], [170, -100], 'cote') + ligne([85, -160], [85, -100], 'cote') + angleDroit([85, -100], 0) + mot([85, 17], ta) + mot([178 + tb.length * 4, -50], tb) + mot([92 + th.length * 4, -125], th), [[0, 8], [170 + tb.length * 8, -160]], 14);
/** Plaque rectangulaire dont on a découpé un coin. */
export const coinDecoupe = (ta: string, tb: string, tc: string, te: string) => cadre(forme([[0, 0], [200, 0], [200, -80], [140, -80], [140, -130], [0, -130]]) + `<path class="cote" d="M140 -130H200V-80"/>` + mot([100, 17], ta) + mot([-8 - tb.length * 4, -65], tb) + mot([170, -143], tc) + mot([208 + te.length * 4, -105], te), [[-tb.length * 8, 8], [200 + te.length * 8, -138]], 14);
