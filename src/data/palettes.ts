// Palettes du menu Paramètres. Couleurs relevées dans « mikatiques-palettes-jour-nuit.pdf » (choix de l'auteur) ; elles deviennent /palettes.css.
// tete : menu du haut ; paper, bord : fond des pages à décor ; papier : fond du cahier ; case, box : encadrés ; l1 à l5 : livres ; c1, c2 : classes et post-it.
import liste from './palettes.json';
export const PALETTES = liste;

/** Palette d'origine du site (styles/global.css et decor.css) : ici, seulement de quoi dessiner sa vignette. */
export const NATURE = {
  id: 'nature', nom: 'Nature',
  jour: { paper: '#FAF0E6', bord: '#EFE2CC', tete: '#FAF0E6', teteEncre: '#46573C', case: '#FFFAF4', ink: '#46573C', cours: '#1C6F69', quetes: '#7E4887' },
  nuit: { paper: '#3A3F35', bord: '#2C3129', tete: '#3A3F35', teteEncre: '#E8D497', case: '#454B3F', ink: '#E8D497', cours: '#86D0C6', quetes: '#DDB4E4' },
};
