// Liste des niveaux et des thèmes du site.
// Pour ajouter un thème : ajoute une ligne dans THEMES, puis ajoute la même
// valeur dans la liste « theme » du fichier .pages.yml (back-office).

export const NIVEAUX = [
  { id: '6e', nom: 'Sixième', court: '6e', couleur: '#F6C945', cycle: 'Collège' },
  { id: '5e', nom: 'Cinquième', court: '5e', couleur: '#F9A26C', cycle: 'Collège' },
  { id: '4e', nom: 'Quatrième', court: '4e', couleur: '#7FB8EA', cycle: 'Collège' },
  { id: '3e', nom: 'Troisième', court: '3e', couleur: '#B3A6E0', cycle: 'Collège' },
  { id: '2de', nom: 'Seconde', court: '2de', couleur: '#7ED3A0', cycle: 'Lycée' },
  { id: '1re', nom: 'Première', court: '1re', couleur: '#F28B8A', cycle: 'Lycée' },
  { id: 'tle', nom: 'Terminale', court: 'Tle', couleur: '#9AAFC7', cycle: 'Lycée' },
] as const;

export const THEMES = [
  { id: 'nombres-et-calculs', nom: 'Nombres et calculs' },
  { id: 'algebre', nom: 'Algèbre et calcul littéral' },
  { id: 'fonctions', nom: 'Fonctions' },
  { id: 'geometrie', nom: 'Géométrie' },
  { id: 'grandeurs-et-mesures', nom: 'Grandeurs et mesures' },
  { id: 'probabilites-et-statistiques', nom: 'Probabilités et statistiques' },
  { id: 'algorithmique', nom: 'Algorithmique' },
] as const;

export type NiveauId = (typeof NIVEAUX)[number]['id'];
export type ThemeId = (typeof THEMES)[number]['id'];

export const niveau = (id: string) => NIVEAUX.find((n) => n.id === id)!;
export const theme = (id: string) => THEMES.find((t) => t.id === id)!;
