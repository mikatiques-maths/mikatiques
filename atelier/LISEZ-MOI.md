# Atelier des personnages (copie de sauvegarde)

Ces programmes sculptent les personnages, les coupes de cheveux, les habits et les objets du site. Le site n'en a pas besoin pour fonctionner : ils servent à créer ou à modifier des dessins.

**Ne rien modifier ici.** Ce dossier est une copie, refaite à chaque installation de dessins par `exporter.mjs`. L'original est à côté du dépôt, dans `maquettes/creation-wakfu/`.

## Restaurer l'atelier

1. À côté du dossier `mikatiques`, créer `maquettes/creation-wakfu/` et y copier tout ce dossier.
2. Y créer un dossier `calques` et y copier toutes les images de `mikatiques/public/perso/`.
3. Dans `mikatiques`, lancer `npm install`.

## S'en servir (dans `maquettes/creation-wakfu/`)

1. `node rendre.mjs 0/1 cheveux-frise` : dessine les pièces dont le nom commence ainsi (`0/4`, `1/4`… pour partager le travail).
2. `node rendre.mjs fin` : note la place de chaque image.
3. `node exporter.mjs`, puis `node exporter-images.mjs` : installe dans le site.
4. `node foule.mjs 0/1` : refait les 40 visiteurs de la page Jeux, si les dessins ont changé.
5. `node verifier.mjs` : cherche les pièces qui se traversent. `node planche-marche.mjs` et `node gros-plan.mjs` montrent la marche et la course.
