// L'onglet « Cadres » de l'inventaire de l'accueil : les cadres gagnés se portent, les autres s'essaient.
import { poserCadre } from '../scripts/cadre';
import { lire, porterCadre } from '../scripts/progression';
import { etatNiveau, totalXp } from '../rpg/experience.js';
import { FAMILLES, PALIERS, cadrePorte, choix, palierDe } from './regles.js';

const IMAGES = import.meta.env.BASE_URL.replace(/\/$/, '') + '/cadres/';
const niveau = () => etatNiveau(totalXp(lire().gains)).niveau;
let essai = null; // cadre pas encore gagné, montré sans être enregistré
export const finirEssai = () => { essai = null; };
export const enEssai = () => !!essai;
export const consigneCadres = () => (essai ? `Aperçu : ${FAMILLES[essai.famille].paliers[essai.palier]}. Pour le gagner : niveau ${essai.palier}.`
  : palierDe(niveau()) ? 'Clique sur un cadre pour le porter. Tu peux aussi essayer ceux que tu n’as pas encore.' : `Ton premier cadre arrive au niveau ${PALIERS[0]}. En attendant, clique dessus pour les essayer !`);

export function afficherCadres(bloc) {
  const n = niveau();
  bloc.innerHTML = Object.entries(FAMILLES).map(([f, { nom, paliers }]) => `<h4>${nom}</h4>` + PALIERS.map((p) =>
    `<button type="button" class="vignette objet${p > n ? ' a-gagner' : ''}" data-famille="${f}" data-palier-cadre="${p}"><img src="${IMAGES}${f}-${p}.svg" alt="" width="288" height="288" loading="lazy"><span>${paliers[p]}${p > n ? `<b>Niveau ${p}</b>` : ''}</span></button>`).join('')).join('');
}
export function marquerCadres(bloc) {
  const vu = essai ?? cadrePorte(lire().cadre, niveau());
  bloc.querySelectorAll('[data-famille]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.famille === vu?.famille && +b.dataset.palierCadre === vu.palier)));
}
/** Clic sur une vignette. Renvoie false si le navigateur refuse d'enregistrer. */
export function choisirCadre({ dataset: { famille, palierCadre } }) {
  const palier = +palierCadre, n = niveau();
  if (palier > n) { essai = essai?.famille === famille && essai.palier === palier ? null : { famille, palier }; return true; }
  essai = null;
  return porterCadre(choix(famille, palier, n));
}
/** Le portrait encadré, à la place du personnage en entier. */
export function montrerCadre(zone) {
  const n = niveau(), vu = essai ?? cadrePorte(lire().cadre, n) ?? { famille: Object.keys(FAMILLES)[0], palier: PALIERS[0] };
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
  centre.setAttribute('aria-label', `Ton portrait avec le cadre ${FAMILLES[vu.famille].paliers[vu.palier]}`);
  return poserCadre(centre, vu, Math.max(n, vu.palier), true);
}
