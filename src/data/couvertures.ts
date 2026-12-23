// Dessin sur la couverture du livre de chaque chapitre (page Niveaux) : un court texte, ou un tracé (cadre 24 × 24).
// Un chapitre absent d'ici montre « ∑ ».
export const COUVERTURES: Record<string, string> = {
  '6e-les-nombres-entiers': '123',
  '6e-rappels-de-geometrie': 'M12 3V5M12 5L6 21M12 5L18 21M7.5 16Q12 19 16.5 16',
  '6e-la-division-euclidienne': '÷',
  '6e-les-nombres-decimaux': '0,1',
  '6e-les-angles': 'M21 19H3L17 5M10 19A7 7 0 0 0 8 14',
  '4e-les-nombres-relatifs': '+ −',
  '4e-les-puissances': '10ⁿ',
  '4e-aires-et-perimetres': 'M3 6H21V18H3ZM3 14L11 6M7 18L19 6M15 18L21 12',
  '4e-arithmetique': '2×3',
  '4e-les-fractions': '¾',
};
/** Couleurs des livres, à tour de rôle (texte clair lisible sur chacune). */
export const COULEURS_LIVRES = ['#55694A', '#94571F', '#3A6867', '#774B67', '#94442D'];
