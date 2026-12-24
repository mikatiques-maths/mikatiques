// Le personnage enregistré, dans les pages : scènes, livres et petit portrait. Chargé seulement quand il faut le dessiner.
import { aspect, nettoyer } from './personnage.js';
import { cadreBuste, peindre, peindreRogne } from './dessin/assembler.js';
import { POSES } from './dessin/poses.js';
import { CADRE, placerSurLivre } from './dessin/surLivre.js';

const SCENE = [-90, 20, 680, 770], PORTRAIT = [372, 330, 270, 270], FACE = 7;
/** L'aspect du personnage enregistré (celui de départ s'il n'y en a pas). */
const lu = (personnage) => aspect(nettoyer(personnage) ?? nettoyer({ version: 2, espece: 'humain' }));
const sansArme = (e) => ({ ...e, arme: 'aucune', bouclier: 'aucun' });
const toile = (className = '') => Object.assign(document.createElement('canvas'), { className });

/** Le personnage dans une scène (une pose de dessin/poses.js), ou seulement son buste, en image. */
export async function fabriquerScene(personnage, scene) {
  const c = toile(), e = lu(personnage);
  if (scene === 'buste') await peindre(c, sansArme(e), await cadreBuste(e));
  else await peindreRogne(c, e, { pose: scene, cadre: SCENE });
  return new Promise((fini) => c.toBlob(fini, 'image/webp', 0.92));
}
/** Une image du personnage pour la page Niveaux (une clé de POINTS). Assis, ce qui pend dans son dos est à part, pour passer derrière le livre : dos = true. */
export async function dessinerSurLivre(personnage, nom, dos = false) {
  const c = toile(dos ? 'dos' : ''), e = lu(personnage), a = nom === 'bord4' ? { ...e, yeux: 'rieurs', bouche: 'joie' } : e; // il salue en souriant
  await peindre(c, a, { pose: nom, cadre: CADRE, garde: (genre) => !POSES[nom].assis || (genre === 'dos') === dos });
  c.dataset.image = nom;
  c.style.cssText = placerSurLivre(nom);
  return c;
}
/** Le portrait du personnage enregistré, en image de 128 × 128 pixels. Renvoie son adresse « data: », ou null. */
export async function fabriquerAvatar(personnage) {
  const c = toile();
  try { await peindre(c, sansArme(lu(personnage)), { plan: 'p', angle: FACE, cadre: PORTRAIT }, 128); } catch { return null; }
  return c.toDataURL('image/webp', 0.9);
}
