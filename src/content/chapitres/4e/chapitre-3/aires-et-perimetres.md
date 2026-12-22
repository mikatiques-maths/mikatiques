---
titre: Aires et périmètres
niveau: 4e
theme: grandeurs-et-mesures
numero: 3
difficulte: 1
publie: true
mise_a_jour: 2026-12-19
resume: Périmètre et aire, formules des figures usuelles, conversions d'unités d'aire et figures complexes.
exercices:
  - titre: La plaque et le tissu
    difficulte: 1
    type: libre
    enonce: |
      1. a. Calcule le périmètre de la plaque métallique. b. Calcule son aire.

      ![Plaque formée d'un carré de 2 dm et d'un triangle rectangle](/figures/4e-aires-et-perimetres/x01a-plaque.svg)

      2. La figure suivante représente un morceau de tissu. Calcule son aire.

      ![Tissu en forme de trapèze, de hauteur 3 m](/figures/4e-aires-et-perimetres/x01b-tissu.svg)
    indice: Découpe chaque figure en un rectangle (ou un carré) et des triangles rectangles.
    correction: |
      1. a. $P = 2 + 2 + 2{,}5 + 1{,}5 + 2 =$ **10 dm**.

         b. Carré : $2 \times 2 = 4$ dm². Triangle : $\dfrac{2 \times 1{,}5}{2} = 1{,}5$ dm². Aire : $4 + 1{,}5 =$ **5,5 dm²**.
      2. Rectangle : $5 \times 3 = 15$ m². Triangles : $\dfrac{1{,}5 \times 3}{2} = 2{,}25$ m² et $\dfrac{1 \times 3}{2} = 1{,}5$ m².

         Aire : $15 + 2{,}25 + 1{,}5 =$ **18,75 m²**.
  - titre: Avec des demi-disques
    difficulte: 2
    type: libre
    enonce: |
      Donne une valeur approchée au dixième du périmètre et de l'aire de chaque figure.

      **Figure 1**

      ![Rectangle de 5,2 cm sur 3 cm avec un demi-disque à chaque bout](/figures/4e-aires-et-perimetres/x02a.svg)

      **Figure 2** (AM = MB = 3,2 cm)

      ![Grand demi-disque de diamètre AB moins deux petits demi-disques](/figures/4e-aires-et-perimetres/x02b.svg)
    indice: Deux demi-disques de même diamètre forment un disque entier.
    correction: |
      **Figure 1.** Les deux demi-disques forment un disque de rayon 1,5 cm.
      - $P = 2 \times 5{,}2 + 2 \times \pi \times 1{,}5 = 10{,}4 + 3\pi \approx$ **19,8 cm**
      - $A = 5{,}2 \times 3 + \pi \times 1{,}5^2 = 15{,}6 + 2{,}25\pi \approx$ **22,7 cm²**

      **Figure 2.** AB = 6,4 cm.
      - $P = \dfrac{2\pi \times 3{,}2}{2} + 2 \times \dfrac{2\pi \times 1{,}6}{2} = 3{,}2\pi + 3{,}2\pi = 6{,}4\pi \approx$ **20,1 cm**
      - $A = \dfrac{\pi \times 3{,}2^2}{2} - 2 \times \dfrac{\pi \times 1{,}6^2}{2} = 5{,}12\pi - 2{,}56\pi = 2{,}56\pi \approx$ **8,0 cm²**
  - titre: Une figure en demi-cercles
    difficulte: 3
    type: libre
    enonce: |
      Calcule le **périmètre** puis l'**aire** de la figure. Arrondis au millimètre (au mm² pour l'aire).
    figure: /figures/4e-aires-et-perimetres/x03.svg
    indice: La figure est formée de quatre demi-cercles de diamètres 2 cm, 3 cm, 4 cm et 9 cm. Le demi-disque de 3 cm est creusé, les autres sont ajoutés.
    correction: |
      **Périmètre :** la longueur d'un demi-cercle de diamètre $d$ est $\dfrac{\pi \times d}{2}$.

      $P = \dfrac{\pi}{2} \times (2 + 3 + 4 + 9) = 9\pi \approx$ **28,3 cm**.

      **Aire :** grand demi-disque (rayon 4,5) + demi-disque de rayon 1 + demi-disque de rayon 2 − demi-disque de rayon 1,5 :

      $A = \dfrac{\pi}{2} \times (4{,}5^2 + 1^2 + 2^2 - 1{,}5^2) = \dfrac{\pi}{2} \times 23 = 11{,}5\pi \approx$ **36,13 cm²**.
  - titre: Des dimensions mystères
    difficulte: 2
    type: libre
    enonce: |
      1. Détermine les dimensions d'un rectangle qui a un périmètre de 26 m et dont la longueur mesure 3 m de plus que la largeur.
      2. Je suis un carré. Mon périmètre est égal au double de celui d'un triangle équilatéral de côté 3,5 dm. Quelle est la longueur d'un de mes côtés ?
    indice: Pour un rectangle, longueur + largeur = la moitié du périmètre.
    correction: |
      1. Longueur + largeur $= 26 \div 2 = 13$ m. On cherche deux nombres dont la somme est 13 et la différence 3 : la largeur mesure **5 m** et la longueur **8 m**.
      2. Périmètre du triangle : $3 \times 3{,}5 = 10{,}5$ dm. Périmètre du carré : $2 \times 10{,}5 = 21$ dm. Côté : $21 \div 4 =$ **5,25 dm**.
  - titre: Le terrain de M. Albert
    difficulte: 3
    type: nombre
    unite: €
    enonce: M. Albert vend ce terrain au prix de 18 € le m². Quel est le prix de vente du terrain ?
    figure: /figures/4e-aires-et-perimetres/x05-terrain.svg
    reponse: "152,46"
    indice: Le codage indique que le côté gauche mesure aussi 2,5 m. Découpe la figure en un carré, un rectangle et un triangle.
    correction: |
      - Carré : $2{,}5 \times 2{,}5 = 6{,}25$ m².
      - Rectangle à droite : $1{,}2 \times 1{,}2 = 1{,}44$ m².
      - Triangle : $\dfrac{1{,}2 \times (2{,}5 - 1{,}2)}{2} = 0{,}78$ m².

      Aire : $6{,}25 + 1{,}44 + 0{,}78 = 8{,}47$ m². Prix : $8{,}47 \times 18 =$ **152,46 €**.
  - titre: Corriger et compléter des conversions
    difficulte: 2
    type: libre
    enonce: |
      1. Ces conversions sont fausses. Corrige-les.

         a. 45 dm² = 450 cm² $\quad$ b. 4,3 m² = 43,0 dm² $\quad$ c. 78 cm² = 7,8 dm² $\quad$ d. 15 m² = 1 500 cm²
      2. Complète : a. 12,5 dm² = … m² ; b. 13 dm² = … m² ; c. 84,2 m² = … dm² ; d. 2,5 m² = … dm² ; e. 8 cm² = … dm² ; f. 10 dm² = … cm²
    indice: Pour les aires, on passe d'une unité à la suivante en multipliant ou en divisant par **100** (deux colonnes par unité dans le tableau).
    correction: |
      1. a. 45 dm² = **4 500 cm²** ; b. 4,3 m² = **430 dm²** ; c. 78 cm² = **0,78 dm²** ; d. 15 m² = **150 000 cm²**
      2. a. 0,125 m² ; b. 0,13 m² ; c. 8 420 dm² ; d. 250 dm² ; e. 0,08 dm² ; f. 1 000 cm²
  - titre: Périmètre au millimètre
    difficulte: 3
    type: libre
    enonce: Calcule le périmètre de la figure. Arrondis au millimètre.
    figure: /figures/4e-aires-et-perimetres/x07.svg
    indice: Les deux demi-cercles ont un rayon de 2,3 cm. Convertis toutes les longueurs dans la même unité.
    correction: |
      Côtés droits du haut : 3,4 cm et $11{,}7 - 3{,}4 - 4{,}6 = 3{,}7$ cm. En bas : 1,7 cm et 1,7 cm. Côtés obliques : 9,8 cm et 7,2 cm.

      Les deux demi-cercles de rayon 2,3 cm font ensemble un cercle : $2 \times \pi \times 2{,}3 = 4{,}6\pi$ cm.

      $P = 3{,}4 + 3{,}7 + 7{,}2 + 1{,}7 + 1{,}7 + 9{,}8 + 4{,}6\pi = 27{,}5 + 4{,}6\pi \approx$ **42,0 cm**.
  - titre: Demi-disque et quart de disque
    difficulte: 2
    type: libre
    enonce: Calcule le périmètre et l'aire des figures a et b. Arrondis au dixième.
    figure: /figures/4e-aires-et-perimetres/x08.svg
    correction: |
      **a.** Rayon 2,3 cm.
      - $P = 4{,}6 + \pi \times 2{,}3 \approx$ **11,8 cm**
      - $A = \dfrac{\pi \times 2{,}3^2}{2} \approx$ **8,3 cm²**

      **b.** Rayon 2,8 mm.
      - $P = 2 \times 2{,}8 + \dfrac{2 \times \pi \times 2{,}8}{4} \approx$ **10,0 mm**
      - $A = \dfrac{\pi \times 2{,}8^2}{4} \approx$ **6,2 mm²**
  - titre: La pelouse des Rousseau
    difficulte: 2
    type: nombre
    unite: m²
    enonce: |
      La famille Rousseau dispose d'un terrain rectangulaire de 40 m sur 28 m. Elle y a construit une maison de plain-pied de 152 m² et une piscine rectangulaire de 10 m sur 5 m. Le reste est occupé par de la pelouse.

      Fais un schéma de la propriété, puis calcule l'aire de la pelouse.
    reponse: 918
    correction: |
      Terrain : $40 \times 28 = 1\,120$ m². Piscine : $10 \times 5 = 50$ m².

      Pelouse : $1\,120 - 152 - 50 =$ **918 m²**.
  - titre: La piste d'athlétisme
    difficulte: 3
    type: libre
    enonce: |
      Pour être homologuée, une piste d'athlétisme doit mesurer dans sa partie intérieure au moins 400 m, sans dépasser 402,3 m.

      La nouvelle piste du collège de Théo sera-t-elle homologuée ?
    figure: /figures/4e-aires-et-perimetres/x10-piste.svg
    indice: Les deux virages forment un cercle entier de rayon 37 m.
    correction: |
      Lignes droites : $2 \times 83{,}82 = 167{,}64$ m. Virages : $2 \times \pi \times 37 \approx 232{,}48$ m.

      Longueur : $167{,}64 + 232{,}48 \approx 400{,}12$ m. C'est entre 400 m et 402,3 m : la piste **sera homologuée**.
  - titre: Le tableau des unités d'aire
    difficulte: 1
    type: libre
    enonce: |
      Complète en t'aidant du tableau de conversion.
      - 1 km² = … hm² = … dam²
      - 1 dam² = … m² = … dm² = … cm²
      - 1 m² = … dm²
      - 1 dm² = … cm² = … mm²
    correction: |
      - 1 km² = **100** hm² = **10 000** dam²
      - 1 dam² = **100** m² = **10 000** dm² = **1 000 000** cm²
      - 1 m² = **100** dm²
      - 1 dm² = **100** cm² = **10 000** mm²
  - titre: Convertir des aires
    difficulte: 2
    type: libre
    enonce: |
      Convertis :

      | | |
      |---|---|
      | 5 m² = … cm² | 100 hm² = … km² |
      | 78,2 cm² = … mm² | 3 m² = … cm² |
      | 12,35 km² = … m² | 564 589 dm² = … cm² |
      | 14 cm² = … dm² | 236 589 cm² = … mm² |
      | 8,3 dm² = … m² | 365 dam² = … dm² |
      | 5,72 hm² = … km² | 3 000 000 m² = … km² |
    correction: |
      | | |
      |---|---|
      | 5 m² = 50 000 cm² | 100 hm² = 1 km² |
      | 78,2 cm² = 7 820 mm² | 3 m² = 30 000 cm² |
      | 12,35 km² = 12 350 000 m² | 564 589 dm² = 56 458 900 cm² |
      | 14 cm² = 0,14 dm² | 236 589 cm² = 23 658 900 mm² |
      | 8,3 dm² = 0,083 m² | 365 dam² = 3 650 000 dm² |
      | 5,72 hm² = 0,0572 km² | 3 000 000 m² = 3 km² |
generateurs: []
pense_bete: |
  - **Rectangle** : $P = 2 \times (L + l)$, $A = L \times l$
  - **Carré** : $P = 4 \times c$, $A = c^2$
  - **Parallélogramme** : $A = L \times h$
  - **Triangle** : $A = b \times h \div 2$
  - **Disque** : $P = 2 \times \pi \times r$, $A = \pi \times r^2$
  - 1 m² = 100 dm² = 10 000 cm²
fiche: |
  :::erreur
  Le **périmètre**, c'est le **tour** de la figure (en cm, m…). L'**aire**, c'est la **surface** à l'intérieur (en cm², m²…).
  :::

  | Figure | Périmètre $P$ | Aire $A$ |
  |---|---|---|
  | **Rectangle** | $P = 2 \times (L + l)$ | $A = L \times l$ |
  | **Carré** | $P = 4 \times c$ | $A = c^2$ |
  | **Parallélogramme** | $P = 2 \times (L + l)$ | $A = L \times h$ |
  | **Triangle rectangle** | $P = a + b + c$ | $A = \dfrac{a \times b}{2}$ |
  | **Triangle** | $P = a + b + c$ | $A = \dfrac{b \times h}{2}$ |
  | **Disque** | $P = 2 \times \pi \times r$ | $A = \pi \times r^2$ |

  :::remarque
  On utilise la touche $\pi$ de la calculatrice, ou $\pi \approx 3{,}14$.
  :::

  :::retenir[Conversions d'aires]
  | km² | hm² | dam² | **m²** | dm² | cm² | mm² |
  |:---:|:---:|:---:|:---:|:---:|:---:|:---:|

  Chaque unité a **deux colonnes** : d'une unité à sa voisine, on multiplie ou on divise par **100**.
  1 m² = 100 dm² = 10 000 cm².
  :::

  :::methode[Figures complexes]
  1. Je **découpe** la figure en morceaux connus.
  2. J'**additionne** ou je **soustrais** les aires des morceaux.
  3. Pour le périmètre, je suis le **contour** sans compter les traits intérieurs.
  :::
---

## 1) Définitions

:::definition[Périmètre]
Le **périmètre** d'une figure est la longueur de son contour. Il s'exprime à l'aide d'une **unité de longueur** (m, cm…).
:::

:::definition[Unité d'aire]
Une **unité d'aire** est une figure (souvent un carré) dont on considère que l'aire est égale à 1.
:::

:::definition[Aire]
L'**aire** d'une figure est le nombre d'unités d'aire que l'on peut mettre à l'intérieur. L'aire est la mesure d'une **surface**.
:::

:::erreur
Ne confonds pas : le périmètre, c'est le **tour** de la figure (en cm, m…) ; l'aire, c'est la **surface** à l'intérieur (en cm², m²…).
:::

## 2) Formules

| Figure | | Périmètre $P$ | Aire $A$ |
|---|:---:|---|---|
| **Rectangle** | ![Rectangle](/figures/4e-aires-et-perimetres/a-rectangle.svg) | $P = 2 \times (L + l) = 2L + 2l$ | $A = L \times l$ |
| **Carré** | ![Carré](/figures/4e-aires-et-perimetres/a-carre.svg) | $P = 4 \times c$ | $A = c \times c = c^2$ |
| **Parallélogramme** | ![Parallélogramme](/figures/4e-aires-et-perimetres/a-parallelogramme.svg) | $P = 2 \times (L + l) = 2L + 2l$ | $A = L \times h$ |
| **Triangle rectangle** | ![Triangle rectangle](/figures/4e-aires-et-perimetres/a-triangle-rectangle.svg) | $P = a + b + c$ | $A = \dfrac{a \times b}{2}$ |
| **Triangle** | ![Triangle](/figures/4e-aires-et-perimetres/a-triangle.svg) | $P = a + b + c$ (somme des trois côtés) | $A = \dfrac{b \times h}{2}$ |
| **Disque** | ![Disque](/figures/4e-aires-et-perimetres/a-disque.svg) | $P = 2 \times \pi \times r$ | $A = \pi \times r^2$ |

:::remarque
Le périmètre d'un disque s'appelle aussi la **longueur du cercle**. Pour les calculs, on utilise la touche $\pi$ de la calculatrice, ou la valeur approchée $\pi \approx 3{,}14$.
:::

Pour calculer l'aire de certaines figures, on peut utiliser plusieurs méthodes :

![Méthode 1 : décomposer et additionner. Méthode 2 : compléter et soustraire. Méthode 3 : découper et déplacer.](/figures/4e-aires-et-perimetres/a-methodes.svg)

:::retenir[Remarque]
On dit que l'aire est **additive** : l'aire d'une figure est la somme des aires des morceaux qui la composent.
:::

## 3) Conversions d'unités d'aire

| km² | | hm² | | dam² | | **m²** | | dm² | | cm² | | mm² | |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | | | |

:::retenir[Le tableau de conversion]
Dans le tableau des aires, **chaque unité a deux colonnes**. Pour passer d'une unité à l'unité voisine, on multiplie ou on divise par **100** :

1 m² = 100 dm² = 10 000 cm².
:::

::::exemple[Convertis dans l'unité demandée]
1. Ma table au collège mesure 48 dm² (en cm²).
2. Le tableau de la classe mesure 3,6 m² (en dm², puis en cm²).
3. Ce rectangle mesure 1 472 mm² (en cm²).
4. Le lac au Duc, à Ploërmel, mesure 2,5 km² (en m²).

:::reponse
1. 48 dm² = **4 800 cm²**
2. 3,6 m² = **360 dm²** = **36 000 cm²**
3. 1 472 mm² = **14,72 cm²**
4. 2,5 km² = **2 500 000 m²**
:::
::::

## 4) Figures complexes

:::methode[Figures complexes]
Les aires et les périmètres des figures complexes se calculent en **découpant** ces figures en éléments que l'on sait calculer. On peut ensuite **additionner** ou **soustraire** les différents morceaux.
:::

::::exemple[Sur un quadrillage]
Sur les figures ci-dessous, chaque carreau représente 1 cm², c'est-à-dire un carré de 1 cm sur 1 cm.

![Une forme en L et un rectangle surmonté d'un demi-disque, sur un quadrillage de 1 cm](/figures/4e-aires-et-perimetres/a-figures-complexes.svg)

1. Quels sont les périmètres de ces figures ?
2. Quelles sont les aires de ces figures ?

:::reponse
**Figure de gauche** (un rectangle de 5 cm sur 6 cm, auquel on enlève un rectangle de 2 cm sur 3 cm) :
- $P = 5 + 6 + 3 + 3 + 2 + 3 =$ **22 cm**
- $A = 5 \times 6 - 2 \times 3 = 30 - 6 =$ **24 cm²**

**Figure de droite** (un rectangle de 5 cm sur 3 cm, surmonté d'un demi-disque de diamètre 5 cm) :
- $P = 3 + 5 + 3 + \dfrac{2 \times \pi \times 2{,}5}{2} = 11 + 2{,}5\pi \approx$ **18,9 cm**
- $A = 5 \times 3 + \dfrac{\pi \times 2{,}5^2}{2} = 15 + 3{,}125\pi \approx$ **24,8 cm²**
:::
::::
