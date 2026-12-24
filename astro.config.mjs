// @ts-check
// Configuration d'Astro, l'outil qui fabrique le site.
// Tu n'as normalement jamais besoin de modifier ce fichier.
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import remarkDirective from 'remark-directive';
import rehypeKatex from 'rehype-katex';
import remarkMikatiques from './src/lib/directives.mjs';
import rangerLecon from './src/lib/ranger-lecon.mjs';

// Lors de la mise en ligne sur GitHub Pages, l'adresse du site est fournie
// automatiquement (variables SITE et BASE_PATH). En local, on utilise « / ».
const base = process.env.BASE_PATH || '/';
const site = process.env.SITE || 'http://localhost:4321';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  markdown: {
    remarkPlugins: [remarkMath, remarkDirective, [remarkMikatiques, { base }]],
    rehypePlugins: [[rehypeKatex, { strict: false, trust: (c) => c.command === '\\htmlClass' }], rangerLecon],
  },
});
