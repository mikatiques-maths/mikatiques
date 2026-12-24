// node exporter.mjs : installe les dessins dans le site, après « rendre.mjs fin ».
// 1. copie les calques dans public/perso ; 2. écrit leur liste, en abrégé, dans src/rpg/dessin/calques.js. Les images toutes faites (objets, bustes) : exporter-images.mjs.
import fs from 'node:fs'; import path from 'node:path'; import { ZONES, PLACES } from './zones.js';
const SITE = '../../mikatiques', DEST = `${SITE}/public/perso`; fs.mkdirSync(DEST, { recursive: true });
const voulus = new Set(fs.readdirSync('calques').filter((f) => f.endsWith('.webp'))); let copies = 0;
for (const f of fs.readdirSync(DEST)) if (!voulus.has(f)) fs.unlinkSync(path.join(DEST, f)); // calque disparu de la maquette
for (const f of voulus) { const a = `calques/${f}`, b = `${DEST}/${f}`, s = fs.statSync(a); if (!fs.existsSync(b) || fs.statSync(b).size !== s.size || fs.statSync(b).mtimeMs < s.mtimeMs) { fs.copyFileSync(a, b); copies++; } }
const L = {}; for (const [cle, p] of Object.entries(PLACES)) { const [, plan, nom, a] = cle.match(/^([cp])-(.+)-(\d)$/); (L[nom] ??= Array(16).fill(''))[(plan === 'p' ? 8 : 0) + +a] = p.map((n) => (n + 200).toString(36).padStart(2, '0')).join(''); }
const lignes = (garde) => Object.keys(L).filter(garde).map((n) => `  '${n}': '${(ZONES[n] ?? []).join(' ')}|${L[n].join(';').replace(/;+$/, '')}',`).join('\n'), MARCHE = (n) => /^x-(marche|course)D/.test(n), DIT = '// Écrit par la maquette (exporter.mjs) : ne pas modifier à la main.\n';
fs.writeFileSync(`${SITE}/src/rpg/dessin/calques.js`, `${DIT}// Pour chaque pièce : ses zones de couleur, puis la place de ses images : corps entier sous 8 angles, puis portrait sous 8 angles. Une place : x, y, largeur et hauteur, en base 36, décalées de 200.\nexport const CALQUES = {\n${lignes((n) => !MARCHE(n))}\n};\n`);
fs.writeFileSync(`${SITE}/src/rpg/dessin/calques-marche.js`, `${DIT}// La marche et la course, à part : seule la page Jeux les charge (avatar.js).\nimport { CALQUES } from './calques.js';\nObject.assign(CALQUES, {\n${lignes(MARCHE)}\n});\n`);
for (const f of ['visage.js', 'tenue.js', 'poses.js']) fs.copyFileSync(f, `${SITE}/src/rpg/dessin/${f}`); // partagés avec le site
console.log(copies, 'copiés,', Object.keys(L).length, 'pièces');
// 4. sauvegarde l'atelier lui-même dans le dépôt, sans les calques (ce sont les images de public/perso). Restaurer : atelier/LISEZ-MOI.md.
const COPIE = `${SITE}/atelier`, LISEZ = fs.existsSync(`${COPIE}/LISEZ-MOI.md`) ? fs.readFileSync(`${COPIE}/LISEZ-MOI.md`) : '';
fs.rmSync(COPIE, { recursive: true, force: true }); fs.cpSync('.', COPIE, { recursive: true, filter: (f) => path.basename(f) !== 'calques' }); fs.writeFileSync(`${COPIE}/LISEZ-MOI.md`, LISEZ);
