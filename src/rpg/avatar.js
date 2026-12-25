// Le personnage enregistré, dans les pages : scènes, livres et petit portrait. Chargé seulement quand il faut le dessiner.
import { aspect, nettoyer } from './personnage.js';
import { assembler, cadreBuste, peindre, peindreRogne } from './dessin/assembler.js';
import { CREUX, POSES } from './dessin/poses.js';
import { CADRE, placerSurLivre } from './dessin/surLivre.js';

const SCENE = [-90, 20, 680, 770], PORTRAIT = [372, 330, 270, 270], FACE = 7;
/** Le cadre des poses de combat : toujours le même, pour passer de la garde à la frappe sans que le personnage saute. */
const COMBAT = [-120, -10, 900, 800];
/** L'aspect du personnage enregistré (celui de départ s'il n'y en a pas). */
const lu = (personnage) => aspect(nettoyer(personnage) ?? nettoyer({ version: 2, espece: 'humain' }));
const sansArme = (e) => ({ ...e, arme: 'aucune', bouclier: 'aucun' });
const toile = (className = '') => Object.assign(document.createElement('canvas'), { className });

/** Ce que montre la planche de la fête foraine (page Jeux) : une ligne pour la marche, une pour la course, une pour le reste (l'ordre est repris dans fete/perso.js). */
const FETE = [...['marcheD', 'courseD'].map((allure) => CREUX[allure].map((creux, i) => ({ pose: allure + i, creux }))), [{ angle: FACE }, { pose: 'salut', content: true }, { pose: 'plieD' }, { pose: 'sautD' }, { pose: 'plieG' }, { pose: 'sautG' }]];
async function planche(e) {
  await import('./dessin/calques-marche.js');
  const c = toile(), l = 456, h = 480, x = c.getContext('2d'), cadre = (creux = 0) => [-120, -10 - Math.round(creux * 4.3), 760, 800];
  c.width = l * 8; c.height = h * 3;
  x.imageSmoothingQuality = 'high';
  await Promise.all(FETE.flatMap((ligne, j) => ligne.map(async ({ creux, content, ...vue }, i) => {
    const image = await assembler(content ? { ...e, yeux: 'rieurs', bouche: 'joie' } : e, { ...vue, cadre: cadre(creux), garde: (genre) => genre !== 'decor' }), grand = new OffscreenCanvas(760, 800);
    grand.getContext('2d').putImageData(image, 0, 0);
    x.drawImage(grand, i * l, j * h, l, h);
  })));
  return c;
}
/** Le personnage dans une scène (une pose de dessin/poses.js), « fete » (toutes ses images de la page Jeux), ou seulement son buste. */
export async function fabriquerScene(personnage, scene) {
  const e = lu(personnage), c = scene === 'fete' ? await planche(sansArme(e)) : toile();
  if (scene === 'buste') await peindre(c, sansArme(e), await cadreBuste(e));
  else if (scene === 'heros') await peindreRogne(c, e, { pose: 'salut', cadre: SCENE, garde: (genre) => genre !== 'decor' }); // il salue, sans décor
  else if (POSES[scene]?.combat) await peindre(c, { ...e, sourcilsIncl: Math.min(3, (e.sourcilsIncl ?? 0) + 2), bouche: scene === 'garde' ? 'serieux' : 'grimace' }, { pose: scene, cadre: COMBAT });
  else if (scene !== 'fete') await peindreRogne(c, e, { pose: scene, cadre: SCENE });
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
