// Les salles de combat, vues de dedans : on entre par la gauche, on se bat devant de grandes fenêtres. Au centre du sol (0, 0, 0) ; le mur du fond est vers -z.
import { T, V, Tas, bloc, boite, boule, cyl, hasard, melange, rayon, rond, tube } from './moteur.js';
import { gardien, mondeDe } from '../rpg/tour.js';
import { banniere, cristaux, placer } from './pieces.js';
import { THEMES, NOMS_SIGNES, signe, trone } from './themes.js';
import { battant } from './exterieur.js';
import { eclair, ecrase, volant } from './corbeaux.js';
const PI = Math.PI, lerp = (a, b, t) => a + (b - a) * t, borne = (x, a, b) => Math.min(b, Math.max(a, x)), sombre = (c, k) => melange(c, '#120a1c', k).getStyle();
const demi = (f, y) => { const v = y - f.y, s = f.h * .56; return v < 0 || v > f.h ? 0 : v < s ? f.l / 2 : f.l / 2 * (1 - ((v - s) / (f.h - s)) ** 1.7); };
/** Un mur de pierres dans le plan (x, y), tourné vers +z, percé de fenêtres ou de portes en ogive { x, y, l, h, porte }. */
function mur(t, x0, x1, H, trous, th, r, k, e, mal) {
  const n = Math.round(H / (.52 * e)), h = H / n; for (let j = 0; j < n; j++) {
    const y = j * h, ym = y + h / 2, w = .98 * e; let x = x0 - (j % 2) * w / 2; const libres = trous.map((f) => [f.x - Math.max(demi(f, y + .02), demi(f, y + h - .02)), f.x + Math.max(demi(f, y + .02), demi(f, y + h - .02))]).filter(([a, b]) => b - a > .05);
    while (x < x1) { let a = Math.max(x0, x), b = Math.min(x1, x + w * (.85 + r() * .3)); x = b; const morceaux = []; let reste = [[a, b]]; for (const [u, v] of libres) reste = reste.flatMap(([c, d]) => [[c, Math.min(d, u)], [Math.max(c, v), d]].filter(([p, q]) => q - p > .04)); morceaux.push(...reste);
      for (const [c, d] of morceaux) { if (y > H * .62 && r() < k * .06) continue; const vif = r() < k * .035, s = r() > .92 ? .12 + r() * .12 : r() * .05; t.add(boite(), { x: (c + d) / 2, y: ym, z: -.3 + s / 2, sx: d - c - .018, sy: h - .018, sz: .6 + s, c: vif ? melange(mal, '#1a0f26', .4).getStyle() : sombre(th.p[Math.floor(r() * 3)], .06 + k * .2 + r() * .1), l: vif ? .75 : 0, t: s > .1 ? .9 : .4 }); } } }
}
/** L'encadrement d'une fenêtre, ses barreaux et ses restes de vitrail. */
function fenetre(o, m, f, th, r, k, e) {
  const t = o.tas.sous(m.clone().multiply(placer(f.x, f.y, 0))), c = (i) => sombre(th.p[i % 3], .02 + k * .14), s = f.h * .56, n = Math.max(3, Math.round(s / (.5 * e)));
  for (const d of [-1, 1]) { for (let i = 0; i < n; i++) t.add(boite(), { x: d * (f.l / 2 + .14 * e), y: (i + .5) * s / n, z: .04, sx: (.32 + (i % 2) * .1) * e, sy: s / n - .025, sz: .8, c: c(i + 1) }); const q = 6; for (let i = 0; i < q; i++) { const y0 = s + (f.h - s) * i / q, y1 = s + (f.h - s) * (i + 1) / q, u = demi({ ...f, y: 0 }, y0), v = demi({ ...f, y: 0 }, Math.min(f.h - .001, y1)), dx = v - u, dy = y1 - y0, L = Math.hypot(dx, dy); t.add(boite(), { x: d * ((u + v) / 2 + .12 * e), y: (y0 + y1) / 2 + .05, z: .04, rz: d * Math.atan2(-dx, dy), sx: .34 * e, sy: L + .03, sz: .8, c: c(i) }); } }
  t.add(boite(), { y: f.h + .12 * e, z: .08, sx: .46 * e, sy: .6 * e, sz: .9, c: c(2) }); if (f.porte) return; t.add(boite(), { y: -.12 * e, z: .12, sx: f.l + .9 * e, sy: .26 * e, sz: 1, c: c(2) });
  const fer = '#2b2636', b = .045 * e; for (const x of f.l > 2.4 ? [-.31, .31] : [0]) t.add(boite(), { x: x * f.l, y: f.h * .43, z: -.32, sx: b, sy: f.h * .86, sz: b, c: fer }); for (const y of [s, s * .08]) t.add(boite(), { y, z: -.32, sx: f.l, sy: b, sz: b, c: fer });
  const vit = [th.acc, th.lum, '#5f7fa8', o.mal, o.mal]; for (let i = 0; i < 9 * e; i++) { const y = s * 1.02 + r() * (f.h - s) * .8, u = demi({ ...f, y: 0 }, y) - .12, x = (r() * 2 - 1) * u, q = (.14 + r() * .2) * e; if (Math.abs(x) < u) t.add(cyl(1, 1, 3), { x, y, z: -.32, rx: PI / 2, ry: 0, rz: r() * 6, sx: q, sy: .03, sz: q, c: melange(vit[Math.floor(r() * 5)], '#1a0f26', .25).getStyle(), l: .62, t: .7 }); } // le vitrail brisé
}
export function salle(n, o, tel) {
  const i = mondeDe(n), th = THEMES[i], c = gardien(n), k = i / 9, r = hasard(n * 1231 + 7), t = o.tas, e = c ? 1.55 : 1, L = c ? 27 : 15, H = c ? 17 : 7.6, ZF = c ? -12 : -4.8, ZA = c ? 10 : 7.5, dir = (a) => sombre(a, .08 + k * .2);
  const F = c ? [{ x: -10.2, y: 2.4, l: 3, h: 8.4 }, { x: -2.6, y: 1.9, l: 4.6, h: 10 }, { x: 6, y: 1.5, l: 6.6, h: 13 }] : [{ x: -4.3, y: 1.7, l: 1.6, h: 3.6 }, { x: 0, y: 1.1, l: 3.1, h: 4.7 }, { x: 4.3, y: 1.7, l: 1.6, h: 3.6 }], choc = c ? F[1] : F[1];
  const fond = placer(0, 0, ZF), g = placer(-L / 2, 0, (ZF + ZA) / 2, PI / 2), d = placer(L / 2, 0, (ZF + ZA) / 2, -PI / 2), larg = ZA - ZF, zp = c ? -.5 : -.6, porte = { x: -(zp - (ZF + ZA) / 2), y: 0, l: c ? 3.6 : 1.9, h: c ? 6 : 3.3, porte: 1 };
  mur(t.sous(fond), -L / 2, L / 2, H, F, th, r, k, e, o.mal); F.forEach((f) => fenetre(o, fond, f, th, r, k, e)); mur(t.sous(g), -larg / 2, larg / 2, H, [porte], th, r, k, e, o.mal); mur(t.sous(d), -larg / 2, larg / 2, H, [], th, r, k, e, o.mal); fenetre(o, g, porte, th, r, k, e);
  { const m = g.clone().multiply(placer(porte.x, 0, -.35)), l = porte.l; t.sous(m).add(boite(), { y: porte.h / 2, z: -.5, sx: l * 1.6, sy: porte.h * 1.2, sz: .1, c: melange(o.mal, '#0b0612', .62).getStyle(), l: .8, t: 0 }); for (const s of c ? [-1, 1] : [1]) o.mobile(battant(c ? l / 2 : l, porte.h * .98, porte.h * .44, sombre(th.bois, .1)), m.clone().multiply(new T.Matrix4().compose(V(-s * l / 2, 0, .1), new T.Quaternion(), V(s, 1, 1))), (w) => { w.rotation.y = -1.9 * o.etat.battants; }); }
  // le sol : des dalles, dont certaines sont cassées ou enfoncées
  const s = 1.12 * e, nx = Math.ceil(L / s), nz = Math.ceil(larg / s); for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) { const x = -L / 2 + (a + .5) * s, z = ZF + (b + .5) * s, q = r(), casse = q < .05 + k * .1; t.add(boite(), { x, y: -.2 - (casse ? .05 + r() * .08 : r() * .015), z, ry: casse ? (r() - .5) * .16 : 0, rx: casse ? (r() - .5) * .08 : 0, sx: s - .03, sy: .4, sz: s - .03, c: melange(dir(th.sol), r() > .5 ? '#ffffff' : '#000000', r() * .1).getStyle(), t: .5 }); if (casse && q < .07) t.add(boule(0), { x: x + .2, y: .06, z: z + .1, s: .1 + r() * .12, ry: r() * 6, c: dir(th.p[2]) }); }
  t.add(boite(), { y: -.55, z: (ZF + ZA) / 2, sx: L, sy: .3, sz: larg, c: '#0d0814', t: 0 });
  // l'arène : un cercle gravé, avec ses signes
  const R0 = c ? 4.3 : 2.35, ze = c ? -.9 : -.5, vif = melange(o.mal, '#1a0f26', .1 + (1 - k) * .3).getStyle(); for (const [a, b] of [[R0, .07 * e], [R0 * .74, .045 * e]]) t.add(bloc(a - b, a + b, 0, 2 * PI, -.02, .022), { z: ze, c: vif, l: .9, t: 0 }); for (let a = 0; a < 9; a++) { const q = a / 9 * 2 * PI + .2, x = Math.cos(q) * R0 * .87, z = ze + Math.sin(q) * R0 * .87; signe(t, NOMS_SIGNES[(a + n) % 9], new T.Matrix4().makeTranslation(x, .02, z).multiply(new T.Matrix4().makeRotationX(-PI / 2)), .42 * e, .05 * e, vif, .9); }
  for (let a = 0; a < 2 + k * 9; a++) { let p = V(Math.cos(a * 2.4) * R0, .015, ze + Math.sin(a * 2.4) * R0), q = a * 2.4; for (let b = 0; b < 5; b++) { q += (r() - .5) * 1.3; const l = (.5 + r() * .5) * e, f = V(p.x + Math.cos(q) * l, .015, p.z + Math.sin(q) * l); if (Math.abs(f.x) > L / 2 - .3 || f.z < ZF + .3) break; t.add(boite(), { x: (p.x + f.x) / 2, y: .012, z: (p.z + f.z) / 2, ry: -q, sx: l, sy: .02, sz: .07 * e * (1 - b / 6), c: vif, l: .85, t: 0 }); p = f; } } // les fissures qui brillent
  // les objets du thème
  const lum = melange(th.lum, o.mal, k * .55).getStyle();
  if (c) {
    th.a(o, placer(-6.5, 0, ZF + .7, .1, 2.1), r); th.a(o, placer(1.35, 0, ZF + .7, 0, 1.7), r); th.c(o, placer(-6.3, 0, ZF + 3.4, .2, 1.7), r); th.c(o, placer(11.4, 0, ZF + 3.4, -.3, 2), r); th.b(o, placer(-9.6, 0, -4.4, .7, 1.7), r); th.b(o, placer(10.4, 0, -3.4, -.6, 1.7), r);
    for (const [x, z] of [[-8.2, -7.6], [1.3, -8.6], [11, -7.6]]) { t.add(boite(), { x, y: .35, z, sx: 1.7, sy: .7, sz: 1.7, c: dir(th.p[2]) }).add(cyl(.55, .66, 10), { x, y: 6.8, z, sy: 12.4, c: dir(th.p[0]) }); for (let a = 0; a < 4; a++) t.add(cyl(.72, .72, 10), { x, y: 2.4 + a * 3.1, z, sy: .26, c: dir(th.p[2]) }); t.add(boite(), { x, y: 13.2, z, sx: 2, sy: .7, sz: 2, c: dir(th.p[2]) }); if (z > -8) banniere(o, placer(x, 9.4, z + .75), sombre(th.acc, .05), 1.5, 4.4); const p = [V(x - .5, 0, z + .5), V(x + .6, 2.4, z + .5), V(x + .3, 4.6, z - .5), V(x - .6, 6.6, z + .1), V(x, 9, z + .7)]; if (k > .2) t.add(tube(p, .16 + k * .2), { c: '#1b1124' }); }
    for (const [x, z] of [[-5.6, -5.4], [9, -5.6], [-3.6, -8.5]]) { const m = placer(x, 0, z, 0, 1.9), u = t.sous(m); for (let a = 0; a < 3; a++) u.add(cyl(.03, .03, 5), { x: Math.cos(a * 2.1) * .2, z: Math.sin(a * 2.1) * .2, y: .45, rz: Math.cos(a * 2.1) * .3, rx: -Math.sin(a * 2.1) * .3, sy: .95, c: '#2b2636' }); u.add(cyl(.4, .22, 9), { y: 1, sy: .3, c: '#3a3448' }).add(cyl(.33, .33, 9), { y: 1.15, sy: .04, c: '#ffd59a', l: 1, t: 0 }).add(cyl(0, .28, 7), { y: 1.48, sy: .7, c: lum, l: 1, t: 0 }).add(cyl(0, .15, 6), { y: 1.36, sy: .44, c: '#fff3c8', l: 1, t: 0 }); o.feu(V(x, 3.2, z + .5), lum, 9, 4.4); }
    if (i === 9) trone(o, placer(6, 0, ZF + 2.6, 0, 1.2));
    o.feu(V(4.6, 4, -4.4), o.mal, 13, 0); o.aura.push(o.halo(V(5, 3.4, -3.2), 12, o.mal, .34), o.halo(V(5, 2.2, -2.4), 7, o.mal, .3)); o.feu(V(-4, 4.5, 5.5), melange(th.lum, '#ffffff', .4).multiplyScalar(.6).getStyle(), 12, 0);
  } else {
    th.a(o, placer(-2.75, 0, ZF + .5, .08, 1.12), r); th.a(o, placer(6.35, 0, ZF + .7, -.35, 1.12), r); (r() > .5 ? th.c : th.a)(o, placer(2.8, 0, ZF + .55, -.05, 1), r); th.b(o, placer(-5.5, 0, ZF + 1.3, .4, 1), r); th.b(o, placer(4.7, 0, ZF + 1.5, -.35, 1), r); if (n % 2) th.c(o, placer(-6.1, 0, ZF + 2.6, .5, .95), r);
    for (const x of [-1.95, 1.95]) { const m = placer(x, 2.65, ZF + .35), u = t.sous(m); u.add(boite(), { y: -.3, z: -.1, sx: .1, sy: .5, sz: .14, c: '#2b2636' }).add(cyl(.17, .1, 6), { y: 0, z: .1, sy: .2, c: '#3a3448' }).add(boule(1), { y: .26, z: .1, sx: .13, sy: .26, sz: .13, c: '#fff0b8', l: 1, t: 0 }); o.feu(V(x, 3.05, ZF + .9), lum, 5.6, 1.9); }
    o.feu(V(.4, .8, -.6), o.mal, 3.6 + k * 2, 0); o.feu(V(0, 3.6, 4.2), melange(th.lum, '#ffffff', .45).multiplyScalar(.72).getStyle(), 10, 0);
  }
  // les poutres, et la corruption qui grimpe
  for (let a = 0; a < (c ? 7 : 6); a++) { const x = -L / 2 + (a + .5) * L / (c ? 7 : 6); t.add(boite(), { x, y: H - .3 * e, z: (ZF + ZA) / 2, sx: .4 * e, sy: .5 * e, sz: larg, c: sombre(th.bois, .25) }); } t.add(boite(), { y: H + .3, z: (ZF + ZA) / 2, sx: L, sy: .3, sz: larg, c: '#0d0814', t: 0 });
  for (let a = 0; a < Math.round(1 + k * 6); a++) { const x = (r() - .5) * L * .9, y = r() * H * .8; if (F.some((f) => Math.abs(x - f.x) < f.l / 2 + .5 && y < f.y + f.h + .4)) continue; cristaux(o, placer(x, y, ZF + .1).multiply(new T.Matrix4().makeRotationX(PI / 2 - .4)), o.mal, 5, r, (.6 + k * .9) * e); }
  for (let a = 0; a < k * 5; a++) { const x = (r() - .5) * L * .9; if (F.some((f) => Math.abs(x - f.x) < f.l / 2 + .4)) continue; const p = []; for (let b = 0; b < 6; b++) p.push(V(x + Math.sin(b + a) * .35 * e, H * (1 - b / 6), ZF + .15)); t.add(tube(p, .17 * e), { c: '#1b1124' }); }
  // les rais de lumière, depuis les fenêtres
  const cr = melange('#cfd3ff', o.mal, .35 + k * .5).getStyle(); for (const f of F) { const x = f.x, w = f.l * .46, dx = c ? -2.2 : -.8, bas = c ? 10.5 : 4.2; o.lame(rayon([V(x - w, f.y + f.h * .86, ZF + .2), V(x + w, f.y + f.h * .86, ZF + .2), V(x + w * 1.5 + dx, 0, ZF + bas), V(x - w * 1.5 + dx, 0, ZF + bas)], cr, c ? .26 : .17)); }
  // au loin, derrière la vitre : d'autres tours mortes
  for (let a = 0; a < 9; a++) { const x = (a - 4) * 11 + (r() - .5) * 6, h = 12 + r() * 20, z = -50 - r() * 16, y = -16 - k * 6; t.add(cyl(1.4, 1.8, 7), { x, y: y + h / 2, z, sy: h, c: '#1c1428', t: 0 }).add(cyl(0, 2.3, 7), { x, y: y + h + 2.6, z, rz: (r() - .5) * .3, sy: 5.4, c: '#1c1428', t: 0 }); }
  const facade = []; if (c) { const q = new Tas(); mur(q.sous(placer(0, 0, ZA, PI)), -L / 2, L / 2, H, [], th, r, k, 2.6, o.mal); facade.push(o.mobile(q, placer(0, 0, 0), () => {})); } // derrière la caméra : on ne la voit qu'en entrant
  const vues = { // la caméra : devant la scène de combat, et depuis la porte pour les boss
    combat: { pos: V(0, c ? 3.3 : 2.4, c ? 13.4 : 9.6), cible: V(0, 0, 0), fov: 40, foyer: V(0, 1, c ? -3 : -1), dx: 0, dy: 0 },
    seuil: { pos: V(-L / 2 + 1, c ? 2 : 1.7, zp + .6), cible: V(6, c ? 4.2 : 1.6, -5), fov: 52, foyer: V(0, 1, -3), dx: 0, dy: 0 }, approche: { pos: V(2.9, .7, 6.6), cible: V(4.3, 3.9, -3), fov: 56, foyer: V(0, 1, -3), dx: 0, dy: 0 },
  }; if (tel) vues.combat.pos.multiplyScalar(1.5);
  return { boss: c, vues, k, F, facade, choc: V(choc.x, choc.y + choc.h * (c ? .3 : .29), ZF - .16), e: c ? 2.5 : 1.3, bas: choc.y, ZF, porte: V(-L / 2 + .8, 0, zp),
    ambiance(m, mal = m) { return { nuages: 1, cLum: melange('#dcdcff', mal, .3 + k * .3), cOmb: melange(melange(c ? '#3e3560' : '#5b5078', c ? '#2a2148' : '#40345f', k), m, .05 + k * .06), brume: melange('#2a1f3c', m, .1), cielB: melange('#3a2d52', m, .26 + k * .1), cielM: melange(melange('#5b4c78', '#241940', k), m, .42 + k * .06), cielH: melange('#2d2748', '#0a0713', k), nuit: k, bz: [c ? 32 : 22, 110], soleil: V(c ? .22 : .16, .92, -1), lune: V(c ? .3 : .1, c ? .3 : .34, -1), cLune: melange('#f2e6f4', mal, .3 + k * .6), tLune: c ? .974 : .99 }; } };
}

// ---------- Ce qui se passe derrière la vitre ----------
/** Les corbeaux qui passent, les éclairs, et parfois l'un d'eux qui ne voit pas la vitre. dans : le groupe de la salle. */
export function dehors(s, dans, mal, vif) {
  const vols = []; let prochainVol = 1.5, prochainEclair = 4 - s.k * 2, choque = null, foudre = null, flash = 0;
  const passer = () => { const g = volant(mal, (1.1 + Math.random() * .8) * (s.boss ? 1.8 : 1.1)), sens = Math.random() < .5 ? 1 : -1, l = s.boss ? 24 : 12; vols.push({ g, sens, x: -sens * l, l, y: s.bas + Math.random() * (s.boss ? 8 : 3.2) + .8, z: s.ZF - 2.5 - Math.random() * 5, v: (s.boss ? 6 : 3.4) * (1 + Math.random() * .5), d: Math.random() * 9 }); g.rotation.y = sens * PI / 2; dans.add(g); };
  const oter = (g) => { dans.remove(g); g.traverse((x) => x.geometry?.dispose()); };
  const api = {
    flash: () => flash, agite: () => !!choque,
    eclater() { if (foudre) oter(foudre.g); const w = s.F[Math.random() < .6 ? 1 : Math.random() < .5 ? 0 : 2], z = -44, cz = s.vues.combat.pos.z, g = eclair(mal, 30, .62); g.position.set((w.x + (Math.random() - .5) * w.l * .5) * (cz - z) / (cz - s.ZF), -4, z); /* dans l'axe d'une fenêtre */ dans.add(g); foudre = { g, t: 0 }; },
    ecraser() { if (choque) return; choque = { t: 0, vol: volant(mal, s.e * 1.15), mou: null, dx: (Math.random() - .5) * .3 }; dans.add(choque.vol); },
    pas(dt, temps) {
      prochainVol -= dt; if (prochainVol < 0) { passer(); if (Math.random() < s.k) passer(); prochainVol = (9 - s.k * 6) * (.6 + Math.random() * .8); } prochainEclair -= dt; if (prochainEclair < 0) { api.eclater(); prochainEclair = (13 - s.k * 8) * (.7 + Math.random() * .7); }
      for (const v of [...vols]) { v.x += v.sens * v.v * dt; v.g.position.set(v.x, v.y + Math.sin(temps * 1.3 + v.d) * .5, v.z); v.g.maj(temps + v.d); if (v.x * v.sens > v.l) { oter(v.g); vols.splice(vols.indexOf(v), 1); } }
      flash = 0; if (foudre) { foudre.t += dt; const t = foudre.t; flash = t < .12 ? 1 : t < .22 ? .25 : t < .34 ? .7 : Math.max(0, .7 - (t - .34) * 1.5); foudre.g.visible = t < .12 || (t > .22 && t < .42); if (t > 1) { oter(foudre.g); foudre = null; } }
      if (choque) { const c = choque, p = s.choc; c.t += dt; const VOL = 1.05, TIENT = VOL + 1.5, FIN = TIENT + 2.1;
        if (c.t < VOL) { const q = c.t / VOL; c.vol.position.set(p.x + (1 - q) * 5, p.y + (1 - q) * 3.4 + Math.sin(q * 9) * .15, p.z - .3 - (1 - q) ** 1.4 * 17); c.vol.rotation.set(.12, -.26 * (1 - q), Math.sin(q * 11) * .2); c.vol.maj(temps * 1.7); }
        else { if (!c.mou) { oter(c.vol); c.mou = ecrase(mal); c.mou.scale.setScalar(s.e); dans.add(c.mou); vif?.(p); } const q = borne((c.t - TIENT) / (FIN - TIENT), 0, 1), glisse = q * q * .8 + Math.max(0, Math.sin(q * 13)) * .04; c.mou.position.set(p.x + c.dx * q, p.y - glisse * (p.y - s.bas + 1.7 * s.e), p.z); c.mou.rotation.z = -q * .5; c.mou.fissures.visible = q === 0; c.mou.maj(c.t - VOL); if (q >= 1) { oter(c.mou); choque = null; } } }
    },
  }; return api;
}
