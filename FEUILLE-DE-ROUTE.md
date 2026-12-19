# Feuille de route de MikaTiques

## Version 1 (faite)

- Site en esprit « cahier » : palette « Stylo bleu », logo « les deux copains », mode tableau noir, mode lecture facilitée (police OpenDyslexic).
- Navigation par niveau (intercalaires) et par thème, recherche, fil d'Ariane, chapitres précédent et suivant.
- Chapitre complet d'exemple : 6e, Les angles. 15 figures redessinées, 7 exercices (QCM, numériques, vrai/faux, à rédiger), 3 exercices générés au hasard, fiche de révision imprimable.
- 9 chapitres prêts à remplir (6e et 4e).
- Énigme de la semaine qui change seule chaque lundi, réponse cachée par empreinte, indices, archive des solutions. 12 énigmes écrites jusqu'au 15 février 2027.
- Jeu de calcul mental chronométré, 3 niveaux, record enregistré.
- Suivi de progression sans compte : chapitres, exercices, favoris, tampons, code de sauvegarde.
- Back-office Pages CMS, mise en ligne automatique, éditeur de formules.

## Prochaines étapes

1. Mettre le site en ligne et brancher le back-office (voir README).
2. ~~Convertir les leçons 6e et 4e~~ (fait le 19/12/2026, figures redessinées dans `outils/figures_chapitres.py`). Leçon « Aires et périmètres » (4e), environ 200 exercices des fiches et section « Animations » (3 animations sur les angles) ajoutés le 19/12/2026.
3. Compléter la banque d'énigmes jusqu'à la fin de l'année scolaire (environ 24 de plus).
4. Ajouter une adresse e-mail de contact.

## Jeux à venir

| Jeu | En ligne | Imprimable |
|---|---|---|
| Tables de multiplication | oui | |
| Fractions (comparer, simplifier, associer) | oui | |
| Repérage dans le plan | oui | |
| Le compte est bon | oui | |
| Pixel art mathématique (coloriage magique) | oui | oui, A4 |
| Dominos mathématiques | oui | oui, planches A4 à découper |
| Memory mathématique | oui | oui, planches A4 à découper |

Pour ajouter un jeu : créer sa page dans `src/pages/jeux/` (en copiant `calcul-mental.astro`), puis passer `disponible: true` dans `src/data/jeux.ts`.

## Idées pour plus tard

- Nouveaux modèles d'exercices générés au hasard pour chaque chapitre (fractions, puissances, aires…).
- Niveaux 5e, 3e et lycée.
- Mode « interro » : 10 questions tirées au hasard dans un chapitre, avec une note.
