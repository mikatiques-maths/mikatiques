// Tous les modèles de la page « S'entraîner », et le tirage d'une série.
// Pour en ajouter un : copie un modèle dans le fichier de sa classe (ou crée modeles-3e.ts), puis lance npm test,
// qui recalcule toutes les égalités des corrigés.
import { MODELES_4E } from './modeles-4e.ts';
import { MODELES_4E_SUITE } from './modeles-4e-suite.ts';
import { MODELES_6E } from './modeles-6e.ts';
import { MODELES_6E_SUITE } from './modeles-6e-suite.ts';
import { melanger, parmi, type Difficulte, type Modele, type Question, type Type } from './outils.ts';

export type { Difficulte, Modele, Question, Type };
export const MODELES: Modele[] = [...MODELES_6E, ...MODELES_6E_SUITE, ...MODELES_4E, ...MODELES_4E_SUITE];
export const TYPES: Record<Type, { nom: string; aide: string }> = {
  automatisme: { nom: 'Automatismes', aide: 'des questions courtes, pour aller vite' },
  probleme: { nom: 'Problèmes', aide: 'une situation à comprendre, puis à calculer' },
  ouvert: { nom: 'Problèmes ouverts', aide: 'à toi de trouver la méthode' },
};
export interface Filtres { chapitres: string[]; types: Type[]; difficultes: Difficulte[] }
export interface Exercice { modele: Modele; d: Difficulte; question: Question }

/** Un exercice du même modèle, avec un énoncé qui n'est pas déjà dans la liste donnée, si possible. */
export function tirer(modele: Modele, d: Difficulte, deja: string[] = []): Exercice {
  let question = modele.generer(d);
  for (let i = 0; i < 20 && deja.includes(question.enonce); i++) question = modele.generer(d);
  return { modele, d, question };
}
/** Une série variée : les types demandés à tour de rôle, et le même modèle le moins souvent possible. */
export function serie(f: Filtres, nombre: number): Exercice[] {
  const piles = f.types.map((type) => MODELES.filter((x) => x.type === type && f.chapitres.includes(x.chapitre))).filter((p) => p.length);
  const restes = piles.map((p) => melanger(p)), liste: Exercice[] = [];
  for (let i = 0; piles.length && f.difficultes.length && liste.length < nombre; i = (i + 1) % piles.length) {
    if (!restes[i].length) restes[i] = melanger(piles[i]);
    liste.push(tirer(restes[i].pop()!, parmi(f.difficultes), liste.map((x) => x.question.enonce)));
  }
  return liste.sort((a, b) => a.d - b.d);
}
