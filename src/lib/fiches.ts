// Ce que montre la fiche d'un chapitre (livre de la page Niveaux, planète de la page Thèmes).
import { COUVERTURES } from '../data/couvertures';
import { MODELES } from '../entrainement/modeles';
import { OBJETS, objetDuChapitre } from '../rpg/objets.js';
import { urlChapitre, type Chapitre } from './chapitres';
import { identifiantsExercices } from './identifiants';
import { u } from './url';

export function ficheChapitre(c: Chapitre) {
  const piece = objetDuChapitre(c.id), ids = identifiantsExercices(c.data.exercices, c.data.titre), url = urlChapitre(c);
  return {
    id: c.id, d: c.data, url, signe: COUVERTURES[c.id] ?? '∑',
    piece, nomPiece: piece && OBJETS[piece as keyof typeof OBJETS].nom,
    exos: ids.map((x) => `${c.id}-exo-${x}`),
    liens: [
      { nom: 'Leçon', texte: 'Le cours complet', url },
      ...(ids.length ? [{ nom: 'Exercices', texte: 'Avec indices et corrections', url: `${url}#exercices` }] : []),
      ...(c.data.fiche ? [{ nom: 'Fiche de révision', texte: "L'essentiel à retenir", url: `${url}#fiche` }] : []),
      ...(MODELES.some((m) => m.chapitre === c.id) ? [{ nom: "S'entraîner", texte: 'De nouveaux exercices à volonté', url: `${u('/entrainement/')}?chapitre=${c.id}` }] : []),
    ],
  };
}
