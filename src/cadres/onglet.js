// Les cadres dans l'inventaire de l'accueil (rpg/interface/inventaire.js) : ceux qui sont gagnés se portent, les autres s'essaient.
import { poserCadre } from '../scripts/cadre';
import { lire, porterCadre } from '../scripts/progression';
import { etatNiveau, totalXp } from '../rpg/experience.js';
import { cadresGagnes } from '../rpg/exploits.js';
import { FAMILLES, PALIERS, cadrePorte, choix, nomCadre } from './regles.js';

const niveau = () => etatNiveau(totalXp(lire().gains)).niveau;
let essai = null; // cadre pas encore gagné, montré sans être enregistré
export const finirEssai = () => { essai = null; };
/** Le cadre à montrer : celui qu'on essaie, sinon celui de l'élève ; null avant le premier palier. */
export const cadreVu = () => essai ?? cadrePorte(lire().cadre, niveau(), cadresGagnes(lire()));
/** Renvoie false si le navigateur refuse d'enregistrer. */
export function choisirCadre(famille, palier) {
  const n = niveau();
  if (famille === 'trophees' ? !cadresGagnes(lire()).includes(palier) : palier > n) { essai = essai?.famille === famille && essai.palier === palier ? null : { famille, palier }; return true; }
  essai = null;
  return porterCadre(choix(famille, palier, n));
}
/** Le portrait encadré, à la place du personnage en entier. */
export function montrerCadre(zone) {
  const n = niveau(), vu = cadreVu() ?? { famille: Object.keys(FAMILLES)[0], palier: PALIERS[0] };
  let centre = zone.querySelector('.centre');
  if (!centre) {
    const photo = document.querySelector('.rond .buste img'), toile = document.createElement('canvas'); // copie du portrait de l'accueil
    centre = Object.assign(document.createElement('div'), { className: 'centre essai-cadre' });
    centre.setAttribute('role', 'img');
    centre.innerHTML = `<div class="rond"><span data-fond></span>${document.querySelector('.rond > svg').outerHTML.replaceAll('degrade-xp', 'degrade-essai')}<span class="photo"></span><span data-devant></span></div><div class="plaque" data-plaque></div>`;
    centre.querySelector('.plein').style.stroke = 'url(#degrade-essai)';
    if (photo) { toile.width = photo.naturalWidth; toile.height = photo.naturalHeight; toile.getContext('2d').drawImage(photo, 0, 0); centre.querySelector('.photo').append(toile); }
    zone.replaceChildren(centre);
  }
  centre.setAttribute('aria-label', `Ton portrait avec le cadre ${nomCadre(vu)}`);
  return poserCadre(centre, vu, Math.max(n, Number(vu.palier) || 0), true);
}
