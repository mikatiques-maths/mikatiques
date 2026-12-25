// Liste des animations affichées sur la page « Animations ».
// Pour ajouter une animation : dépose le fichier .html dans public/animations/,
// puis ajoute une ligne ici. « chapitre » est l'adresse du chapitre lié (facultatif).
// Le petit dessin de son carnet (facultatif) se trouve dans scenes-animations.ts.
export const ANIMATIONS = [
  {
    id: 'ouvrir-un-angle',
    titre: 'Ouvrir un angle',
    texte: "Un angle, c'est une ouverture : elle ne dépend ni de la longueur des côtés ni de la taille de l'arc.",
    niveau: '6e',
    chapitre: { titre: 'Les angles', url: '/niveaux/6e/les-angles/' },
  },
  {
    id: 'utiliser-le-rapporteur',
    titre: 'Utiliser le rapporteur',
    texte: 'Placer le rapporteur, choisir la bonne graduation, mesurer puis construire un angle.',
    niveau: '6e',
    chapitre: { titre: 'Les angles', url: '/niveaux/6e/les-angles/' },
  },
  {
    id: 'construire-la-bissectrice',
    titre: "Construire la bissectrice d'un angle",
    texte: "Construire la bissectrice d'un angle avec le rapporteur, puis avec le compas.",
    niveau: '6e',
    chapitre: { titre: 'Les angles', url: '/niveaux/6e/les-angles/' },
  },
];
