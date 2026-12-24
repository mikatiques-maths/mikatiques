// Où sont les choses à la fête, en pixels du dessin de base (la page l'ajuste ensuite à l'écran, voir mesurer() dans fete.js). Partagé par la page et par son script.
export const NB_STANDS = 5, SOL = 170, PAS = 400; // SOL : hauteur du chemin ; PAS : d'un stand au suivant
const PREMIER = 470;
export const MUR = PREMIER + PAS * NB_STANDS - 60, LARGEUR = MUR + 760; // MUR : début de la palissade « Bientôt »
export const milieu = (i) => (i < NB_STANDS ? PREMIER + i * PAS : MUR + 280);
/** Où le personnage s'arrête : à côté du stand, jamais devant. */
export const place = (i) => (i < NB_STANDS ? milieu(i) + 186 : MUR - 62);
/** Ce que la caméra regarde quand il est arrivé. */
export const vue = (i) => (i < NB_STANDS ? milieu(i) + 48 : MUR + 220);
