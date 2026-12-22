// Image de l'accueil : les cinq espèces côte à côte. Dessinée pendant la fabrication du site.
import { CREATURES, choixDuModele } from '../rpg/dessin/creatures.js';
import { traitsDuModele } from '../rpg/dessin/traits.js';
import { couleursDe, dessinerPerso, styleDe } from '../rpg/personnage.js';

export function GET() {
  const fille = { espece: 'humain', sexe: 'fille', visage: 'franche', traits: traitsDuModele('franche'), coiffure: 'cote' };
  const groupe = [...Object.keys(CREATURES).map((e) => ({ espece: e, choix: choixDuModele(e) })), fille];
  const places: Record<string, number> = { golem: 0, robot: 385, humain: 725, zombie: 1035, nain: 1355 }; // assez écartés pour voir toutes les mains
  groupe.sort((a, b) => places[a.espece] - places[b.espece]);
  const dessins = groupe.map((p) => dessinerPerso(p, `t${p.espece}-`)
    .replace('<svg ', `<svg x="${places[p.espece]}" y="0" width="600" height="975" style="${styleDe(couleursDe(p.espece, 'fille'))}" `));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 0 1810 975">${dessins.join('')}</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
