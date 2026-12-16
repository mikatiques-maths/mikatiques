// Outils pour lister les chapitres.
// Le nom du fichier donne l'adresse : « 6e-les-angles.md » → /niveaux/6e/les-angles/
import { getCollection, type CollectionEntry } from 'astro:content';
import { NIVEAUX } from '../data/niveaux';
import { u } from './url';

export type Chapitre = CollectionEntry<'chapitres'>;

export const slugChapitre = (c: Chapitre) => c.id.replace(new RegExp(`^${c.data.niveau}-`), '');
export const urlChapitre = (c: Chapitre) => u(`/niveaux/${c.data.niveau}/${slugChapitre(c)}/`);

const rangNiveau = (id: string) => NIVEAUX.findIndex((n) => n.id === id);

/** Tous les chapitres, triés par niveau puis par numéro. */
export async function chapitres(): Promise<Chapitre[]> {
  const liste = await getCollection('chapitres');
  return liste.sort((a, b) => rangNiveau(a.data.niveau) - rangNiveau(b.data.niveau) || a.data.numero - b.data.numero);
}

export const parNiveau = (liste: Chapitre[], niveau: string) => liste.filter((c) => c.data.niveau === niveau);
export const parTheme = (liste: Chapitre[], theme: string) => liste.filter((c) => c.data.theme === theme);
