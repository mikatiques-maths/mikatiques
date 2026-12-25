// Les corbeaux corrompus (perchés, en vol, écrasés contre une vitre) et les éclairs.
import { T, V, Tas, boite, boule, cyl, melange, rond, tube } from './moteur.js';
const PI = Math.PI, N = '#1d1828', N2 = '#322a47';
const axe = (a, b, e) => { const d = b.clone().sub(a), l = d.length(); return new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(e, l, e)); };
/** Une aile : le bras, puis des plumes en éventail. sens : 1 à droite, -1 à gauche. */
function aile(mal, sens) {
  const t = new Tas(); t.add(rond(1), { x: sens * .22, s: .1, sx: .26, sy: .06, sz: .13, c: N });
  for (let i = 0; i < 6; i++) { const a = -.25 + i * .3; t.add(rond(1), { x: sens * (.42 + (1 - i / 6) * .22), z: -.04 - i * .055, y: -.005 * i, ry: sens * a, sx: .3 - i * .012, sy: .022, sz: .065, c: i % 3 === 1 ? melange(N, mal, .4).getStyle() : i % 2 ? N2 : N }); }
  return t;
}
function corps(mal, vol) {
  const t = new Tas(); t.add(rond(2), { sx: .17, sy: .16, sz: .3, rx: vol ? 0 : -.5, c: N }).add(rond(2), { y: vol ? .07 : .24, z: vol ? .3 : .2, s: .135, c: N });
  const y = vol ? .06 : .23, z = vol ? .43 : .34; t.add(cyl(.012, .062, 6), { y, z: z + .06, rx: PI / 2 + .12, sy: .24, c: '#4d4358' }).add(cyl(.01, .04, 6), { y: y - .045, z: z + .03, rx: PI / 2 + .25, sy: .16, c: '#352d40' });
  for (const s of [-1, 1]) t.add(boule(1), { x: s * .1, y: y + .055, z: z - .07, s: .036, c: mal, l: 1, t: 0 });
  for (let i = 0; i < 3; i++) t.add(boule(0), { x: (i - 1) * .05, y: y + .13, z: z - .17 - i % 2 * .03, sx: .025, sy: .09, sz: .05, rx: -.7, c: N2 }); // la houppe
  for (let i = -1; i < 2; i++) t.add(rond(1), { x: i * .07, y: vol ? 0 : -.16, z: vol ? -.4 : -.3, ry: i * .3, rx: vol ? 0 : -.6, sx: .055, sy: .018, sz: .2, c: i ? N2 : N });
  if (!vol) { for (const s of [-1, 1]) { t.add(rond(1), { x: s * .15, y: .0, z: -.06, rx: -.55, rz: s * .12, sx: .055, sy: .13, sz: .27, c: N2 }).add(cyl(.015, .015, 5), { x: s * .06, y: -.2, z: .02, sy: .16, c: '#5a4c52' }); for (let k = -1; k < 2; k++) t.add(boite(), { x: s * .06 + k * .025, y: -.28, z: .06, ry: k * .5, sx: .018, sy: .018, sz: .1, c: '#5a4c52' }); } }
  return t;
}
/** Un corbeau en vol, bec vers +z. maj(temps) bat des ailes. */
export function volant(mal, e = 1) {
  const g = new T.Group(), a = [-1, 1].map((s) => { const p = new T.Group(); p.position.set(s * .1, .05, .04); p.add(aile(mal, s).objet()); g.add(p); return p; }); g.add(corps(mal, true).objet()); g.scale.setScalar(e);
  g.maj = (t) => { const b = Math.sin(t * 9) * .75 + .12, plane = Math.sin(t * .9) > .55; a.forEach((p, i) => { p.rotation.z = (i ? 1 : -1) * (plane ? .16 : b); }); }; return g;
}
/** Un corbeau perché : il tourne la tête et sautille. */
export function perche(mal, e = 1) { const g = new T.Group(), q = corps(mal, false).objet(), d = Math.random() * 20; q.position.y = .29; g.add(q); g.scale.setScalar(e); const ry = Math.random() * .6; g.maj = (t) => { const x = (t + d) % 7; q.rotation.y = ry + (x < 1.2 ? .7 : x < 3 ? -.5 : 0); q.position.y = .29 + (x > 5 && x < 5.5 ? Math.sin((x - 5) * 2 * PI) * .14 : 0); }; return g; }

// ---------- Écrasé contre la vitre ----------
const spirale = (R, tours, e, c, l = 0) => { const p = []; for (let i = 0; i <= 26; i++) { const q = i / 26, a = q * tours * 2 * PI; p.push(V(Math.cos(a) * R * (1 - q * .92), Math.sin(a) * R * (1 - q * .92), 0)); } const t = new Tas(), g = new T.TubeGeometry(new T.CatmullRomCurve3(p), 52, e, 5).toNonIndexed(); g.computeVertexNormals(); t.add(g, { c, l, t: 0 }); return t.objet(); };
const etoile = (c) => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? .45 : 1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } const g = new T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false }); const n = g.index ? g.toNonIndexed() : g; n.computeVertexNormals(); return new Tas().add(n, { c, l: .75 }).objet(); };
/** La tête la première : tout mou, tout plat. Regarde vers +z (vers nous, à travers la vitre). maj(temps depuis le choc). */
export function ecrase(mal) {
  const g = new T.Group(), mou = new T.Group(), t = new Tas(), peau = '#6d6384', gris = '#4a4160'; g.add(mou);
  // le corps, aplati comme une crêpe, et les traces d'appui sur le verre
  t.add(rond(3), { y: -.2, sx: .76, sy: .53, sz: .12, c: N }).add(rond(3), { y: .34, sx: .56, sy: .36, sz: .12, z: .015, c: N }).add(rond(2), { x: -.46, y: -.44, z: .02, sx: .34, sy: .22, sz: .11, c: N }).add(rond(2), { x: .47, y: -.46, z: .02, sx: .33, sy: .2, sz: .11, c: N }).add(rond(2), { y: -.6, z: .02, sx: .42, sy: .16, sz: .1, c: N });
  t.add(cyl(1, 1, 26), { y: -.24, z: .1, rx: PI / 2, sx: .56, sy: .04, sz: .37, c: gris, t: .6 }).add(cyl(1, 1, 24), { x: .02, y: -.26, z: .115, rx: PI / 2, sx: .4, sy: .04, sz: .24, c: peau, t: .5 }); for (const s of [-1, 1]) t.add(cyl(1, 1, 16), { x: s * .39, y: .17, z: .1, rx: PI / 2, rz: s * .3, sx: .15, sy: .05, sz: .1, c: gris, t: .6 }).add(cyl(1, 1, 14), { x: s * .39, y: .17, z: .115, rx: PI / 2, sx: .08, sy: .05, sz: .05, c: peau, t: 0 }).add(cyl(1, 1, 14), { x: s * .5, y: -.52, z: .09, rx: PI / 2, sx: .13, sy: .05, sz: .07, c: gris, t: .5 }); // les zones pressées sur le verre : plates et plus claires
  for (const [a, r] of [[.7, .5], [1.4, .56], [2.2, .52], [4, .5], [5.2, .5]]) t.add(boite(), { x: Math.cos(a) * r * 1.22, y: -.24 + Math.sin(a) * r * .82, z: .12, rz: a + PI / 2, sx: .15, sy: .018, sz: .02, c: '#8d83a6', t: 0 }); // les plis du ventre
  // des plumes ébouriffées tout autour
  for (let i = 0; i < 15; i++) { const a = i / 15 * 2 * PI + .2, h = i % 2; t.add(rond(1), { x: Math.cos(a) * .75, y: -.21 + Math.sin(a) * .52, z: -.02, rz: a, sx: .12, sy: .05, sz: .03, c: h ? N2 : N }); } for (let i = 0; i < 4; i++) t.add(rond(1), { x: -.12 + i * .09, y: .74 + (i % 2) * .05, rz: PI / 2 - .5 + i * .34, sx: .13, sy: .035, sz: .03, c: i % 2 ? N2 : melange(N, mal, .4).getStyle() });
  // le bec, tordu et plié en deux
  t.add(cyl(.05, .135, 4), { x: .06, y: .3, z: .15, rz: -1.15, ry: .3, sx: 1, sy: .22, sz: .45, c: '#d99a3a' }).add(cyl(.015, .062, 4), { x: .22, y: .27, z: .15, rz: -2.5, sy: .19, sz: .5, c: '#b9792a' }).add(cyl(.02, .1, 4), { x: .0, y: .2, z: .14, rz: -1.75, sy: .22, sz: .4, c: '#a8692a' }).add(rond(1), { x: .12, y: .13, z: .14, rz: -.4, sx: .045, sy: .1, sz: .025, c: '#d9607a' });
  // les pattes, chacune de son côté
  for (const [x, y, a, s] of [[-.34, -.6, -.7, 1], [.42, -.52, 1.15, -1]]) { const px = x + Math.sin(a) * .3, py = y - Math.cos(a) * .24; t.add(boite(), { m: axe(V(x, y, .06), V(px, py, .11), .035), c: '#c98a36' }); for (let k = -1; k < 2; k++) t.add(boite(), { m: axe(V(px, py, .12), V(px + Math.sin(a + k * .75) * .16, py - Math.cos(a + k * .75) * .16, .12), .03), c: '#c98a36' }); }
  mou.add(t.objet());
  // les ailes, qui pendent
  const ailes = [-1, 1].map((s) => { const p = new T.Group(), w = new Tas(); for (let i = 0; i < 5; i++) { const a = -.15 + i * .27; w.add(rond(1), { x: s * (.16 + Math.sin(a) * .34), y: -.3 - Math.cos(a) * .24 + i * .05, z: -.02 + i * .012, rz: s * a, sx: .085, sy: .36 - i * .03, sz: .035, c: i % 2 ? N2 : i === 2 ? melange(N, mal, .4).getStyle() : N }); } w.add(rond(1), { x: s * .1, y: -.04, sx: .2, sy: .13, sz: .06, c: N }); p.position.set(s * .66, .0, -.02); p.add(w.objet()); mou.add(p); return p; });
  // les yeux : deux spirales
  const yeux = [[-.19, .5, .155], [.2, .47, .185]].map(([x, y, r], i) => { mou.add(new Tas().add(rond(2), { x, y, z: .085, sx: r, sy: r * 1.06, sz: .07, c: '#fbf6e6' }).objet()); const q = spirale(r * .8, i ? -2.6 : 2.6, .014, '#1c1226'); q.position.set(x, y, .165); mou.add(q); return q; });
  // la vitre se fendille autour de lui
  const fissures = new Tas(); for (let i = 0; i < 9; i++) { let a = i / 9 * 2 * PI + Math.random() * .5, q = V(Math.cos(a) * .6, Math.sin(a) * .5 - .05, -.06); for (let k = 0; k < 3; k++) { a += (Math.random() - .5) * .9; const f = V(q.x + Math.cos(a) * (.3 - k * .06), q.y + Math.sin(a) * (.3 - k * .06), -.06); fissures.add(boite(), { m: axe(q, f, .018 - k * .004), c: '#e6ecff', l: .8, t: 0 }); q = f; } } g.fissures = fissures.objet(); g.add(g.fissures);
  // les étoiles qui tournent au-dessus de la tête
  const astres = [0, 1, 2, 3, 4].map((i) => { const q = i % 2 ? spirale(.1, 2, .017, i === 1 ? mal : '#ffe9a0', 1) : etoile(i ? '#ffd75e' : '#fff0a8'); if (!(i % 2)) q.scale.setScalar(.095); g.add(q); return q; });
  g.maj = (t) => { // l'écrasement : trop plat, puis ça tremblote
    const k = Math.exp(-t * 4.2), b = Math.cos(t * 24) * k; mou.scale.set(1 + .36 * k * (.6 + .4 * Math.cos(t * 24)), 1 - .2 * b, 1 - .5 * k); mou.rotation.z = .1 * Math.sin(t * 2.2) + .22 * k; ailes.forEach((p, i) => { p.rotation.z = (i ? 1 : -1) * (1.5 * Math.exp(-t * 3.2) + .08 * Math.sin(t * 3 + i)); }); yeux.forEach((q, i) => { q.rotation.z = (i ? 1 : -1) * t * 6; });
    astres.forEach((q, i) => { const a = t * 2.6 + i * 2 * PI / 5; q.position.set(Math.cos(a) * .52, .96 + Math.sin(a) * .11, Math.sin(a) * .16); q.rotation.z = t * (i % 2 ? 5 : 1.4); q.visible = t > .18; }); };
  return g;
}

// ---------- Les éclairs ----------
/** Un éclair de haut en bas, avec ses branches, dans un plan face à nous. */
export function eclair(mal, h, e) {
  const t = new Tas(), blanc = melange(mal, '#ffffff', .72).getStyle(); const trace = (p, dx, n, l, ep, c) => { for (let i = 0; i < n; i++) { const q = p.clone().add(V((Math.random() - .5) * l * 1.5 + dx, -l * (.6 + Math.random() * .7), 0)); t.add(boite(), { m: axe(p, q, ep * (1 - i / n * .6)), c, l: 1, t: 0 }); if (ep > e * .6 && Math.random() < .42) trace(q, (Math.random() < .5 ? -1 : 1) * l * .7, 4, l * .55, ep * .45, mal); p = q; } };
  trace(V(0, h, 0), (Math.random() - .5) * h * .03, 11, h / 10, e, blanc); return t.objet();
}
