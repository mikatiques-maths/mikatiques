# MikaTiques : le guide

Ce dossier contient tout le site MikaTiques. Ce guide t'explique comment le mettre en ligne, puis comment ajouter du contenu **sans écrire de code**.

- [Partie 1 : mettre le site en ligne (une seule fois)](#partie-1--mettre-le-site-en-ligne-une-seule-fois)
- [Partie 2 : brancher le back-office (une seule fois)](#partie-2--brancher-le-back-office-une-seule-fois)
- [Partie 3 : ajouter du contenu](#partie-3--ajouter-du-contenu)
- [Partie 4 : écrire un chapitre](#partie-4--écrire-un-chapitre)
- [Partie 5 : questions fréquentes](#partie-5--questions-fréquentes)

---

## Partie 1 : mettre le site en ligne (une seule fois)

Le site est hébergé gratuitement par **GitHub Pages**. GitHub garde une copie de ce dossier et fabrique le site automatiquement à chaque modification.

### 1. Créer un compte GitHub

1. Va sur https://github.com/signup.
2. Saisis ton adresse e-mail, choisis un mot de passe et un nom d'utilisateur. Ce nom apparaîtra dans l'adresse du site : `https://ton-nom.github.io/mikatiques/`. Choisis-le sans majuscules ni accents.
3. Confirme ton adresse e-mail avec le code reçu.

### 2. Installer GitHub Desktop

GitHub Desktop est le logiciel officiel qui envoie ce dossier sur GitHub en quelques clics.

1. Télécharge-le sur https://desktop.github.com et installe-le.
2. Ouvre-le et clique sur **Sign in to GitHub.com**, puis connecte-toi dans la page qui s'ouvre.

### 3. Envoyer le dossier sur GitHub

1. Dans GitHub Desktop : menu **File** → **Add local repository…**
2. Clique sur **Choose…** et sélectionne ce dossier `site` (dans `MikaTiques`).
3. Un message dit que ce n'est pas encore un dépôt : clique sur le lien **create a repository**.
4. Dans **Name**, écris `mikatiques`. Laisse le reste et clique sur **Create repository**.
5. Clique sur **Publish repository** (en haut). **Décoche** « Keep this code private » : GitHub Pages gratuit demande un dépôt public. Clique sur **Publish repository**.

### 4. Activer GitHub Pages

1. Va sur https://github.com, ouvre ton dépôt **mikatiques**.
2. Clique sur l'onglet **Settings** (roue dentée), puis dans le menu de gauche sur **Pages**.
3. Sous **Build and deployment** → **Source**, choisis **GitHub Actions**.
4. Clique sur l'onglet **Actions** en haut : la « Mise en ligne » tourne (rond jaune). Si elle ne démarre pas, clique sur **Mise en ligne** à gauche, puis **Run workflow**.
5. Au bout de 2 minutes environ, le rond devient vert. Ton site est en ligne à l'adresse `https://ton-nom.github.io/mikatiques/` (elle est aussi rappelée dans **Settings** → **Pages**).

Si le rond devient rouge, clique dessus pour voir le message d'erreur (souvent un champ obligatoire oublié dans un chapitre).

---

## Partie 2 : brancher le back-office (une seule fois)

Le back-office **Pages CMS** est un site où tu modifies le contenu avec des formulaires. Il est gratuit.

1. Va sur https://app.pagescms.org et clique sur **Sign in with GitHub**.
2. Autorise Pages CMS à accéder à GitHub. Choisis **Only select repositories**, puis le dépôt **mikatiques**, et valide.
3. Ouvre le projet **mikatiques**. À gauche apparaissent : **Chapitres**, **Énigmes de la semaine**, **Pages**, et **Media** (les images).

Chaque fois que tu cliques sur **Save**, le site se met à jour tout seul en 2 minutes environ.

---

## Partie 3 : ajouter du contenu

### Publier un chapitre en préparation

Tes 10 chapitres existent déjà, rangés par niveau et par numéro dans `src/content/chapitres/` (par exemple `6e/chapitre-1/les-nombres-entiers.md`). Les 10 sont publiés, avec leurs exercices.

1. Dans Pages CMS, ouvre **Chapitres** puis le chapitre voulu.
2. Écris le cours dans le champ **Cours** (voir la partie 4).
3. Ajoute des exercices, une fiche de révision, un pense-bête (`pense_bete`, 3 à 5 lignes courtes affichées à côté des exercices), et une date de mise à jour.
4. Coche **Publié**, puis **Save**.

Ouvre le chapitre « Les angles » dans le back-office pour avoir un modèle complet sous les yeux.

### La tour (page Défis)

La tour aux cent étages se règle dans `src/rpg/tour.js` : nombre de cœurs, questions de chaque étage, récompenses tous les dix étages. L'XP est dans `src/rpg/experience.js` (`tour`). Les salles et leurs thèmes sont dans `src/tour/`. Une classe apparaît dans la tour dès que ses exercices à volonté existent ; la couleur de sa corruption se choisit dans `src/tour/corrompre.js` (`DE_CLASSE`).

### La page Niveaux

Chaque chapitre est un livre posé sur un chemin. Un chapitre publié apparaît tout seul en couleur ; les autres sont grisés, jusqu'à 15 par classe (nombre `CHAPITRES_PAR_AN` dans `src/data/niveaux.ts`). Pour annoncer le titre d'un futur chapitre, crée-le sans cocher **Publié** : son titre s'écrit sur le livre gris.

Le dessin de la couverture se choisit dans `src/data/couvertures.ts` (ou demande à Claude). Sans dessin, le livre montre « ∑ ».

### Le menu Paramètres

La roue en haut à droite ouvre une fenêtre : couleurs du site, Ma progression, Mes succès, Dates importantes, Éditeur de formules, Contact. Chaque élève choisit sa palette, elle est gardée sur son appareil. Pour ajouter ou corriger une palette, demande à Claude (`src/data/palettes.json`).

### La page Thèmes

Chaque thème est une galaxie, chaque chapitre publié une planète, sur l'orbite de sa classe. Tout se met à jour tout seul quand tu publies un chapitre : il suffit de choisir son **Thème**. Au-delà de 10 planètes, la page montre une classe à la fois. Couleurs, places et signes des galaxies : `src/data/galaxies.ts`.

### La pièce d'équipement d'un chapitre

Chacun des 10 chapitres offre une pièce unique au personnage de l'élève. Il la gagne quand il a fait la moitié des exercices et qu'il a cliqué sur « Marquer comme travaillé ». Une pièce gagnée reste acquise. Un nouveau chapitre fonctionne sans pièce : demande à Claude d'en dessiner une.

### Les quêtes

Chaque jour, 3 quêtes (10 XP chacune) ; chaque semaine, 3 quêtes (40 XP chacune, et un coffre pour les trois). Elles changent toutes seules et sont les mêmes pour tous les élèves : tu peux donc en parler en classe. La liste et les récompenses sont dans `src/rpg/quetes.js`.

### Les coffres

L'élève gagne un coffre tous les 5 exercices réussis, 5 par jour au plus, et un de plus avec l'énigme de la semaine. Un coffre contient 2 objets qu'il n'a pas encore. Chacun est tiré au sort : commun (60 chances sur 100), rare (28), épique (10) ou légendaire (2). Ces nombres sont en haut de `src/rpg/coffres.js`.

### Les exploits et les titres

Sur le visage, on peut porter **plusieurs marques et accessoires à la fois**, un par endroit (yeux, nez, bouche, oreilles, joue gauche, joue droite, tempe) : au même endroit, le nouveau remplace l'ancien. Les endroits de chaque objet sont dans `src/rpg/objets.js` (OCCUPE). Pour les autres catégories (chapeau, dos, main…), un seul objet à la fois.

La page **Exploits** propose de très longues quêtes (500 exercices, 10 énigmes, 30 jours de travail…). Chacune donne un titre à porter sous le personnage, et parfois une pièce exclusive. Pour changer un nombre ou un titre, demande à Claude : la liste est dans `src/rpg/exploits.js`. Attention : le site est en ligne, un changement peut faire perdre un titre déjà gagné.

L'exploit « 30 énigmes » demande au moins 30 énigmes dans la banque, qui en contient 12.

### Ajouter un exercice

Dans un chapitre, section **Exercices**, clique sur **Add an entry** et choisis le **Type de correction** :

| Type | À remplir |
|---|---|
| Correction à lire | Énoncé, indice, correction |
| QCM | Énoncé, **Propositions du QCM**, et dans **Bonne réponse** le texte exact de la bonne proposition |
| Réponse numérique | Énoncé et **Bonne réponse** (ex. `85`, `3,5` ou `1/2`). Tolérance si la réponse est arrondie |
| Vrai ou faux | Énoncé et **Bonne réponse** : `vrai` ou `faux` |

Les écritures équivalentes sont acceptées automatiquement : `0,5` = `0.5` = `1/2` = `2/4`.

**Remplis aussi « Identifiant fixe » pour chaque nouvel exercice** : un nom court, unique dans le chapitre, par exemple `rapporteur-1`. Les réussites et l'XP des élèves sont attachées à cet identifiant.

- Avec un identifiant, tu peux insérer l'exercice où tu veux : les réussites des autres exercices ne bougent pas.
- Les exercices déjà en ligne n'en ont pas besoin : laisse la case vide.
- Ne change plus un identifiant une fois l'exercice en ligne.
- Pour supprimer ou déplacer un ancien exercice sans identifiant, demande à Claude : cela décalerait les réussites des suivants.

### Exercices générés au hasard

Dans **Exercices générés au hasard**, choisis un ou plusieurs modèles. L'élève reçoit de nouvelles valeurs à chaque clic sur « Un autre ! ».

| Modèle | Niveau |
|---|---|
| Nature d'un angle | 6e |
| Angles adjacents | 6e |
| Angle supplémentaire | 6e |
| Troisième angle d'un triangle | 6e |
| Division euclidienne | 6e |
| Addition de relatifs | 4e |
| Puissances de 10 | 4e |

Pour un nouveau modèle (par exemple sur les fractions), demande à Claude : il s'ajoute dans `src/scripts/generateurs.ts`.

### Ajouter une animation

1. Dépose le fichier `.html` dans `public/animations/` (un nom simple, sans espace ni accent, par exemple `les-fractions.html`).
2. Ajoute une ligne dans `src/data/animations.ts` (copie une ligne existante) : elle apparaît alors dans la page **Animations**.
3. Pour la montrer aussi dans un cours, écris à l'endroit voulu : `::animation{fichier="les-fractions.html" titre="Animation : les fractions"}`

Le plus simple : dépose le fichier et demande à Claude de faire les étapes 2 et 3.

### La page « S'entraîner »

L'élève choisit sa classe, ses chapitres, le type d'exercice (automatismes, problèmes, problèmes ouverts) et la difficulté. Le navigateur fabrique alors une série, avec de nouveaux nombres à chaque fois. La page est un cahier : la liste des exercices à gauche, un exercice à la fois à droite. À la fin, un bilan propose de refaire les exercices ratés avec d'autres nombres. Tu peux aussi imprimer la série, avec ou sans les corrigés.

Les exercices de géométrie ont une figure, dessinée avec les nombres de l'énoncé. Les exercices viennent de 173 modèles écrits à l'avance, dans `src/entrainement/` : le site n'invente pas de nouvelles situations tout seul. Pour en ajouter, par exemple pour un nouveau chapitre, demande à Claude. La commande `npm test` recalcule toutes les égalités des corrigés.

Pour envoyer tes élèves sur un chapitre précis, ajoute son nom à l'adresse : `/entrainement/?chapitre=4e-les-fractions`.

### Modifier les dates importantes (calendrier)

Elles s'affichent tout en bas de l'accueil et dans la page **Dates importantes** (lien en bas de chaque page).

Toutes les dates sont dans `src/data/calendrier.ts`, une ligne par date. Pour une date pas encore officielle, laisse `estimation: true` : le site affiche « date estimée ». Quand elle devient officielle, corrige la date et enlève `estimation: true`. Les dates passées disparaissent toutes seules. Chaque été, ajoute les dates de l'année suivante (ou demande à Claude).

### Ouvrir ou fermer « Se préparer au prochain contrôle »

Le plus simple : dis à Claude « prochain contrôle sur les fractions en 4e, le 15 janvier » ou « contrôle terminé ».

À la main, dans Pages CMS, ouvre **Préparation des contrôles**, puis coche ou décoche **Cadenas ouvert**. Un fichier par chapitre : garde-le après le contrôle, il resservira l'an prochain. La leçon, la fiche et les exercices viennent du chapitre, qui doit être publié. La case de l'accueil montre directement les conseils, les pièges, les remarques et tes sujets d'entraînement en PDF, et renvoie au chapitre pour le reste. Pour ajouter un PDF, donne-le à Claude ou envoie-le dans **Sujets d'entraînement en PDF**. Deux contrôles peuvent être ouverts en même temps (un en 6e, un en 4e).

**N'écris jamais le vrai sujet ici**, même cadenas fermé : les fichiers du site sont publics.

### La page Défis

Elle réunit trois rubriques, semaine par semaine :

- **Le défi du jour** se choisit tout seul, parmi les problèmes des chapitres publiés (6e et 4e). Toute la classe a le même, avec les mêmes nombres. Il donne 15 XP le jour même ; un défi rattrapé plus tard n'en donne pas, mais compte pour les quêtes et les coffres.
- **L'énigme de la semaine** (voir plus bas).
- **La minute culture** : un texte par semaine, dans `src/content/culture/` (« Minute culture » dans le back-office). Ils passent dans l'ordre des numéros. Après le dernier, on reprend au premier. Pour en ajouter un, donne-lui le numéro suivant.

### Ajouter une énigme

Les énigmes changent toutes seules chaque lundi. La banque contient déjà 12 énigmes, jusqu'au 15 février 2027.

1. **Énigmes de la semaine** → **Add an entry**.
2. Choisis le **lundi de publication**, écris l'énoncé, la ou les bonnes réponses, des indices et la solution.
3. **Save**.

La réponse n'apparaît jamais en clair sur le site. La solution est publiée automatiquement dans les « énigmes passées » le lundi suivant.

### Ajouter une image

Dans un champ de texte, insère `![Description de l'image](/images/nom-du-fichier.png)` après avoir envoyé l'image dans **Media**. La description est lue aux élèves malvoyants : décris ce que montre l'image.

---

## Partie 4 : écrire un chapitre

Le cours s'écrit en texte simple, avec quelques repères :

| Tu écris | Résultat |
|---|---|
| `## 1) Titre de partie` | Un grand titre (il apparaît dans le sommaire) |
| `### Sous-titre` | Un titre plus petit |
| `**mot important**` | **mot important** en gras |
| `:fluo[mot]` | Le mot surligné au fluo |
| `- élément` | Une liste à puces |
| `1. étape` | Une liste numérotée |
| `$\frac{3}{4}$` | Une formule (voir ANTISECHE-FORMULES.md) |

### Les encadrés

```
:::definition[Angle]
Un angle est une portion de plan…
:::
```

| Encadré | Aspect |
|---|---|
| `:::definition[Titre]` | Définition, cadre rouge |
| `:::retenir[Titre]` | À retenir, cadre rouge |
| `:::methode[Titre]` | Méthode, cadre rouge, étapes numérotées |
| `:::exemple[Titre]` | Exemple |
| `:::astuce` | Post-it jaune |
| `:::erreur` | Post-it rose « Erreur fréquente » |
| `:::remarque` | Remarque discrète |
| `:::reponse` | Réponse cachée, à déplier (pour les « … » à compléter) |

Un encadré **dans** un autre (par exemple une réponse cachée dans un exemple) : mets **4** deux-points au grand encadré.

```
::::exemple
Calcule l'angle BAD.

:::reponse
98°
:::
::::
```

### Où va chaque encadré sur la page

- La règle (définition, à retenir, méthode) se place à gauche, et l'exemple ou l'astuce **qui la suit** se place en face. Écris donc chaque exemple juste après sa règle.
- « Teste-moi » se fabrique tout seul :
  - les mots en **gras** d'une définition ou d'un « à retenir » deviennent des étiquettes à replacer : mets en gras les mots à savoir, et eux seulement ;
  - les étapes numérotées d'une méthode sont à remettre dans l'ordre ;
  - un exemple avec une `:::reponse` est à refaire.
- Le décor : croquis en géométrie et pour les grandeurs, paysage ailleurs. Pour choisir, champ **Décor autour de la leçon** (`fond: croquis` ou `fond: paysage`).

### GeoGebra, vidéos, animations

```
::geogebra{lien="https://www.geogebra.org/m/mpybybcg" titre="Animation 1"}
::video{lien="https://www.youtube.com/watch?v=XXXXXXX" titre="La vidéo du cours"}
::animation{fichier="mon-animation.html" titre="Manipule la figure" hauteur="450"}
```

Les figures GeoGebra et les vidéos se chargent seulement quand l'élève clique dessus. Pour tes propres animations HTML, dépose le fichier dans le dossier `public/animations/` (dans Pages CMS : **Media**, ou dans GitHub Desktop).

### Formules

Ouvre la page **Éditeur de formules** du site (lien en bas de chaque page) : tape ta formule comme sur une calculatrice et copie le code. Les plus courantes sont dans `ANTISECHE-FORMULES.md`.

---

## Partie 5 : questions fréquentes

**Le site n'a pas changé après mon « Save ».** Attends 2 minutes et recharge la page (Ctrl + F5). Sinon, regarde l'onglet **Actions** du dépôt sur GitHub : un rond rouge indique une erreur, clique dessus pour lire le message.

**J'ai fait une erreur, comment revenir en arrière ?** Sur GitHub, chaque modification est gardée dans l'historique. Demande à Claude de restaurer une version précédente.

**Les élèves ont-ils besoin d'un compte ?** Non. Leur progression reste dans leur navigateur. Elle n'est partagée ni entre appareils ni avec toi, sauf avec le code de sauvegarde de la page « Ma progression ». Leur personnage, leur XP, leurs coffres et leurs exploits sont enregistrés de la même façon et font partie du code.

**Un élève peut-il tricher sur son XP ?** Oui. Sans compte ni serveur, rien ne peut l'empêcher : il peut déclarer un exercice qu'il n'a pas fait, ou modifier sa sauvegarde. L'XP sert à motiver, pas à noter.

**Et mes PDF d'origine ?** Ne mets en téléchargement que des documents dont tu as les droits. Les pages scannées de manuels ne doivent pas être publiées.

**Utiliser mon propre nom de domaine (ex. mikatiques.fr) ?** Achète le domaine chez un registraire (OVH, Gandi… environ 7 à 15 € par an), puis dans GitHub **Settings** → **Pages** → **Custom domain**, saisis-le. Le registraire te demandera d'ajouter 4 lignes « A » et une ligne « CNAME » : la marche à suivre est sur https://docs.github.com/fr/pages/configuring-a-custom-domain-for-your-github-pages-site.

**Est-ce que la réponse de l'énigme est vraiment cachée ?** Sur le site, oui : seule une « empreinte » de la réponse y figure. Mais le dépôt GitHub est public : quelqu'un qui fouille le dépôt peut trouver le fichier de l'énigme. C'est très peu probable pour des élèves.

---

## Pour aller plus loin (technique)

- Prévisualiser le site sur ton ordinateur : `npm install` une fois, puis `npm run dev`, et ouvre http://localhost:4321.
- Fabriquer le site complet (avec la recherche) : `npm run build`, puis `npm run preview`.
- Vérifier la sauvegarde, l'XP et les dessins du personnage : `npm test`.
- L'XP et les niveaux sont dans `src/rpg/experience.js` : le barème (`BAREME`) et la progression des niveaux (`NIVEAUX_XP`) sont tout en haut. Changer le barème ne modifie pas les gains déjà enregistrés ; `AIDES` fixe ce que coûtent les indices et la correction ; changer `NIVEAUX_XP` recalcule le niveau de tous les élèves. Les objets du sac et la façon de les gagner sont dans `src/rpg/objets.js`, leurs images dans `public/objets/` et, portées par le personnage, dans `public/perso/`. L'affichage est dans `src/scripts/xp.ts` et `src/components/BarreXp.astro`.
- Le personnage des élèves est dans `src/rpg/` : `dessin/` contient les espèces, visages, coiffures et équipements (une entrée par option), `personnage.js` ce qui est enregistré, `interface/` l'écran de création. Ne renomme jamais l'identifiant d'une option déjà en ligne : les élèves qui l'ont choisie perdraient ce choix.
- Le site est fait avec Astro (https://astro.build), les formules avec KaTeX, la recherche avec Pagefind.
