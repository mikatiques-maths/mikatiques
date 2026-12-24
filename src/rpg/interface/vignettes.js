// Vignettes dessinées dans un <canvas> : le personnage de l'élève avec une option, cadré au bon endroit.
import { peindre } from '../dessin/assembler.js';

const GROS = ['p', 7, [362, 268, 336, 336]];
/** Où regarder : plan, angle et cadre (voir assembler.js), par liste. */
export const CADRES = {
  modele: GROS, forme: ['p', 7, [388, 350, 270, 270]], yeux: ['p', 7, [424, 436, 222, 148]], cils: ['p', 7, [424, 436, 222, 148]], pupille: ['p', 7, [448, 455, 162, 108]], sourcils: ['p', 7, [418, 415, 222, 148]],
  nez: ['p', 0, [366, 480, 162, 108]], bouche: ['p', 7, [448, 512, 162, 108]], oreilles: ['p', 7, [330, 380, 396, 264]], marque: ['p', 7, [404, 440, 250, 167]], accessoire: ['p', 7, [404, 430, 250, 167]],
  cheveux: ['c', 0, [108, 66, 284, 284]], coiffe: ['c', 0, [85, 0, 330, 330]], ensemble: ['c', 0, [80, 130, 400, 540]],
  haut: ['c', 0, [125, 245, 235, 235]], bas: ['c', 0, [130, 395, 245, 260]], pieds: ['c', 0, [155, 515, 190, 143]], gants: ['c', 0, [95, 300, 270, 180]], ceinture: ['c', 0, [168, 345, 165, 124]], cou: ['c', 0, [160, 235, 180, 135]],
};

export const vignette = (toile, e, [plan, angle, cadre]) => peindre(toile, e, { plan, angle, cadre }, 210);

/** Dessine les vignettes une par une, seulement celles qu'on voit : la page reste fluide. ajouter(toile, dessiner) les met en attente ; vider() oublie les anciennes. */
export function fileDeVignettes() {
  let attente = new Map(), actif = false;
  const vue = new IntersectionObserver((vus) => { for (const { isIntersecting, target } of vus) if (attente.has(target)) attente.get(target).visible = isIntersecting; avancer(); }, { rootMargin: '150px' });
  async function avancer() {
    if (actif) return;
    actif = true;
    for (let suivante; (suivante = [...attente].find(([, t]) => t.visible));) {
      const [toile, { dessiner }] = suivante;
      attente.delete(toile); vue.unobserve(toile);
      try { await dessiner(); } catch { /* image pas arrivée : la vignette reste vide, son nom suffit pour choisir */ }
      await new Promise((r) => setTimeout(r));
    }
    actif = false;
  }
  return { ajouter(toile, dessiner) { attente.set(toile, { dessiner, visible: false }); vue.observe(toile); }, vider() { vue.disconnect(); attente = new Map(); } };
}
