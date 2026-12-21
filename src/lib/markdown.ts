// Transforme un petit texte Markdown (énoncé, indice, correction…) en HTML,
// avec les formules ($...$) et les blocs spéciaux. Utilisé pour les champs
// des exercices et des énigmes remplis dans le back-office.
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkDirective from 'remark-directive';
import remarkRehype from 'remark-rehype';
import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';
import remarkMikatiques from './directives.mjs';

const processeur = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkDirective)
  .use(remarkMikatiques, { base: import.meta.env.BASE_URL })
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeKatex, { strict: false, trust: (c) => c.command === '\\htmlClass' })
  .use(rehypeStringify, { allowDangerousHtml: true });

export function md(texte?: string | null): string {
  if (!texte) return '';
  return String(processeur.processSync(texte));
}

/** Version « en ligne » : sans le paragraphe <p> autour (pour les choix d'un QCM). */
export function mdLigne(texte?: string | null): string {
  return md(texte).trim().replace(/^<p>([\s\S]*)<\/p>$/, '$1');
}
