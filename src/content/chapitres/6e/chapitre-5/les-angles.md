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
  - titre: Sommet et côtés
    difficulte: 1
    type: libre
    enonce: |
      1. Quel est le sommet de l'angle colorié ?
      2. Quels sont ses côtés ?
      3. Nomme cet angle de trois façons différentes.
    figure: /figures/6e-les-angles/y01.svg
    correction: |
      1. Le sommet est **K**.
      2. Les côtés sont les demi-droites **[KM)** et **[KL)**.
      3. $\widehat{MKL}$, $\widehat{LKM}$ et $\widehat{K}$.
  - titre: Nommer avec une seule lettre ?
    difficulte: 2
    type: libre
    enonce: |
      1. Repère sur la figure l'angle $\widehat{BAD}$, l'angle $\widehat{ADC}$ et l'angle $\widehat{ACD}$.
      2. Peut-on nommer l'angle $\widehat{BAD}$ simplement $\widehat{A}$ ? Justifie.
      3. Peut-on nommer l'angle $\widehat{ACD}$ simplement $\widehat{C}$ ? Justifie.
    figure: /figures/6e-les-angles/y02.svg
    indice: Combien d'angles différents ont pour sommet A ? Et pour sommet C ?
    correction: |
      1. $\widehat{BAD}$ a pour sommet A, entre [AB) et [AD) ; $\widehat{ADC}$ a pour sommet D, entre [DA) et [DC) ; $\widehat{ACD}$ a pour sommet C, entre [CA) et [CD).
      2. **Non** : il y a trois angles de sommet A ($\widehat{BAD}$, $\widehat{DAC}$ et $\widehat{BAC}$). $\widehat{A}$ serait ambigu.
      3. **Oui** : il n'y a qu'un seul angle de sommet C dans le triangle.
  - titre: Combien d'angles ?
    difficulte: 2
    type: nombre
    enonce: |
      Les demi-droites [Ox), [Oy) et [Oz) ont la même origine O. Combien d'angles de sommet O (plus petits qu'un angle plat) peut-on lire sur cette figure ?
    figure: /figures/6e-les-angles/y03.svg
    reponse: 3
    correction: |
      Il y a **3** angles : $\widehat{xOy}$, $\widehat{yOz}$ et $\widehat{xOz}$.
  - titre: Ranger sans rapporteur
    difficulte: 2
    type: libre
    enonce: |
      1. Sans rapporteur, range les angles a, b, c et d du plus petit au plus grand.
      2. Lina affirme : « L'angle a est le plus grand, car ses côtés sont les plus longs. » A-t-elle raison ? Justifie.
    figure: /figures/6e-les-angles/y04.svg
    indice: On compare les ouvertures, pas la longueur des traits.
    correction: |
      1. a < d < b < c.
      2. **Non** : la mesure d'un angle ne dépend pas de la longueur de ses côtés, seulement de son ouverture.
  - titre: Des angles égaux
    difficulte: 2
    type: libre
    enonce: |
      Retrouve les angles qui sont égaux, **sans rapporteur**. Fais preuve d'imagination !
    figure: /figures/6e-les-angles/y05.svg
    indice: Décalque un angle sur une feuille de papier calque (ou un papier fin) et superpose-le aux autres.
    correction: |
      Les angles ① et ⑤ sont égaux (45°), ainsi que les angles ③ et ④ (25°). L'angle ② (70°) n'est égal à aucun autre.
  - titre: Mesurer au rapporteur
    difficulte: 2
    type: libre
    enonce: |
      Mesure chacun des angles avec ton rapporteur (prolonge les côtés si nécessaire, ou recopie-les sur ton cahier).
    figure: /figures/6e-les-angles/y06.svg
    indice: 'Regarde d''abord si l''angle est aigu ou obtus : cela évite de lire la mauvaise graduation.'
    correction: |
      ① 35° ; ② 75° ; ③ 95° ; ④ 120° ; ⑤ 160° ; ⑥ 15°.
  - titre: L'erreur de Tom
    difficulte: 2
    type: libre
    enonce: |
      Tom a mesuré l'angle $\widehat{FEG}$ et a trouvé 130°.
      1. Sans mesurer, explique pourquoi c'est impossible.
      2. Quelle erreur Tom a-t-il probablement faite avec son rapporteur ?
      3. Quelle est la mesure de l'angle $\widehat{FEG}$ ?
    figure: /figures/6e-les-angles/y07.svg
    correction: |
      1. L'angle $\widehat{FEG}$ est **aigu** (plus petit qu'un angle droit) : il mesure moins de 90°.
      2. Tom a lu la **mauvaise graduation** (celle qui ne part pas de 0 sur le côté de l'angle).
      3. $\widehat{FEG} = 180° - 130° =$ **50°**.
  - titre: Quelle nature ?
    difficulte: 1
    type: libre
    enonce: |
      Donne la nature de chaque angle (nul, aigu, droit, obtus, plat ou plein).

      | Mesure | 37° | 90° | 145° | 180° | 0° | 89° | 91° | 360° |
      |---|---|---|---|---|---|---|---|---|
      | Nature | | | | | | | | |
    correction: |
      | Mesure | 37° | 90° | 145° | 180° | 0° | 89° | 91° | 360° |
      |---|---|---|---|---|---|---|---|---|
      | Nature | aigu | droit | obtus | plat | nul | aigu | obtus | plein |
  - titre: La bonne mesure
    difficulte: 1
    type: libre
    enonce: |
      Sans rapporteur, choisis la bonne mesure pour chaque angle, puis vérifie en mesurant.

      | Angle a | 30° | 60° | 150° |
      |---|---|---|---|
      | **Angle b** | 45° | 90° | 135° |
      | **Angle c** | 80° | 100° | 120° |
      | **Angle d** | 100° | 170° | 190° |
    figure: /figures/6e-les-angles/y09.svg
    indice: Compare chaque angle à un angle droit (90°) et à un angle plat (180°).
    correction: |
      a : **30°** ; b : **135°** ; c : **80°** ; d : **170°**.
  - titre: Construire des angles
    difficulte: 1
    type: libre
    enonce: |
      Construis sur ton cahier les angles suivants :

      $\widehat{xOy}$ de 50° ; $\widehat{GTA}$ de 123° ; $\widehat{ABC}$ de 94° ; $\widehat{TGE}$ de 18° ; $\widehat{RDM}$ de 177°.
    indice: 'Le sommet est la lettre du milieu : c''est là que tu places le centre du rapporteur.'
    correction: |
      Vérifie avec ton rapporteur. Contrôle la nature : 50° et 18° sont **aigus** ; 123°, 94° et 177° sont **obtus** (177° est presque plat).
  - titre: Plusieurs solutions
    difficulte: 2
    type: libre
    enonce: |
      1. Trace une demi-droite [Ax).
      2. Construis une demi-droite [Ay) telle que $\widehat{xAy} = 50°$.
      3. Ton voisin a construit une demi-droite différente de la tienne, et pourtant il a raison aussi. Comment est-ce possible ?
      4. Construis toutes les demi-droites [Ay) possibles. Combien y en a-t-il ?
    correction: |
      3. On peut construire l'angle **d'un côté ou de l'autre** de la demi-droite [Ax).
      4. Il y a **2** demi-droites possibles, symétriques par rapport à la droite qui porte [Ax).
  - titre: Une figure à main levée
    difficulte: 2
    type: libre
    enonce: |
      Une figure tracée à main levée indique : OA = 5 cm, OB = 4 cm, OC = 3 cm, $\widehat{AOB} = 70°$ et $\widehat{BOC} = 45°$ (les angles sont adjacents).
      1. Construis la figure en vraie grandeur.
      2. Mesure l'angle $\widehat{AOC}$. Pouvait-on le trouver sans rapporteur ?
    correction: |
      2. $\widehat{AOC} = 70° + 45° =$ **115°**. Oui : les angles $\widehat{AOB}$ et $\widehat{BOC}$ sont adjacents, on additionne leurs mesures.
  - titre: Un triangle à construire
    difficulte: 3
    type: libre
    enonce: |
      1. Trace un segment [AB] de 7 cm.
      2. Construis la demi-droite [Ax) telle que $\widehat{BAx} = 35°$.
      3. Du même côté de la droite (AB), construis la demi-droite [By) telle que $\widehat{ABy} = 110°$.
      4. Les demi-droites [Ax) et [By) se coupent en un point C. Place C.
      5. Mesure l'angle $\widehat{ACB}$. Que remarques-tu en le comparant à $\widehat{BAx}$ ?
    correction: |
      5. $\widehat{ACB} = 180° - 35° - 110° =$ **35°** : il est égal à $\widehat{BAx}$. Le triangle ABC a deux angles égaux (il est isocèle en B).
  - titre: Un programme de construction
    difficulte: 2
    type: libre
    enonce: |
      Une figure est formée de deux segments [AB] et [BC] avec AB = 5 cm, BC = 3,8 cm et $\widehat{ABC} = 110°$.
      1. Écris un programme de construction qui permette à un camarade de la reproduire exactement sans la voir.
      2. Échange ton programme avec ton voisin et vérifiez en superposant vos figures.
    correction: |
      Par exemple :
      1. Trace un segment [AB] de 5 cm.
      2. Construis un angle $\widehat{ABx}$ de 110°.
      3. Place le point C sur [Bx) tel que BC = 3,8 cm, et trace [BC].
  - titre: Les aiguilles de l'horloge
    difficulte: 2
    type: libre
    enonce: |
      Le cadran d'une horloge est partagé en 12 parties égales.
      1. Quel angle sépare deux nombres qui se suivent sur le cadran ?
      2. Quel angle forment les deux aiguilles à 3 h pile ? à 6 h pile ? à 1 h pile ? à 5 h pile ? Donne la nature de chaque angle.
      3. À quelle(s) heure(s) pile les aiguilles forment-elles un angle droit ?
    indice: Un tour complet mesure 360°.
    correction: |
      1. $360° \div 12 =$ **30°**.
      2. 3 h : 90°, droit. 6 h : 180°, plat. 1 h : 30°, aigu. 5 h : 150°, obtus.
      3. À **3 h** et à **9 h**.
  - titre: Adjacents ou pas ?
    difficulte: 2
    type: libre
    enonce: |
      Pour chaque figure, dis si les angles rose et bleu sont adjacents. Sinon, précise quelle condition n'est pas respectée.
    figure: /figures/6e-les-angles/y16.svg
    indice: "Trois conditions : même sommet, un côté commun, et les angles sont de part et d'autre de ce côté."
    correction: |
      - a : **non**, les angles ne sont pas de part et d'autre du côté commun (l'un est dans l'autre).
      - b : **oui**.
      - c : **non**, ils n'ont pas le même sommet.
      - d : **non**, ils n'ont pas de côté commun.
  - titre: Adjacents et supplémentaires
    difficulte: 2
    type: libre
    enonce: |
      1. Les angles $\widehat{AOB} = 35°$ et $\widehat{BOC} = 48°$ sont adjacents. Calcule $\widehat{AOC}$.
      2. Complète : le supplémentaire d'un angle de 70° mesure … ; de 25° : … ; de 90° : … ; de 135° : … ; de 179° : …
      3. Vrai ou faux : « Deux angles supplémentaires sont toujours adjacents. » Justifie.
    correction: |
      1. $\widehat{AOC} = 35° + 48° =$ **83°**.
      2. 110° ; 155° ; 90° ; 45° ; 1°.
      3. **Faux** : deux angles de 70° et 110° dessinés à deux endroits différents sont supplémentaires sans être adjacents.
  - titre: Sans rapporteur
    difficulte: 2
    type: nombre
    unite: °
    enonce: Les points A, O et B sont alignés. On sait que $\widehat{AOC} = 64°$. Calcule la mesure de l'angle $\widehat{BOC}$ sans la mesurer.
    figure: /figures/6e-les-angles/y18.svg
    reponse: 116
    indice: 'A, O et B sont alignés : l''angle $\widehat{AOB}$ est plat.'
    correction: |
      $\widehat{AOB}$ est plat (180°) et les angles $\widehat{AOC}$ et $\widehat{BOC}$ sont adjacents, donc $\widehat{BOC} = 180° - 64° =$ **116°**.
  - titre: Deux droites sécantes
    difficulte: 2
    type: libre
    enonce: |
      Les droites (d) et (d') sont sécantes.
      1. Cite deux paires d'angles opposés par le sommet.
      2. Cite deux angles adjacents et supplémentaires.
      3. Mesure les angles 1 et 3. Que remarques-tu ?
    figure: /figures/6e-les-angles/y19.svg
    correction: |
      1. Les angles 1 et 3, et les angles 2 et 4.
      2. Par exemple les angles 1 et 2 (ou 1 et 4, 2 et 3, 3 et 4).
      3. Ils mesurent tous les deux **130°** : deux angles opposés par le sommet ont la même mesure.
  - titre: La rose des vents
    difficulte: 2
    type: libre
    enonce: |
      Sur une rose des vents, les huit directions sont régulièrement réparties.
      1. Quel angle forment les directions Nord et Est ? Nord et Nord-Est ? Est et Ouest ?
      2. Quelle direction est la bissectrice de l'angle formé par le Nord et l'Est ? Justifie.
      3. Un bateau navigue vers le Nord-Est. Il fait demi-tour. Dans quelle direction navigue-t-il maintenant ? De quel angle a-t-il tourné ?
    figure: /figures/6e-les-angles/y20.svg
    correction: |
      1. Nord et Est : **90°** ; Nord et Nord-Est : **45°** ; Est et Ouest : **180°**.
      2. Le **Nord-Est** : il partage l'angle Nord-Est (90°) en deux angles adjacents de 45°.
      3. Il navigue vers le **Sud-Ouest**. Il a tourné de **180°**.
  - titre: Citer la bissectrice
    difficulte: 3
    type: libre
    enonce: |
      Les demi-droites partent toutes de A. Cite la bissectrice de l'angle : a) $\widehat{SAG}$ ; b) $\widehat{FAL}$ ; c) $\widehat{SAP}$ ; d) $\widehat{FAR}$.
    figure: /figures/6e-les-angles/y21.svg
    indice: Calcule la mesure de chaque angle, puis cherche la demi-droite qui le coupe en deux moitiés égales.
    correction: |
      a) $\widehat{SAG} = 60°$ : sa bissectrice est **[AR)** (30° + 30°).
      b) $\widehat{FAL} = 120°$ : sa bissectrice est **[AV)** (60° + 60°).
      c) $\widehat{SAP}$ est plat : sa bissectrice est **[AL)** (90° + 90°).
      d) $\widehat{FAR}$ est plat : sa bissectrice est **[AH)** (90° + 90°).
  - titre: Angles et droites sécantes
    difficulte: 2
    type: libre
    enonce: |
      Les droites (AE) et (BC) se coupent en D, et $\widehat{BDE} = 105°$. Détermine la mesure des angles $\widehat{ADC}$, $\widehat{ADB}$ et $\widehat{CDE}$. Justifie.
    figure: /figures/6e-les-angles/y22.svg
    correction: |
      - $\widehat{ADC}$ et $\widehat{BDE}$ sont opposés par le sommet : $\widehat{ADC} =$ **105°**.
      - $\widehat{ADB}$ et $\widehat{BDE}$ sont adjacents et forment un angle plat : $\widehat{ADB} = 180° - 105° =$ **75°**.
      - $\widehat{CDE}$ est opposé par le sommet à $\widehat{ADB}$ : $\widehat{CDE} =$ **75°**.
  - titre: Un angle droit et un angle plat
    difficulte: 2
    type: libre
    enonce: |
      A, O et B sont alignés.
      1. Quelle est la mesure de l'angle $\widehat{COD}$ ? Comment le sait-on ?
      2. Calcule la mesure de l'angle $\widehat{DOB}$ sans la mesurer. Justifie.
      3. Donne la nature des angles $\widehat{AOC}$, $\widehat{COD}$, $\widehat{AOD}$ et $\widehat{DOB}$.
    figure: /figures/6e-les-angles/y23.svg
    correction: |
      1. $\widehat{COD} =$ **90°** : il est codé par un petit carré (angle droit).
      2. $\widehat{AOB}$ est plat, donc $\widehat{DOB} = 180° - 35° - 90° =$ **55°**.
      3. $\widehat{AOC}$ (35°) : aigu ; $\widehat{COD}$ (90°) : droit ; $\widehat{AOD}$ (125°) : obtus ; $\widehat{DOB}$ (55°) : aigu.
  - titre: Bissectrice au rapporteur
    difficulte: 2
    type: libre
    enonce: |
      **Méthode :** 1. Mesure l'angle. 2. Calcule la moitié de cette mesure. 3. Place le rapporteur sur un des côtés et construis une demi-droite qui fait cette moitié avec ce côté, à l'intérieur de l'angle. 4. Vérifie en mesurant l'autre angle obtenu.

      1. Recopie les angles 1 et 2 sur ton cahier et construis leurs bissectrices.
      2. Construis un angle $\widehat{EFG}$ de 130°, puis sa bissectrice [Ft).
      3. Construis un angle $\widehat{KLM}$ de 45°, puis sa bissectrice. Quelle difficulté rencontres-tu ?
    figure: /figures/6e-les-angles/y24.svg
    correction: |
      1. Angle 1 : $\widehat{xOy} = 80°$, la bissectrice fait 40° avec [Ox). Angle 2 : $\widehat{vSu} = 120°$, la bissectrice fait 60° avec [Su).
      2. La bissectrice fait **65°** avec chaque côté.
      3. La moitié de 45° est **22,5°** : cette mesure n'est pas une graduation du rapporteur, il faut se placer entre 22° et 23°. La méthode au compas est plus précise.
  - titre: Bissectrice au compas
    difficulte: 3
    type: libre
    enonce: |
      **Méthode :** 1. Pointe du compas en O : trace un arc de cercle qui coupe [Ox) en A et [Oy) en B. 2. Pointe en A : trace un arc à l'intérieur de l'angle. Sans changer l'écartement, pointe en B : trace un arc qui coupe le premier en M. 3. Trace la demi-droite [OM) : c'est la bissectrice de l'angle.

      1. Construis un angle $\widehat{xOy}$ de 100°, puis sa bissectrice au compas. Vérifie avec le rapporteur.
      2. Trace un angle quelconque (sans le mesurer), puis construis sa bissectrice au compas. Vérifie par pliage ou avec le rapporteur.
      3. Construis un angle de 60° puis, **sans utiliser à nouveau le rapporteur**, un angle de 30°.
    correction: |
      1. Les deux angles obtenus mesurent **50°**.
      3. On construit la bissectrice de l'angle de 60° au compas : chaque moitié mesure **30°**.
  - titre: Le troisième angle (1)
    difficulte: 2
    type: nombre
    unite: °
    enonce: Dans le triangle SKI, $\widehat{S} = 71°$ et $\widehat{I} = 23°$. Calcule $\widehat{K}$.
    reponse: 86
    indice: La somme des angles d'un triangle vaut 180°.
    correction: |
      $\widehat{K} = 180° - 71° - 23° =$ **86°**.
  - titre: Le troisième angle (2)
    difficulte: 2
    type: nombre
    unite: °
    enonce: Dans le triangle PLA, $\widehat{P} = 13{,}5°$ et $\widehat{L} = 45{,}5°$. Calcule $\widehat{A}$.
    reponse: 121
    correction: |
      $\widehat{A} = 180° - 13{,}5° - 45{,}5° =$ **121°**.
  - titre: Le troisième angle (3)
    difficulte: 2
    type: nombre
    unite: °
    enonce: Dans le triangle ABC, $\widehat{A} = 52°$ et $\widehat{C} = 76°$. Calcule $\widehat{B}$.
    reponse: 52
    correction: |
      $\widehat{B} = 180° - 52° - 76° =$ **52°**. Le triangle a deux angles égaux.
  - titre: Le troisième angle (4)
    difficulte: 2
    type: nombre
    unite: °
    enonce: Dans le triangle EBC, $\widehat{C} = 75°$ et $\widehat{B} = 30°$. Calcule $\widehat{E}$.
    reponse: 75
    correction: |
      $\widehat{E} = 180° - 75° - 30° =$ **75°**.
  - titre: Le troisième angle (5)
    difficulte: 2
    type: nombre
    unite: °
    enonce: Dans le triangle ELF, $\widehat{E} = 14°$ et $\widehat{L} = 61°$. Calcule $\widehat{F}$.
    reponse: 105
    correction: |
      $\widehat{F} = 180° - 14° - 61° =$ **105°**.
  - titre: Deux triangles rectangles
    difficulte: 3
    type: nombre
    unite: °
    enonce: |
      Les points H, A et P sont alignés dans cet ordre. Le triangle CHA est rectangle en H avec $\widehat{HCA} = 45°$. Le triangle TPA est rectangle en P avec $\widehat{PTA} = 43°$.
      Calcule l'angle $\widehat{CAT}$.
    reponse: 88
    indice: Calcule d'abord $\widehat{HAC}$ et $\widehat{PAT}$ dans chaque triangle.
    correction: |
      - Dans CHA : $\widehat{HAC} = 180° - 90° - 45° = 45°$.
      - Dans TPA : $\widehat{PAT} = 180° - 90° - 43° = 47°$.
      - $\widehat{HAP}$ est plat : $\widehat{CAT} = 180° - 45° - 47° =$ **88°**.
pense_bete: |
  - $\widehat{BAC}$ : le sommet est **A**, la lettre du milieu.
  - **Aigu** : moins de 90°. **Droit** : 90°.
  - **Obtus** : entre 90° et 180°. **Plat** : 180°.
  - **Supplémentaires** : la somme fait 180°.
  - **Bissectrice** : partage l'angle en deux angles égaux.
  - **Triangle** : la somme des angles fait 180°.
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

::animation{fichier="ouvrir-un-angle.html" titre="Animation : ouvrir un angle" hauteur="640"}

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

::animation{fichier="utiliser-le-rapporteur.html" titre="Animation : utiliser le rapporteur" hauteur="640"}

## 3) Les différentes natures d'angles

![Les natures d'angles et leurs mesures : nul 0°, aigu entre 0° et 90°, droit 90°, obtus entre 90° et 180°, plat 180°, plein 360°](/figures/6e-les-angles/f07-natures.svg)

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
![Deux angles adjacents de sommet A, avec le côté commun Ay en rouge](/figures/6e-les-angles/f09b-adjacents-definition.svg)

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

::animation{fichier="construire-la-bissectrice.html" titre="Animation : construire la bissectrice" hauteur="640"}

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
