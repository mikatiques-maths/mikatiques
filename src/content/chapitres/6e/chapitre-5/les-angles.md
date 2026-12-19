---
titre: Les angles
niveau: 6e
theme: geometrie
numero: 5
difficulte: 1
publie: true
mise_a_jour: 2026-12-15
resume: Nommer, coder, mesurer et construire des angles, puis découvrir leurs propriétés.
generateurs:
  - nature-angle
  - angles-adjacents
  - angle-supplementaire
exercices:
  - titre: La bonne nature
    difficulte: 1
    type: qcm
    enonce: Un angle mesure 110°. Quelle est sa nature ?
    choix:
      - aigu
      - droit
      - obtus
      - plat
    reponse: obtus
    indice: Compare 110° à 90° (angle droit) et à 180° (angle plat).
    correction: |
      110° est compris entre 90° et 180° : c'est un angle **obtus**.
  - titre: Les angles aigus
    difficulte: 1
    type: nombre
    enonce: Combien d'angles **aigus** vois-tu sur cette figure ?
    figure: /figures/6e-les-angles/f08-neuf-angles.svg
    reponse: 4
    indice: Un angle aigu est plus petit qu'un angle droit. Compare chaque angle au coin d'une feuille.
    correction: |
      Les angles n°1 (30°), n°5 (60°), n°7 (45°) et n°8 (20°) sont aigus : il y en a **4**.

      Les angles n°3 et n°6 sont droits, les angles n°2 (110°), n°4 (150°) et n°9 (100°) sont obtus.
  - titre: Angles adjacents
    difficulte: 2
    type: nombre
    unite: °
    enonce: |
      Les angles $\widehat{xOy}$ et $\widehat{yOz}$ sont adjacents. $\widehat{xOy} = 47°$ et $\widehat{yOz} = 38°$.

      Combien mesure l'angle $\widehat{xOz}$ ?
    reponse: 85
    indice: |
      Les deux angles sont côte à côte : l'angle $\widehat{xOz}$ est formé des deux.
    correction: |
      $\widehat{xOz} = \widehat{xOy} + \widehat{yOz} = 47° + 38° = 85°$.
  - titre: Le supplémentaire
    difficulte: 2
    type: nombre
    unite: °
    enonce: Un angle mesure 65°. Combien mesure un angle qui lui est **supplémentaire** ?
    reponse: 115
    indice: Deux angles supplémentaires ont une somme de 180°.
    correction: |
      $180° - 65° = 115°$. L'angle supplémentaire mesure **115°**.
  - titre: Vrai ou faux ?
    difficulte: 2
    type: vrai-faux
    enonce: Deux angles adjacents sont toujours supplémentaires.
    reponse: faux
    indice: Regarde la figure du cours avec les angles de 37° et 61°.
    correction: |
      **Faux.** Les angles de 37° et 61° du cours sont adjacents, mais $37° + 61° = 98°$, pas 180°.
      Des angles adjacents ne sont supplémentaires que s'ils forment un angle plat.
  - titre: À toi de construire
    difficulte: 2
    type: libre
    enonce: |
      Avec ta règle et ton rapporteur, construis :
      - un angle $\widehat{BAC}$ de 40° ;
      - un angle $\widehat{ABC}$ de 140° ;
      - un angle $\widehat{UJK}$ de 80° ;
      - un angle $\widehat{B}$ de 90°.
    indice: Commence toujours par tracer un côté, puis place le centre du rapporteur sur le sommet.
    correction: |
      Voici la construction de l'angle $\widehat{BAC}$ de 40°. Les autres se construisent de la même façon.

      ![Construction d'un angle de 40° au rapporteur](/figures/6e-les-angles/f15-construction-40.svg)

      Vérifie ta construction : un angle de 40° et un angle de 140° sont **supplémentaires** (40° + 140° = 180°).
  - titre: La somme des angles
    difficulte: 3
    type: nombre
    unite: °
    enonce: Dans un triangle, deux angles mesurent 50° et 75°. Combien mesure le troisième ?
    reponse: 55
    indice: La somme des mesures des trois angles d'un triangle est égale à 180°.
    correction: |
      $180° - 50° - 75° = 55°$. Le troisième angle mesure **55°**.
fiche: |
  :::definition[Angle]
  Portion de plan délimitée par deux demi-droites de même origine. L'origine est le **sommet**, les demi-droites sont les **côtés**. On note $\widehat{BAC}$ : **le sommet est la lettre du milieu**.
  :::

  | Nature | nul | aigu | droit | obtus | plat | plein |
  |---|---|---|---|---|---|---|
  | Mesure | 0° | entre 0° et 90° | 90° | entre 90° et 180° | 180° | 360° |

  :::methode[Mesurer avec le rapporteur]
  1. Centre du rapporteur sur le sommet.
  2. Graduation 0° sur un côté.
  3. Je lis la mesure en partant du 0.
  :::

  :::retenir[Vocabulaire]
  - **Adjacents** : même sommet, un côté commun, de part et d'autre de ce côté.
  - **Supplémentaires** : somme égale à 180°. Adjacents et supplémentaires, ils forment un angle plat.
  - **Bissectrice** : droite qui partage un angle en deux angles adjacents égaux.
  - **Opposés par le sommet** : même sommet, côtés dans le prolongement l'un de l'autre.
  - Dans un triangle, la somme des angles vaut **180°**.
  :::
---

## 1) Vocabulaire et notation

:::definition[Angle]
Un **angle** est une portion de plan délimitée par deux demi-droites **de même origine**.
:::

![Trois angles de formes différentes](/figures/6e-les-angles/f01-trois-angles.svg)

- L'**origine** de ces deux demi-droites est le **sommet** de l'angle.
- Les deux **demi-droites** sont les **côtés** de l'angle.

:::retenir[Notation]
On note un angle avec trois lettres surmontées d'un chapeau. **La lettre du milieu est le sommet.**

On écrit $\widehat{BAC}$ ou $\widehat{CAB}$, ou plus simplement $\widehat{A}$ quand il n'y a pas d'ambiguïté.
:::

![L'angle BAC : son sommet A et ses côtés](/figures/6e-les-angles/f02-vocabulaire.svg)

Pour **coder** un angle sur une figure, on utilise un petit carré pour l'angle droit, ou des arcs (simples, doubles…) pour les autres angles.

::::exemple[À toi de jouer]
1. Nomme l'angle marqué sur chaque figure.
2. Sur la deuxième figure, quel est le sommet de l'angle $\widehat{RSA}$ ? Et celui de l'angle $\widehat{RAS}$ ?

![Angle de sommet F](/figures/6e-les-angles/f03-angle-xfy.svg)

![Triangle ARO](/figures/6e-les-angles/f04-triangle-aro.svg)

:::reponse
1. Première figure : $\widehat{AFB}$ (ou $\widehat{xFy}$). Deuxième figure : $\widehat{ARS}$ (ou $\widehat{SRA}$).
2. Le sommet de $\widehat{RSA}$ est **S**, celui de $\widehat{RAS}$ est **A** (la lettre du milieu).
:::
::::

### Comparer des angles

:::retenir
Pour **comparer** des angles, on compare leurs **ouvertures** : plus l'ouverture est grande, plus l'angle est grand.
Si deux angles ont la même ouverture, on dit qu'ils sont **égaux**. Sur une figure, on les code avec le même symbole.
:::

:::astuce
L'ouverture d'un angle ne change pas si on prolonge ses côtés : la longueur des traits ne compte pas !
:::

:::exemple
Les angles $\widehat{EAD}$ et $\widehat{BAC}$ sont égaux. On note $\widehat{EAD} = \widehat{BAC}$.

![Les angles EAD et BAC sont égaux](/figures/6e-les-angles/f05-angles-egaux.svg)
:::

Parler d'« ouverture » n'est pas très rigoureux en mathématiques : on parle plutôt d'angles **superposables**.

:::definition[Angles superposables (égaux)]
Deux angles sont **superposables** lorsqu'en faisant coïncider leurs sommets, leurs côtés se superposent. On dit alors que les angles sont **égaux**.
:::

## 2) Mesurer un angle

:::retenir
Le **rapporteur** est l'outil qui permet de mesurer les angles. Il a deux graduations, intérieure et extérieure : on utilise celle qui part de 0° sur un côté de l'angle.
:::

:::methode[Mesurer un angle avec un rapporteur]
1. Je place le centre du rapporteur sur le **sommet** de l'angle.
2. Je fais tourner le rapporteur pour placer la graduation **0°** sur l'un des côtés.
3. En partant de 0°, je suis les graduations 10°, 20°, 30°… jusqu'à l'autre côté. Si besoin, je prolonge ce côté pour lire la mesure.
:::

:::erreur
Lire la mauvaise graduation ! Avant de mesurer, regarde si l'angle est **aigu** ou **obtus** : un angle aigu mesure moins de 90°, un angle obtus plus de 90°.
:::

::::exemple[Mesure les angles suivants]
![Quatre angles à mesurer](/figures/6e-les-angles/f06-angles-a-mesurer.svg)

:::reponse
$\widehat{FEG} = 35°$, $\widehat{IHJ} = 135°$, $\widehat{LKM} = 90°$, $\widehat{PNQ} = 140°$.
:::
::::

## 3) Les différentes natures d'angles

![Les natures d'angles](/figures/6e-les-angles/f07-natures.svg)

| Angle $\widehat{BAC}$ | nul | aigu | droit | obtus | plat | plein |
|---|---|---|---|---|---|---|
| **Mesure** | 0° | entre 0° et 90° | 90° | entre 90° et 180° | 180° | 360° |

:::definition[Angle saillant]
Un angle dont la mesure est inférieure à 180° est appelé un angle **saillant**.
:::

:::astuce
Pour savoir si un angle est droit, aigu ou obtus, utilise le coin d'une feuille : c'est un angle droit !
:::

## 4) Construire un angle

:::methode[Construire un angle de 40°]
Pour construire un angle $\widehat{BAC}$ de 40° :
1. Je trace une demi-droite [AB).
2. Je place le centre du rapporteur sur le sommet A, en faisant coïncider [AB) avec une graduation « 0 ».
3. Je place un point C en face de la graduation 40°, en partant du 0.
4. Je trace la demi-droite [AC).
:::

![Construction d'un angle de 40° avec le rapporteur](/figures/6e-les-angles/f15-construction-40.svg)

## 5) Propriétés sur les angles

:::definition[Angles adjacents]
Deux angles sont **adjacents** si :
- ils ont le même sommet ;
- ils ont un côté commun ;
- ils sont situés de part et d'autre de ce côté commun.
:::

::::exemple
![Angles adjacents de 37° et 61°](/figures/6e-les-angles/f09-adjacents.svg)

Les angles $\widehat{BAC}$ et $\widehat{CAD}$ sont adjacents. On peut donc en déduire la mesure de l'angle $\widehat{BAD}$.

:::reponse
$\widehat{BAD} = 37° + 61° = 98°$.
:::
::::

:::definition[Angles supplémentaires]
Deux angles sont **supplémentaires** si la somme de leurs mesures est égale à 180°.
:::

:::exemple
![Deux angles de 22° et 158°](/figures/6e-les-angles/f10-supplementaires.svg)

$22° + 158° = 180°$, donc ces deux angles sont supplémentaires.
:::

:::retenir[Propriété]
Deux angles **supplémentaires** et **adjacents** forment un angle **plat**.
:::

:::exemple
![Angle plat formé de 48° et 132°](/figures/6e-les-angles/f11-angle-plat.svg)

$48° + 132° = 180°$ : ces deux angles sont supplémentaires. De plus, ils sont adjacents, donc l'angle $\widehat{BAD}$ est plat.
:::

:::definition[Bissectrice]
La **bissectrice** d'un angle est la droite qui partage cet angle en deux angles adjacents égaux.
:::

:::exemple
![La bissectrice (AC)](/figures/6e-les-angles/f12-bissectrice.svg)

La droite (AC) partage l'angle $\widehat{BAD}$ en deux angles adjacents égaux de 42° : (AC) est la bissectrice de $\widehat{BAD}$.
:::

:::definition[Angles opposés par le sommet]
(d) et (d') sont deux droites sécantes. Deux angles sont **opposés par le sommet** lorsque :
- ils ont le même sommet ;
- leurs côtés sont dans le prolongement l'un de l'autre.
:::

![Angles opposés par le sommet](/figures/6e-les-angles/f13-opposes.svg)

:::remarque
Deux droites sécantes forment **deux** paires d'angles opposés par le sommet : les angles roses, et les angles bleus.
:::

::::retenir[Propriété]
La somme des mesures des angles d'un triangle est égale à …

:::reponse
**180°**.
:::
::::

![Triangle ABC](/figures/6e-les-angles/f14-triangle.svg)

### Pour manipuler

::geogebra{lien="https://www.geogebra.org/m/mpybybcg" titre="Animation 1"}

::geogebra{lien="https://www.geogebra.org/m/bZqk6qrg" titre="Animation 2"}
