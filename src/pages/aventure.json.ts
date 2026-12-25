// Les chapitres publiés, pour la fenêtre « Quêtes et coffres » (scripts/aventure.ts) : elle s'ouvre depuis toutes les pages.
import { COULEURS_LIVRES, COUVERTURES } from '../data/couvertures';
import { NIVEAUX } from '../data/niveaux';
import { chapitres, parNiveau, urlChapitre } from '../lib/chapitres';
import { identifiantsExercices } from '../lib/identifiants';

export async function GET() {
  const tous = await chapitres();
  const liste = NIVEAUX.flatMap((n) => parNiveau(tous, n.id).filter((c) => c.data.publie).map((c, i) => ({
    id: c.id, titre: c.data.titre, url: urlChapitre(c), signe: COUVERTURES[c.id] ?? '∑', couleur: COULEURS_LIVRES[i % COULEURS_LIVRES.length],
    exos: identifiantsExercices(c.data.exercices, c.data.titre).map((x) => `${c.id}-exo-${x}`),
  })));
  return new Response(JSON.stringify(liste), { headers: { 'Content-Type': 'application/json' } });
}
