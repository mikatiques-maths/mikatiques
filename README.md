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

### Ajouter un exercice

Dans un chapitre, section **Exercices**, clique sur **Add an entry** et choisis le **Type de correction** :

| Type | À remplir |
|---|---|
| Correction à lire | Énoncé, indice, correction |
| QCM | Énoncé, **Propositions du QCM**, et dans **Bonne réponse** le texte exact de la bonne proposition |
| Réponse numérique | Énoncé et **Bonne réponse** (ex. `85`, `3,5` ou `1/2`). Tolérance si la réponse est arrondie |
| Vrai ou faux | Énoncé et **Bonne réponse** : `vrai` ou `faux` |

Les écritures équivalentes sont acceptées automatiquement : `0,5` = `0.5` = `1/2` = `2/4`.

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

### Modifier les dates importantes (calendrier)

Toutes les dates sont dans `src/data/calendrier.ts`, une ligne par date. Pour une date pas encore officielle, laisse `estimation: true` : le site affiche « date estimée ». Quand elle devient officielle, corrige la date et enlève `estimation: true`. Les dates passées disparaissent toutes seules. Chaque été, ajoute les dates de l'année suivante (ou demande à Claude).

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
| `:::definition[Titre]` | Définition, trait bleu |
| `:::retenir[Titre]` | À retenir, cadre rouge |
| `:::methode[Titre]` | Méthode, étapes numérotées |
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

**Les élèves ont-ils besoin d'un compte ?** Non. Leur progression reste dans leur navigateur. Elle n'est partagée ni entre appareils ni avec toi, sauf avec le code de sauvegarde de la page « Ma progression ».

**Et mes PDF d'origine ?** Ne mets en téléchargement que des documents dont tu as les droits. Les pages scannées de manuels ne doivent pas être publiées.

**Utiliser mon propre nom de domaine (ex. mikatiques.fr) ?** Achète le domaine chez un registraire (OVH, Gandi… environ 7 à 15 € par an), puis dans GitHub **Settings** → **Pages** → **Custom domain**, saisis-le. Le registraire te demandera d'ajouter 4 lignes « A » et une ligne « CNAME » : la marche à suivre est sur https://docs.github.com/fr/pages/configuring-a-custom-domain-for-your-github-pages-site.

**Est-ce que la réponse de l'énigme est vraiment cachée ?** Sur le site, oui : seule une « empreinte » de la réponse y figure. Mais le dépôt GitHub est public : quelqu'un qui fouille le dépôt peut trouver le fichier de l'énigme. C'est très peu probable pour des élèves.

---

## Pour aller plus loin (technique)

- Prévisualiser le site sur ton ordinateur : `npm install` une fois, puis `npm run dev`, et ouvre http://localhost:4321.
- Fabriquer le site complet (avec la recherche) : `npm run build`, puis `npm run preview`.
- Le site est fait avec Astro (https://astro.build), les formules avec KaTeX, la recherche avec Pagefind.
