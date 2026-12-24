// node verifier-repos.mjs sortie.png plan sexe haut:gants:bas[:objet] … : le personnage sans arme sous les 8 angles, une tenue par ligne.
import { sharp } from './navigateur.mjs';
const S = '../../mikatiques/src/rpg/', { mettre } = await import(S + 'objets.js'), P = await import(S + 'personnage.js'), { assembler, PLANS } = await import(S + 'dessin/assembler.js');
const [, , out, plan, ...L] = process.argv, k = plan === 'p' ? .5 : .55, [, , l, h] = PLANS[plan].cadre, W = Math.round(l * k), H = Math.round(h * k);
const img = await Promise.all(L.flatMap((t, r) => [0, 1, 2, 3, 4, 5, 6, 7].map(async (angle) => { const [sexe, haut, gants, bas, objet] = t.split(':'), p = P.nettoyer({ version: 2, espece: 'humain', sexe }); Object.assign(p.apparence, { haut, gants, bas }); const im = await assembler(P.aspect(p, objet ? mettre({}, objet) : {}), { plan, angle });
  return { input: await sharp(Buffer.from(im.data.buffer), { raw: { width: l, height: h, channels: 4 } }).resize(W, H).png().toBuffer(), left: angle * W, top: r * H }; })));
await sharp({ create: { width: W * 8, height: H * L.length, channels: 3, background: '#a9b88f' } }).composite(img).png().toFile(out);
