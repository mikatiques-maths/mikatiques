// La spirale, corrompue : la tour vue de dehors. Plus on monte, plus elle s'abîme : pierres qui flottent, veines, cristaux, corbeaux.
// On ne se bat plus sur les paliers : chacun mène à une porte. Celles des boss sont de grandes doubles portes.
import { T, V, Tas, bloc, boite, boule, cyl, hasard, melange, rond, tube } from './moteur.js';
import { gardien, mondeDe } from '../rpg/tour.js';
import { arc, banniere, coffre3d, cristaux, placer, racine, torche } from './pieces.js';
import { THEMES } from './themes.js';
import { perche } from './corbeaux.js';
const PI = Math.PI, lerp = (a, b, t) => a + (b - a) * t, borne = (x, a, b) => Math.min(b, Math.max(a, x));
const D = 1, R = 4.8, PLUS = 1.5, A = (n) => PI / 2 - n * D, Y = (n) => n * 3 + Math.floor(Math.max(0, n - 1) / 10) * PLUS, H = (n) => (gardien(n) ? 3 + PLUS : 3), bord = (n) => (n > 100 ? .5 : gardien(n) ? .44 : .31), P = (r, a, y) => V(r * Math.cos(a), y, r * Math.sin(a));
const surArc = (r, a, y, ry = 0, s = 1) => placer(r * Math.cos(a), y, r * Math.sin(a), PI / 2 - a + ry, s);
const sombre = (c, k) => melange(c, '#150d20', k).getStyle();
function nuage(t, x, y, z, s, r, c, l) { for (let i = 0; i < 6; i++) t.add(rond(2), { x: x + (i - 2.5) * s * .62 + (r() - .5) * s * .3, y: y + (r() - .3) * s * .3, z: z + (r() - .5) * s * .7, sx: s * (.6 + r() * .5), sy: s * (.42 + r() * .3) * (1 - Math.abs(i - 2.5) * .16), sz: s * .6, c, l, t: 0 }); }
/** Un battant de porte médiévale, ses gonds en x = 0, qui s'étend vers +x : planches, ferrures, clous, anneau. */
export function battant(l, h, arrondi, bois, fer = '#5a5a6a') {
  const t = new Tas(), n = Math.max(3, Math.round(l / .24)), e = l / n; for (let i = 0; i < n; i++) { const x = (i + .5) * e, q = arrondi ? h - arrondi + Math.sqrt(Math.max(0, 1 - (1 - (i + .5) / n) ** 2)) * arrondi : h; t.add(boite(), { x, y: q / 2, sx: e - .012, sy: q, sz: .13, c: melange(bois, i % 2 ? '#1a1018' : '#ffffff', i % 2 ? .22 : .06).getStyle() }); }
  for (const y of [.18, .5, .76]) { t.add(boite(), { x: l * .47, y: h * y, z: .03, sx: l * .92, sy: .13, sz: .14, c: fer }).add(cyl(0, .11, 4), { x: l * .95, y: h * y, z: .08, rz: -PI / 2, sy: .16, sz: .5, c: fer }); for (let i = 0; i < 4; i++) t.add(boule(0), { x: l * (.12 + i * .24), y: h * y, z: .11, s: .042, c: '#8a8a9c' }); }
  t.add(bloc(.075, .12, 0, 2 * PI, -.02, .02), { x: l * .84, y: h * .4, z: .16, rx: PI / 2, c: '#c79a45' }); return t;
}
export const TOUR = {
  portee: 7, avant: 5, Y, A,
  etage(n, o) {
    const r = hasard(n * 977 + 5), i = mondeDe(Math.max(1, n)), th = THEMES[i], a = A(n), y = Y(n), t = o.tas, c = gardien(n), k = i / 9, h = H(n);
    if (n < 0) return; if (n === 0) return this.pied(o, r); if (n > 101) return; if (n === 101) return this.haut(o, r);
    const pierre = (x = 0) => sombre(th.p[Math.floor(r() * 3)], .2 + k * .3 + x + r() * .08);
    // le mur : des pierres manquent, d'autres brillent de l'intérieur
    const [pl, ph] = c ? [2.5, 3.7] : [1.5, 2.55], ouv = (pl / 2 + .06) / R; t.add(bloc(R - .6, R - .32, a + ouv, a - ouv + 2 * PI, y, y + h), { c: '#120c1b', t: 0 }).add(bloc(R - .6, R - .32, a - ouv, a + ouv, y + ph, y + h), { c: '#120c1b', t: 0 }); const rangs = Math.round(h / .6), nb = 24, da = 2 * PI / nb;
    for (let j = 0; j < rangs; j++) for (let q = 0; q < nb; q++) { if (r() < k * .075) continue; const b = (q + (j % 2) / 2) * da, ec = Math.abs(Math.atan2(Math.sin(b + da / 2 - a), Math.cos(b + da / 2 - a))); if (ec < ouv + da * .3 && (j + .5) * h / rangs < ph * (ec < ouv * .6 ? 1 : .92)) continue; const u = r(), e = u > .93 - k * .07 ? .14 + r() * .16 * (1 + k) : u * .09, vif = r() < .012 + k * .055; t.add(bloc(R - .5, R + e, b + .008, b + da - .008, y + j * h / rangs + .012, y + (j + 1) * h / rangs - .012), { c: vif ? melange(o.mal, '#1a0f26', .45).getStyle() : pierre(), l: vif ? .8 : 0, t: e > .13 ? .9 : .35 }); }
    if (n % 10 === 1 && n > 1) for (let q = 0; q < 30; q++) { if (r() < k * .3) continue; const b = q / 30 * 2 * PI; t.add(bloc(R - .2, R + .42, b, b + .2, y - .55, y - .22), { c: pierre(-.08) }).add(bloc(R - .1, R + .26, b + .05, b + .14, y - .8, y - .55), { c: pierre() }); if (q % 3 === 0) t.add(cyl(0, .13, 5), { m: surArc(R + .42, b, y - .38).multiply(new T.Matrix4().makeRotationX(PI / 2)).multiply(new T.Matrix4().makeScale(1, .5, 1)), c: '#2a2036' }); }
    // des pierres arrachées, qui tournent autour
    for (let q = 0; q < Math.round(k * 7); q++) { const g = new Tas(), s = .16 + r() * .3, b = a + (r() - .5) * 4, d = R + .8 + r() * 2.4; g.add(boite(), { sx: s * 1.7, sy: s, sz: s, c: pierre() }); if (r() > .6) g.add(boite(), { x: s * .2, sx: s * .3, sy: s * 1.05, sz: s * 1.05, c: o.mal, l: .8, t: 0 }); o.mobile(g, placer(Math.cos(b) * d, y + 1.6 + r() * 2, Math.sin(b) * d), (w, x) => { w.rotation.set(x * .2 + q, x * .16 + q * 2, 0); w.position.y = Math.sin(x * .6 + q) * .2; }); }
    // les fenêtres, éclairées par la corruption
    for (let q = 0; q < 3; q++) { const b = a + 1.5 + q * 1.25 + r() * .5, al = r() > .35; arc(o, surArc(R + .06, b, y + .7), { p: th.p.map((x) => sombre(x, .15 + k * .2)) }, { l: .62, h: 1.35, e: .15, prof: .24, fond: al ? melange(th.lum, o.mal, .15 + k * .85).getStyle() : '#0e0914', lu: al ? 1 : 0 }); if (r() < k * .8) t.add(boite(), { m: surArc(R + .2, b, y + 1.3).multiply(new T.Matrix4().makeRotationZ(.6 - r())).multiply(new T.Matrix4().makeScale(.95, .12, .05)), c: sombre(th.bois, .3) }); }
    this.palier(n, o, r, th, k);
    if (n < 101) this.marches(n, t, th, r, k);
    // cristaux et racines
    const nc = Math.round(k * 5 + r() * 1.5 - .2); for (let q = 0; q < nc; q++) { const b = a - .45 + (r() - .5) * 5; if (Math.abs(b - a) < .5 || Math.abs(b - a + D) < .55 || Math.abs(b - a - D) < .45) continue; cristaux(o, surArc(R - .05, b, y + r() * h).multiply(new T.Matrix4().makeRotationX(PI / 2 - .5)), o.mal, 4 + Math.floor(r() * 3), r, .8 + r() * .5 + k * .7); }
    for (let q = 0; q < 1 + k * 2.4; q++) if (r() < .35 + k * .65) { const b = a - 1 + (r() - .5) * 4.4, l = [], s = r() * 6; if (Math.abs(b - a) < .55 || Math.abs(b - a + D) < .6) continue; for (let w = 0; w < 7; w++) l.push(P(R + .14 + .1 * Math.sin(w * 2), b + Math.sin(w * .9 + s) * .16 + w * .05, y - .6 + w * .75)); t.add(tube(l, .2 + k * .08), { c: '#1b1124' }); }
    if (n % 3 === 0) { const b = a + 1.7 + r() * 3, q = 24 + r() * 16; nuage(t, Math.cos(b) * q, y + (r() - .5) * 5, Math.sin(b) * q, 2 + r() * 1.8, r, melange(melange('#8f7f9c', '#3d2f55', k), o.mal, .1 + k * .12).getStyle(), .3); }
    // les corbeaux perchés, de plus en plus nombreux
    const w = bord(n), ou = [[7.92, a + w * .88, y + (c ? .3 : .7)], [7.92, a - w * .88, y + (c ? .3 : .7)], [R + .3, a + .75, y + h * .2], [R + .3, a - .95, y - .22], [R + .3, a + 1.5, y - .22]]; for (const [d, b, z] of ou) if (r() < .05 + k * .5 && n > 2) { const q = perche(o.mal, 1.15 + r() * .35); surArc(d, b, z).decompose(q.position, q.quaternion, new T.Vector3()); o.g.add(q); o.vie.push(q.maj); }
  },
  palier(n, o, r, th, k) {
    const t = o.tas, a = A(n), y = Y(n), c = gardien(n), w = bord(n), z = { p: th.p.map((x) => sombre(x, .12 + k * .22)), lum: th.lum, acc: th.acc }, sol = sombre(th.sol, .14 + k * .2), dalle = () => melange(sol, r() > .5 ? '#ffffff' : '#000000', r() * .12).getStyle(), m = surArc(7.9, a, y);
    if (c) {
      t.sous(m).add(cyl(3.5, 3.3, 22), { y: -.3, sy: .42, c: sombre(sol, .3) }).add(cyl(3.1, 1.5, 16), { y: -.95, sy: .9, c: z.p[1] }).add(cyl(1.5, .3, 12), { y: -2.1, z: -.9, sy: 1.5, c: sombre(z.p[1], .2) });
      for (let q = 0; q < 3; q++) for (let i = 0, nb = [6, 12, 18][q]; i < nb; i++) if (q < 2 || r() > k * .22) t.sous(m).add(bloc(q * 1.12 + .03, (q + 1) * 1.12, i / nb * 2 * PI + .02 / (q + 1), (i + 1) / nb * 2 * PI, -.1, r() * .03), { c: dalle(), t: .5 });
      for (let i = 0; i < 14; i++) { const b = i / 14 * 2 * PI + .22, q = Math.sin(b); if (q > -.55 && r() > k * .25) t.sous(m).add(bloc(3.12, 3.48, b - .13, b + .13, 0, q > .75 ? .16 : .42), { c: z.p[i % 3] }); }
      t.sous(m).add(bloc(2.5, 2.58, 0, 2 * PI, .0, .045), { c: o.mal, l: .85, t: 0 });
      for (const s of [-1, 1]) { torche(o, surArc(6.9, a + s * .5, y, 0, 1.35), { lum: melange(th.lum, o.mal, k).getStyle() }); banniere(o, surArc(R + .3, a + s * .56, y + 4), sombre(th.acc, .1), .7, 2.1); }
    } else {
      t.add(bloc(R - .3, 8.15, a - w, a + w, y - .34, y - .1), { c: sombre(sol, .3) }); for (let q = 0; q < 4; q++) for (let i = 0; i < 4; i++) if (q < 3 || r() > k * .3) t.add(bloc(R + q * .83 + .02, R + (q + 1) * .83, a - w + i * w / 2 + .004, a - w + (i + 1) * w / 2, y - .1, y + r() * .03), { c: dalle(), t: .5 });
      for (let q = 0; q < 3; q++) t.add(bloc(R - .3, 7.8 - q * .95, a - w * (.8 - q * .2), a + w * (.8 - q * .2), y - .34 - (q + 1) * .38, y - .34 - q * .38), { c: z.p[(q + 1) % 3] });
      for (const s of [-1, 1]) t.add(boite(), { m: surArc(7.92, a + s * w * .88, y + .3).multiply(new T.Matrix4().makeRotationZ(k * (r() - .5) * .5)).multiply(new T.Matrix4().makeScale(.3, .75, .3)), c: z.p[2] });
      torche(o, surArc(R + .5, a + .27, y, 0, 1), { lum: melange(th.lum, o.mal, k).getStyle() }); if (r() > .4) th.b(o, surArc(R + .75, a - w * .78, y, -.2, .72), r);
    }
    this.porte(n, o, z, th, k);
  },
  /** La porte de l'étage : elle s'ouvre avec o.etat.porte quand c'est le bon étage. */
  porte(n, o, z, th, k) {
    const c = gardien(n), m = surArc(R + (c ? .34 : .16), A(n), Y(n)), t = o.tas.sous(m), l = c ? 2.5 : 1.5, h = c ? 3.7 : 2.55, prof = c ? 3.4 : 2.3, bois = sombre(th.bois, .1), ouvre = () => (o.etat.etage === n ? o.etat.porte : 0);
    arc(o, m, z, { l, h, e: c ? .34 : .22, prof: c ? .7 : .4, fond: null });
    for (const s of [-1, 1]) t.add(boite(), { x: s * (l / 2 + .02), y: h + .02, z: -.12, sx: l * .24, sy: l * .24, sz: .3, c: z.p[1] }); // les coins de l'arc
    const nuit = '#1c1328', lueur = melange(o.mal, '#0b0612', c ? .35 : .5).getStyle(); t.add(boite(), { y: h / 2, z: -prof, sx: l, sy: h, sz: .1, c: lueur, l: .9, t: 0 }).add(boite(), { y: h + .05, z: -prof / 2, sx: l, sy: .1, sz: prof, c: nuit }).add(boite(), { y: -.06, z: -prof / 2, sx: l, sy: .1, sz: prof, c: sombre(th.sol, .3) }); for (const s of [-1, 1]) t.add(boite(), { x: s * (l / 2 + .05), y: h / 2, z: -prof / 2, sx: .1, sy: h, sz: prof, c: nuit }); for (let i = 1; i < 4; i++) t.add(boite(), { y: .005, z: -i * prof / 4, sx: l, sy: .02, sz: .05, c: o.mal, l: .9, t: 0 });
    const dedans = o.feu(V(0, h * .5, -prof * .6).applyMatrix4(m), o.mal, 1, 0); o.vie.push(() => { dedans.r = .1 + ouvre() * (c ? 9 : 5.5); }); // la lumière sort quand la porte s'ouvre
    for (const s of c ? [-1, 1] : [1]) { const g = battant(c ? l / 2 : l, h, l / 2, bois), q = o.mobile(g, m.clone().multiply(new T.Matrix4().compose(V(-s * l / 2, 0, .1), new T.Quaternion(), V(s, 1, 1))), (w) => { w.rotation.y = 1.62 * ouvre(); }); void q; }
    if (c) { // le porche du boss : piques, crâne de pierre, œil qui brille
      for (const s of [-1, 1]) { t.add(boite(), { x: s * (l / 2 + .62), y: h * .5, sx: .5, sy: h, sz: .8, c: z.p[1] }).add(cyl(0, .36, 4), { x: s * (l / 2 + .62), y: h + .6, ry: PI / 4, sy: 1.2, c: z.p[0] }).add(cyl(0, .14, 5), { x: s * (l / 2 + .2), y: h + .5, rz: -s * .35, sy: 1.1, c: '#2a2036' }); }
      t.add(boite(), { y: h + .42, z: .1, sx: .62, sy: .62, sz: .5, rz: PI / 4, c: z.p[2] }).add(boule(1), { y: h + .42, z: .42, s: .2, c: o.mal, l: 1, t: .4 }); o.feu(V(0, h + .5, 1).applyMatrix4(m), o.mal, 5, 2.4); cristaux(o, m.clone().multiply(placer(-l / 2 - .9, 0, .2)), o.mal, 5, Math.random, .7 + k); cristaux(o, m.clone().multiply(placer(l / 2 + .95, 0, .2)), o.mal, 5, Math.random, .6 + k);
    } else t.add(boule(1), { y: h + .1, z: .3, s: .09, c: o.mal, l: 1, t: .4 });
    o.feu(V(0, h * .5, 1).applyMatrix4(m), o.mal, c ? 5 : 3, 0);
  },
  marches(n, t, th, r, k) { const a0 = A(n) - bord(n), a1 = A(n + 1) + bord(n + 1), E = Y(n + 1) - Y(n), nb = Math.round(E / .3), c = (x) => sombre(x, .16 + k * .22); for (let i = 0; i < (n === 100 ? nb - 4 : nb); i++) { const b = lerp(a0, a1, i / nb), d = lerp(a0, a1, (i + 1) / nb), y = Y(n) + (i + 1) * E / nb, casse = r() < k * .22; t.add(bloc(R - .3, casse ? 7.1 : 7.85, d, b, y - .75, y), { c: c(melange(th.sol, th.p[i % 3], .55).getStyle()) }); if (!casse) t.add(bloc(7.65, 8, d, b, y - .8, y + .16), { c: c(th.p[(i + 1) % 3]) }); if (i % 3 === 1 && !casse) { const p = P(7.82, (b + d) / 2, 0); t.add(cyl(.05, .1, 5), { x: p.x, y: y + .45, z: p.z, rz: k * (r() - .5) * .6, sy: .66, c: '#2a2036' }); } } },
  pied(o, r) {
    const t = o.tas; for (let i = 0; i < 46; i++) { const a = r() * 2 * PI, q = 4 + r() * 11; t.add(boule(1), { x: Math.cos(a) * q, y: -1.3 - q * .16 - r(), z: Math.sin(a) * q, sx: 2 + r() * 2.4, sy: 1.6 + r() * 1.4, sz: 2 + r() * 2.4, ry: r() * 6, gauche: .1, h: i, c: q > 9 ? '#4a4454' : '#4e4f4a' }); }
    t.add(cyl(13, 11, 30), { y: -.55, sy: 1, c: '#565a4c' }).add(cyl(R + .6, R + 1.1, 24), { y: 1.25, sy: 3.5, c: '#4c4754' });
    for (let i = 0; i < 20; i++) { const a = A(0) + (r() - .5) * 5.4, q = 8.6 + r() * 4; if (Math.abs(a - A(.6)) > .5) { const m = placer(Math.cos(a) * q, 0, Math.sin(a) * q, r() * 6); racine(o, m, r, 2.6 + r(), .16, '#2a2130'); racine(o, m, r, 2 + r(), .12, '#2a2130'); } } // des arbres morts
    for (let i = 0; i < 8; i++) { const a = A(0) + (r() - .5) * 3, q = 9 + r() * 3.4; t.add(boite(), { x: Math.cos(a) * q, y: .3, z: Math.sin(a) * q, ry: r() * 6, rz: (r() - .5) * .3, sx: .5, sy: .9, sz: .14, c: '#75707e' }); if (i % 2) cristaux(o, placer(Math.cos(a + .1) * q, -.05, Math.sin(a + .1) * q), o.mal, 4, r, .7); }
    for (let i = 0; i < 9; i++) t.add(bloc(8.2, 9.8, A(0) + .5 - i * .1, A(0) + .41 - i * .1, -.06, .04 + r() * .05), { c: '#8a8172' });
    this.marches(0, t, THEMES[0], r, 0); for (let i = 0; i < 70; i++) { const a = r() * 2 * PI, q = 18 + r() * 46; nuage(t, Math.cos(a) * q, -6 - r() * 3, Math.sin(a) * q, 3 + r() * 3.4, r, melange('#93839f', o.mal, .1).getStyle(), .3); }
  },
  haut(o, r) {
    const t = o.tas, y = Y(101), a = A(101); t.add(cyl(9.4, 7, 30), { y: y - .55, sy: 1.1, c: '#2c2539' }); for (let k = 1; k < 8; k++) for (let i = 0, nb = 6 * k; i < nb; i++) if (k < 6 || r() > .12) t.add(bloc(k * 1.17 + .03, (k + 1) * 1.17, i / nb * 2 * PI + .01, (i + 1) / nb * 2 * PI, y - .05, y + r() * .04), { c: k === 4 ? melange('#8a6a30', '#4d4362', r() * .3).getStyle() : melange('#4d4362', '#2c2539', r() * .5).getStyle(), t: .5 });
    for (let i = 0; i < 9; i++) { const b = a + PI + (i - 4) * .42, m = surArc(8.2, b, y), h = i % 3 === 1 ? 2.4 : 4.4; t.sous(m).add(cyl(.34, .42, 8), { y: h / 2, sy: h, c: '#675b86' }).add(boite(), { y: .2, sx: 1, sy: .4, sz: 1, c: '#4d4362' }); if (h > 3) { t.sous(m).add(boite(), { y: 4.5, sx: 1, sy: .34, sz: 1, c: '#b88a35' }); const q = perche(o.mal, 1.5); surArc(8.1, b, y + 4.67).decompose(q.position, q.quaternion, new T.Vector3()); o.g.add(q); o.vie.push(q.maj); } cristaux(o, surArc(8.2, b, y + h - .1), o.mal, 4, r, 1.4); }
    t.add(cyl(1.7, 2.1, 12), { y: y + .3, sy: .6, c: '#c79a45' }); coffre3d(o, placer(0, y + .6, 0, PI / 2 - a, 1.35)); o.halo(V(0, y + 1.6, 0), 9, '#ffd36b', .5); o.halo(V(0, y + 12, 0), 5, '#ffe9a0', .35, 6); o.feu(V(Math.cos(a) * 2.4, y + 2, Math.sin(a) * 2.4), '#ffd36b', 9, 0);
  },
  heros: (n) => (n > 100 ? P(5.2, A(101) + .3, Y(101)) : gardien(n) ? P(8.6, A(n) + .16, Y(n)) : P(7, A(n) + .14, Y(n))), seuil: (n) => P(R + (gardien(n) ? .9 : .6), A(n), Y(n)), dedans: (n) => P(R - (gardien(n) ? 2.4 : 1.7), A(n), Y(n)),
  marche(n, q) {
    const pol = (v) => [Math.hypot(v.x, v.z), Math.atan2(v.z, v.x)], pres = (x, ref) => x + Math.round((ref - x) / (2 * PI)) * 2 * PI, [r0, b0] = pol(this.heros(n)), [r1, b1] = pol(this.heros(n + 1)), a0 = A(n) - bord(n), a1 = A(n + 1) + bord(n + 1), E = Y(n + 1) - Y(n);
    if (q < .22) { const k = q / .22; return P(lerp(r0, 6.7, k), lerp(pres(b0, a0), a0, k), Y(n)); } if (q < .85) { const k = (q - .22) / .63; return P(6.7, lerp(a0, a1, k), Y(n) + k * E); } const k = (q - .85) / .15; return P(lerp(6.7, r1, k), lerp(a1, pres(b1, a1), k), Y(n + 1));
  },
  haute: (p) => { const n = Math.floor(p); return lerp(Y(n), Y(n + 1), p - n); },
  vue(p, tel) { const a = A(p) + .16, d = tel ? 27.5 : 25.5, som = borne(p - 100, 0, 1), y = this.haute(p); return { pos: P(d + som * 2, a, y + 3.4 + som * 3), cible: P(2, a, y + 1.35 + som), fov: tel ? 40 : 36, foyer: P(6, a, y + 1), dx: tel ? 0 : -.12, dy: tel ? .2 : 0 }; },
  /** Devant la porte. q : 0 à distance, 1 le nez dedans. */
  devant(n, q, tel) { const c = gardien(n), a = A(n), h = c ? 1.8 : 1.35; return { pos: P(lerp(R + (c ? 7.8 : 5.4) * (tel ? 1.6 : 1), R - (c ? 1.6 : 1.1), q), a, Y(n) + h + (c ? .15 : .1) * (1 - q)), cible: P(R - 5, a, Y(n) + h + (c ? .35 : 0) * (1 - q)), fov: 46, foyer: P(R + 1, a, Y(n)), dx: 0, dy: .16 * (1 - q) }; },
  ambiance(p, m, mal = m) {
    const k = borne(p / 100, 0, 1), a = A(p), vers = (c, d, q) => melange(melange(c, d, k), m, q); return {
      cLum: vers('#f0dfd2', '#c3b2ea', .06 + k * .14), cOmb: vers('#6a6088', '#372c56', .04 + k * .1), brume: vers('#4d4166', '#1b132d', .34 + k * .06), cielB: vers('#5b4c72', '#0e091a', .3 - k * .08), cielM: vers('#4f4269', '#1c1432', .4 + k * .06), cielH: vers('#231d3b', '#06040c', .1 - k * .05), nuit: borne((k - .35) * 2, 0, 1), bz: [26, 85],
      soleil: V(Math.cos(a + .75), .95, Math.sin(a + .75)), lune: V(-Math.cos(a - .5), .3, -Math.sin(a - .5)), nuages: 1, cLune: melange('#e9dcf0', mal, .35 + k * .65), tLune: lerp(.9985, .982, k) };
  },
};
