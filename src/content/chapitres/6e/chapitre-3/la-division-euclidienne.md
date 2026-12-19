---
titre: La division euclidienne
niveau: 6e
theme: nombres-et-calculs
numero: 3
difficulte: 1
publie: true
mise_a_jour: 2026-12-19
resume: Poser une division euclidienne, trouver le quotient et le reste, et l'utiliser pour partager ou faire des groupes.
exercices: []
generateurs:
  - division-euclidienne
fiche: ""
---

## 1) Effectuer une division euclidienne

:::definition[Division euclidienne]
Effectuer la **division euclidienne** d'un nombre entier, appelé le **dividende**, par un nombre entier différent de 0, appelé le **diviseur**, revient à trouver deux nombres entiers, appelés le **quotient** et le **reste**, qui vérifient :

$$\text{dividende} = \text{quotient} \times \text{diviseur} + \text{reste}$$

avec le **reste plus petit que le diviseur**.
:::

:::exemple
![La division de 600 par 45 posée : quotient 13, reste 15](/figures/6e-la-division-euclidienne/e01-potence-600-45.svg)

Ici, $600 = 13 \times 45 + 15$, et le reste 15 est bien plus petit que le diviseur 45.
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
