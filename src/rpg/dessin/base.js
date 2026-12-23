// Base du dessin des personnages : illustration à l'encre, ombres franches et lumière venant de la gauche.
// Chaque pièce est une forme ; l'ombre et la lumière de ses bords sont calculées, les plis sont dessinés.
let numero = 0;
/** Numéro unique pour les masques et découpes d'un dessin. */
export const suivant = () => numero++;
export const ENCRE = '#1d1420';
/**
 * d : contour ; teinte : couleur ; s : largeur de l'ombre de bord ; o : ombres dessinées ; l : lumières ; t : traits ; ombre, force : sa couleur (chaude pour la peau) et son opacité ; w : épaisseur du contour
 */
export function piece(d, teinte, { s = 9, o = '', l = '', t = '', w = 4, brut = '', ombre = '#20123f', force = 0.36 } = {}) {
  const n = 'a' + suivant();
  return `<g><clipPath id="${n}c"><path d="${d}"/></clipPath>
  <mask id="${n}o" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="900"><rect width="600" height="900" fill="#fff"/><path d="${d}" transform="translate(${-s} ${-s * 0.55})" fill="#000"/></mask>
  <mask id="${n}l" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="900"><rect width="600" height="900" fill="#fff"/><path d="${d}" transform="translate(${s * 0.42} ${s * 0.36})" fill="#000"/></mask>
  <path d="${d}" fill="${teinte}"/><g clip-path="url(#${n}c)"><path d="${d}" fill="url(#${ombre === '#20123f' ? 'volume' : 'volumePeau'})"/>
  <g fill="${ombre}" fill-opacity="${force}"><path d="${d}" mask="url(#${n}o)"/>${o && `<path d="${o}"/>`}</g>
  <g fill="#fff0c4" fill-opacity=".42"><path d="${d}" mask="url(#${n}l)"/>${l && `<path d="${l}"/>`}</g>${brut}</g>
  <path d="${d}" fill="none" stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>
  ${t && `<path d="${t}" fill="none" stroke="${ENCRE}" stroke-width="2.3" stroke-opacity=".8" stroke-linecap="round" stroke-linejoin="round"/>`}</g>`;
}
/** Contour d'un membre : de a (rayon ra) à b (rayon rb), bouts arrondis. */
export function membre(a, b, ra, rb) {
  const n = Math.hypot(b[0] - a[0], b[1] - a[1]), x = -(b[1] - a[1]) / n, y = (b[0] - a[0]) / n;
  const p = (c, r) => `${(c[0] + x * r).toFixed(1)} ${(c[1] + y * r).toFixed(1)}`;
  return `M${p(a, ra)}L${p(b, rb)}A${rb} ${rb} 0 0 0 ${p(b, -rb)}L${p(a, -ra)}A${ra} ${ra} 0 0 0 ${p(a, ra)}Z`;
}
export const rivet = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#or)" stroke="${ENCRE}" stroke-width="1.8"/>`;
export const gemme = (x, y, r, c = 'var(--magie)') => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ENCRE}" stroke-width="2.6"/><path d="M${x - r * 0.8} ${y + r * 0.2}A${r} ${r} 0 0 0 ${x + r * 0.8} ${y + r * 0.3}A${r * 1.3} ${r * 1.3} 0 0 1 ${x - r * 0.8} ${y + r * 0.2}Z" fill="#fff" fill-opacity=".45"/><ellipse cx="${x - r * 0.3}" cy="${y - r * 0.4}" rx="${r * 0.32}" ry="${r * 0.22}" fill="#fff" transform="rotate(-30 ${x - r * 0.3} ${y - r * 0.4})"/></g>`;

const DEFS_AVENTURIER = `
  <linearGradient id="volume" x1=".15" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff2cf" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1b1140" stop-opacity=".38"/></linearGradient>
  <linearGradient id="volumePeau" x1=".15" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff2cf" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#a8323a" stop-opacity=".22"/></linearGradient>
  <linearGradient id="or" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".45" stop-color="#d79a34"/><stop offset="1" stop-color="#8a5318"/></linearGradient>
  <linearGradient id="acier" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#eef3f4"/><stop offset=".45" stop-color="#9caab2"/><stop offset="1" stop-color="#566470"/></linearGradient>
  <linearGradient id="iris" x2="0" y2="1"><stop offset="0" stop-color="var(--y2)"/><stop offset=".5" stop-color="var(--y2)"/><stop offset="1" stop-color="var(--y1)"/></linearGradient>
  <radialGradient id="halo"><stop offset="0" stop-color="var(--magie)" stop-opacity=".75"/><stop offset=".45" stop-color="var(--magie)" stop-opacity=".25"/><stop offset="1" stop-color="var(--magie)" stop-opacity="0"/></radialGradient>
  <radialGradient id="rouge"><stop offset="0" stop-color="#d9543f" stop-opacity=".38"/><stop offset="1" stop-color="#d9543f" stop-opacity="0"/></radialGradient>`;

/** Main ouverte, doigts vers le bas, au bout du bras droit. */
export const mainOuverte = () => piece('M388 534C402 544 426 542 440 528C450 544 452 566 446 584C440 600 426 606 414 600C408 604 400 600 400 590C390 578 386 556 388 534Z', 'var(--gant)', { s: 8, t: 'M402 560C400 572 400 582 402 590M416 566C416 580 415 592 414 600M430 564C430 578 429 590 426 600' });
export const HEROS = {
  capeDos: () => piece('M236 356C196 420 170 520 150 640L172 628L168 676L196 652L204 706L232 668L262 716L292 676L330 742L356 700L392 778L412 726L456 790L462 728L498 744C486 610 446 440 372 356Z', 'var(--cape)', { s: 16,
    o: 'M300 360C330 470 340 600 330 742L356 700L392 778C396 640 380 480 340 360ZM420 450C446 560 456 680 456 790L462 728L498 744C486 610 456 500 420 450ZM210 430C196 520 190 600 196 652L204 706C214 600 224 500 240 420Z',
    t: 'M262 440C250 540 250 620 262 716M330 742C340 640 334 540 318 450M412 726C414 620 396 500 366 420M456 790C458 660 436 540 404 450' }),
  jambes: () => piece('M238 560C222 606 214 652 220 694C240 712 272 712 290 696C294 660 298 630 300 604C304 634 310 664 316 696C336 714 368 712 386 692C388 648 378 602 362 560Z', 'var(--bas)', { s: 11,
    o: 'M300 604C294 640 292 670 290 696L268 706C272 660 280 620 292 580ZM330 580C346 620 352 660 350 706L316 696L300 604Z', t: 'M236 640C250 652 262 656 274 654M232 668C246 680 260 684 280 682M344 652C356 654 368 650 378 640M326 682C344 688 366 684 382 670M300 604V584' }),
  bottes: () => [
    piece('M226 700L284 702C284 740 284 776 288 806C290 830 284 846 262 850C232 854 196 854 188 844C184 826 200 812 222 804C230 776 230 738 226 700Z', 'var(--cuir)', { s: 9, o: 'M262 702C264 750 262 800 254 850L290 850L286 702Z', t: 'M228 756C246 764 266 764 284 758M226 784C246 792 268 792 286 784M222 804C238 816 262 820 288 812' }),
    piece('M320 702L380 698C380 736 384 774 394 802C416 812 430 826 426 842C416 852 376 854 346 850C326 848 318 832 320 806C322 774 322 738 320 702Z', 'var(--cuir)', { s: 9, o: 'M360 700C362 740 368 780 380 804C372 826 360 840 344 850L430 850L396 780L382 698Z', t: 'M322 758C342 764 364 762 382 754M322 786C344 792 368 790 388 780M322 812C346 820 374 816 394 802' }),
    piece('M190 838C214 846 252 846 288 838L288 852C262 862 206 862 188 852Z', '#3a2620', { s: 4, w: 3.4 }), piece('M320 838C352 848 398 846 426 836L427 850C404 862 344 862 321 852Z', '#3a2620', { s: 4, w: 3.4 }),
    // revers
    piece('M212 690L296 692L302 732L282 724L270 742L252 726L234 742L222 724L206 734Z', 'var(--cuir2)', { s: 7, t: 'M222 704H288', o: 'M264 692L252 726L270 742L282 724L302 732L296 692Z' }),
    piece('M308 692L392 686L400 728L380 720L368 738L350 722L334 740L322 722L304 732Z', 'var(--cuir2)', { s: 7, t: 'M318 704L386 700', o: 'M364 688L350 722L368 738L380 720L400 728L392 686Z' }),
    piece('M226 768L290 770L291 784L224 782Z', 'var(--cuir2)', { s: 4, w: 3 }), piece('M320 770L386 764L390 778L320 784Z', 'var(--cuir2)', { s: 4, w: 3 }),
    `<rect x="244" y="764" width="19" height="22" rx="4" fill="none" stroke="${ENCRE}" stroke-width="8"/><rect x="244" y="764" width="19" height="22" rx="4" fill="none" stroke="url(#acier)" stroke-width="4"/><rect x="340" y="764" width="19" height="22" rx="4" fill="none" stroke="${ENCRE}" stroke-width="8"/><rect x="340" y="764" width="19" height="22" rx="4" fill="none" stroke="url(#acier)" stroke-width="4"/>`].join(''),
  tunique: () => piece('M238 352C262 344 338 344 364 352C372 390 364 430 354 470C366 512 380 556 388 606L362 596L344 614L322 598L300 616L278 598L256 614L238 596L212 606C220 556 234 512 248 470C236 430 230 390 238 352Z', 'var(--haut)', { s: 14,
    o: 'M330 350C340 400 336 440 326 470C340 520 350 570 344 614L362 596L388 606C380 556 366 512 354 470C364 430 372 390 364 352ZM262 492C254 530 252 570 256 614L278 598C276 560 276 524 284 492ZM304 492C300 530 300 580 300 616L322 598C320 560 318 524 316 492ZM250 440C280 460 320 460 350 438L352 474H250Z',
    l: 'M250 372C246 400 250 424 258 446C264 424 262 396 260 370Z', t: 'M262 500C252 536 246 566 244 590M292 500C288 540 286 566 288 590M334 498C344 536 350 566 352 592M256 452C268 446 280 446 288 450M346 446C336 440 326 440 318 444M300 372L296 440' })
    + piece('M258 330C280 348 322 348 344 330L358 358L326 376L301 354L276 376L244 358Z', 'var(--chemise)', { s: 6, w: 3.6, t: 'M301 354L300 346M262 344L272 364M340 344L332 364' }),
  ceintures: () => [
    // écharpe de taille et pan central
    piece('M268 480L336 480L342 640L322 626L304 660L286 632L262 646Z', 'var(--cape)', { s: 10, o: 'M306 480C310 540 312 600 304 660L322 626L342 640L336 480Z', brut: '<path d="M284 548L304 526L324 548L304 604ZM304 540V590" fill="none" stroke="var(--or2)" stroke-width="5" stroke-linejoin="round"/>', t: 'M276 500C274 540 272 590 270 624M330 500C332 540 334 590 334 620' }),
    piece('M244 462C278 474 326 474 358 460L362 486C326 500 276 500 240 488Z', 'var(--cuir)', { s: 7, t: 'M250 470C280 480 324 480 352 470' }),
    piece('M236 492C276 512 330 514 372 484L378 504C334 536 270 534 230 514Z', 'var(--cuir2)', { s: 7 }),
    piece('M282 456H322V494H282Z', 'url(#or)', { s: 6, w: 3.6 }), piece('M292 466H312V484H292Z', 'var(--cuir)', { s: 3, w: 2.6 }),
    rivet(258, 480), rivet(342, 480), rivet(254, 514, 3.4), rivet(348, 512, 3.4),
    // sacoche
    piece('M344 504C362 496 388 494 402 500C410 522 412 546 404 566C386 576 360 576 346 568C338 548 338 524 344 504Z', 'var(--cuir)', { s: 10, t: 'M352 556C370 562 388 560 398 554' }),
    piece('M340 502C362 490 390 490 406 498C410 514 408 526 400 534C384 544 362 544 348 536C340 526 338 514 340 502Z', 'var(--cuir2)', { s: 8, t: 'M350 528C366 534 384 534 396 526' }), rivet(376, 536, 6),
    // fiole
    piece('M226 512H242V526C256 534 258 558 246 566C236 570 226 570 218 564C208 554 212 534 226 526Z', '#dcecee', { s: 4, w: 3, brut: '<path d="M206 546C222 540 240 552 262 544V574H206Z" fill="var(--magie)"/><circle cx="230" cy="556" r="3" fill="#fff" opacity=".8"/>' }), piece('M224 504H244V514H224Z', '#a8713e', { s: 3, w: 2.8 })].join(''),
  baudrier: () => piece('M250 356L272 350L356 456L342 472Z', 'var(--cuir)', { s: 6, w: 3.6, t: 'M262 360L346 462' }) + rivet(280, 380) + rivet(302, 408) + piece('M308 420L328 408L344 430L324 444Z', 'url(#acier)', { s: 5, w: 3.2 }) + piece('M317 424L327 418L335 429L325 436Z', 'var(--cuir)', { s: 2, w: 2 }),
  brasG: () => [ // bras qui tient le bâton
    piece('M250 356C226 356 208 372 200 398C192 424 182 446 172 466C184 484 206 490 222 484C236 460 250 432 258 400Z', 'var(--chemise)', { s: 10, o: 'M236 372C232 410 222 450 206 488L226 484C244 450 256 420 258 390Z', t: 'M210 412C220 420 230 420 238 414M194 446C206 454 216 456 226 452' }),
    piece('M168 456C184 474 206 482 226 478L208 520C196 530 172 526 160 514Z', 'var(--cuir)', { s: 9, t: 'M168 476C182 490 200 496 216 494M164 496C178 508 194 512 208 510' }),
    piece('M162 448C182 468 208 478 234 472L228 490C204 496 176 484 158 464Z', 'var(--cuir2)', { s: 5, w: 3.6 })].join(''),
  mainG: () => piece('M158 508C174 520 194 526 208 520C212 536 206 554 192 562C176 568 154 564 146 550C140 536 146 518 158 508Z', 'var(--gant)', { s: 7, t: 'M148 530C158 534 168 534 178 530M148 542C160 548 170 548 182 543M154 554C164 558 174 558 186 553M178 530C186 526 190 520 192 514' }),
  brasD: () => [
    piece('M352 356C378 356 396 374 402 400C410 428 418 450 426 472C414 490 392 494 378 488C364 462 352 430 346 400Z', 'var(--chemise)', { s: 11, o: 'M384 372C392 420 398 456 396 492L430 474C420 440 408 400 398 380Z', t: 'M366 414C376 420 386 420 396 412M374 452C386 458 400 456 412 448' }),
    piece('M374 482C392 490 414 484 430 468L442 528C430 542 402 546 388 536Z', 'var(--cuir)', { s: 9, t: 'M380 500C398 506 418 500 434 488M384 520C402 526 424 520 438 508' }),
    piece('M366 476C390 484 416 476 432 456L442 472C428 492 396 502 372 494Z', 'var(--cuir2)', { s: 5, w: 3.6 }),
    mainOuverte()].join(''),
  epaule: () => [
    piece('M172 414C166 380 186 346 222 338C246 334 262 344 268 362C262 392 238 418 206 428C192 430 178 426 172 414Z', 'url(#acier)', { s: 11, t: 'M184 408C186 382 204 360 232 352', brut: '<path d="M172 414C166 380 186 346 222 338C246 334 262 344 268 362C262 392 238 418 206 428C192 430 178 426 172 414Z" fill="none" stroke="url(#or)" stroke-width="15"/>' }),
    piece('M176 416C190 432 220 426 246 402C250 418 236 440 210 448C190 452 176 440 176 416Z', 'url(#acier)', { s: 7, w: 3.6, brut: '<path d="M176 440C196 452 226 446 250 416" fill="none" stroke="url(#or)" stroke-width="8"/>' }),
    gemme(216, 384, 12), rivet(188, 398, 3.4), rivet(244, 358, 3.4)].join(''),
  echarpe: () => [
    piece('M232 344C224 366 232 388 256 400C290 414 336 408 364 390C384 376 388 354 374 338C340 350 270 352 232 344Z', 'var(--cape)', { s: 10, o: 'M250 384C286 392 336 386 378 356C390 376 366 396 336 406C300 412 262 406 250 384Z', t: 'M246 364C280 378 330 374 366 352M252 384C286 396 334 392 368 372' }),
    piece('M240 316C226 330 226 350 244 360C276 374 334 370 360 354C378 342 376 322 360 312C330 330 272 332 240 316Z', 'var(--cape)', { s: 9, o: 'M250 346C286 356 332 350 368 326C374 344 356 358 330 364C296 368 262 364 250 346Z', l: 'M244 324C262 336 284 340 300 339C280 346 256 342 242 332Z', t: 'M248 338C280 352 326 348 360 328' }),
    gemme(306, 392, 13), `<circle cx="306" cy="392" r="17" fill="none" stroke="${ENCRE}" stroke-width="8"/><circle cx="306" cy="392" r="17" fill="none" stroke="url(#or)" stroke-width="4.6"/>`].join(''),
  cou: () => piece('M276 296H326V352H276Z', 'var(--peau)', { ombre: '#8a2b34', s: 6, o: 'M270 296H330V330C312 340 290 338 270 322Z' }),
  baton: () => `<circle cx="156" cy="196" r="92" fill="url(#halo)"/>` + [
    piece('M150 262L164 262C168 420 178 640 186 850L172 852C162 640 152 420 150 262Z', '#7a4a2c', { s: 5, w: 3.6, t: 'M158 300C160 380 164 460 166 520M168 580C170 660 174 740 177 820' }),
    piece('M157 274C116 262 98 226 106 186C110 164 122 146 138 136C126 160 124 184 132 206C138 224 148 234 158 238C170 234 182 222 186 204C190 184 186 164 176 146C196 158 208 180 208 204C208 238 190 264 157 274Z', 'url(#or)', { s: 9, t: 'M118 200C120 228 134 250 154 260M196 206C194 230 180 250 164 260' }),
    gemme(157, 190, 25), piece('M146 268H170L174 294H144Z', 'url(#or)', { s: 5, w: 3.4 }), '<path d="M146 300L170 312M146 314L171 326M147 328L171 340" stroke="#d9b98a" stroke-width="6"/><path d="M146 300L170 312M146 314L171 326M147 328L171 340" stroke="#5a3520" stroke-width="1.6" stroke-opacity=".6" transform="translate(0 4)"/>',
    '<g fill="#fff"><path d="M92 122l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM226 142l2.4 7 7 2.4-7 2.4-2.4 7-2.4-7-7-2.4 7-2.4zM210 96l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" opacity=".95"/></g>'].join(''),
};

export const ORDRE_COUCHES = ['capeDos', 'cheveuxDos', 'jambes', 'bottes', 'brasD', 'cou', 'tunique', 'baudrier', 'ceintures', 'brasDevant', 'brasG', 'epaule', 'echarpe', 'cheveuxDevant', 'oreilles', 'tete', 'marque', 'cheveux', 'accessoire', 'baton', 'mainG', 'bouclier'];
const DECOR = ['fond', 'dos', 'siege', 'devant']; // meubles des scènes (scenes.js) : même taille pour toutes les espèces
const TETE_COUCHES = ['cheveuxDos', 'cou', 'oreilles', 'tete', 'marque', 'cheveux', 'accessoire', 'cheveuxDevant'];
export const COUCHE_OBJET = { capeDos: 'cape', echarpe: 'cape', epaule: 'epaule', baton: 'baton', baudrier: 'ceintures', ceintures: 'ceintures', bouclier: 'bouclier', marque: 'marque', accessoire: 'accessoire' };
/**
 * « prefixe » évite que deux personnages d'une même page partagent leurs dégradés. « carrure », « taille » : largeur et hauteur du corps, posé sur « sol » ;
 * « echelle » : taille de la tête ; « inclinaison » : tête penchée ; « haut » : place au-dessus de la tête.
 */
export function dessinerHeros(nom, prefixe, { propre = {}, carrure = 1, taille = 1, sol = 850, echelle = 1, couches = ORDRE_COUCHES, inclinaison = 0, haut = -20 } = {}) {
  const dessins = { ...HEROS, ...propre }, fixes = couches.includes('fond') ? [...DECOR, 'baton', 'bouclier'] : DECOR; // dans une scène, l'arme est posée au sol
  const corps = ` transform="translate(${300 * (1 - carrure)} ${sol * (1 - taille)}) scale(${carrure} ${taille})"`;
  const tete = ` transform="translate(${300 * (1 - echelle)} ${(1 - taille) * (sol - 340) + 340 * (1 - echelle)}) scale(${echelle}) rotate(${inclinaison} 300 320)"`;
  return (`<svg viewBox="0 ${haut} 600 ${900 - haut}" role="img" aria-label="${nom}"><defs>${DEFS_AVENTURIER}</defs><ellipse cx="312" cy="852" rx="190" ry="24" fill="#1d1420" opacity=".28"/>`
    + couches.filter((c) => dessins[c]).map((c) => `<g data-couche="${c}"${COUCHE_OBJET[c] ? ` data-objet="${COUCHE_OBJET[c]}"` : ''}${fixes.includes(c) ? '' : TETE_COUCHES.includes(c) ? tete : corps}>${dessins[c]()}</g>`).join('') + '</svg>')
    .replace(/ id="/g, ` id="${prefixe}`).replace(/url\(#/g, `url(#${prefixe}`);
}
