// Fabrique la petite image de l'avatar. Chargé seulement quand elle manque ou que le personnage a changé.
import { actuel, charger, couleursDe, dessinerPerso, perso, styleDe } from './personnage.js';

/** Dessine le portrait du personnage enregistré dans une image de 128 × 128 pixels. Renvoie son adresse « data: », ou null. */
export async function fabriquerAvatar(personnage) {
  const enCours = structuredClone({ ...perso }); // la page de création peut être en train de modifier un personnage
  charger(personnage);
  const svg = dessinerPerso(actuel(), 'av-', { portrait: true, equipement: perso.equipement })
    .replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" style="${styleDe(couleursDe())}" `);
  Object.assign(perso, enCours);
  const image = new Image();
  image.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
  try { await image.decode(); } catch { return null; }
  const toile = document.createElement('canvas');
  toile.width = toile.height = 128;
  toile.getContext('2d').drawImage(image, 0, 0, 128, 128);
  return toile.toDataURL('image/webp', 0.9);
}
