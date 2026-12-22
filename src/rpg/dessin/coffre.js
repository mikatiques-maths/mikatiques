// Le coffre au trésor, dans le même style que le personnage. Le couvercle est une couche à part, pour s'ouvrir.
import { ENCRE, dessinerHeros, gemme, piece, rivet } from './base.js';

const OR = 'url(#or)', planche = '#8a5a34';
const COFFRE = {
  dedans: () => `<path d="M150 436V392C200 372 400 372 450 392V436Z" fill="#2a1a1c" stroke="${ENCRE}" stroke-width="5"/><g class="lueur"><ellipse cx="300" cy="392" rx="210" ry="130" fill="url(#halo)"/><ellipse cx="300" cy="420" rx="130" ry="26" fill="#ffe9a0"/></g>`,
  caisse: () => piece('M138 430H462L452 596C450 610 442 616 430 616H170C158 616 150 610 148 596Z', planche, { s: 14, w: 5, t: 'M144 490H456M147 550H453M230 432L234 614M370 432L366 614' })
    + piece('M166 430H206L210 616H176Z', OR, { s: 7 }) + piece('M394 430H434L424 616H390Z', OR, { s: 7 }) + piece('M134 424H466V452H134Z', OR, { s: 6 }) + [[188, 476], [192, 536], [195, 594], [412, 476], [408, 536], [405, 594]].map(([x, y]) => rivet(x, y, 5)).join(''),
  couvercle: () => piece('M130 432C126 346 166 296 236 296H364C434 296 474 346 470 432Z', planche, { s: 15, w: 5, t: 'M138 388H462M150 344H450' })
    + piece('M162 432C160 350 178 312 214 298L250 296C218 312 202 352 204 432Z', OR, { s: 7 }) + piece('M438 432C440 350 422 312 386 298L350 296C382 312 398 352 396 432Z', OR, { s: 7 }) + piece('M126 410H474V436H126Z', OR, { s: 6 })
    + piece('M266 400H334V462C334 480 318 490 300 490C282 490 266 480 266 462Z', OR, { s: 7, w: 4.6 }) + gemme(300, 428, 13, '#5fd3e0') + `<path d="M300 450V472" stroke="${ENCRE}" stroke-width="8" stroke-linecap="round"/>`,
};
export const dessinerCoffre = (prefixe = 'coffre-') => dessinerHeros('Coffre', prefixe, { propre: COFFRE, couches: Object.keys(COFFRE) })
  .replace(/viewBox="[^"]*"/, 'viewBox="70 120 460 530"').replace('cx="312" cy="852" rx="190" ry="24"', 'cx="300" cy="618" rx="190" ry="20"').replace(' role="img" aria-label="Coffre"', ' aria-hidden="true"');
