// node gros-plan.mjs sortie.png <pose,pose…> sexe:objet+objet[:haut=x;bas=y] … : quelques tenues en grand, une par ligne, une pose par colonne.
import { sharp } from './navigateur.mjs'; import { CREUX } from './poses.js';
const S = '../../mikatiques/src/rpg/', P = await import(S + 'personnage.js'), O = await import(S + 'objets.js'), { assembler } = await import(S + 'dessin/assembler.js');
await import(S + 'dessin/calques-marche.js');
const [, , out, poses, ...L] = process.argv, Q = poses.split(','), k = +(process.env.K ?? .7), W = Math.round(440 * k), H = Math.round(760 * k);
const T = await Promise.all(L.flatMap((t, r) => { const [sexe, obj, app = ''] = t.split(':'), p = P.nettoyer({ version: 2, espece: 'humain', sexe }); Object.assign(p.apparence, Object.fromEntries(app.split(';').filter(Boolean).map((x) => x.split('=')))); let eq = {}; for (const o of obj.split('+').filter(Boolean)) eq = O.mettre(eq, o); const e = { ...P.aspect(p, eq), arme: 'aucune', bouclier: 'aucun' };
  return Q.map(async (pose, i) => { const f = +pose.slice(-1), c = Math.round(CREUX[pose.slice(0, -1)][f] * 4.7 * .91), im = await assembler(e, { pose, cadre: [30, 0 - c, 440, 760] }); return { input: await sharp(Buffer.from(im.data.buffer), { raw: { width: 440, height: 760, channels: 4 } }).resize(W, H).png().toBuffer(), left: i * W, top: r * H }; }); }));
await sharp({ create: { width: W * Q.length, height: H * L.length, channels: 3, background: '#b9d0d8' } }).composite(T).png().toFile(out);
