// Bustes de l'accueil, montrés à tour de rôle tant que l'élève n'a pas de personnage. Dessinés pendant la fabrication du site.
import { CREATURES, choixDuModele } from '../../rpg/dessin/creatures.js';
import { traitsDuModele } from '../../rpg/dessin/traits.js';
import { ORDRE_ESPECES, couleursDe, dessinerPerso, styleDe } from '../../rpg/personnage.js';

export const getStaticPaths = () => ORDRE_ESPECES.map((espece: string) => ({ params: { espece } }));

export function GET({ params: { espece } }: { params: { espece: string } }) {
  const perso = espece in CREATURES ? { espece, choix: choixDuModele(espece) }
    : { espece, sexe: 'fille', visage: 'franche', traits: traitsDuModele('franche'), coiffure: 'cote' };
  const svg = dessinerPerso(perso, 'b-', { portrait: 'buste' })
    .replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" style="${styleDe(couleursDe(espece, 'fille'))}" `);
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
