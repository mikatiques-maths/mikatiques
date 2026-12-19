---
titre: Arithmétique
niveau: 4e
theme: nombres-et-calculs
numero: 4
difficulte: 1
publie: true
mise_a_jour: 2026-12-19
resume: Multiples et diviseurs, critères de divisibilité, nombres premiers et décomposition en produit de facteurs premiers.
exercices: []
generateurs:
  - division-euclidienne
fiche: ""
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
