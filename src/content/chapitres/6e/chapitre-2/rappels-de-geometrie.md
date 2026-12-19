---
titre: Rappels de géométrie
niveau: 6e
theme: geometrie
numero: 2
difficulte: 1
publie: true
mise_a_jour: 2026-12-19
resume: Points, droites, demi-droites et segments, puis cercles, disques et médiatrice d'un segment.
exercices: []
generateurs: []
fiche: ""
---

## 1) Premiers éléments de géométrie

:::definition[Point]
Un **point** est le plus petit élément du plan : il n'a ni longueur ni largeur.
En général, on note les points à l'aide de **lettres majuscules**.
:::

:::exemple
Voici les points A, B et C.

![Trois points A, B et C marqués par des croix](/figures/6e-rappels-de-geometrie/g01-points.svg)
:::

:::definition[Droite]
Une **droite** (AB) est l'ensemble de **tous les points alignés** avec A et B.
On nomme une droite avec des **parenthèses**.
:::

:::retenir[Points alignés]
Des points sont **alignés** s'ils appartiennent à la même droite. Sinon, on dit qu'ils sont **non alignés**.
:::

:::exemple
Voici la droite (AB) et des points alignés avec A et B.

![La droite (AB) avec les points alignés C, F, A, E, B, D, G et le point H en dehors](/figures/6e-rappels-de-geometrie/g02-droite.svg)

- Le point C **appartient à** la droite (AB). On note : $C \in (AB)$.
- Le point H **n'appartient pas à** la droite (AB). On note : $H \notin (AB)$.
:::

:::retenir[Vocabulaire]
Le symbole $\in$ se lit « appartient à ». Le symbole $\notin$ se lit « n'appartient pas à ».
:::

:::definition[Demi-droite]
Une **demi-droite** est une portion de droite limitée d'un seul côté par un point, qu'on appelle son **origine**.

Par exemple, la demi-droite [AB) est la partie de la droite (AB) qui a pour origine le point A et qui contient le point B.
:::

![La demi-droite [AB) part de A, passe par B et continue sans fin](/figures/6e-rappels-de-geometrie/g03-demi-droite.svg)

On nomme une demi-droite avec un **crochet** du côté de l'origine et une **parenthèse** du côté du point qu'elle traverse.

## 2) Segment et longueur

:::definition[Segment]
Un **segment** est une partie de droite délimitée par deux points, appelés les **extrémités** du segment.
:::

:::exemple
Le segment [AB] :

![Le segment [AB], limité par les points A et B](/figures/6e-rappels-de-geometrie/g04-segment.svg)
:::

:::erreur
Attention aux notations !
- un **segment** : des crochets, [AB] ;
- une **droite** : des parenthèses, (AB) ;
- une **demi-droite** : un crochet ET une parenthèse, [AB) ou (AB].
:::

:::definition[Distance entre deux points]
La **distance** entre deux points A et B est la longueur du segment [AB].
Cette longueur se note **AB** (sans crochets ni parenthèses).
:::

:::definition[Milieu d'un segment]
Le **milieu** d'un segment est le point qui appartient à ce segment et qui est à **égale distance** de ses extrémités.
:::

![J est le milieu de [ST] : les deux moitiés sont codées par le même symbole](/figures/6e-rappels-de-geometrie/g05-milieu.svg)

:::exemple[À toi de jouer]
1. Place deux points A et B.
2. Trace le segment [AB].
3. Place le point I, milieu du segment [AB].
:::

### Tableau récapitulatif

| Notation | Se lit | Remarque |
|---|---|---|
| AB | « la longueur AB » | La distance entre A et B. C'est un nombre. |
| [AB] | « le segment d'extrémités A et B » | Un segment est limité : il s'arrête en A et en B. |
| (AB) | « la droite qui passe par A et B » | Par deux points distincts, il passe une seule droite. |
| (d) | « la droite (d) » | Une droite est illimitée : on ne peut pas la mesurer. |
| [AB) | « la demi-droite d'origine A qui passe par B » | Elle s'arrête en A et continue sans fin de l'autre côté. |
| codage | « I, milieu du segment [AB] » | On utilise des codages pour indiquer des longueurs égales. |

## 3) Cercles et disques

:::definition[Cercle]
Un **cercle** est l'ensemble de tous les points situés à une même distance d'un même point, appelé le **centre**. Cette distance est appelée le **rayon** du cercle.
- Un **rayon** est un segment qui relie le centre à un point du cercle.
- Un **diamètre** est un segment qui relie deux points du cercle en passant par le centre.
- Une **corde** est un segment qui relie deux points distincts du cercle.
:::

:::exemple
![Un cercle de centre O avec le rayon [OM], le diamètre [AB] et la corde [EF]](/figures/6e-rappels-de-geometrie/g06-cercle.svg)
:::

::geogebra{lien="https://www.geogebra.org/m/kya58r3f" titre="Rayon, diamètre et corde"}

:::retenir
Le diamètre mesure **deux fois** le rayon : $d = 2 \times r$.
:::

:::exemple[Utilise ton compas]
1. Trace un cercle de centre O et de rayon 3 cm.
2. Trace un cercle de diamètre AB = 7 cm.
:::

:::astuce
Pour le cercle de diamètre 7 cm : trace d'abord [AB], place son milieu : c'est le **centre**. Le rayon vaut 7 ÷ 2 = 3,5 cm.
:::

:::definition[Disque]
Le **disque** de centre O et de rayon $r$ est l'ensemble de tous les points situés à une distance de O **inférieure ou égale** à $r$. C'est la surface délimitée par le cercle de même centre et de même rayon : tout l'intérieur du cercle.
:::

:::exemple
![Le cercle de centre O et de rayon r (le contour) et le disque (la surface colorée)](/figures/6e-rappels-de-geometrie/g07-disque.svg)
:::

## 4) Médiatrice

:::definition[Médiatrice]
La **médiatrice** d'un segment est la droite qui est **perpendiculaire** à ce segment et qui passe par son **milieu**.
:::

![La droite (d) est perpendiculaire à [AB] et passe par son milieu : c'est sa médiatrice](/figures/6e-rappels-de-geometrie/g08-mediatrice.svg)

:::exemple[À toi de jouer]
1. Trace un segment [EF] de 6 cm.
2. Trace la médiatrice du segment [EF].
:::

:::retenir[Propriété]
La médiatrice d'un segment est l'ensemble des points **équidistants** des extrémités de ce segment (situés à la même distance des deux extrémités).
:::

:::exemple
![À gauche, O est sur la médiatrice de [MN] donc OM = ON. À droite, J, I et K sont équidistants de E et F donc ils sont sur la médiatrice de [EF]](/figures/6e-rappels-de-geometrie/g09-mediatrice-propriete.svg)

- Le point O appartient à la médiatrice (d) du segment [MN], donc OM = ON.
- Les points J, I et K sont équidistants des points E et F, donc J, I et K appartiennent à la médiatrice du segment [EF].
:::
