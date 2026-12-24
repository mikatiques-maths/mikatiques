// Les attractions de la page « Jeux », la fête foraine : un stand par ligne, dans l'ordre de la promenade.
// Pour ajouter un jeu : 1. écris-le dans src/fete/jeux/<id>.js (copie memory.js) ; 2. dessine son stand dans src/fete/dessins.js (STANDS et ICONES) ;
// 3. ajoute une ligne ici, et compte les stands dans src/fete/plan.js (NB_STANDS). disponible: false montre le stand fermé, avec « Bientôt ».
export const GENRES = { maths: 'Jeu de maths', detente: 'Détente', papier: 'À imprimer' };
export const JEUX = [
  { id: 'calcul-mental', titre: 'Calcul mental chrono', court: 'Calcul mental', genre: 'maths', quoi: '3 niveaux', couleur: '#b8402a', disponible: true, texte: 'Une minute, un maximum de calculs. Chaque bonne réponse fait grimper le palet : fais sonner la cloche !' },
  { id: 'multiples', titre: 'Saute-multiples', court: 'Saute-multiples', genre: 'maths', quoi: 'Multiples et diviseurs', couleur: '#2f6672', disponible: true, texte: 'Cours sur les livres et saute pour attraper les multiples du nombre annoncé. Trois erreurs, et la partie est finie.' },
  { id: 'ballons', titre: 'Ballons de fractions', court: 'Ballons', genre: 'maths', quoi: 'Fractions égales', couleur: '#7a4a86', disponible: true, texte: 'Saute pour éclater tous les ballons égaux à la fraction affichée. Trois erreurs, et la partie est finie.' },
  { id: 'memory', titre: 'Le memory du sac', court: 'Memory', genre: 'detente', quoi: 'Mémoire', couleur: '#4a7043', disponible: true, texte: 'Retrouve les paires. Les cartes sont les objets de ton sac, et ceux qui te restent à gagner.' },
  { id: 'pixel-art', titre: 'Pixel art', court: 'Pixel art', genre: 'papier', quoi: 'Feuille A4', couleur: '#8a5519', disponible: false, texte: 'Chaque case cache un calcul, le résultat donne la couleur. Une feuille à imprimer, avec son corrigé.' },
] as const;
/** Les affiches de la palissade « Bientôt à la fête ». Leur dessin : ICONES, dans src/fete/dessins.js. */
export const PROJETS = [
  { id: 'funambule', titre: 'Le funambule', genre: 'maths', quoi: 'Nombres relatifs', texte: '« Tu es à −3, avance de 5 » : pose-le au bon endroit du fil, sinon il vacille.' },
  { id: 'angles', titre: 'Le labyrinthe des angles', genre: 'maths', quoi: 'Angles et repérage', texte: '« Tourne de 90°, avance de 3 » : il suit tes ordres à la lettre pour atteindre le coffre.' },
  { id: 'epicerie', titre: "L'épicerie", genre: 'maths', quoi: 'Nombres décimaux', texte: 'Tu tiens la caisse : rends la monnaie avec les bonnes pièces.' },
  { id: 'gardien', titre: 'Le gardien du coffre', genre: 'maths', quoi: 'Calcul mental', texte: 'Un duel : chaque bonne réponse est une attaque.' },
  { id: 'course', titre: 'La course aux livres', genre: 'detente', quoi: 'Réflexes', texte: 'Saute par-dessus les piles de livres, de plus en plus vite.' },
  { id: 'tour', titre: 'La tour de livres', genre: 'detente', quoi: 'Précision', texte: 'Lâche chaque livre au bon moment pour bâtir la plus haute tour.' },
  { id: 'defile', titre: 'Le grand défilé', genre: 'detente', quoi: 'Création', texte: 'Un thème est tiré au sort : habille ton personnage avec ton sac.' },
  { id: 'dominos', titre: 'Dominos', genre: 'papier', quoi: 'Feuille A4', texte: 'Des planches à découper : une fraction et son dessin, un calcul et son résultat.' },
  { id: 'figurine', titre: 'Ta figurine', genre: 'papier', quoi: 'Feuille A4', texte: 'Ton personnage à imprimer, découper et plier.' },
  { id: 'enquete', titre: "L'enquête", genre: 'papier', quoi: 'Feuille A4', texte: 'Chaque calcul élimine un suspect. Seul, ou en équipe.' },
] as const;
