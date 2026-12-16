// Prépare les énigmes pour le site.
// - La bonne réponse n'est jamais écrite en clair dans la page : on n'y met
//   qu'une empreinte (hachage SHA-256). Le navigateur calcule l'empreinte de
//   la réponse de l'élève et compare.
// - La solution n'est publiée qu'une fois la semaine de l'énigme terminée.
import { createHash } from 'node:crypto';
import { getCollection } from 'astro:content';
import { canonique } from './reponses';
import { md } from './markdown';

export const SEL = 'mikatiques';
const SEMAINE = 7 * 24 * 3600 * 1000;

export function empreinte(id: string, reponse: string | number, format: 'nombre' | 'texte') {
  return createHash('sha256').update(`${SEL}:${id}:${canonique(reponse, format)}`).digest('hex');
}

export async function toutesLesEnigmes() {
  const liste = await getCollection('enigmes');
  const maintenant = Date.now();
  return liste
    .sort((a, b) => a.data.date.getTime() - b.data.date.getTime())
    .map((e) => {
      const debut = e.data.date.getTime();
      const terminee = debut + SEMAINE <= maintenant; // au moment de la fabrication du site
      return {
        id: e.id,
        titre: e.data.titre,
        date: e.data.date.toISOString().slice(0, 10),
        niveau: e.data.niveau,
        format: e.data.format,
        enonce: md(e.body),
        indices: e.data.indices.map((i) => md(i)),
        empreintes: e.data.reponses.map((r) => empreinte(e.id, r, e.data.format)),
        terminee,
        solution: terminee ? md(e.data.solution) : '',
      };
    });
}

export const dateFr = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
