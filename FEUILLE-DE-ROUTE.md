# Feuille de route de MikaTiques

## Version 1 (faite)

- Site en esprit « cahier » : palette « Stylo bleu », logo « les deux copains », mode tableau noir. Le mode lecture facilitée (« Aa », police OpenDyslexic) a été retiré en décembre 2026 à la demande de l'auteur.
- Navigation par niveau (intercalaires) et par thème, recherche, fil d'Ariane, chapitres précédent et suivant.
- Chapitre complet d'exemple : 6e, Les angles. 15 figures redessinées, 7 exercices (QCM, numériques, vrai/faux, à rédiger), 3 exercices générés au hasard, fiche de révision imprimable.
- 9 chapitres prêts à remplir (6e et 4e).
- Page « Défis » (23/12/2026) : défi du jour (15 XP), énigme de la semaine et minute culture (12 textes), semaine par semaine. Page : `src/pages/enigme/index.astro` ; choix du défi : `src/entrainement/defi.ts` ; textes : `src/content/culture/`.
- Énigme de la semaine qui change seule chaque lundi, réponse cachée par empreinte, indices, archive des solutions. 12 énigmes écrites jusqu'au 15 février 2027.
- Jeu de calcul mental chronométré, 3 niveaux, record enregistré.
- Suivi de progression sans compte : chapitres, exercices, favoris, tampons, code de sauvegarde.
- Back-office Pages CMS, mise en ligne automatique, éditeur de formules.

## Prochaines étapes

1. Mettre le site en ligne et brancher le back-office (voir README).
2. ~~Convertir les leçons 6e et 4e~~ (fait le 19/12/2026, figures redessinées dans `outils/figures_chapitres.py`). Leçon « Aires et périmètres » (4e), environ 200 exercices des fiches et section « Animations » (3 animations sur les angles) ajoutés le 19/12/2026.
3. Compléter la banque d'énigmes jusqu'à la fin de l'année scolaire (environ 24 de plus).
4. Ajouter une adresse e-mail de contact.

## Aventure (système RPG)

1. Création et sauvegarde du personnage : fait le 22/12/2026, en ligne. Fille ou garçon, couleurs libres, avatar dans le menu. Dessins refaits ensuite : voir « Nouveau style des personnages ».
2. Expérience et niveaux : fait le 22/12/2026, en ligne. Exercice corrigé 25 XP, exercice libre 12 XP, énigme 60 XP, calcul mental 12 XP par palier, exercices à volonté 3 XP (24 par jour au plus). Niveau 2 à 70 XP, puis 84, 98, 112… jusqu'au niveau 50, le maximum (19 894 XP en tout).
3. Inventaire et équipements : fait le 22/12/2026, en ligne. 97 objets dessinés. Se gagnent déjà : 11 par les niveaux (2 à 50) et 10 par les chapitres (moitié des exercices faits, puis « Marquer comme travaillé »). 9 autres se gagnent par les exploits. Les 67 derniers sont dans les coffres.
4. Coffres et raretés : fait le 22/12/2026, en ligne. Un coffre tous les 5 exercices, 5 par jour au plus, plus celui de l'énigme. 67 objets, 4 raretés, jamais de doublon.
5. Quêtes quotidiennes et hebdomadaires : fait le 22/12/2026, en ligne. 3 par jour (10 XP), 3 par semaine (40 XP, et un coffre pour les trois), les mêmes pour tous. Quêtes et coffres sont aussi résumés à droite de presque toutes les pages (grand écran) et sur l'accueil.
6. Exploits et titres : fait le 22/12/2026, en ligne. Page « Exploits », 5 familles, 16 titres, 9 pièces exclusives, compteur d'exercices à volonté (30 par jour au plus).
7. Quêtes pédagogiques et récompenses de chapitre (demande plus de questions corrigées automatiquement).

À décider au plus vite : le nom de domaine. La sauvegarde des élèves est liée à l'adresse du site, et serait perdue en cas de changement.

## Page « S'entraîner »

Faite le 22/12/2026, en ligne : 173 modèles d'exercices corrigés par le site, pour les 10 chapitres, avec 3 types et 3 difficultés. À faire : ajouter des modèles avec chaque nouveau chapitre.

## Page « Jeux » : la fête foraine

En ligne depuis le 24/12/2026. Le personnage de l'élève marche (ou court, si c'est loin) de stand en stand, parmi des visiteurs tirés au hasard parmi 40. De jour en thème clair, de nuit en thème sombre.

| Attraction | État |
|---|---|
| Calcul mental chrono (mât de force) | jouable ; mêmes records et même XP que `/jeux/calcul-mental/`, qui existe toujours |
| Saute-multiples, Ballons de fractions | jouables ; 10 XP la première fois qu'on atteint 5, 10, 15 et 20 points (`BAREME`, dans `src/rpg/experience.js`) |
| Memory du sac | jouable ; record enregistré, pas d'XP (détente) |
| Pixel art | stand fermé : la feuille à imprimer reste à faire |
| 10 autres idées | affiches de la palissade « Bientôt à la fête » |

- Liste des attractions et des affiches : `src/data/jeux.ts`, avec la marche à suivre pour ajouter un jeu.
- Code : `src/components/Fete.astro`, `src/fete/` (`fete.js` : promenade ; `questions.js` : questions, avec leurs tests ; `jeux/` : un fichier par jeu ; `dessins.js` : stands et décor ; `plan.js` : places), `src/styles/fete.css`.
- Images de la marche : `public/perso/c-x-marcheD…` et `c-x-courseD…`, listées dans `src/rpg/dessin/calques-marche.js`. Visiteurs : `public/fete/`, fabriqués par `atelier/foule.mjs`.
- Seul le calcul mental compte pour les quêtes « calcul mental » et l'écusson « Éclair ».
- Autres idées notées avant la fête : repérage dans le plan, le compte est bon, tables de multiplication.

## Idées pour plus tard

- Nouveaux modèles d'exercices générés au hasard pour chaque chapitre (fractions, puissances, aires…).
- Niveaux 5e, 3e et lycée.
- Mode « interro » : 10 questions tirées au hasard dans un chapitre, avec une note.

## Personnage en situation (décembre 2026)

Le personnage de l'élève apparaît en entier dans la colonne de droite, dans une position qui dépend de la page. Positions : `src/rpg/dessin/poses.js`. Choix de la scène selon la page : `src/components/ScenePersonnage.astro`. Il n'est visible que sur les écrans d'au moins 1500 px. En ligne depuis le 23 décembre 2026.

## Nouveau style des personnages (décembre 2026)

Humains seulement, une vraie version fille et une vraie version garçon de chaque visage, coupe de cheveux et habit. 14 coupes par sexe (la troisième série est dans `atelier/coupes.mjs`). 249 objets à gagner, dont des hauts (`h-…`), des pantalons (`p-…`) et des chaussures (`c-…`) qui remplacent l'habit choisi à la création (`atelier/objets-habits.mjs`), et des clins d'œil aux films, séries, BD et mangas (`atelier/objets-clins.mjs`). Les images sont des calques (`public/perso/`) assemblés dans le navigateur : `src/rpg/dessin/assembler.js` et `pieces.js`. Elles sont fabriquées par l'atelier `maquettes/creation-wakfu/`, hors du dépôt, dont une copie est dans `atelier/` (voir son `LISEZ-MOI.md`). Un humain d'avant est converti (`src/rpg/conversion.js`) ; un élève qui avait un robot, un nain, un golem, un zombie ou un animal garde son XP, ses objets et son titre, et crée un nouveau personnage. Page Niveaux : le personnage saute de livre en livre (`src/scripts/sauteur.ts`).

## Menu Paramètres et palettes (décembre 2026)

La roue en haut à droite remplace le soleil, « Aa », « Ma progression » et le bonhomme. Fenêtre `src/components/Parametres.astro` : catégories à gauche, contenu à droite. « Couleurs du site » : jour, nuit et 21 palettes (« Nature » par défaut). Les autres catégories sont les vraies pages du site, affichées sans leur menu (`data-cadre`, posé dans `Base.astro`). Palettes : `src/data/palettes.json`, relevées dans le PDF de l'auteur par `maquettes/parametres-outils/relever.py` ; elles deviennent `/palettes.css` (`src/pages/palettes.css.ts`). La page Thèmes reste toujours la nuit étoilée.

## Page Thèmes (décembre 2026)

Une galaxie par thème, puis un soleil et une planète par chapitre (une orbite par classe). `src/components/UniversThemes.astro` sert à `/themes/` et à `/themes/geometrie/`… (l'adresse suit les voyages, le bouton retour marche) ; `Planete.astro` ; styles : `src/styles/themes.css` ; réglages : `src/data/galaxies.ts`. Anneau = exercices réussis ; drapeau = chapitre « travaillé ». La fiche d'un chapitre est commune avec la page Niveaux (`src/lib/fiches.ts`, `src/scripts/fiches.ts`). Idées non retenues : un arbre, un village.

## Page de leçon (décembre 2026)

La leçon est posée sur une feuille unie : règle à gauche, exemple en face (rangement fait à la fabrication : `src/lib/ranger-lecon.mjs`). Un stylo ne garde que le rouge (définitions, propriétés, méthodes) ou le vert (exemples) : `src/components/Stylo.astro`, `src/scripts/stylo.ts`. « Teste-moi » change ce qu'on voit en défis, sans XP : `src/scripts/defis.ts`, réponses acceptées et intrus dans `src/lib/etiquettes.mjs`. Décor immobile dans les marges, croquis ou paysage selon la leçon (`src/components/FondLecon.astro`, champ `fond`). Coffre et quêtes du jour en petit à droite, derrière un bouton sur les écrans étroits (`discret` dans `Base.astro`). Styles : `src/styles/lecon.css`. Idées non retenues : un tableau noir, une carte mentale, un manuel, un grimoire, un sentier ; un bouton « Méthodes » seul. Idées gardées pour plus tard : marquer une notion « à revoir », imprimer une seule couleur.

## Le cahier d'entraînement (décembre 2026)

La page « S'entraîner » est un cahier ouvert : choix puis liste à gauche, un exercice à la fois à droite, bilan à la fin. Page : `src/pages/entrainement.astro` ; styles : `src/styles/cahier.css` ; page qui tourne : `src/scripts/tourner.ts` (durée : `DUREE`). La correction et l'XP restent dans `src/scripts/exercices.ts`. Les quêtes ne sont plus affichées à côté de cette page (elles comptent toujours).

## Page Niveaux (décembre 2026)

Choix de la classe, puis un chemin de livres : un par chapitre, 15 par classe, les futurs grisés. `src/components/CheminNiveaux.astro` sert à `/niveaux/` et à `/niveaux/6e/`… ; styles : `src/styles/niveaux.css` ; couvertures : `src/data/couvertures.ts`. Médaille = chapitre marqué « travaillé » ; marque-page = exercices réussis ; le personnage est sur le premier chapitre pas encore travaillé. Le fond animé est partagé avec l'accueil (`FondMaths.astro`, `decor.css`). Du livre à la page choisie (`src/scripts/entrer.ts`) : « Leçon », « Exercices » et « Fiche » agrandissent la page jusqu'à devenir la feuille du cours ; « S'entraîner » tourne la page et le livre devient le cahier (styles partagés : `bureau.css`). Idées non retenues : une carte au trésor, une étagère.

## Se préparer au prochain contrôle (décembre 2026)

Case de l'accueil sous le personnage, avec un cadenas. Contenu : `src/content/controles/` (un fichier par chapitre, `ouvert: true` ouvre le cadenas) ; règles : `src/lib/controles.ts`. Tout se lit dans la case agrandie, sans page à part : liens vers la leçon, la fiche et les exercices du chapitre, puis sujets en PDF (`public/sujets/`), conseils, pièges et remarques. Aucun contrôle pour le moment : le dossier est vide.

## Nouvel accueil (décembre 2026)

Le buste du personnage au centre, les rubriques autour (énigme à résoudre sur place, remplacée par le défi du jour une fois trouvée, avec un petit bouton pour passer de l'une à l'autre, Cours, S'entraîner, Jeux, Quêtes et coffres), sur un fond de symboles animés. Page : `src/pages/index.astro` ; styles et couleurs : `src/styles/accueil.css`. Les classes proposées dans « Cours » sont celles qui ont des chapitres : rien à changer en ajoutant un niveau. Un clic sur une case l'agrandit en petit menu (`src/components/MenuCase.astro`) : classe puis livres des chapitres (les mêmes que page Niveaux : `src/components/Livre.astro`, `LivreOuvert.astro`, `src/scripts/livre.ts`), réglages d'une série d'exercices, jeux et animations disponibles, quêtes et coffres. Le personnage du centre ouvre son inventaire (`src/rpg/interface/inventaire.js`), enregistré à chaque objet ; la page de création ne s'ouvre plus que par « Modifier mon personnage ». En ligne depuis le 23 décembre 2026.

## Case « Jeux » de l'accueil (décembre 2026)

Les jeux jouables en logos (dessins : `ICONES` de `src/fete/dessins.js`) et un bouton vers la fête foraine. Un rideau de chapiteau se ferme sur l'accueil et s'ouvre sur la page Jeux : `src/scripts/chapiteau.ts`, styles « Arrivée » de `src/styles/global.css`. Les animations à manipuler restent dans le menu « Animations ».

Case « S'entraîner » : « C'est parti ! » change la case en cahier fermé (étiquette : classe, chapitre, difficulté), qui se pose sur le bureau et s'ouvre sur la page S'entraîner : `src/scripts/cahier.ts`, styles dans `src/styles/accueil.css`.

## Inventaire sur podium (décembre 2026)

« Mon personnage », sur l'accueil : le héros sur un socle qui tourne, 12 emplacements autour de lui (dont les cadres), et à droite les objets de l'emplacement choisi : ceux de l'élève d'abord, puis ceux à gagner, par façon de les gagner et du plus rare au plus commun. La couleur montre la rareté. Page : `src/components/Inventaire.astro` ; rangement : `src/rpg/rangement.js` ; clics et sauvegarde : `src/rpg/interface/inventaire.js` ; styles : `src/styles/inventaire.css`. Un nouvel objet s'y range tout seul.

## Statistiques de visite (décembre 2026)

GoatCounter, sans cookie : https://mikatiques.goatcounter.com. Le site envoie lui-même la visite (`src/lib/compteur.ts`, `src/scripts/compteur.ts`) : la page, son titre, le nom du site d'origine, la largeur d'écran. Leur programme officiel n'est pas utilisé, il envoie aussi les mots cherchés. Refus possible dans les mentions légales, à tenir à jour si on compte autre chose. Rien n'est compté en local.

## Cadres du portrait et plaque de niveau (décembre 2026)

Le portrait de l'accueil gagne un cadre aux niveaux 10, 20, 25, 40 et 50, avec une plaque de niveau assortie. Quatre familles ; « maths » est portée d'office et suit le niveau, l'élève peut en changer (ou remettre un ancien cadre, ou essayer les suivants) dans « Mon personnage », emplacement « Cadres ». Règles et noms : `src/cadres/regles.js` ; dessins : un fichier par famille à côté ; affichage : `src/scripts/cadre.ts` ; choix et essai : `src/cadres/onglet.js` ; vignettes : `src/pages/cadres/[id].svg.ts`. Les paliers et les identifiants ne doivent plus changer.

## Objets clins d'œil aux mangas (décembre 2026)

88 objets de plus (`src/rpg/objets.js`), avec deux nouvelles places sur le personnage : marque et accessoire. 76 sortent des coffres ; 12 sont réservés aux quêtes de la semaine (`quete` dans `src/rpg/objets.js`), une par semaine quand les trois sont réussies. Noms et symboles inventés : ne pas reprendre ceux des œuvres. En ligne depuis le 23 décembre 2026.
