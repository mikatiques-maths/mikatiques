// Les pièces communes à la tour et à ses salles : torches, cristaux, portes, bannières, coffre. Chacune a son pied en (0, 0, 0) et regarde vers +z.
import { T, V, Tas, bloc, boite, boule, cristal, cyl, melange, tube } from './moteur.js';
const PI = Math.PI;
export const placer = (x, y, z, ry = 0, s = 1) => new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromAxisAngle(V(0, 1, 0), ry), V(s, s, s));
const ici = (m, x = 0, y = 0, z = 0) => V(x, y, z).applyMatrix4(m);

export function torche(o, m, z, k = 1) { const t = o.tas.sous(m); t.add(cyl(.09, .05, 6), { y: .5 * k, sy: .5, c: '#3a2a24' }).add(cyl(.17, .1, 6), { y: .78 * k, sy: .14, c: '#5a4638' }); t.add(boule(1), { y: .98 * k, sx: .13, sy: .24, sz: .13, c: '#fff0b0', l: 1, t: 0 }); o.feu(ici(m, 0, 1 * k, .12), z.lum ?? o.mal, 5, 1.5); }
export function cristaux(o, m, c, n, r, s = 1) { // une gerbe de cristaux corrompus
  const t = o.tas.sous(m), k = melange(c, '#ffffff', .25).getStyle(); for (let i = 0; i < n; i++) { const a = r() * 6.283, d = i ? .18 + r() * .34 : 0, h = (i ? .35 + r() * .6 : 1.15) * s; t.add(cristal(), { x: Math.cos(a) * d * s, z: Math.sin(a) * d * s, y: -.06, rx: Math.sin(a) * d * 1.3, rz: -Math.cos(a) * d * 1.3, sx: h * .19, sy: h, sz: h * .19, c: i % 3 ? c : k, l: .72 }); }
  o.feu(ici(m, 0, .5 * s, .1), c, 3.6 * s, 1.7 * s);
}
export function racine(o, m, r, l = 2.4, e = .13, c = '#1c1420') { const p = [V(0, 0, 0)]; let a = r() * 6.283; for (let i = 1; i < 6; i++) { a += (r() - .5) * 1.6; p.push(V(Math.cos(a) * i * l / 7, i * l / 6 * (.6 + r() * .5), Math.sin(a) * .12 * i)); } o.tas.sous(m).add(tube(p, e), { c }); }
/** Une porte en arc et ses pierres, contre un mur ; fond : la couleur de son ouverture, si elle est bouchée. Ouverture de l × h. */
export function arc(o, m, z, { l = 1.5, h = 2.3, fond, lu = 0, e = .24, prof = .3 } = {}) {
  const t = o.tas.sous(m), R = l / 2, y = h - R; if (fond) t.add(boite(), { y: y / 2, z: -.02, sx: l, sy: y, sz: .1, c: fond, l: lu }).add(cyl(1, 1, 18), { m: new T.Matrix4().compose(V(0, y, -.02), new T.Quaternion().setFromEuler(new T.Euler(PI / 2, 0, 0)), V(R, .1, R)), c: fond, l: lu });
  for (let i = 0; i < 7; i++) t.add(bloc(R, R + e, i / 7 * PI + .02, (i + 1) / 7 * PI - .02, -prof / 2, prof / 2), { m: new T.Matrix4().compose(V(0, y, 0), new T.Quaternion().setFromEuler(new T.Euler(-PI / 2, 0, 0)), V(1, 1, i === 3 ? 1.18 : 1)), c: i % 2 ? z.p[2] : z.p[0] });
  const q = Math.max(1, Math.round(y / .42)); for (let i = 0; i < q; i++) for (const s of [-1, 1]) t.add(boite(), { x: s * (R + e / 2 + (i % 2) * .03), y: (i + .5) * y / q, sx: e + (i % 2) * .06, sy: y / q - .03, sz: prof, c: i % 2 ? z.p[2] : z.p[0] });
}
export function banniere(o, m, c, l = .8, h = 1.8) { const t = o.tas.sous(m); t.add(cyl(.05, .05, 6), { rz: PI / 2, sy: l + .3, c: '#c79a45' }).add(boite(), { y: -h / 2, sx: l, sy: h, sz: .04, c }); t.add(cyl(l / 2 * 1.02, 0, 4), { m: new T.Matrix4().compose(V(0, -h - l * .22, 0), new T.Quaternion(), V(1, l * .45, .04)), c }); t.add(boule(0), { y: -h * .45, z: .03, sx: .2, sy: .2, sz: .03, c: '#ffe2a0' }); }
/** Le coffre légendaire. Renvoie son couvercle. */
export function coffre3d(o, m) {
  const t = o.tas.sous(m), b = '#7a4a2c', d = '#e8b341'; t.add(boite(), { y: .45, sx: 1.7, sy: .9, sz: 1.05, c: b }); for (const x of [-.62, .62]) t.add(boite(), { x, y: .46, sx: .17, sy: .96, sz: 1.12, c: d }); t.add(boite(), { y: .06, sx: 1.8, sy: .14, sz: 1.14, c: d }).add(boite(), { y: .86, sx: 1.78, sy: .1, sz: 1.12, c: d });
  const k = new Tas(); for (let i = 0; i < 5; i++) { const a = (i + .5) / 5 * PI; k.add(boite(), { y: Math.sin(a) * .46, z: .52 + Math.cos(a) * .46, rx: PI / 2 - a, sx: 1.7, sy: .12, sz: .34, c: i % 2 ? b : '#8a5735' }); for (const x of [-.62, .62]) k.add(boite(), { x, y: Math.sin(a) * .49, z: .52 + Math.cos(a) * .49, rx: PI / 2 - a, sx: .17, sy: .14, sz: .36, c: d }); }
  for (const s of [-1, 1]) k.add(cyl(1, 1, 12), { m: new T.Matrix4().compose(V(s * .8, 0, .52), new T.Quaternion().setFromEuler(new T.Euler(0, 0, PI / 2)), V(.46, .06, .46)), c: b }); k.add(boite(), { y: .02, z: 1.07, sx: .34, sy: .42, sz: .12, c: '#ffd76a' }).add(cyl(.07, .07, 8), { y: .02, z: 1.14, rx: PI / 2, sy: .06, c: '#2a1a12' });
  t.add(boite(), { y: .9, sx: 1.5, sy: .06, sz: .86, c: '#fff2b0', l: 1, t: 0 });
  return o.mobile(k, m.clone().multiply(placer(0, .92, -.52)), (g) => { g.rotation.x = -1.25 * o.etat.coffre; });
}
