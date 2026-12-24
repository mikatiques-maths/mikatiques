// planche d'essai : coiffures x 8 angles avec le rapporteur. node essai-rapporteur.mjs sortie.png [coiffe] [prefixe]
import { sharp } from './base.mjs'; import fs from 'node:fs'; import { ZONES } from './zones.js';
const [, , out, coiffe = 'rapporteur', pre = 'cheveux'] = process.argv;
const P = Object.assign({}, (await import('./zones.js')).PLACES, ...['calques', process.env.SORTIE ?? 'calques'].flatMap((d) => fs.readdirSync(d).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(d + '/' + f)))));
const CO = { peau: [233, 179, 132], cheveux: [47, 179, 168], tissu1: [224, 90, 40], tissu2: [230, 170, 50] };
const L0 = process.env.COUPES?.split(',') ?? ['pics', 'queue', 'carre', 'couettes', 'nattes', 'cascade', 'boucles', 'crete'], X0 = 100, Y0 = 60, W = 300, H = 270;
const img = await Promise.all(L0.flatMap((c, r) => [0, 1, 2, 3, 4, 5, 6, 7].map(async (a) => {
  const o = Buffer.alloc(W * H * 4), z = new Float32Array(W * H).fill(-1);
  for (const n of ['tete-ovale-garcon', `${pre}-${c}`, `coiffe-${coiffe}${c === 'boucles' && P[`c-coiffe-${coiffe}-gros-${a}`] ? '-gros' : ''}`]) { const k = `c-${n}-${a}`, p = P[k]; if (!p) continue; const Z = (/^(cheveux|sous|cache)-/.test(n) ? ['cheveux', 'tissu2'] : ZONES[n]) ?? (n.startsWith('tete') ? ['peau'] : []), d = await sharp((fs.existsSync(`calques/${k}.webp`) ? 'calques' : process.env.SORTIE) + `/${k}.webp`).ensureAlpha().raw().toBuffer(), [x, y, l, h] = p, f = l * h * 4;
    for (let v = 0; v < h; v++) for (let u = 0; u < l; u++) { const q = (v * l + u) * 4, X = x + u - X0, Y = y + v - Y0; if (d[q + 3] < 128 || X < 0 || Y < 0 || X >= W || Y >= H) continue; const s = Y * W + X, pr = d[q + f * (d.length / f - 1)]; if (pr <= z[s]) continue; z[s] = pr; for (let c = 0; c < 3; c++) o[s * 4 + c] = Math.min(255, d[q + c] + Z.reduce((t, g, i) => t + d[q + f * (i + 1) + c] * CO[g][c] / 255, 0)); o[s * 4 + 3] = 255; } }
  return { input: await sharp(o, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer(), left: a * W, top: r * H };
})));
await sharp({ create: { width: W * 8, height: H * L0.length, channels: 3, background: '#54607a' } }).composite(img).png().toFile(out);
