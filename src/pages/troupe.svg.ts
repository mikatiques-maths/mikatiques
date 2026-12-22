// Image de l'accueil : les cinq espèces côte à côte. Dessinée pendant la fabrication du site.
import { ANIMAUX } from '../rpg/dessin/animaux.js';
import { DEPART } from '../rpg/dessin/variantes.js';
import { traitsDuModele } from '../rpg/dessin/traits.js';
import { couleursDe, dessinerPerso, styleDe } from '../rpg/personnage.js';

export function GET() {
  const fille = { espece: 'humain', sexe: 'fille', visage: 'franche', traits: traitsDuModele('franche'), coiffure: 'cote' };
  const groupe = [...Object.keys(ANIMAUX).map((e) => ({ espece: e, animal: DEPART[e as keyof typeof DEPART] })), fille];
  const places: Record<string, number> = { lapin: 0, chat: 250, humain: 510, renard: 770, dragon: 1020 };
  const dessins = groupe.map((p) => dessinerPerso(p, `t${p.espece}-`, { equipement: true })
    .replace('<svg ', `<svg x="${places[p.espece]}" y="0" width="600" height="975" style="${styleDe(couleursDe(p.espece, 'fille'))}" `));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 0 1500 975"><style>[data-objet=baton]{display:none}</style>${dessins.join('')}</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
