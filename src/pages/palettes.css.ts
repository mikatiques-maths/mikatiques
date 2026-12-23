// Feuille de style des palettes, fabriquée à partir de data/palettes.json. Écran seulement : l'impression garde ses couleurs.
import { NATURE, PALETTES } from '../data/palettes';

type Couleurs = (typeof PALETTES)[number]['jour'];
const mix = (a: string, n: number, b = 'transparent') => `color-mix(in srgb, ${a} ${n}%, ${b})`;
const variables = (c: Couleurs, nuit: boolean) => Object.entries({
  paper: c.papier, box: c.box, text: c.text, ink: c.ink, muted: c.muted, margin: c.margin, 'line-strong': c.trait, line: mix(c.trait, 40), fluo: mix(c.c1, 45),
  postit: mix(c.c1, nuit ? 7 : 26, c.box), 'postit-rose': mix(c.c2, nuit ? 7 : 24, c.box), pink: c.logo, 'logo-m': c.tete,
  case: c.case, 'fond-bord': c.bord, symbole: mix(c.lien, 42), halo: mix(c.rond, 70), lien: c.lien, piste: c.piste, rond: c.rond, rond2: c.rond2,
  enigme: c.enigme, cours: c.cours, entrainer: c.entrainer, jeux: c.jeux, quetes: c.quetes, controle: c.cours,
  tete: c.tete, 'tete-encre': c.teteEncre, 'tete-case': c.teteCase, c1: c.c1, c2: c.c2, l1: c.l1, l2: c.l2, l3: c.l3, l4: c.l4, l5: c.l5,
}).map(([nom, valeur]) => `--${nom}:${valeur}`).join(';');
const vignette = (c: typeof NATURE.jour) => `--p:${c.paper};--b:${c.bord};--t:${c.tete};--te:${c.teteEncre};--k:${c.case};--x:${c.ink};--g:${c.cours};--d:${c.quetes}`;
const cinq = [1, 2, 3, 4, 5];

const css = `@media screen {
${PALETTES.flatMap((p) => ([['light', p.jour], ['dark', p.nuit]] as const).map(([theme, c]) => { const s = `:root[data-palette='${p.id}'][data-theme='${theme}']`; return `${s},${s} body{${variables(c, theme === 'dark')}}`; })).join('\n')}
${[NATURE, ...PALETTES].map((p) => `.vue-${p.id}{${vignette(p.jour)}}[data-theme='dark'] .vue-${p.id}{${vignette(p.nuit)}}`).join('\n')}
:root[data-palette] .site-head { --ink: var(--tete-encre); --paper: var(--tete); --box: var(--tete-case); --text: var(--tete-encre); --muted: ${mix('var(--tete-encre)', 78, 'var(--tete)')}; --line-strong: ${mix('var(--tete-encre)', 38)}; --margin: var(--tete-encre); --logo-m: var(--tete); background: var(--tete); color: var(--text); backdrop-filter: none; }
:root[data-palette] .site-head .search::placeholder { color: var(--muted); }
:root[data-palette] .classes .classe:nth-child(odd) { --c: var(--c1) !important; }
:root[data-palette] .classes .classe:nth-child(3n) { --c: var(--c2) !important; }
:root[data-palette] .annee { --c: var(--c1) !important; }
:root[data-palette] .annee[data-annee='4e'] { --c: var(--c2) !important; }
:root[data-palette][data-theme='light'] .trace .fait { stroke: var(--ink); }
${cinq.map((i) => `:root[data-palette] .etape:nth-child(5n + ${i}) .livre, :root[data-palette] dialog.ouvert:nth-of-type(5n + ${i}) { --c: var(--l${i}) !important; }`).join('\n')}
}
`;
export const GET = () => new Response(css, { headers: { 'Content-Type': 'text/css; charset=utf-8' } });
