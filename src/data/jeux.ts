// Liste des jeux affichés sur la page « Jeux ».
// Pour ajouter un jeu : crée sa page dans src/pages/jeux/ (copie calcul-mental.astro),
// puis ajoute une ligne ici avec disponible: true.
export const JEUX = [
  { id: 'calcul-mental', titre: 'Calcul mental chrono', texte: 'Une minute, un maximum de calculs. Bats ton record !', niveaux: '6e → 3e', disponible: true, imprimable: false },
  { id: 'tables', titre: 'Tables de multiplication', texte: 'Entraîne-toi table par table, puis toutes mélangées.', niveaux: 'Primaire → 6e', disponible: false, imprimable: false },
  { id: 'fractions', titre: 'Fractions', texte: 'Comparer, simplifier, associer des fractions égales.', niveaux: '6e → 4e', disponible: false, imprimable: false },
  { id: 'reperage', titre: 'Repérage dans le plan', texte: 'Place et lis des points dans un repère.', niveaux: '5e → 3e', disponible: false, imprimable: false },
  { id: 'compte-est-bon', titre: 'Le compte est bon', texte: 'Atteins le nombre cible avec les nombres tirés.', niveaux: 'Tous niveaux', disponible: false, imprimable: false },
  { id: 'pixel-art', titre: 'Pixel art mathématique', texte: 'Chaque case cache un calcul : le résultat donne la couleur.', niveaux: '6e → 3e', disponible: false, imprimable: true },
  { id: 'dominos-memory', titre: 'Dominos et memory', texte: 'En ligne, ou en planches A4 à imprimer et découper pour la classe.', niveaux: 'Tous niveaux', disponible: false, imprimable: true },
];
