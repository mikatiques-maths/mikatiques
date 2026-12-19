---
titre: Les puissances
niveau: 4e
theme: nombres-et-calculs
numero: 2
difficulte: 1
publie: true
mise_a_jour: 2026-12-19
resume: Calculer avec des puissances, les puissances de 10, les préfixes scientifiques et l'écriture scientifique.
exercices: []
generateurs:
  - puissance-de-10
fiche: ""
---

## 1) Puissances d'exposant positif

:::definition[Puissance]
$a$ désigne un nombre relatif et $n$ un nombre entier supérieur ou égal à 2.

Le produit $\underbrace{a \times a \times \ldots \times a}_{n \text{ facteurs}}$ de $n$ facteurs égaux à $a$ est une **puissance** de $a$. On la note $a^n$.
:::

:::remarque
$a^n$ se lit « $a$ exposant $n$ ». Par abus de langage, on dit souvent « $a$ puissance $n$ ».
:::

:::exemple
$2^5 = \underbrace{2 \times 2 \times 2 \times 2 \times 2}_{5 \text{ facteurs}} = 32$ : le nombre 32 est la puissance de 2 d'exposant 5.
:::

::::exemple[Attention aux parenthèses]
Calcule $(-4)^4$ et $-4^4$.

:::reponse
- $(-4)^4 = (-4) \times (-4) \times (-4) \times (-4) = 256$ : l'exposant porte sur $-4$.
- $-4^4 = -(4 \times 4 \times 4 \times 4) = -256$ : l'exposant porte seulement sur 4.
:::
::::

:::retenir[Cas particuliers]
- $a^0 = 1$ (par convention, si $a \neq 0$) ;
- $a^1 = a$ ;
- $a^2$ se lit aussi « $a$ au carré » ;
- $a^3$ se lit aussi « $a$ au cube ».
:::

::::exemple[Calcule]
| Puissance | Produit | Résultat |
|---|---|---|
| $3^5$ | $3 \times 3 \times 3 \times 3 \times 3$ | $243$ |
| $5^7$ | | |
| $-3^4$ | | |
| $2^3$ | | |
| $2\,678\,839^0$ | | |
| $34^1$ | | |
| $1^{29}$ | | |
| $-5^4$ | | |
| $10^3$ | | |
| $10^9$ | | |

:::reponse
| Puissance | Produit | Résultat |
|---|---|---|
| $5^7$ | $5 \times 5 \times 5 \times 5 \times 5 \times 5 \times 5$ | $78\,125$ |
| $-3^4$ | $-(3 \times 3 \times 3 \times 3)$ | $-81$ |
| $2^3$ | $2 \times 2 \times 2$ | $8$ |
| $2\,678\,839^0$ | (convention) | $1$ |
| $34^1$ | $34$ | $34$ |
| $1^{29}$ | $1 \times 1 \times \ldots \times 1$ (29 facteurs) | $1$ |
| $-5^4$ | $-(5 \times 5 \times 5 \times 5)$ | $-625$ |
| $10^3$ | $10 \times 10 \times 10$ | $1\,000$ |
| $10^9$ | $10 \times 10 \times \ldots \times 10$ (9 facteurs) | $1\,000\,000\,000$ |
:::
::::

:::retenir[Priorités opératoires]
Dans une expression sans parenthèses, on effectue d'abord les **puissances**, puis les **multiplications et divisions**, et enfin les **additions et soustractions**.
:::

::::exemple[Calcule en suivant le modèle]
$A = 1 + 3 \times 2^3$ $\qquad$ $B = 4^3 + 5 \times 3^2 - 10$ $\qquad$ $C = 4 \times (-5^2) - 3^3$

Modèle :

$A = 1 + 3 \times 2^3$

$A = 1 + 3 \times 8$

$A = 1 + 24$

$A = 25$

:::reponse
$B = 4^3 + 5 \times 3^2 - 10 = 64 + 5 \times 9 - 10 = 64 + 45 - 10 = 99$

$C = 4 \times (-5^2) - 3^3 = 4 \times (-25) - 27 = -100 - 27 = -127$
:::
::::

## 2) Manipuler des grands nombres

:::definition[Puissances de 10]
$n$ désigne un entier supérieur ou égal à 2. Le produit de $n$ facteurs égaux à 10 se note $10^n = \underbrace{10 \times \ldots \times 10}_{n \text{ facteurs}}$.
:::

::::exemple
- $10^3 = 10 \times 10 \times 10 = 1\,000$
- $10^7 = \ldots$
- $10^{12} = \ldots$

:::reponse
- $10^7 = 10\,000\,000$ (dix millions)
- $10^{12} = 1\,000\,000\,000\,000$ (mille milliards)
:::
::::

:::retenir[Propriété]
$n$ désigne un entier naturel : $10^n = 1\underbrace{00\ldots0}_{n \text{ zéros}}$
:::

En sciences, on utilise de très grands nombres (la taille d'une planète) ou de très petits nombres (la taille d'un virus). On utilise alors des **préfixes** qui correspondent à des puissances de 10.

| Préfixe | Symbole | Puissance de 10 | Nombre |
|---|:---:|:---:|---|
| déca | da | $10^1$ | 10 (dix) |
| hecto | h | $10^2$ | 100 (cent) |
| kilo | k | $10^3$ | 1 000 (mille) |
| méga | M | $10^6$ | 1 000 000 (un million) |
| giga | G | $10^9$ | 1 000 000 000 (un milliard) |

:::exemple
1. $14\,000 \text{ m} = 14 \times 10^3 \text{ m} = 14 \text{ km}$
2. $2\,560\,000\,000 \text{ octets} = 2{,}56 \times 10^9 \text{ octets} = 2{,}56 \text{ Go}$
3. $1 \text{ kg} = 10^3 \text{ g} = 1\,000 \text{ g}$
:::

## 3) Écriture scientifique

:::definition[Écriture scientifique]
L'**écriture scientifique** d'un nombre décimal positif est son écriture sous la forme $a \times 10^n$, où :
- $a$ est un nombre décimal tel que $1 \leq a < 10$ ;
- $n$ est un entier relatif.
:::

::::exemple[Parmi ces nombres, lesquels sont en écriture scientifique ?]
$72{,}3 \times 10^4$ ; $3{,}2 \times 10^8$ ; $6{,}2 \times 10{,}5$ ; $2{,}34 \times 10$ ; $1{,}5 \times 10^5$ ; $0{,}4 \times 10^3$ ; $9{,}999 \times 10^{12}$ ; $10^4$

:::reponse
- **Oui** : $3{,}2 \times 10^8$ ; $2{,}34 \times 10$ (c'est $2{,}34 \times 10^1$) ; $1{,}5 \times 10^5$ ; $9{,}999 \times 10^{12}$ ; et $10^4$, qui s'écrit $1 \times 10^4$.
- **Non** : $72{,}3 \times 10^4$ (car $72{,}3 \geq 10$) ; $0{,}4 \times 10^3$ (car $0{,}4 < 1$) ; $6{,}2 \times 10{,}5$ (ce n'est pas une puissance de 10).
:::
::::

## 4) Manipuler des petits nombres

:::definition[Puissance de 10 d'exposant négatif]
$n$ désigne un entier strictement positif. Le nombre $10^{-n}$ est l'**inverse** du nombre $10^n$ :

$$10^{-n} = \frac{1}{10^n}$$
:::

::::exemple
$10^{-3} = \dfrac{1}{10^3} = \dfrac{1}{10 \times 10 \times 10} = \dfrac{1}{1\,000} = 0{,}001$

$10^{-5} = \dfrac{1}{10^5} = \dfrac{1}{10 \times 10 \times 10 \times 10 \times 10} = \dfrac{1}{100\,000} = 0{,}000\,01$

À toi : $10^{-4}$ ; $10^{-2}$ ; $10^{-8}$ ; $10^{-1}$.

:::reponse
$10^{-4} = 0{,}000\,1$ ; $10^{-2} = 0{,}01$ ; $10^{-8} = 0{,}000\,000\,01$ ; $10^{-1} = 0{,}1$
:::
::::

:::retenir[Propriété]
$n$ désigne un entier strictement positif : $10^{-n} = \underbrace{0{,}0\ldots0}_{n \text{ zéros}}1$
:::

:::exemple
- 1 millionième $\to 0{,}000\,001 \to 10^{-6}$ (6 zéros)
- 1 millième $\to 0{,}001 \to 10^{-3}$ (3 zéros)
:::

### Tableau des préfixes

| Préfixe | Symbole | Puissance de 10 | Nombre |
|---|:---:|:---:|---|
| déci | d | $10^{-1}$ | 0,1 (un dixième) |
| centi | c | $10^{-2}$ | 0,01 (un centième) |
| milli | m | $10^{-3}$ | 0,001 (un millième) |
| micro | µ | $10^{-6}$ | 0,000 001 (un millionième) |
| nano | n | $10^{-9}$ | 0,000 000 001 (un milliardième) |

::::exemple
- $50 \text{ cL} = 50 \times 10^{-2} \text{ L} = 0{,}5 \text{ L}$
- $38 \text{ nm} = 38 \times 10^{-9} \text{ m} = 0{,}000\,000\,038 \text{ m}$

À toi : $5 \text{ µm} = \ldots \text{ m}$ ; $245 \text{ mm} = \ldots \text{ m}$ ; $0{,}000\,000\,046 \text{ m} = \ldots \text{ nm}$

:::reponse
- $5 \text{ µm} = 5 \times 10^{-6} \text{ m} = 0{,}000\,005 \text{ m}$
- $245 \text{ mm} = 245 \times 10^{-3} \text{ m} = 0{,}245 \text{ m}$
- $0{,}000\,000\,046 \text{ m} = 46 \times 10^{-9} \text{ m} = 46 \text{ nm}$
:::
::::
