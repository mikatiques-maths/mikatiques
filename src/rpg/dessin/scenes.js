// Le personnage en situation : une position (bras, jambes) et un décor par rubrique du site.
// Seuls les bras et les jambes changent : tête, tenue, couleurs et objets portés restent ceux de l'élève.
// Les dessins faits avec piece() doivent rester entre 0 et 600 en largeur, 0 et 900 en hauteur (voir base.js).
import { ENCRE, HEROS, membre, piece } from './base.js';
import { PEAU_OMBRE } from './visages.js';

export const CADRE_SCENE = '-335 -75 1275 935';

// ---------- Outils ----------
/** Forme simple du décor : contour, couleur, ombres (o), lumières (l), traits (t). */
const f = (d, teinte, { o = '', l = '', t = '', w = 4 } = {}) => `<path d="${d}" fill="${teinte}"/>${o && `<path d="${o}" fill="#20123f" fill-opacity=".28"/>`}${l && `<path d="${l}" fill="#fff0c4" fill-opacity=".4"/>`}<path d="${d}" fill="none" stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"/>${t && `<path d="${t}" fill="none" stroke="${ENCRE}" stroke-width="2.6" stroke-opacity=".75" stroke-linecap="round" stroke-linejoin="round"/>`}`;
const trait = (d, couleur, w) => `<path d="${d}" fill="none" stroke="${couleur}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ombre = (x, y, rx, ry = 22) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#1d1420" opacity=".28"/>`;
const placer = (t, x) => `<g transform="${t}">${x}</g>`;
const vers = ([x1, y1], [x2, y2], k) => [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k];
const POING = 'M274 286C280 270 312 268 324 280C334 292 334 314 324 326C310 338 284 336 274 322C268 310 268 298 274 286Z';
const poing = ([x, y], angle) => placer(`translate(${x - 300} ${y - 300}) rotate(${angle} 300 300)`, piece(POING, 'var(--gant)', { s: 7, t: 'M304 286C316 286 324 290 328 296M304 300C316 300 326 302 330 306M304 314C314 314 322 316 326 320M284 280C294 286 298 296 294 306' }));
/** Un bras sans la main : épaule, coude, poignet. */
function bras(coupe, epaule, coude, poignet) {
  const haut = coupe === 'fille'
    ? piece(membre(epaule, coude, 21, 19), 'var(--peau)', { s: 6, ombre: PEAU_OMBRE }) + piece(membre(epaule, vers(epaule, coude, 0.42), 33, 31), 'var(--chemise)', { s: 9 })
    : piece(membre(epaule, coude, 31, 26), 'var(--chemise)', { s: 9 });
  return haut + piece(membre(coude, poignet, 27, 23), 'var(--cuir)', { s: 8 }) + piece(membre(coude, vers(coude, poignet, 0.25), 30, 30), 'var(--cuir2)', { s: 6, w: 3.6 });
}
const EPAULE_G = [240, 384], EPAULE_D = [362, 384];
const lesBras = (g, d) => (m) => m.bras(EPAULE_D, ...d) + m.bras(EPAULE_G, ...g);
/** Jambes d'un personnage assis face à nous : les cuisses viennent vers l'avant, les bottes descendent du siège. */
const jambesAssises = (cuisse) => cuisse('M250 566C214 584 186 616 184 652C184 690 208 706 238 704C268 702 282 684 284 656L300 590Z', { s: 12, o: 'M256 600C268 640 262 684 238 704C268 702 282 684 284 656L300 590Z', t: 'M204 632C222 618 246 616 262 626' })
  + cuisse('M350 566C386 584 414 616 416 652C416 690 392 706 362 704C332 702 318 684 316 656L300 590Z', { s: 12, o: 'M392 596C404 640 394 684 362 704C392 706 416 690 416 652C414 628 404 610 392 596Z', t: 'M338 626C354 616 378 618 396 632' });
const bottesAssises = (bottes, y) => `<clipPath id="demiG"><rect width="300" height="900"/></clipPath><clipPath id="demiD"><rect x="300" width="300" height="900"/></clipPath>`
  + placer(`translate(-22 ${y})`, `<g clip-path="url(#demiG)">${bottes()}</g>`) + placer(`translate(22 ${y})`, `<g clip-path="url(#demiD)">${bottes()}</g>`);
/** Ajoute la main au bout de chaque bras, dans son prolongement. */
const avecMains = (m) => ({ ...m, bras: (epaule, coude, poignet) => {
  const x = poignet[0] - coude[0], y = poignet[1] - coude[1];
  return m.bras(epaule, coude, poignet) + m.poing(vers(coude, poignet, 1 + 20 / Math.hypot(x, y)), Math.atan2(y, x) * 180 / Math.PI);
} });
/** Bras et jambes d'un humain. Les autres espèces ont les leurs dans creatures.js (« membres »). */
export const membresHumains = (sexe) => ({ bras: (...points) => bras(sexe, ...points), poing });

// ---------- Décor ----------
const BOIS = '#a8713e', BOIS2 = '#7a4a2c', TISSU = '#8a4a52', CREME = '#efe3cb', SAUGE = '#7f9a78';
const plante = (x, y) => placer(`translate(${x} ${y})`, ombre(0, 0, 60, 14) + f('M-8 -96C-60 -150 -74 -210 -50 -262C-20 -220 -6 -160 0 -96ZM8 -96C50 -140 80 -190 74 -240C34 -214 8 -160 0 -96ZM-2 -96C-24 -180 -10 -250 14 -300C34 -240 26 -170 6 -96Z', SAUGE, { t: 'M4 -110C6 -170 10 -220 14 -270M-8 -110C-24 -160 -38 -200 -48 -236M10 -110C28 -160 50 -196 68 -222' }) + f('M-48 -100H48L36 0H-36Z', '#c0704a', { o: 'M14 -100H48L36 0H6Z' }) + f('M-54 -112H54V-90H-54Z', '#d38a5e'));
const tele = (ecran) => ombre(770, 812, 160) + f('M660 690H880V806H660Z', BOIS, { o: 'M660 690H880V712H660Z', t: 'M770 712V806M750 756V768M790 756V768' }) + trait('M740 452L700 372M790 452L838 366', ENCRE, 9) + trait('M740 452L700 372M790 452L838 366', '#9caab2', 4)
  + f('M632 470C632 454 642 448 656 448L886 448C900 448 908 456 908 470V670C908 684 900 692 886 692H656C642 692 632 684 632 670Z', '#5b4a52', { o: 'M860 448H886C900 448 908 456 908 470V670C908 684 900 692 886 692H846Z', w: 5 })
  + `<rect x="652" y="468" width="196" height="204" rx="22" fill="#274a5c" stroke="${ENCRE}" stroke-width="4"/>${ecran}<path d="M668 486H716L682 560H662V496Z" fill="#fff" fill-opacity=".16"/>`
  + `<circle cx="878" cy="500" r="11" fill="url(#or)" stroke="${ENCRE}" stroke-width="3"/><circle cx="878" cy="536" r="11" fill="url(#or)" stroke="${ENCRE}" stroke-width="3"/>` + trait('M868 580H888M868 596H888M868 612H888', ENCRE, 4);
const tapis = `<ellipse cx="310" cy="826" rx="400" ry="34" fill="#b86b4b" stroke="${ENCRE}" stroke-width="4"/><ellipse cx="310" cy="824" rx="350" ry="25" fill="none" stroke="${CREME}" stroke-width="5" stroke-dasharray="22 14"/>`;
const dossier = f('M60 460C60 420 90 404 130 404H470C510 404 540 420 540 460V700H60Z', TISSU, { l: 'M84 440C92 426 110 420 130 420H300V430H130C112 430 98 436 90 450Z', t: 'M300 412V640' });
const assise = f('M44 628H556V780H44Z', '#9c5862', { o: 'M44 724H556V780H44Z', t: 'M300 632V722M52 724H548' }) + f('M16 560C16 524 92 524 92 560V788H16ZM508 560C508 524 584 524 584 560V788H508Z', TISSU, { o: 'M66 540C84 540 92 548 92 560V788H66ZM558 540C576 540 584 548 584 560V788H558Z' });
const pouf = ombre(300, 806, 260) + f('M96 560C70 640 40 720 66 780C120 816 480 816 534 780C560 720 530 640 504 560C470 500 130 500 96 560Z', '#c98a3c', { o: 'M470 520C520 610 520 720 440 804C490 802 520 792 534 780C560 720 530 640 504 560C496 544 484 530 470 520Z', l: 'M116 570C100 620 80 680 82 730C96 680 110 620 140 560Z', t: 'M150 540C120 620 104 720 120 796M450 540C480 620 496 720 480 796' });
const tableau = ombre(700, 816, 170) + trait('M610 640L560 808M790 640L850 808M700 640V800', ENCRE, 18) + trait('M610 640L560 808M790 640L850 808M700 640V800', BOIS, 10) + f('M530 330H890V650H530Z', BOIS) + f('M550 350H870V630H550Z', '#3f5a4c')
  + trait('M600 580H820L650 420ZM650 420V580', '#f4ecd8', 6) + trait('M650 560H670V580', '#f2b84a', 5) + trait('M790 392A34 34 0 1 1 756 426', '#e8a79a', 6) + `<path d="M776 380L806 392L782 412Z" fill="#e8a79a"/>`;
const livres = (x, y) => placer(`translate(${x} ${y})`, f('M0 -30H130V0H0Z', '#4f7f78', { t: 'M20 -30V0M108 -30V0' }) + f('M12 -58H120V-30H12Z', '#b8402f', { t: 'M32 -58V-30' }) + f('M-4 -84H112V-58H-4Z', '#e1a93f', { t: 'M16 -84V-58M92 -84V-58' }));
const bibliotheque = ombre(760, 812, 150) + f('M640 250H900V806H640Z', BOIS2) + f('M658 268H882V430H658ZM658 446H882V608H658ZM658 624H882V788H658Z', '#4a2f26')
  + [[430, ['#b8402f', '#4f7f78', '#e1a93f', '#5b4a8a', '#efe3cb']], [608, ['#5f8a68', '#efe3cb', '#3f6f9a', '#b8402f', '#e1a93f']], [788, ['#e1a93f', '#5b4a8a', '#b8402f', '#4f7f78', '#5f8a68']]]
    .map(([y, teintes], r) => teintes.map((c, i) => { const h = 104 + ((i * 7 + r * 5) % 4) * 11, x = 666 + i * 36; return f(`M${x} ${y - h}h34v${h}h-34Z`, c, { w: 3.4, t: `M${x + 6} ${y - h + 18}h22` }); }).join('')).join('');
const haltere = (x, y, angle) => placer(`translate(${x} ${y}) rotate(${angle})`, f('M-50 -7H50V7H-50Z', '#9caab2') + f('M-66 -34H-40V34H-66ZM40 -34H66V34H40Z', '#4a5560', { l: 'M-60 -28H-54V28H-60ZM46 -28H52V28H46Z' }) + f('M-80 -22H-66V22H-80ZM66 -22H80V22H66Z', '#6b7884'));
const salleSport = `<path d="M-60 812L20 780H620L700 812L660 836H-20Z" fill="#5f8a9a" stroke="${ENCRE}" stroke-width="4" stroke-linejoin="round"/>`
  + ombre(780, 806, 100, 16) + f('M744 660C744 610 816 610 816 660L804 690H756Z', '#6b7884', { w: 5 }) + f('M758 662C762 634 798 634 802 662Z', 'var(--card,#fff)') + f('M716 744C716 660 844 660 844 744C844 780 826 804 808 806H752C734 804 716 780 716 744Z', '#4a5560', { l: 'M734 736C738 706 754 694 768 692C752 710 746 730 746 752Z' }) + `<text x="780" y="762" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="40" fill="${CREME}">8</text>`
  + ombre(-90, 806, 66, 14) + placer('translate(80 0)', f('M-206 640C-206 624 -134 624 -134 640V790C-134 808 -206 808 -206 790Z', '#5fa8b8', { l: 'M-196 648H-184V786H-196Z', t: 'M-206 690H-134M-206 740H-134' }) + f('M-192 600H-148V628H-192Z', '#b8402f'));
const bureau = ombre(300, 812, 440) + f('M-90 640H-40V808H-90ZM640 640H690V808H640Z', BOIS2) + f('M-70 620H670V770H-70Z', BOIS2, { o: 'M-70 620H670V650H-70Z', t: 'M-40 670H640M-40 720H640' }) + f('M-120 590H720L740 628H-140Z', BOIS, { l: 'M-110 596H714L716 602H-114Z' });
const lampe = placer('translate(590 598)', f('M-46 -14H46V0H-46Z', '#b8402f') + trait('M0 -14L34 -120L-24 -220', ENCRE, 15) + trait('M0 -14L34 -120L-24 -220', '#d38a5e', 7) + `<path d="M-120 -190L-30 -170L-20 -10L-190 -10Z" fill="#ffe08a" opacity=".22"/>` + f('M-124 -192C-110 -246 -50 -270 -8 -240L-22 -168Z', '#b8402f', { l: 'M-108 -196C-94 -230 -64 -246 -40 -244C-66 -232 -84 -214 -92 -194Z' }));
const cahier = f('M150 604L176 556C220 546 268 548 300 562C332 548 380 546 424 556L450 604C400 594 340 594 300 610C260 594 200 594 150 604Z', '#fffaf0', { t: 'M300 562V608M196 572C226 566 256 568 282 576M186 588C218 582 252 584 282 592M320 576C346 568 374 566 404 572' });
const question = (x, y, k, angle) => `<text transform="translate(${x} ${y}) rotate(${angle})" text-anchor="middle" font-family="Kalam,sans-serif" font-weight="700" font-size="${k}" fill="#e9b64f" stroke="${ENCRE}" stroke-width="5" paint-order="stroke">?</text>`;
const coupeOr = f('M96 176C70 170 58 196 74 216C84 230 100 232 112 228M224 176C250 170 262 196 246 216C236 230 220 232 208 228', 'none', { w: 13 }) + trait('M96 176C70 170 58 196 74 216C84 230 100 232 112 228M224 176C250 170 262 196 246 216C236 230 220 232 208 228', '#d79a34', 6)
  + f('M92 150H228C228 220 206 258 176 266V290H204V312H116V290H144V266C114 258 92 220 92 150Z', 'url(#or)', { l: 'M108 162H124C126 204 134 230 146 246C122 232 110 200 108 162Z' }) + f('M160 178L168 196L188 198L173 211L178 231L160 220L142 231L147 211L132 198L152 196Z', '#fff0c4', { w: 3 });

// ---------- Sur un livre de la page Niveaux : ni décor, ni arme. Au repos, puis quand la souris arrive (styles/niveaux.css) ----------
const SALUT = [[454, 440], [482, 330]];
/** Bras droit au repos, puis levé pour saluer. */
const reagir = (m, repos, geste = SALUT) => `<g class="repos">${m.bras(EPAULE_D, ...repos)}</g><g class="geste">${m.bras(EPAULE_D, ...geste)}</g>`;
const surLivre = (nom, plus) => ({ nom, fond: '', surLivre: true, ...plus });

// ---------- Scènes ----------
const ECRAN_FILM = `<circle cx="708" cy="604" r="34" fill="#e8a79a" stroke="${ENCRE}" stroke-width="3.6"/><path d="M752 638L792 560L832 638Z" fill="#f2b84a" stroke="${ENCRE}" stroke-width="3.6" stroke-linejoin="round"/><circle cx="698" cy="600" r="4"/><circle cx="716" cy="600" r="4"/><circle cx="784" cy="614" r="4"/><circle cx="800" cy="614" r="4"/><path d="M698 614q9 9 18 0M784 625q8 7 16 0" fill="none" stroke="${ENCRE}" stroke-width="3.4" stroke-linecap="round"/>`;
const ECRAN_JEU = `<path d="M654 632H846V652C846 664 838 670 826 670H674C662 670 654 664 654 652Z" fill="#6fae5c"/><path d="M700 590H748V604H700ZM776 552H824V566H776Z" fill="#c98a5a" stroke="${ENCRE}" stroke-width="3"/><path d="M712 560H736V588H712Z" fill="#f08cc0" stroke="${ENCRE}" stroke-width="3"/><circle cx="800" cy="528" r="11" fill="#f2b84a" stroke="${ENCRE}" stroke-width="3"/><path d="M744 548Q760 512 782 530" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>`;
/** Les mains sont prises : l'arme et le bouclier sont posés au sol, à gauche. À appeler une fois le dessin affiché, car il faut mesurer l'objet. */
export function rangerObjets(svg) {
  svg.querySelectorAll('[data-pose]').forEach((g) => {
    const b = g.getBBox(), [x, y, k] = g.dataset.pose.split(' ').map(Number);
    g.setAttribute('transform', `translate(${x - k * (b.x + b.width / 2)} ${y - k * (b.y + b.height)}) scale(${k})`);
  });
}
const poser = (dessin, pose) => dessin && (() => `<g data-pose="${pose}">${dessin()}</g>`);
/**
 * fond : derrière tout ; dos : siège derrière le corps ; siege : cache le bas de la cape ; devant : meuble devant le corps, sous les bras ;
 * bras(membres) ; tenu(membres) : objets par-dessus la tête et le corps ; sol : hauteur où une petite espèce repose (le bureau, quand on ne voit pas ses pieds) ; assis, sansJambes : bas du corps.
 */
export const SCENES = {
  tele: { nom: 'devant la télé', assis: true, fond: plante(-80, 806) + tapis + tele(ECRAN_FILM), dos: dossier, siege: assise,
    bras: (m) => m.bras(EPAULE_D, [424, 476], [372, 528]) + placer('translate(338 470)', f('M-44 -10H44L32 84H-32Z', '#fffaf0', { w: 4 }) + '<path d="M-28 -8H-10L-8 82H-22ZM10 -8H28L22 82H8Z" fill="#b8402f"/>' + f('M-46 -8C-56 -26 -36 -40 -24 -30C-20 -50 6 -50 10 -34C24 -46 46 -34 40 -20C52 -16 50 -6 44 -6Z', '#fff0c4', { w: 3.6, t: 'M-24 -30C-18 -24 -18 -18 -22 -14M10 -34C8 -26 12 -20 18 -18' })) + m.poing([366, 534], 150)
      + m.bras(EPAULE_G, [178, 474], [164, 542]) + placer('translate(168 582) rotate(18)', f('M-13 -58H13V22H-13Z', '#3b3a45', { w: 3.6 }) + '<circle cy="-44" r="5" fill="#e2574c"/><path d="M-6 -30H6M-6 -20H6" stroke="#fff" stroke-width="4"/>') + m.poing([162, 574], 100) },
  jeux: { nom: 'manette en main', assis: true, fond: plante(-80, 806) + tapis + tele(ECRAN_JEU) + f('M690 792H800V816H690Z', '#d9d9e2') + trait('M690 806C600 850 480 850 440 760C420 700 380 640 300 580', ENCRE, 7), dos: '', siege: pouf,
    bras: (m) => m.bras(EPAULE_D, [430, 478], [388, 530]) + m.bras(EPAULE_G, [170, 478], [212, 530])
      + f('M206 528C216 500 246 498 262 508H338C354 498 384 500 394 528C408 572 402 606 382 606C362 606 352 578 336 572H264C248 578 238 606 218 606C198 606 192 572 206 528Z', '#5b4a8a', { l: 'M222 526C232 512 248 512 258 520H300V526H256C242 522 232 528 226 540Z' })
      + `<path d="M240 526H252V538H264V550H252V562H240V550H228V538H240Z" fill="#efe3cb" stroke="${ENCRE}" stroke-width="3"/>` + [[352, 530, '#e2574c'], [370, 546, '#f2b84a'], [334, 546, '#5fd3e0'], [352, 561, '#9be06a']].map(([x, y, c2]) => `<circle cx="${x}" cy="${y}" r="8.5" fill="${c2}" stroke="${ENCRE}" stroke-width="3"/>`).join('')
      + m.poing([198, 566], 60) + placer('matrix(-1 0 0 1 600 0)', m.poing([198, 566], 60)) },
  bureau: { nom: 'au travail à son bureau', sol: 590, sansJambes: true, fond: '', dos: f('M150 420C150 392 450 392 450 420V640H150Z', BOIS2, { t: 'M210 410V640M390 410V640' }), siege: '', devant: bureau + livres(-90, 592) + lampe + cahier,
    bras: (m) => m.bras(EPAULE_D, [446, 494], [384, 552]) + m.bras(EPAULE_G, [160, 500], [206, 566]) + placer('translate(352 566) rotate(38)', f('M-7 -84H7V8L0 26L-7 8Z', '#f2b84a', { w: 3.4 }) + '<path d="M-7 -84H7V-70H-7Z" fill="#e8a79a"/>') + m.poing([366, 566], 150) },
  sport: { nom: 'prêt pour le sport', fond: salleSport, bras: (m) => haltere(104, 262, 8) + haltere(496, 262, -8) + m.bras(EPAULE_D, [462, 424], [490, 300]) + m.bras(EPAULE_G, [138, 424], [110, 300]) },
  enigme: { nom: 'loupe en main', fond: question(-70, 330, 190, -14) + question(700, 250, 230, 12) + question(760, 620, 130, -8) + ombre(300, 852, 190, 24),
    bras: lesBras([[168, 468], [222, 526]], [[446, 470], [474, 392]]), tenu: (m, k) => placer(`translate(486 372) scale(${k} 1) rotate(18)`, f('M-9 -40H9V70H-9Z', BOIS2) + `<circle cy="-104" r="66" fill="#cfeaf0" fill-opacity=".55"/><circle cy="-104" r="66" fill="none" stroke="${ENCRE}" stroke-width="20"/><circle cy="-104" r="66" fill="none" stroke="url(#or)" stroke-width="12"/>` + trait('M-38 -124C-32 -142 -18 -150 -2 -152', '#fff', 8)) + m.poing([484, 380], -70) },
  tableau: { nom: 'devant le tableau', fond: tableau + ombre(300, 852, 190, 24), bras: (m) => m.bras(EPAULE_G, [168, 468], [222, 526]) + trait('M450 446L610 372', ENCRE, 12) + trait('M450 446L610 372', '#e8d5a4', 6) + m.bras(EPAULE_D, [410, 484], [462, 446]) },
  livre: { nom: 'plongé dans un livre', fond: bibliotheque + livres(-140, 806) + ombre(300, 852, 190, 24),
    bras: (m) => m.bras(EPAULE_D, [428, 480], [392, 520]) + m.bras(EPAULE_G, [172, 480], [208, 520]) + f('M196 446C230 436 272 440 300 458C328 440 370 436 404 446V548C370 538 328 542 300 560C272 542 230 538 196 548Z', '#b8402f', { w: 5 }) + trait('M300 458V558', ENCRE, 4) + trait('M330 482L346 512H314ZM222 500H276M222 516H262', '#ffe9a0', 5) + m.poing([204, 536], -20) + placer('matrix(-1 0 0 1 600 0)', m.poing([204, 536], -20)) },
  trophee: { nom: 'avec sa coupe', fond: `<g fill="#e9b64f" stroke="${ENCRE}" stroke-width="3">${[[-160, 200, 1], [-60, 520, 0.7], [640, 160, 1.1], [760, 420, 0.8], [620, 620, 0.6]].map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -44L12 -12L44 0L12 12L0 44L-12 12L-44 0L-12 -12Z"/>`).join('')}</g>` + ombre(300, 852, 190, 24),
    bras: (m) => m.bras(EPAULE_D, [432, 468], [378, 526]) + placer('translate(-88 -10)', coupeOr) + m.bras(EPAULE_G, [144, 430], [88, 340]) },
  'livre-assis': surLivre('assis sur un livre', { assis: true, sol: 700, bras: (m) => m.bras(EPAULE_G, [180, 478], [176, 590]) + reagir(m, [[420, 478], [424, 590]]) }),
  'livre-allonge': surLivre('allongé sur un livre', { tete: 65, bras: (m) => m.bras(EPAULE_G, [176, 282], [262, 236]) + reagir(m, [[424, 484], [330, 540]], [[456, 430], [545, 420]]) }),
  'livre-appuye': surLivre('appuyé contre un livre', { bras: (m) => m.bras(EPAULE_G, [176, 476], [316, 486]) + reagir(m, [[424, 476], [288, 452]]) }),
  'livre-cache': surLivre('caché derrière un livre', { sol: 470, bras: lesBras([[168, 468], [190, 520]], [[432, 468], [410, 520]]), tenu: (m) => m.poing([176, 440], 90) + placer('matrix(-1 0 0 1 600 0)', m.poing([176, 440], 90)) }),
  'livre-suspendu': surLivre('suspendu à un livre', { sol: 40, bras: (m) => m.bras(EPAULE_G, [160, 236], [172, 70]) + m.bras(EPAULE_D, [440, 236], [428, 70]) }),
  salut: { nom: 'qui te salue', fond: plante(700, 830) + ombre(300, 852, 190, 24), bras: lesBras([[168, 468], [222, 526]], [[454, 440], [482, 330]]) },
};
/** Ordre des couches et dessins propres à une scène. « rapport » : hauteur / largeur du corps, pour qu'un objet rond le reste. */
export function mettreEnScene(nom, propre, bras, coupe, rapport = 1) {
  const s = SCENES[nom], membres = avecMains(bras);
  const cuisse = membres.cuisse ?? ((d, o) => piece(d, 'var(--bas)', o));
  return {
    sol: s.sol,
    tete: s.tete ?? 0,
    couches: ['fond', 'baton', 'dos', 'capeDos', 'siege', 'cheveuxDos', ...(s.sansJambes ? [] : ['jambes', 'bottes']), 'cou', 'tunique', 'baudrier', 'ceintures', 'devant', 'bouclier', 'brasDevant', 'epaule', 'echarpe', 'cheveuxDevant', 'oreilles', 'tete', 'marque', 'cheveux', 'accessoire', 'tenu'].filter((x) => !s.surLivre || !['baton', 'bouclier'].includes(x)),
    propre: { ...propre, fond: () => s.fond, dos: () => s.dos ?? '', siege: () => s.siege ?? '', devant: () => s.devant ?? '', brasDevant: () => s.bras(membres), tenu: () => s.tenu?.(membres, rapport) ?? '', baton: poser(propre.baton ?? HEROS.baton, '-225 812 1'), bouclier: poser(propre.bouclier, '-55 832 .8'), ...(s.assis ? { jambes: () => jambesAssises(cuisse), bottes: () => bottesAssises(propre.bottes ?? HEROS.bottes, coupe === 'fille' ? -18 : -30) } : {}) },
  };
}
