// Contrôles annoncés (cadenas ouvert). Contenu : src/content/controles/, un fichier par chapitre.
import { getCollection } from 'astro:content';
import { niveau } from '../data/niveaux';
import { chapitres, urlChapitre } from './chapitres';

/** Les contrôles ouverts, avec les liens vers les parties de leur chapitre. */
export async function controlesOuverts() {
  const tous = await chapitres();
  return (await getCollection('controles', (c) => c.data.ouvert)).map(({ id, data }) => {
    const chapitre = tous.find((c) => c.id === data.chapitre && c.data.publie);
    if (!chapitre) throw new Error(`Contrôle « ${id} » : le chapitre « ${data.chapitre} » n'existe pas ou n'est pas publié.`);
    const url = urlChapitre(chapitre), d = chapitre.data;
    return {
      data,
      niveau: d.niveau,
      titre: `${d.titre} (${niveau(d.niveau).court})`,
      quand: data.date ? `le ${data.date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })}` : 'bientôt',
      liens: [
        { nom: 'Leçon', texte: 'Le cours du chapitre', url },
        ...(d.fiche ? [{ nom: 'Fiche de révision', texte: 'L\'essentiel à retenir', url: `${url}#fiche` }] : []),
        ...(d.exercices.length ? [{ nom: 'Exercices', texte: 'Avec indices et corrections', url: `${url}#exercices` }] : []),
      ],
    };
  });
}
