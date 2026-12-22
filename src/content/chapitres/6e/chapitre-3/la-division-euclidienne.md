---
titre: La division euclidienne
niveau: 6e
theme: nombres-et-calculs
numero: 3
difficulte: 1
publie: true
mise_a_jour: 2026-12-19
resume: Poser une division euclidienne, trouver le quotient et le reste, et l'utiliser pour partager ou faire des groupes.
exercices:
  - titre: Effectuer et traduire
    difficulte: 1
    type: libre
    enonce: |
      1. Effectue sur ton cahier les divisions euclidiennes de : a) 564 par 18 ; b) 278 par 25 ; c) 657 par 254.
      2. Traduis chacune de ces divisions par une égalité.
    indice: L'égalité s'écrit « dividende = diviseur × quotient + reste ».
    correction: |
      a) $564 = 18 \times 31 + 6$ (quotient 31, reste 6)

      b) $278 = 25 \times 11 + 3$ (quotient 11, reste 3)

      c) $657 = 254 \times 2 + 149$ (quotient 2, reste 149)
  - titre: Poser des divisions
    difficulte: 2
    type: libre
    enonce: |
      Pose et effectue les divisions euclidiennes suivantes :

      a) 98 par 17 $\quad$ b) 239 par 16 $\quad$ c) 4 789 par 21 $\quad$ d) 1 523 par 99
    correction: |
      a) $98 = 17 \times 5 + 13$

      b) $239 = 16 \times 14 + 15$

      c) $4\,789 = 21 \times 228 + 1$

      d) $1\,523 = 99 \times 15 + 38$
  - titre: À la cantine
    difficulte: 1
    type: libre
    enonce: |
      228 élèves mangent à la cantine ce midi. Ils remplissent des tables de 8.
      1. Combien de tables seront complètes ?
      2. Combien d'élèves mangeront à la table incomplète ?
    correction: |
      $228 = 8 \times 28 + 4$.
      1. **28 tables** seront complètes.
      2. **4 élèves** mangeront à la table incomplète.
  - titre: Les tickets de tombola
    difficulte: 1
    type: libre
    enonce: |
      Pour financer un séjour à la montagne avec ses 25 élèves de 6e, le professeur d'EPS leur distribue 183 tickets de tombola à vendre. Chaque élève reçoit le même nombre de tickets.
      1. Combien de tickets chaque élève reçoit-il ?
      2. Le professeur vendra lui-même les tickets restants. Combien va-t-il en vendre ?
    correction: |
      $183 = 25 \times 7 + 8$.
      1. Chaque élève reçoit **7 tickets**.
      2. Le professeur en vendra **8**.
  - titre: Le trésor des pirates
    difficulte: 2
    type: libre
    enonce: |
      L'équipage de Baggy le Clown a trouvé un trésor de 140 pièces d'or. Baggy, le capitaine, dit aux 24 pirates présents : « Comme je suis généreux, je partage équitablement les 140 pièces entre vous et je ne prendrai que ce qu'il reste ! »

      Baggy est-il aussi généreux qu'il le dit ?
    indice: Effectue la division euclidienne de 140 par 24, puis compare le quotient et le reste.
    correction: |
      $140 = 24 \times 5 + 20$. Chaque pirate reçoit 5 pièces… et Baggy garde les **20 pièces** restantes !
      Il n'est **pas** si généreux : il garde quatre fois plus que chaque pirate.
  - titre: Le stylo qui a fui
    difficulte: 3
    type: nombre
    enonce: |
      Mylo a effectué une division euclidienne, mais son stylo a fui. On lit encore : le dividende est **1 632**, le quotient est **70** et le reste est **22**.
      Retrouve le diviseur.
    reponse: 23
    indice: 'Enlève le reste au dividende : ce qui reste est égal à « diviseur × 70 ».'
    correction: |
      $1\,632 - 22 = 1\,610$ et $1\,610 \div 70 = 23$. Le diviseur est **23**.

      Vérification : $23 \times 70 + 22 = 1\,632$, et $22 < 23$.
  - titre: Le minuteur
    difficulte: 3
    type: libre
    enonce: |
      Le minuteur qui a servi à Carl pour cuire ses œufs est resté enclenché ; quand il s'en aperçoit, il indique 14 837 secondes.
      Convertis cette durée en heures, minutes et secondes.
    indice: 1 h = 3 600 s et 1 min = 60 s.
    correction: |
      $14\,837 = 3\,600 \times 4 + 437$ : cela fait 4 h et 437 s.

      $437 = 60 \times 7 + 17$ : 437 s, c'est 7 min et 17 s.

      Le minuteur indique **4 h 7 min 17 s**.
  - titre: Les sauts du kangourou
    difficulte: 2
    type: nombre
    unite: sauts
    enonce: Un kangourou bondit en faisant des sauts de 190 cm. Il ne lui manque plus que 120 cm pour avoir parcouru 10 000 cm. Combien de sauts a-t-il déjà effectués ?
    reponse: 52
    correction: |
      Il a déjà parcouru $10\,000 - 120 = 9\,880$ cm, et $9\,880 \div 190 = 52$. Il a fait **52 sauts**.
  - titre: Les cours de salsa
    difficulte: 3
    type: libre
    enonce: |
      Joshua voudrait prendre des cours de salsa, **deux heures par semaine** toute l'année. Voici les tarifs de l'école de danse :

      | À l'année | À la carte |
      |---|---|
      | 1 h par semaine : 275 € | 1 ticket pour une heure : 8 € |
      | 2 h par semaine : 475 € | 1 carnet de 10 tickets : 70 € |
      | 3 h par semaine : 575 € | 1 carnet de 20 tickets : 125 € |

      1. Combien y a-t-il de semaines dans une année ?
      2. Quelle formule lui reviendra le moins cher ?
    indice: Une année compte 365 jours, et une semaine 7 jours.
    correction: |
      1. $365 = 7 \times 52 + 1$ : il y a **52 semaines** dans une année.
      2. À l'année : **475 €**. À la carte, il lui faut $52 \times 2 = 104$ heures, soit 5 carnets de 20 et 4 tickets : $5 \times 125 + 4 \times 8 = 657$ €.

      La formule **à l'année (475 €)** est la moins chère.
  - titre: Toujours la même division
    difficulte: 2
    type: libre
    enonce: |
      1. Effectue la division euclidienne de 367 par 15.
      2. Réponds aux problèmes en t'aidant de la question 1.
         - **Problème 1 :** à la cantine, on veut distribuer un gâteau à chacun des 367 élèves. Les gâteaux sont vendus par paquets de 15. Combien faut-il prévoir de paquets ?
         - **Problème 2 :** avec 367 caramels, on fait des paquets de 15. Combien restera-t-il de caramels ?
         - **Problème 3 :** on répartit 367 personnes dans des minibus de 15 places. Combien de places libres restera-t-il dans le dernier minibus ?
    indice: 'La même division ne donne pas la même réponse : lis bien chaque question !'
    correction: |
      1. $367 = 15 \times 24 + 7$.
      2. - Problème 1 : 24 paquets ne suffisent pas (il manque 7 gâteaux), il faut **25 paquets**.
         - Problème 2 : il restera **7 caramels**.
         - Problème 3 : 25 minibus, le dernier transporte 7 personnes : il reste $15 - 7 =$ **8 places libres**.
  - titre: La clôture de la prairie
    difficulte: 3
    type: libre
    enonce: |
      Un éleveur clôture une prairie rectangulaire de 170 m de long et 120 m de large avec trois tours de fil de fer. Il laisse une entrée de 4 m de large.
      1. Quelle longueur totale de fil de fer utilise-t-il ?
      2. Le rouleau de 70 m de fil coûte 19 €. Combien cela lui coûtera-t-il ?
    indice: Calcule d'abord le périmètre de la prairie, puis enlève l'entrée.
    correction: |
      1. Périmètre : $2 \times (170 + 120) = 580$ m. Sans l'entrée : $580 - 4 = 576$ m. Trois tours : $3 \times 576 =$ **1 728 m**.
      2. $1\,728 = 70 \times 24 + 48$ : 24 rouleaux ne suffisent pas, il en faut **25**. Prix : $25 \times 19 =$ **475 €**.
generateurs:
  - division-euclidienne
pense_bete: |
  - dividende = quotient × diviseur + reste
  - Le **reste** est plus petit que le **diviseur**.
  - Exemple : $38 = 7 \times 5 + 3$
  - Je vérifie toujours avec l'égalité.
fiche: |
  :::definition[Division euclidienne]
  Diviser le **dividende** par le **diviseur** (différent de 0), c'est trouver le **quotient** et le **reste** tels que :

  $$\text{dividende} = \text{quotient} \times \text{diviseur} + \text{reste}$$

  avec le **reste plus petit que le diviseur**.
  :::

  :::methode[Poser une division]
  1. Je prends le premier « morceau » du dividende qui contient le diviseur.
  2. Je cherche combien de fois le diviseur y entre : c'est un chiffre du quotient. Je calcule le reste.
  3. J'abaisse le chiffre suivant et je recommence.
  4. Quand tous les chiffres sont abaissés, le reste doit être plus petit que le diviseur.
  :::

  :::astuce
  Je vérifie : quotient × diviseur + reste = dividende. Exemple : $600 = 13 \times 45 + 15$.
  :::

  :::retenir[Deux types de problèmes (38 bonbons, 5)]
  $38 = 7 \times 5 + 3$
  - **Partage** entre 5 élèves : chacun reçoit **7** bonbons, il en reste **3**.
  - **Groupement** en paquets de 5 : on fait **7** paquets, il reste **3** bonbons.
  :::
---

## 1) Effectuer une division euclidienne

:::definition[Division euclidienne]
Effectuer la **division euclidienne** d'un nombre entier, appelé le <strong class="c-dividende">dividende</strong>, par un nombre entier différent de 0, appelé le <strong class="c-diviseur">diviseur</strong>, revient à trouver deux nombres entiers, appelés le <strong class="c-quotient">quotient</strong> et le <strong class="c-reste">reste</strong>, qui vérifient :

$$\htmlClass{c-dividende}{\text{dividende}} = \htmlClass{c-quotient}{\text{quotient}} \times \htmlClass{c-diviseur}{\text{diviseur}} + \htmlClass{c-reste}{\text{reste}}$$

avec le <strong class="c-reste">reste</strong> **plus petit que le** <strong class="c-diviseur">diviseur</strong>.
:::

:::exemple
![La division de 600 par 45 posée : quotient 13, reste 15](/figures/6e-la-division-euclidienne/e01-potence-600-45.svg)

Ici, $\htmlClass{c-dividende}{600} = \htmlClass{c-quotient}{13} \times \htmlClass{c-diviseur}{45} + \htmlClass{c-reste}{15}$, et le reste $\htmlClass{c-reste}{15}$ est bien plus petit que le diviseur $\htmlClass{c-diviseur}{45}$.
:::

:::methode[Poser une division euclidienne]
1. Je prends le premier « morceau » du dividende qui contient le diviseur au moins une fois.
2. Je cherche combien de fois le diviseur y entre : c'est le premier chiffre du quotient. Je calcule le reste.
3. J'abaisse le chiffre suivant à côté de ce reste, et je recommence.
4. Je m'arrête quand j'ai abaissé tous les chiffres. Le dernier reste doit être plus petit que le diviseur.
:::

::::exemple[À toi de jouer]
1. Effectue la division euclidienne de 529 par 12.
2. Effectue la division euclidienne de 758 par 35.

:::reponse
1. ![529 divisé par 12 : quotient 44, reste 1](/figures/6e-la-division-euclidienne/e-529-12.svg)

   $529 = 44 \times 12 + 1$ : le quotient est **44** et le reste est **1**.
2. ![758 divisé par 35 : quotient 21, reste 23](/figures/6e-la-division-euclidienne/e-758-35.svg)

   $758 = 21 \times 35 + 23$ : le quotient est **21** et le reste est **23**.
:::
::::

:::astuce
Pour vérifier ta division, calcule « quotient × diviseur + reste » : tu dois retrouver le dividende !
:::

## 2) Utiliser la division euclidienne

On utilise la division euclidienne dans deux types de situations.

![38 divisé par 5 : quotient 7, reste 3](/figures/6e-la-division-euclidienne/e-38-5.svg)

::::exemple[Une situation de partage équitable]
On veut partager équitablement 38 bonbons entre 5 élèves. Combien de bonbons aura chaque élève ? Combien en restera-t-il ?

:::reponse
$38 = 7 \times 5 + 3$. Chaque élève reçoit **7 bonbons** et il en reste **3**.
:::
::::

::::exemple[Une situation de groupement]
Avec 38 bonbons, on veut faire des paquets de 5 bonbons. Combien de paquets peut-on faire ? Combien de bonbons restera-t-il ?

:::reponse
$38 = 7 \times 5 + 3$. On peut faire **7 paquets** et il restera **3 bonbons**.
:::
::::
