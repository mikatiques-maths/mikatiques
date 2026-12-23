// Fabrique la petite image de l'avatar. Chargé seulement quand elle manque ou que le personnage a changé.
import { actuel, charger, couleursDe, dessinerPerso, perso, styleDe } from './personnage.js';
import { rangerObjets } from './dessin/scenes.js';
import { CADRE, POSES, placerSurLivre } from './dessin/surLivre.js';

/** Dessine le personnage enregistré (celui de départ s'il n'y en a pas), sans toucher à celui que la page modifie. */
function dessiner(personnage, prefixe, options) {
  const enCours = structuredClone({ ...perso }); // la page de création peut être en train de modifier un personnage
  charger(personnage);
  const dessin = { svg: dessinerPerso(actuel(), prefixe, { ...options, equipement: perso.equipement }), style: styleDe(couleursDe()) };
  Object.assign(perso, enCours);
  return dessin;
}
/** Affiche le personnage dans une scène (voir dessin/scenes.js), ou seulement son buste. */
export function afficherScene(bloc, personnage, scene) {
  const { svg, style } = dessiner(personnage, 'sc-', scene === 'buste' ? { portrait: 'buste' } : { scene });
  bloc.style.cssText = style;
  bloc.innerHTML = svg;
  rangerObjets(bloc);
}
/** Pose le personnage sur un livre (page Niveaux) : une partie passe derrière le livre, l'autre devant. */
export function afficherSurLivre(bloc, personnage, pose) {
  const { svg, style } = dessiner(personnage, 'li-', { scene: 'livre-' + pose }), { derriere } = POSES[pose];
  const cachee = (couche) => (derriere === '*' ? couche !== 'tenu' : !!derriere?.includes(couche));
  bloc.dataset.pose = pose;
  bloc.replaceChildren(...(derriere ? ['perso-dos', 'perso-devant'] : ['perso-devant']).map((cote) => {
    const partie = Object.assign(document.createElement('span'), { className: cote, innerHTML: svg.replace(/viewBox="[^"]*"/, `viewBox="${CADRE}"`) });
    partie.style.cssText = `${style};${placerSurLivre(POSES[pose])}`;
    partie.querySelectorAll('[data-couche]').forEach((g) => { if (cachee(g.dataset.couche) !== (cote === 'perso-dos')) g.remove(); });
    return partie;
  }));
}
/** Dessine le portrait du personnage enregistré dans une image de 128 × 128 pixels. Renvoie son adresse « data: », ou null. */
export async function fabriquerAvatar(personnage) {
  const { svg: dessin, style } = dessiner(personnage, 'av-', { portrait: true });
  const svg = dessin.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" style="${style}" `);
  const image = new Image();
  image.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
  try { await image.decode(); } catch { return null; }
  const toile = document.createElement('canvas');
  toile.width = toile.height = 128;
  toile.getContext('2d').drawImage(image, 0, 0, 128, 128);
  return toile.toDataURL('image/webp', 0.9);
}
