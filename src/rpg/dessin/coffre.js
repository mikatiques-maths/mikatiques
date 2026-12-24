// Le coffre au trésor, dessiné à l'encre : ombres franches et lumière venant de la gauche. Le couvercle est une couche à part, pour s'ouvrir.
let numero = 0;
const ENCRE = '#1d1420';
/**
 * d : contour ; teinte : couleur ; s : largeur de l'ombre de bord ; o : ombres dessinées ; l : lumières ; t : traits ; ombre, force : sa couleur et son opacité ; w : épaisseur du contour
 */
function piece(d, teinte, { s = 9, o = '', l = '', t = '', w = 4, brut = '', ombre = '#20123f', force = 0.36 } = {}) {
  const n = 'a' + numero++;
  return `<g><clipPath id="${n}c"><path d="${d}"/></clipPath>
  <mask id="${n}o" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="900"><rect width="600" height="900" fill="#fff"/><path d="${d}" transform="translate(${-s} ${-s * 0.55})" fill="#000"/></mask>
  <mask id="${n}l" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="900"><rect width="600" height="900" fill="#fff"/><path d="${d}" transform="translate(${s * 0.42} ${s * 0.36})" fill="#000"/></mask>
  <path d="${d}" fill="${teinte}"/><g clip-path="url(#${n}c)"><path d="${d}" fill="url(#${ombre === '#20123f' ? 'volume' : 'volumePeau'})"/>
  <g fill="${ombre}" fill-opacity="${force}"><path d="${d}" mask="url(#${n}o)"/>${o && `<path d="${o}"/>`}</g>
  <g fill="#fff0c4" fill-opacity=".42"><path d="${d}" mask="url(#${n}l)"/>${l && `<path d="${l}"/>`}</g>${brut}</g>
  <path d="${d}" fill="none" stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>
  ${t && `<path d="${t}" fill="none" stroke="${ENCRE}" stroke-width="2.3" stroke-opacity=".8" stroke-linecap="round" stroke-linejoin="round"/>`}</g>`;
}
const rivet = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#or)" stroke="${ENCRE}" stroke-width="1.8"/>`;
const gemme = (x, y, r, c = 'var(--magie)') => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ENCRE}" stroke-width="2.6"/><path d="M${x - r * 0.8} ${y + r * 0.2}A${r} ${r} 0 0 0 ${x + r * 0.8} ${y + r * 0.3}A${r * 1.3} ${r * 1.3} 0 0 1 ${x - r * 0.8} ${y + r * 0.2}Z" fill="#fff" fill-opacity=".45"/><ellipse cx="${x - r * 0.3}" cy="${y - r * 0.4}" rx="${r * 0.32}" ry="${r * 0.22}" fill="#fff" transform="rotate(-30 ${x - r * 0.3} ${y - r * 0.4})"/></g>`;

const DEFS = `
  <linearGradient id="volume" x1=".15" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff2cf" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1b1140" stop-opacity=".38"/></linearGradient>
  <linearGradient id="volumePeau" x1=".15" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff2cf" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#a8323a" stop-opacity=".22"/></linearGradient>
  <linearGradient id="or" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".45" stop-color="#d79a34"/><stop offset="1" stop-color="#8a5318"/></linearGradient>
  <radialGradient id="halo"><stop offset="0" stop-color="var(--magie)" stop-opacity=".75"/><stop offset=".45" stop-color="var(--magie)" stop-opacity=".25"/><stop offset="1" stop-color="var(--magie)" stop-opacity="0"/></radialGradient>`;

const OR = 'url(#or)', planche = '#8a5a34';
const COFFRE = {
  dedans: () => `<path d="M150 436V392C200 372 400 372 450 392V436Z" fill="#2a1a1c" stroke="${ENCRE}" stroke-width="5"/><g class="lueur"><ellipse cx="300" cy="392" rx="210" ry="130" fill="url(#halo)"/><ellipse cx="300" cy="420" rx="130" ry="26" fill="#ffe9a0"/></g>`,
  caisse: () => piece('M138 430H462L452 596C450 610 442 616 430 616H170C158 616 150 610 148 596Z', planche, { s: 14, w: 5, t: 'M144 490H456M147 550H453M230 432L234 614M370 432L366 614' })
    + piece('M166 430H206L210 616H176Z', OR, { s: 7 }) + piece('M394 430H434L424 616H390Z', OR, { s: 7 }) + piece('M134 424H466V452H134Z', OR, { s: 6 }) + [[188, 476], [192, 536], [195, 594], [412, 476], [408, 536], [405, 594]].map(([x, y]) => rivet(x, y, 5)).join(''),
  couvercle: () => piece('M130 432C126 346 166 296 236 296H364C434 296 474 346 470 432Z', planche, { s: 15, w: 5, t: 'M138 388H462M150 344H450' })
    + piece('M162 432C160 350 178 312 214 298L250 296C218 312 202 352 204 432Z', OR, { s: 7 }) + piece('M438 432C440 350 422 312 386 298L350 296C382 312 398 352 396 432Z', OR, { s: 7 }) + piece('M126 410H474V436H126Z', OR, { s: 6 })
    + piece('M266 400H334V462C334 480 318 490 300 490C282 490 266 480 266 462Z', OR, { s: 7, w: 4.6 }) + gemme(300, 428, 13, '#5fd3e0') + `<path d="M300 450V472" stroke="${ENCRE}" stroke-width="8" stroke-linecap="round"/>`,
};
/** « prefixe » évite que deux coffres d'une même page partagent leurs dégradés. */
export const dessinerCoffre = (prefixe = 'coffre-') => (`<svg viewBox="70 120 460 530" aria-hidden="true"><defs>${DEFS}</defs><ellipse cx="300" cy="618" rx="190" ry="20" fill="#1d1420" opacity=".28"/>`
  + Object.entries(COFFRE).map(([couche, dessin]) => `<g data-couche="${couche}">${dessin()}</g>`).join('') + '</svg>')
  .replace(/ id="/g, ` id="${prefixe}`).replace(/url\(#/g, `url(#${prefixe}`);
