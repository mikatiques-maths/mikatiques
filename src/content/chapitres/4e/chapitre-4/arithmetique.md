---
titre: Arithmétique
niveau: 4e
theme: nombres-et-calculs
numero: 4
difficulte: 1
publie: true
mise_a_jour: 2026-12-19
resume: Multiples et diviseurs, critères de divisibilité, nombres premiers et décomposition en produit de facteurs premiers.
exercices:
  - titre: Divisions euclidiennes
    difficulte: 1
    type: libre
    enonce: |
      Pose, effectue et traduis par une égalité les divisions euclidiennes de :

      a) 564 par 18 ; b) 278 par 25 ; c) 657 par 254 ; d) 98 par 17 ; e) 239 par 16 ; f) 4 789 par 21 ; g) 1 523 par 99
    correction: |
      a) $564 = 18 \times 31 + 6$ $\quad$ b) $278 = 25 \times 11 + 3$ $\quad$ c) $657 = 254 \times 2 + 149$

      d) $98 = 17 \times 5 + 13$ $\quad$ e) $239 = 16 \times 14 + 15$ $\quad$ f) $4\,789 = 21 \times 228 + 1$ $\quad$ g) $1\,523 = 99 \times 15 + 38$
  - titre: Diviseurs communs
    difficulte: 1
    type: libre
    enonce: |
      1. Est-ce que 6 est un diviseur de 30 ? Cite tous les diviseurs de 30.
      2. Cite les diviseurs de 24.
      3. Quels sont les diviseurs communs à 30 et 24 ?
    indice: Cherche les diviseurs par paires, par exemple $30 = 1 \times 30 = 2 \times 15 = \ldots$
    correction: |
      1. Oui, car $30 = 6 \times 5$. Diviseurs de 30 : 1 ; 2 ; 3 ; 5 ; 6 ; 10 ; 15 ; 30.
      2. Diviseurs de 24 : 1 ; 2 ; 3 ; 4 ; 6 ; 8 ; 12 ; 24.
      3. Diviseurs communs : **1 ; 2 ; 3 ; 6**.
  - titre: Le tableau de divisibilité
    difficulte: 1
    type: libre
    enonce: |
      Réponds par oui ou par non, et explique pourquoi.

      | | 1 250 | 3 486 | 349 | 8 784 |
      |---|---|---|---|---|
      | Divisible par 2 | | | | |
      | Divisible par 3 | | | | |
      | Divisible par 5 | | | | |
      | Divisible par 9 | | | | |
      | Divisible par 10 | | | | |
    indice: Pour 3 et 9, calcule la somme des chiffres.
    correction: |
      | | 1 250 | 3 486 | 349 | 8 784 |
      |---|---|---|---|---|
      | Divisible par 2 | oui | oui | non | oui |
      | Divisible par 3 | non (8) | oui (21) | non (16) | oui (27) |
      | Divisible par 5 | oui | non | non | non |
      | Divisible par 9 | non | non | non | oui (27) |
      | Divisible par 10 | oui | non | non | non |
  - titre: Quels diviseurs ?
    difficulte: 1
    type: libre
    enonce: Pour chacun des nombres 5 421 et 9 540, indique si 2, 3, 5, 9 et 10 sont des diviseurs de ce nombre.
    correction: |
      - **5 421** : somme des chiffres 12. Il est divisible par **3** seulement (pas par 2, 5, 9 ni 10).
      - **9 540** : somme des chiffres 18, il se termine par 0. Il est divisible par **2, 3, 5, 9 et 10**.
  - titre: Chiffres cachés
    difficulte: 2
    type: libre
    enonce: |
      Remplace les lettres par des chiffres pour que les affirmations soient vraies. Il peut y avoir plusieurs possibilités.
      1. 12a est divisible par 2.
      2. 3a47b est divisible par 5.
      3. 6g45f est divisible par 10.
      4. 3v7m est divisible par 2.
    correction: |
      1. a = 0, 2, 4, 6 ou 8.
      2. b = 0 ou 5 (a peut être n'importe quel chiffre).
      3. f = 0 (g peut être n'importe quel chiffre).
      4. m = 0, 2, 4, 6 ou 8 (v peut être n'importe quel chiffre).
  - titre: Divisible par 2 ?
    difficulte: 1
    type: vrai-faux
    enonce: Le nombre 62 est divisible par 2.
    reponse: vrai
    correction: |
      **Vrai** : son chiffre des unités est 2.
  - titre: Divisible par 5 ?
    difficulte: 1
    type: vrai-faux
    enonce: Le nombre 74 est divisible par 5.
    reponse: faux
    correction: |
      **Faux** : son chiffre des unités n'est ni 0 ni 5.
  - titre: Divisible par 3 ?
    difficulte: 1
    type: vrai-faux
    enonce: Le nombre 37 est divisible par 3.
    reponse: faux
    correction: |
      **Faux** : $3 + 7 = 10$, qui n'est pas divisible par 3.
  - titre: Divisible par 9 ?
    difficulte: 1
    type: vrai-faux
    enonce: Le nombre 1 458 est divisible par 9.
    reponse: vrai
    correction: |
      **Vrai** : $1 + 4 + 5 + 8 = 18$, qui est divisible par 9.
  - titre: Divisible par 10 ?
    difficulte: 1
    type: vrai-faux
    enonce: Le nombre 2 650 est divisible par 10.
    reponse: vrai
    correction: |
      **Vrai** : son chiffre des unités est 0.
  - titre: Multiple, diviseur, divisible
    difficulte: 2
    type: libre
    enonce: |
      1. Reformule avec le mot « multiple » : a. 12 est un diviseur de 72. b. Le reste de la division euclidienne de 187 par 17 est égal à 0.
      2. Reformule avec le mot « diviseur » : a. 54 est un multiple de 9. b. 120 est divisible par 20. c. Le reste de la division de 66 par 11 est 0.
      3. Parmi 5 900 ; 485 ; 1 548 ; 452 ; 123 ; 584, lesquels sont des multiples de 3 ? de 5 ?
      4. Parmi 2 102 ; 756 ; 10 200 ; 295 ; 898 ; 207, lesquels sont divisibles par 3 ? par 9 ? par 10 ?
    correction: |
      1. a. 72 est un multiple de 12. b. 187 est un multiple de 17.
      2. a. 9 est un diviseur de 54. b. 20 est un diviseur de 120. c. 11 est un diviseur de 66.
      3. Multiples de 3 : **1 548 et 123**. Multiples de 5 : **5 900 et 485**.
      4. Divisibles par 3 : **756, 10 200 et 207**. Par 9 : **756 et 207**. Par 10 : **10 200**.
  - titre: Le centre de loisirs
    difficulte: 3
    type: libre
    enonce: |
      1. Donne la liste des diviseurs de 154, puis celle des diviseurs de 182.
      2. Dans un centre de loisirs, on veut répartir les 154 garçons et les 182 filles dans des groupes de même composition (tous les groupes ont le même nombre de garçons et le même nombre de filles).
         a. Est-il possible de faire 2 groupes ?
         b. Est-il possible de faire 11 groupes ?
         c. Combien de groupes peut-on faire ? Donne toutes les possibilités.
    indice: Le nombre de groupes doit diviser à la fois 154 et 182.
    correction: |
      1. Diviseurs de 154 : 1 ; 2 ; 7 ; 11 ; 14 ; 22 ; 77 ; 154. Diviseurs de 182 : 1 ; 2 ; 7 ; 13 ; 14 ; 26 ; 91 ; 182.
      2. a. **Oui** : 2 groupes de 77 garçons et 91 filles.

         b. **Non** : 11 ne divise pas 182.

         c. Les diviseurs communs sont 1, 2, 7 et 14. On peut faire **1, 2, 7 ou 14 groupes** (14 groupes de 11 garçons et 13 filles, par exemple).
  - titre: Nombres premiers, vrai ou faux ?
    difficulte: 2
    type: libre
    enonce: |
      Vrai ou faux ? Justifie.
      1. La somme de deux nombres premiers est toujours un nombre premier.
      2. L'entier 111 est un nombre premier.
      3. Aucun nombre pair n'est premier.
      4. Tous les nombres impairs sont des nombres premiers.
      5. La différence entre deux nombres premiers qui se suivent est toujours 2.
      6. Aucun multiple de 5 n'est premier.
    indice: Pour montrer qu'une phrase est fausse, il suffit d'un contre-exemple.
    correction: |
      1. **Faux** : $3 + 5 = 8$ n'est pas premier.
      2. **Faux** : $111 = 3 \times 37$.
      3. **Faux** : 2 est pair et premier.
      4. **Faux** : 9 est impair, mais $9 = 3 \times 3$.
      5. **Faux** : 7 et 11 se suivent, leur différence est 4.
      6. **Faux** : 5 est un multiple de 5, et il est premier.
  - titre: Décomposer en facteurs premiers
    difficulte: 2
    type: libre
    enonce: |
      Décompose en produit de facteurs premiers :

      300 ; 96 ; 165 ; 168 ; 196 ; 63 ; 70 ; 210 ; 140 ; 280 ; 342 ; 6 120 ; 5 712
    indice: Divise par 2 tant que c'est possible, puis par 3, puis par 5, par 7…
    correction: |
      | | | |
      |---|---|---|
      | $300 = 2^2 \times 3 \times 5^2$ | $96 = 2^5 \times 3$ | $165 = 3 \times 5 \times 11$ |
      | $168 = 2^3 \times 3 \times 7$ | $196 = 2^2 \times 7^2$ | $63 = 3^2 \times 7$ |
      | $70 = 2 \times 5 \times 7$ | $210 = 2 \times 3 \times 5 \times 7$ | $140 = 2^2 \times 5 \times 7$ |
      | $280 = 2^3 \times 5 \times 7$ | $342 = 2 \times 3^2 \times 19$ | $6\,120 = 2^3 \times 3^2 \times 5 \times 17$ |
      | $5\,712 = 2^4 \times 3 \times 7 \times 17$ | | |
  - titre: Le chocolatier
    difficulte: 3
    type: libre
    enonce: |
      Un chocolatier a fabriqué 2 622 œufs et 2 530 poissons en chocolat. Il veut faire des paquets qui ont tous la même composition, sans qu'il reste de chocolats.
      1. Peut-il faire 19 paquets ? Justifie.
      2. Décompose 2 622 et 2 530 en produit de facteurs premiers.
      3. Quel est le plus grand nombre de paquets qu'il peut réaliser ?
      4. Dans ce cas, quelle sera la composition de chaque paquet ?
    correction: |
      1. **Non** : $2\,622 = 19 \times 138$, mais 2 530 n'est pas divisible par 19.
      2. $2\,622 = 2 \times 3 \times 19 \times 23$ et $2\,530 = 2 \times 5 \times 11 \times 23$.
      3. Les facteurs communs sont 2 et 23 : il peut faire au plus $2 \times 23 =$ **46 paquets**.
      4. Chaque paquet contient $2\,622 \div 46 =$ **57 œufs** et $2\,530 \div 46 =$ **55 poissons**.
  - titre: Les nombres parfaits
    difficulte: 2
    type: libre
    enonce: |
      Un nombre est dit **parfait** s'il est égal à la somme de ses diviseurs autres que lui-même.

      On ne sait toujours pas s'il existe des nombres parfaits impairs ; s'il en existe un, il est plus grand que $10^{1500}$ !
      1. Démontre que 6 est un nombre parfait.
      2. Démontre que 28 est un nombre parfait.
    correction: |
      1. Les diviseurs de 6 autres que 6 sont 1, 2 et 3 : $1 + 2 + 3 = 6$.
      2. Les diviseurs de 28 autres que 28 sont 1, 2, 4, 7 et 14 : $1 + 2 + 4 + 7 + 14 = 28$.
  - titre: Les nombres amicaux
    difficulte: 3
    type: libre
    enonce: |
      Deux nombres distincts sont **amicaux** si chacun est égal à la somme des diviseurs stricts de l'autre (ses diviseurs autres que lui-même).

      Vérifie que 220 et 284 sont des nombres amicaux.
    correction: |
      - Diviseurs stricts de 220 : 1 ; 2 ; 4 ; 5 ; 10 ; 11 ; 20 ; 22 ; 44 ; 55 ; 110. Leur somme vaut **284**.
      - Diviseurs stricts de 284 : 1 ; 2 ; 4 ; 71 ; 142. Leur somme vaut **220**.

      220 et 284 sont donc amicaux.
generateurs:
  - division-euclidienne
pense_bete: |
  - **Par 2** : finit par 0, 2, 4, 6 ou 8.
  - **Par 5** : finit par 0 ou 5. **Par 10** : finit par 0.
  - **Par 3** ou **par 9** : la somme des chiffres est divisible par 3 ou par 9.
  - **Premier** : exactement deux diviseurs, 1 et lui-même.
  - 2 ; 3 ; 5 ; 7 ; 11 ; 13 ; 17 ; 19…
fiche: |
  :::retenir[Division euclidienne]
  **dividende = diviseur × quotient + reste**, avec le reste plus petit que le diviseur. $247 = 22 \times 11 + 5$.
  :::

  :::definition[Multiple et diviseur]
  Si le reste de la division de $a$ par $b$ est **nul** ($a = b \times k$) : $b$ est un **diviseur** de $a$, $a$ est un **multiple** de $b$, $a$ est **divisible** par $b$.

  Exemple : $10 = 2 \times 5$, donc 2 divise 10 et 10 est un multiple de 2.
  :::

  :::retenir[Critères de divisibilité]
  | Divisible par | si… |
  |---|---|
  | **2** | le chiffre des unités est 0, 2, 4, 6 ou 8 (nombre **pair**) |
  | **3** | la **somme des chiffres** est divisible par 3 |
  | **5** | le chiffre des unités est 0 ou 5 |
  | **9** | la **somme des chiffres** est divisible par 9 |
  | **10** | le chiffre des unités est 0 |
  :::

  :::definition[Nombre premier]
  Un nombre est **premier** s'il a **exactement deux diviseurs** : 1 et lui-même. 1 n'est pas premier.

  2 ; 3 ; 5 ; 7 ; 11 ; 13 ; 17 ; 19 ; 23 ; 29 ; 31 ; 37…
  :::

  :::methode[Décomposer en facteurs premiers]
  Je divise par 2 tant que c'est possible, puis par 3, puis par 5, 7… jusqu'à obtenir 1.

  $\begin{array}{r|l} 60 & 2 \\ 30 & 2 \\ 15 & 3 \\ 5 & 5 \\ 1 & \end{array}$ $\qquad 60 = 2 \times 2 \times 3 \times 5 = 2^2 \times 3 \times 5$
  :::
---

## 1) Rappel : la division euclidienne

:::retenir[Rappel]
Effectuer la **division euclidienne** d'un dividende par un diviseur, c'est trouver deux nombres appelés **quotient** et **reste** tels que :
- le dividende, le diviseur, le quotient et le reste sont des **entiers** ;
- **dividende = diviseur × quotient + reste** ;
- le reste est **plus petit que le diviseur**.
:::

![La disposition d'une division : dividende et diviseur en haut, reste sous le dividende, quotient sous le diviseur](/figures/4e-arithmetique/a01-schema-division.svg)

::::exemple[Effectue la division euclidienne de 247 par 22]
:::reponse
![247 divisé par 22 : quotient 11, reste 5](/figures/4e-arithmetique/a02-247-22.svg)

$247 = 22 \times 11 + 5$ : le quotient est **11** et le reste est **5** (et $5 < 22$).
:::
::::

## 2) Multiples et diviseurs

:::definition[Multiple et diviseur]
Si le reste de la division euclidienne de $a$ par $b$ est **nul**, alors on dit que :
- $b$ est un **diviseur** de $a$ ;
- $a$ est un **multiple** de $b$ ;
- $a$ est **divisible** par $b$.
:::

:::exemple
- 2 est un diviseur de 10 car, dans la division euclidienne de 10 par 2, le reste vaut 0.
- 2 est un diviseur de 10 car $10 = 2 \times 5$.
- 10 est un multiple de 2 car $10 = 2 \times 5$.
:::

::::exemple[Questions]
1. Est-ce que 5 est un diviseur de 30 ?
2. Est-ce que 24 est un multiple de 6 ?
3. Est-ce que 8 est un diviseur de 28 ?
4. Est-ce que 156 est un multiple de 3 ?
5. Est-ce que 12 est divisible par 8 ?

:::reponse
1. **Oui**, car $30 = 5 \times 6$.
2. **Oui**, car $24 = 6 \times 4$.
3. **Non**, car $28 = 8 \times 3 + 4$ : le reste n'est pas nul.
4. **Oui**, car $156 = 3 \times 52$.
5. **Non**, car $12 = 8 \times 1 + 4$ : le reste n'est pas nul.
:::
::::

## 3) Critères de divisibilité

:::definition[Nombres pairs et impairs]
- Les nombres entiers qui sont **multiples de 2** sont appelés des nombres **pairs**.
- Les autres nombres entiers sont appelés des nombres **impairs**.
:::

:::exemple
- 6 est un multiple de 2 car $6 = 3 \times 2$, donc 6 est **pair**.
- 9 n'est pas un multiple de 2, donc 9 est **impair**.
:::

:::retenir[Les critères de divisibilité]
Un nombre entier est divisible :
- **par 2** lorsque son chiffre des unités est 0, 2, 4, 6 ou 8 ;
- **par 3** lorsque la **somme de ses chiffres** est divisible par 3 ;
- **par 5** lorsque son chiffre des unités est 0 ou 5 ;
- **par 9** lorsque la **somme de ses chiffres** est divisible par 9 ;
- **par 10** lorsque son chiffre des unités est 0.
:::

:::exemple
- 1 734 est divisible par 2 (il se termine par 4) et par 3 ($1 + 7 + 3 + 4 = 15$, et 15 est divisible par 3).
- 405 est divisible par 5 (il se termine par 5) et par 9 ($4 + 0 + 5 = 9$).
:::

## 4) Nombres premiers et décomposition

:::definition[Nombre premier]
Un entier est un **nombre premier** s'il possède **exactement deux diviseurs distincts** : 1 et lui-même.
:::

:::exemple
- 7 est premier : ses seuls diviseurs sont 1 et 7.
- 9 n'est pas premier : il est divisible par 1, 3 et 9.
- 1 n'est pas premier : il n'a qu'un seul diviseur.
:::

:::retenir[Propriétés]
- Tout nombre entier supérieur ou égal à 2 se **décompose en produit de facteurs premiers**.
- Il existe une **infinité** de nombres premiers.
:::

### Trouver les nombres premiers inférieurs à 100

:::methode[Le crible d'Ératosthène]
Le crible d'Ératosthène est un algorithme qui permet de trouver les nombres premiers :
1. On barre 1, puisqu'il n'est pas premier.
2. 2 n'est pas barré : on l'entoure, et on barre tous les multiples de 2 (sauf 2).
3. 3 n'est pas barré : on l'entoure, et on barre tous les multiples de 3 (sauf 3).
4. Le nombre suivant non barré est 5 : on l'entoure, et on barre tous ses multiples (sauf 5).
5. On continue ainsi : chaque nombre entouré est premier.
:::

::::exemple[À toi de jouer avec le crible]
| | | | | | | | | | |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
| 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 |
| 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 |
| 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 |
| 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 |
| 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 |
| 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 |
| 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 |
| 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 |

:::reponse
Les nombres premiers inférieurs à 100 sont :

2 ; 3 ; 5 ; 7 ; 11 ; 13 ; 17 ; 19 ; 23 ; 29 ; 31 ; 37 ; 41 ; 43 ; 47 ; 53 ; 59 ; 61 ; 67 ; 71 ; 73 ; 79 ; 83 ; 89 ; 97.
:::
::::

:::remarque
Cette liste n'est pas à apprendre par cœur : il suffit de savoir retrouver les nombres premiers.
:::

### Décomposer en produit de facteurs premiers

Pour cela, il faut bien connaître le début de la liste des nombres premiers : 2 ; 3 ; 5 ; 7 ; 11 ; 13 ; 17 ; 19…

:::methode[Décomposer 60 en produit de facteurs premiers]
1. 60 est-il divisible par 2, le premier nombre premier ? **Oui** (son chiffre des unités est 0) : $60 \div 2 = 30$.
2. 30 est-il divisible par 2 ? **Oui** (son chiffre des unités est 0) : $30 \div 2 = 15$.
3. 15 est-il divisible par 2 ? **Non**. On teste le nombre premier suivant, 3 : **oui**, $15 \div 3 = 5$.
4. 5 est-il divisible par 3 ? **Non**. On teste le nombre premier suivant, 5 : **oui**, $5 \div 5 = 1$.

Dès que l'on arrive à un quotient égal à 1, on a terminé.
:::

::::exemple
$\begin{array}{r|l} 60 & 2 \\ 30 & 2 \\ 15 & 3 \\ 5 & 5 \\ 1 & \end{array}$

La décomposition en produit de facteurs premiers est : $60 = 2 \times 2 \times 3 \times 5 = \ldots$

:::reponse
$60 = 2 \times 2 \times 3 \times 5 = 2^2 \times 3 \times 5$
:::
::::
