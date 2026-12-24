// Décrit la forme des contenus (chapitres, énigmes, pages).
// Si un champ obligatoire manque, la fabrication du site s'arrête
// avec un message qui indique le fichier en cause.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { enIdentifiant } from './lib/identifiants';

const niveaux = z.enum(['6e', '5e', '4e', '3e', '2de', '1re', 'tle']);
const themes = z.enum([
  'nombres-et-calculs', 'algebre', 'fonctions', 'geometrie',
  'grandeurs-et-mesures', 'probabilites-et-statistiques', 'algorithmique',
]);
const texte = z.string().nullish().transform((v) => v ?? '');

const exercice = z.object({
  titre: z.string().nullish(),
  identifiant: z.union([z.string(), z.number()]).nullish().transform(enIdentifiant), // voir lib/identifiants.ts
  difficulte: z.coerce.number().int().min(1).max(3).default(1),
  // libre : correction à lire ; qcm, nombre, vrai-faux : corrigé automatiquement
  type: z.enum(['libre', 'qcm', 'nombre', 'vrai-faux']).default('libre'),
  enonce: z.string(),
  figure: z.string().nullish(),
  choix: z.array(z.string()).nullish(),
  reponse: z.union([z.string(), z.number(), z.boolean()]).nullish(),
  tolerance: z.coerce.number().nullish(),
  unite: z.string().nullish(),
  indice: texte,
  correction: texte,
});

const chapitres = defineCollection({
  // Rangés en 6e/chapitre-1/les-nombres-entiers.md : l'identifiant reste « 6e-les-nombres-entiers »
  // (même adresse, même progression des élèves), quel que soit le dossier.
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/chapitres',
    generateId: ({ entry, data }) => {
      const nom = entry.split('/').pop()!.replace(/\.md$/, '');
      return nom.startsWith(`${data.niveau}-`) ? nom : `${data.niveau}-${nom}`;
    },
  }),
  schema: z.object({
    titre: z.string(),
    niveau: niveaux,
    theme: themes,
    numero: z.coerce.number().int(),
    difficulte: z.coerce.number().int().min(1).max(3).default(1),
    publie: z.boolean().default(false),
    resume: texte,
    fond: z.enum(['paysage', 'croquis']).nullish(), // décor autour de la leçon ; vide : croquis en géométrie, paysage ailleurs
    mise_a_jour: z.coerce.date().nullish(),
    pdf: z.string().nullish(),
    exercices: z.array(exercice).nullish().transform((v) => v ?? []),
    generateurs: z.array(z.string()).nullish().transform((v) => v ?? []),
    fiche: texte,
    pense_bete: texte, // l'essentiel, affiché à côté des exercices
  }),
});

const enigmes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/enigmes' }),
  schema: z.object({
    titre: z.string(),
    // Lundi de la semaine où l'énigme est affichée
    date: z.coerce.date(),
    niveau: z.enum(['collège', 'lycée', 'tous']).default('tous'),
    format: z.enum(['nombre', 'texte']).default('nombre'),
    reponses: z.array(z.union([z.string(), z.number()])).min(1),
    indices: z.array(z.string()).nullish().transform((v) => v ?? []),
    solution: z.string(),
  }),
});

// La minute culture (page Défis) : un texte par semaine, dans l'ordre des numéros ; après le dernier, on reprend au premier.
const culture = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/culture' }),
  schema: z.object({
    titre: z.string(),
    numero: z.coerce.number().int().min(1),
    genre: z.enum(['Le mot', 'Le portrait', 'Le symbole', "L'histoire"]),
    savais: z.string(), // « Le savais-tu ? »
    sources: z.array(z.string()).nullish(), // pour le professeur : non affichées
  }),
});

// Préparation d'un contrôle : la leçon, la fiche et les exercices viennent du chapitre. « ouvert » ouvre le cadenas de l'accueil.
const controles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/controles' }),
  schema: z.object({
    chapitre: z.string(), // identifiant du chapitre, par exemple 4e-les-fractions
    ouvert: z.boolean().default(false),
    date: z.coerce.date().nullish(),
    objectifs: texte,
    conseils: texte,
    pieges: texte,
    remarques: texte,
    sujets: z.array(z.object({ titre: z.string(), fichier: z.string(), corrige: z.string().nullish() })).nullish().transform((v) => v ?? []), // PDF
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ titre: z.string(), description: texte }),
});

export const collections = { chapitres, controles, culture, enigmes, pages };
