// Le personnage de l'élève à la fête : il marche, court, saute et salue. Ses images sont sur une planche de 3 lignes et 8 colonnes (fabriquée par rpg/avatar.js, « FETE »).
import { imageScene } from '../scripts/scene';

export const calme = matchMedia('(prefers-reduced-motion: reduce)');
export const pause = (ms) => new Promise((fini) => setTimeout(fini, ms));
const VUES = { face: 0, salut: 1, plieD: 2, sautD: 3, plieG: 4, sautG: 5 };

/** La planche, chargée une seule fois, en image à dessiner dans un canvas. Son adresse sert aussi aux styles (--planche). */
let planche;
export const chargerPlanche = () => planche ??= (async () => {
  const blob = await imageScene('fete'), image = new Image();
  image.src = URL.createObjectURL(blob);
  await image.decode();
  document.documentElement.style.setProperty('--planche', `url(${image.src})`);
  return image;
})().catch((e) => { planche = undefined; throw e; });

/** Dessine une image de la planche dans un canvas, pieds en (x, y), à la hauteur h. ligne : 0 marche, 1 course, ou le nom d'une vue. */
export function peindrePerso(c, image, ligne, i, x, y, h) {
  const [j, k] = typeof ligne === 'string' ? [2, VUES[ligne]] : [ligne, i], l = image.width / 8, t = image.height / 3;
  c.drawImage(image, k * l, j * t, l, t, x - .608 * h, y - 1.053 * h, 1.241 * h, 1.306 * h);
}

/** Un personnage posé dans une scène : (x, y) est le point sous ses pieds, h sa hauteur. Styles : .heros, dans styles/fete.css. */
export class Perso {
  constructor(dans, h) {
    this.el = Object.assign(document.createElement('div'), { className: 'heros' });
    this.el.innerHTML = '<i></i><span></span>';
    this.corps = this.el.lastElementChild;
    dans.append(this.el);
    this.ordre = 0; this.x = this.y = 0;
    this.taille(h); this.montrer('face');
  }
  taille(h) { this.h = h; this.el.style.setProperty('--h', `${h}px`); }
  montrer(vue) { this.el.classList.remove('marche', 'court', 'gauche'); this.corps.style.setProperty('--vue', VUES[vue]); }
  avancer(court, gauche) { this.el.classList.add('marche'); this.el.classList.toggle('court', court); this.el.classList.toggle('gauche', gauche); }
  poser(x, y, haut = 0) {
    this.x = x; this.y = y;
    this.el.style.transform = `translate(${x}px,${y}px)`;
    this.corps.style.translate = `0 ${-haut}px`;
    this.el.firstElementChild.style.scale = 1 - Math.min(.6, haut / 260); // l'ombre rapetisse quand il monte
  }
  /** Saute jusqu'à (x, y). Renvoie false si un autre saut l'a interrompu. */
  async sauter(x, y, { haut = 60, duree = 380 } = {}) {
    const ordre = ++this.ordre, x0 = this.x, y0 = this.y, sens = x < x0 ? 'G' : 'D', suivi = () => ordre === this.ordre;
    if (calme.matches) { this.poser(x, y); return true; }
    this.montrer('plie' + sens); await pause(80); if (!suivi()) return false;
    this.montrer('saut' + sens);
    const debut = performance.now();
    await new Promise((fini) => { const image = (t) => { if (!suivi()) return fini(); const k = Math.min(1, Math.max(0, t - debut) / duree); this.poser(x0 + (x - x0) * k, y0 + (y - y0) * k, 4 * haut * k * (1 - k)); if (k < 1) requestAnimationFrame(image); else fini(); }; requestAnimationFrame(image); });
    if (!suivi()) return false;
    this.montrer('plie' + sens); await pause(90); if (!suivi()) return false;
    this.montrer('face');
    return true;
  }
}
