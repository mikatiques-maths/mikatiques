---
titre: Rappels de géométrie
niveau: 6e
theme: geometrie
numero: 2
difficulte: 1
publie: true
mise_a_jour: 2026-12-19
resume: Points, droites, demi-droites et segments, puis cercles, disques et médiatrice d'un segment.
exercices:
  - titre: Qui a raison ?
    difficulte: 1
    type: qcm
    enonce: |
      Enzo et Manon mesurent la longueur du même segment [EG]. Regarde bien où chacun place le point E sur sa règle.

      Qui a raison ?
    figure: /figures/6e-rappels-de-geometrie/x01-regles.svg
    choix:
      - Enzo
      - Manon
      - Les deux
    reponse: Manon
    indice: Où doit-on placer la première extrémité du segment pour mesurer ?
    correction: |
      **Manon** a raison : elle place le point E sur la graduation **0**, donc elle lit directement la longueur, EG = 3,4 cm.

      Enzo place E **au bord** de sa règle, avant le 0 : il oublie le petit morceau entre le bord et le 0, et trouve 3 cm, ce qui est faux.
  - titre: Des points alignés
    difficulte: 1
    type: libre
    enonce: |
      En utilisant une règle, donne tous les groupes de trois points qui semblent alignés.
    figure: /figures/6e-rappels-de-geometrie/x02-points.svg
    indice: Pose ta règle sur deux points et regarde si un troisième est sur le bord.
    correction: |
      Les points **A, D et E** sont alignés, ainsi que **A, B et C**, et **D, G et C**.
  - titre: Nommer une droite
    difficulte: 1
    type: libre
    enonce: |
      Sur une droite, place trois points distincts H, D et F.
      Nomme cette droite de trois manières différentes.
    correction: |
      Par exemple : (HD), (DF) et (HF). On peut aussi écrire (DH), (FD) ou (FH).
  - titre: Une construction
    difficulte: 1
    type: libre
    enonce: |
      Réalise la construction suivante sur ton cahier.
      1. Trace une droite (PG).
      2. Place un point R tel que $R \notin (PG)$.
      3. Trace la demi-droite [PR) en rouge.
      4. Trace la demi-droite [RG) en vert.
    indice: Une demi-droite [PR) commence en P, passe par R et continue sans fin.
    correction: |
      R est en dehors de la droite (PG). La demi-droite rouge part de P et passe par R ; la verte part de R et passe par G. Les deux demi-droites se prolongent au-delà de R et de G.
  - titre: Traduire des notations
    difficulte: 1
    type: libre
    enonce: |
      Traduis par une phrase chacune des notations suivantes.
      1. [NA)
      2. $B \in [AT)$
      3. $N \notin (AC)$
    correction: |
      1. La demi-droite d'origine N qui passe par A.
      2. Le point B appartient à la demi-droite d'origine A qui passe par T.
      3. Le point N n'appartient pas à la droite (AC).
  - titre: Appartient ou n'appartient pas ?
    difficulte: 2
    type: libre
    enonce: |
      À l'aide de la figure, recopie et complète avec $\in$ ou $\notin$.

      | | | |
      |---|---|---|
      | S … (NR) | E … (UR) | U … (d) |
      | U … (RB) | N … (KE) | B … (US) |
      | S … [NR] | N … [RS] | B … [US] |
      | K … [EN] | R … [KU] | U … [BS] |
      | U … (BS) | R … (SN) | E … (KN) |
      | S … (NR) | B … (BS) | K … (UN) |
    figure: /figures/6e-rappels-de-geometrie/x06-droites.svg
    indice: Avec des parenthèses, c'est toute la droite. Avec des crochets, seulement le segment entre les deux points.
    correction: |
      | | | |
      |---|---|---|
      | $S \in (NR)$ | $E \notin (UR)$ | $U \in (d)$ |
      | $U \notin (RB)$ | $N \notin (KE)$ | $B \in (US)$ |
      | $S \notin [NR]$ | $N \in [RS]$ | $B \notin [US]$ |
      | $K \notin [EN]$ | $R \notin [KU]$ | $U \in [BS]$ |
      | $U \in (BS)$ | $R \in (SN)$ | $E \notin (KN)$ |
      | $S \in (NR)$ | $B \in (BS)$ | $K \notin (UN)$ |
  - titre: Écrire un programme de construction
    difficulte: 2
    type: libre
    enonce: Écris un programme de construction pour la figure ci-dessous.
    figure: /figures/6e-rappels-de-geometrie/x07-figure.svg
    indice: Commence par l'élément le plus « grand » de la figure, la droite.
    correction: |
      Par exemple :
      1. Trace une droite (EF).
      2. Place un point G qui n'appartient pas à la droite (EF).
      3. Trace le segment [GF].
      4. Place un point H sur le segment [GF], puis trace le segment [EH].
  - titre: Respecter des conditions
    difficulte: 3
    type: libre
    enonce: |
      Propose une figure qui respecte toutes ces conditions :

      $C \in [BA)$, $D \in (AB)$, $E \notin (AB)$, $D \notin [BA)$ et $C \in [AB]$.
    indice: La demi-droite [BA) part de B et passe par A. Où placer D pour qu'il soit sur la droite, mais pas sur cette demi-droite ?
    correction: |
      1. Trace une droite et place deux points A et B dessus.
      2. Place C **entre A et B** : il est alors sur [AB] et sur [BA).
      3. Place D sur la droite, **de l'autre côté de B** (après B, en partant de A) : il est sur (AB) mais pas sur [BA).
      4. Place E en dehors de la droite.
  - titre: Écrire une consigne
    difficulte: 2
    type: libre
    enonce: |
      1. Les points A, B, C et D sont déjà placés (figure 1). Écris une consigne pour réaliser la figure 2.
      2. Complète avec $\in$ ou $\notin$ : A … [BE] ; C … [DE] ; D … [CD] ; B … (AE).
    figure: /figures/6e-rappels-de-geometrie/x09-consigne.svg
    correction: |
      1. Trace la droite (AB). Trace la droite (CD) : elle coupe (AB) en un point que l'on nomme E. Trace le segment [DB].
      2. $A \notin [BE]$ ; $C \notin [DE]$ ; $D \in [CD]$ ; $B \in (AE)$.
  - titre: Deux programmes de construction
    difficulte: 1
    type: libre
    enonce: |
      Sur deux figures différentes, réalise les programmes suivants.

      **Figure 1 :** place trois points A, B et C non alignés. Trace la droite passant par A et B. Trace le segment d'extrémités A et C. Trace la demi-droite d'origine C passant par B.

      **Figure 2 :** place trois points I, J et K non alignés. Trace [IK). Trace [JK]. Trace (IJ).
    correction: |
      Vérifie tes notations : la droite (AB) et la droite (IJ) dépassent des deux côtés ; le segment [AC] et le segment [JK] s'arrêtent aux points ; les demi-droites [CB) et [IK) commencent en C et en I et se prolongent après B et après K.
  - titre: Le milieu
    difficulte: 1
    type: nombre
    unite: cm
    enonce: Deux points H et T sont distants de 7 cm. J est le milieu du segment [TH]. Quelle est la longueur JT ?
    reponse: "3,5"
    correction: |
      Le milieu partage le segment en deux longueurs égales : $JT = 7 \div 2 =$ **3,5 cm**.
  - titre: Placer des milieux
    difficulte: 1
    type: libre
    enonce: |
      Sur ton cahier, trace trois segments : [AB] de 6 cm, [CD] de 4,4 cm et [EF] de 7,2 cm.
      Place le milieu de chacun de ces segments.
    indice: Mesure le segment, divise sa longueur par 2, puis reporte cette moitié depuis une extrémité.
    correction: |
      Le milieu de [AB] est à **3 cm** de A, celui de [CD] à **2,2 cm** de C, celui de [EF] à **3,6 cm** de E.
      N'oublie pas de coder les deux moitiés avec le même symbole.
  - titre: Placer des points sur une droite
    difficulte: 3
    type: libre
    enonce: |
      Recopie la droite et les points A et T, puis place :
      - un point M tel que $M \in [TA)$ et $M \notin [AT]$ ;
      - un point H tel que $H \in [AT)$ et $H \notin [AT]$ ;
      - un point S tel que $H \in [TS]$.
    figure: /figures/6e-rappels-de-geometrie/x13-droite-at.svg
    indice: La demi-droite [TA) part de T et passe par A. Le segment [AT] s'arrête en A et en T.
    correction: |
      - M est sur la droite, **à gauche de A** (après A en partant de T).
      - H est sur la droite, **à droite de T** (après T en partant de A).
      - S est sur la droite, **à droite de H** : ainsi H est entre T et S.
  - titre: Le vocabulaire du cercle
    difficulte: 1
    type: libre
    enonce: |
      Complète les phrases avec les mots : cercle, corde, rayon, centre, diamètre, milieu.
      1. Le … de … E passe par les points A, B, C, D et F.
      2. [EF] est un … de ce cercle.
      3. [AC] est une … de ce cercle.
      4. E est le … du … [AD].
    figure: /figures/6e-rappels-de-geometrie/x14-cercle.svg
    correction: |
      1. Le **cercle** de **centre** E passe par les points A, B, C, D et F.
      2. [EF] est un **rayon** de ce cercle.
      3. [AC] est une **corde** de ce cercle.
      4. E est le **milieu** du **diamètre** [AD].
  - titre: Vrai ou faux ?
    difficulte: 2
    type: libre
    enonce: |
      Les points M, N et O sont les centres des cercles (C1), (C2) et (C3). Vrai ou faux ?
      1. [AC] est un diamètre du cercle (C2).
      2. A et C sont les points d'intersection des cercles (C1) et (C2).
      3. [CD] est une corde de deux cercles.
      4. Le point A appartient aux trois cercles.
      5. [MC] est un rayon du cercle (C1).
      6. Le cercle (C2) passe par les points A, B et C.
    figure: /figures/6e-rappels-de-geometrie/x15-trois-cercles.svg
    correction: |
      1. **Vrai** : [AC] passe par le centre N.
      2. **Vrai**.
      3. **Vrai** : C et D sont sur (C1) et sur (C3).
      4. **Faux** : A n'est pas sur (C3).
      5. **Vrai** : M est le centre de (C1) et C est sur (C1).
      6. **Vrai**.
  - titre: Tracer des cercles
    difficulte: 2
    type: libre
    enonce: |
      Sur ton cahier, place trois points A, L et Y, et trace un segment [KB] de 3 cm et un segment [NT] de 6 cm. Puis trace :
      - en bleu, le cercle de centre A et de rayon 2 cm ;
      - en rouge, le cercle de centre K et de rayon [KB] ;
      - en jaune, le cercle de centre L et de diamètre 4 cm ;
      - en noir, le cercle de diamètre [NT] ;
      - en vert, le cercle de centre Y et de rayon KB.
    indice: Pour un cercle de diamètre [NT], le centre est le milieu de [NT].
    correction: |
      - Bleu : écartement du compas 2 cm, pointe en A.
      - Rouge : pointe en K, crayon en B (le cercle passe par B), rayon 3 cm.
      - Jaune : diamètre 4 cm donc **rayon 2 cm**, pointe en L.
      - Noir : le centre est le **milieu** de [NT], le rayon vaut **3 cm**.
      - Vert : on prend l'écartement KB = 3 cm, pointe en Y.
  - titre: Tracer des médiatrices
    difficulte: 2
    type: libre
    enonce: |
      Sur ton cahier, trace un segment [BK] de 4 cm, un segment [NT] de 7 cm et un segment [CD] de 5,4 cm.
      Trace la médiatrice de chacun de ces segments.
    indice: Place le milieu du segment, puis trace la perpendiculaire au segment qui passe par ce milieu (avec l'équerre).
    correction: |
      - Médiatrice de [BK] : elle passe par le point situé à 2 cm de B, perpendiculairement à [BK].
      - Médiatrice de [NT] : par le point situé à 3,5 cm de N.
      - Médiatrice de [CD] : par le point situé à 2,7 cm de C.

      Autre méthode, au compas : trace deux arcs de même rayon centrés aux extrémités ; ils se coupent en deux points, la droite qui les relie est la médiatrice.
  - titre: Le cerf-volant
    difficulte: 2
    type: libre
    enonce: |
      Louisa tient son cerf-volant avec une ficelle tendue à la verticale, 25 m au-dessus d'elle. Soudain, le cerf-volant tombe en tournoyant. Louisa se demande où il pourrait toucher le sol.

      Décris précisément la zone où le cerf-volant peut atterrir.
    indice: 'La ficelle mesure 25 m : le cerf-volant ne peut pas s''éloigner de Louisa de plus de 25 m.'
    correction: |
      Le cerf-volant reste à 25 m au plus de Louisa. Il peut atterrir dans le **disque de centre Louisa et de rayon 25 m**.
  - titre: Le plan d'attaque
    difficulte: 3
    type: libre
    enonce: |
      Élodie, coach d'une équipe de basket, place la pivot P au centre de la zone de lancer franc, délimitée par un cercle de rayon 1,8 m. La ligne des 3 points est un arc de cercle de centre C (le panier) et de rayon 6,75 m.
      1. Que peut-on dire de la distance entre : a) la meneuse M et la pivot P ? b) l'ailière A et la pivot ? c) la défenseuse D₂ et la pivot ?
      2. La défenseuse D₁ et l'ailière A sont diamétralement opposées. À quelle distance sont-elles l'une de l'autre ?
      3. Laquelle des trois défenseuses est la plus éloignée de l'ailière ? Justifie.
      4. Que peut-on dire des distances entre chaque joueuse et le panier C ?
      5. Si l'arbitre se place à 1,8 m de la pivot, que peut-on dire de sa position ?
    figure: /figures/6e-rappels-de-geometrie/x19-basket.svg
    correction: |
      1. a) M est à l'extérieur du cercle : MP est **plus grande que 1,8 m**. b) A est sur le cercle : **AP = 1,8 m**. c) D₂ est sur le cercle : **D₂P = 1,8 m**.
      2. [AD₁] est un diamètre : $AD_1 = 2 \times 1{,}8 =$ **3,6 m**.
      3. **D₁** : le diamètre est la plus longue corde du cercle.
      4. La meneuse M est sur la ligne des 3 points : elle est **à 6,75 m** du panier. Les autres joueuses sont à l'intérieur de l'arc : elles sont **à moins de 6,75 m** du panier.
      5. L'arbitre est **sur le cercle** de centre P et de rayon 1,8 m.
  - titre: Le bac à compost
    difficulte: 3
    type: libre
    enonce: |
      Anton (maison A) et Béatrice (maison B) habitent dans le même quartier. Leurs deux maisons sont à égale distance, à vol d'oiseau, d'un bac à compost situé sur le boulevard de la plage.

      Reproduis le plan et retrouve l'emplacement du composteur.
    figure: /figures/6e-rappels-de-geometrie/x20-plan.svg
    indice: Les points à égale distance de A et de B forment une droite particulière.
    correction: |
      Le composteur est à égale distance de A et de B : il est sur la **médiatrice du segment [AB]**.
      Il est aussi sur le boulevard : c'est le **point d'intersection** de la médiatrice de [AB] et du boulevard.
  - titre: Le pont entre deux villages
    difficulte: 3
    type: libre
    enonce: |
      Deux villages V₁ et V₂, situés de part et d'autre d'une rivière, veulent construire un pont à la même distance des deux villages.
      1. Reproduis le schéma et détermine les emplacements possibles pour ce pont.
      2. Quel emplacement serait le plus judicieux ? Justifie.
    figure: /figures/6e-rappels-de-geometrie/x21-riviere.svg
    indice: 'Le pont est à égale distance de V₁ et V₂ : il est sur la médiatrice de [V₁V₂].'
    correction: |
      1. Les emplacements possibles sont les points où la **médiatrice de [V₁V₂]** coupe la rivière (il peut y en avoir plusieurs, car la rivière fait des virages).
      2. Le plus judicieux est le point le plus proche des deux villages, c'est-à-dire le plus proche du segment [V₁V₂] : les habitants auront moins de chemin à faire.
generateurs: []
pense_bete: |
  - **(AB)** : droite
  - **[AB)** : demi-droite d'origine A
  - **[AB]** : segment
  - **AB** : longueur
  - $\in$ : appartient à ; $\notin$ : n'appartient pas à
  - Diamètre = 2 × rayon
  - **Médiatrice** : perpendiculaire au segment, en son milieu.
fiche: |
  | Notation | Se lit | Remarque |
  |---|---|---|
  | (AB) | la droite qui passe par A et B | illimitée des deux côtés |
  | [AB) | la demi-droite d'origine A qui passe par B | s'arrête en A |
  | [AB] | le segment d'extrémités A et B | s'arrête en A et en B |
  | AB | la longueur AB | c'est un nombre |

  :::retenir[Points alignés]
  Des points sont **alignés** s'ils appartiennent à la même droite. $C \in (AB)$ : C appartient à (AB). $H \notin (AB)$ : H n'appartient pas à (AB).
  :::

  :::definition[Milieu]
  Le **milieu** d'un segment est le point de ce segment situé à **égale distance** de ses extrémités.
  :::

  :::definition[Cercle et disque]
  - **Cercle** de centre O : tous les points à la même distance de O. Cette distance est le **rayon**.
  - **Diamètre** : segment qui relie deux points du cercle en passant par le centre. $d = 2 \times r$.
  - **Corde** : segment qui relie deux points du cercle.
  - **Disque** : la surface à l'intérieur du cercle (cercle compris).
  :::

  :::definition[Médiatrice]
  La **médiatrice** d'un segment est la droite **perpendiculaire** à ce segment qui passe par son **milieu**.
  :::

  :::retenir[Propriété]
  Un point est sur la médiatrice de [AB] si et seulement s'il est **équidistant** de A et de B.
  :::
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

![La demi-droite \[AB) part de A, passe par B et continue sans fin](/figures/6e-rappels-de-geometrie/g03-demi-droite.svg)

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
