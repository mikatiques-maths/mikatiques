// Page Thèmes : une galaxie par thème. x, y : place (%) ; taille en pixels ; signes : la poussière d'étoiles de la galaxie.
import type { ThemeId } from './niveaux';
interface Galaxie { couleur: string; x: number; y: number; taille: number; bras: number; pente: number; signes: string[] }
export const GALAXIES: Record<ThemeId, Galaxie> = {
  'nombres-et-calculs': { couleur: '#F2C862', x: 27, y: 44, taille: 430, bras: 3, pente: -14, signes: [...'0123456789+−×÷=%'] },
  geometrie: { couleur: '#7FCB92', x: 61, y: 34, taille: 330, bras: 2, pente: 16, signes: [...'△□○◇∠⊥∥⬡'] },
  'grandeurs-et-mesures': { couleur: '#F0966B', x: 81, y: 64, taille: 290, bras: 2, pente: -20, signes: ['cm', 'm²', 'L', 'kg', 'h', 'km', 'cm³'] },
  algebre: { couleur: '#E78FB3', x: 51, y: 75, taille: 240, bras: 2, pente: 10, signes: [...'xyab=()²'] },
  fonctions: { couleur: '#74C6DB', x: 89, y: 22, taille: 230, bras: 3, pente: 22, signes: ['f', 'x', 'f(x)', '↗', '↘', 'y'] },
  'probabilites-et-statistiques': { couleur: '#B69AF0', x: 10, y: 82, taille: 230, bras: 2, pente: -8, signes: ['?', '%', '½', '⅙', '⚀', '⚂', '⚄', 'p'] },
  algorithmique: { couleur: '#9DB6D0', x: 32, y: 86, taille: 220, bras: 4, pente: 14, signes: ['0', '1', '{', '}', 'si', '→', '<', '>'] },
};
export const COULEURS_PLANETES = ['#C9654A', '#4E93A6', '#8C6BB0', '#B9893A', '#5D9A5F', '#C0587F'];
