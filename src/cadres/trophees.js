// Cadres des exploits : pour chacun, ce qui passe derrière le portrait, ce qui passe devant, et la plaque(niveau, xp). Quel exploit donne quoi : rpg/exploits.js.
import * as D from './outils.js';
const { O, P, suite, g, pose, droit, forme, aplat, trait, rond, bande, rivet, gemme, sertie, aile, deux, feuille, etoile, scintille, lueur, rayons, couronne, mot, petit, boite, arrondi, arc, ligneArc } = D;
const OR = ['#FFF0A8', '#F2BC3C', '#C27F1C', '#8E5710'], BRONZE = ['#F2BE84', '#C5803F', '#8F5526', '#6E3E1A'], NUIT = ['#6B5C8C', '#3C3058', '#251C3B', '#171027'], CUIR = ['#D9A06B', '#9A5F38', '#6A3D20', '#47270F'], BOIS = ['#D9A66B', '#A87442', '#7A4E2A', '#56351C'], OS = ['#FFFBEA', '#F1E3BE', '#C9AE7C'], LAPIS = ['#7FD0E8', '#1F6F86', '#124A5C', '#0C3442'];
const RUBIS = ['#FF9A9A', '#E2374A', '#9C1730'], SAPHIR = ['#A9DCFF', '#3B8DE0', '#1D4F9C'], AMETHYSTE = ['#E7BCFF', '#A052DC', '#612796'], EMERAUDE = ['#C7F0B0', '#4FB46A', '#257246'], GLACE = ['#E6FFFF', '#6FF6FF', '#2E9FB8'];
/** Une plaque simple : forme extérieure, bord, fond et textes. */
const plaque = (metal, fond, c1, c2, { l = 86, plus = '', h = 58 } = {}) => (n, xp) => forme(boite(l, h, 12), metal[1], 3.2) + trait(`M${-l + 13} 4H${l - 13}`, metal[0], 3) + aplat(`M${-l + 3} ${h - 12}L${-l + 13} ${h - 3}H${l - 13}L${l - 3} ${h - 12}Z`, metal[2]) + forme(boite(l - 9, h - 14, 8, 7), fond, 2) + plus + mot(`Niveau ${n}`, 0, 30, 25, c1) + petit(xp, 0, 45, 13.5, c2);
const griffe = (l, w = l * .26) => forme(`M${-w} 2Q${-w * 1.3} ${-l * .62} ${w * .9} ${-l}Q${w * 1.5} ${-l * .42} ${w} 2Q0 ${w * .5} ${-w} 2Z`, OS[1], 2.6) + aplat(`M${w * .1} 2Q${w * .7} ${-l * .5} ${w * .8} ${-l * .9}Q${w * 1.3} ${-l * .42} ${w * .9} 2Z`, OS[2]) + trait(`M${-w * .6} ${-l * .12}Q${-w * .75} ${-l * .5} ${-w * .1} ${-l * .74}`, OS[0], 2);
const entaille = (x, l, c = '#FF6A3D') => aplat(`M${x} ${-l}Q${x + 3.4} 0 ${x - 3} ${l}Q${x - 2.6} 0 ${x} ${-l}Z`, c);
const medaillon = (fond, dessin) => rond(0, 0, 24, BRONZE[1], 3) + trait('M-15 -13A20.500 20.500 0 0 1 6 -19.6'.replaceAll('.500', '.5'), BRONZE[0], 3) + rond(0, 0, 17.5, fond, 2) + dessin;
const piece = (x, y, k = 1) => g(`translate(${x} ${y}) scale(${k})`, rond(0, 0, 11, OR[1], 2.4) + trait('M-6.5 -4A7.6 7.6 0 0 1 2 -7.3', OR[0], 2.2) + `<circle r="6.6" fill="none" stroke="${OR[2]}" stroke-width="1.8"/>` + aplat(etoile(5, 4.4, 2), OR[3]));

const FAMILLES_M = [
  medaillon('#8A63B8', forme('M3 -9A7 7 0 1 0 2 4.6Q1 9 -4 11.4Q9.600 9 9 -2.4Q8.4 -7.6 3 -9Z'.replace('.600', '.6'), '#FFE066', 2)),
  medaillon('#2F6F86', forme('M' + [0, 1, 2, 3, 4, 5].map((i) => P(11.5, 60 * i)).join('L') + 'Z', '#6FAE7A', 2) + forme('M' + [0, 1, 2, 3, 4, 5].map((i) => P(5.4, 60 * i)).join('L') + 'Z', '#F5C84C', 1.8)),
  medaillon('#4A4F63', forme('M-10 -4L0 -10.5L10 -4L10 6L0 12L-10 6Z', '#9A8F80', 2) + aplat('M-9 -4L0 -9.4L9 -4L0 1.4Z', '#C9BFB0') + aplat('M9 -3L0 2.4V11L9 5.6Z', '#6A6055') + trait('M-10 -4L0 2L10 -4M0 2V12', O, 1.8)),
  medaillon('#C93F4A', g('rotate(38)', forme('M-4 -8H4V7L0 14L-4 7Z', '#F5B83A', 2) + aplat('M-3 7.6L0 13L3 7.6Z', '#F6DFB4') + forme('M-4 -12.500H4V-7H-4Z'.replace('.500', '.5'), '#F08A9B', 2))),
  medaillon('#EADCF3', forme('M-12 9Q-11 -11 0 -11.500Q11 -11 12 9Q8 12 4 9Q0 12 -4 9Q-8 12 -12 9Z'.replace('.500', '.5'), '#58B368', 2) + deux(rond(4.2, -2, 3, '#fff', 1.4) + rond(3.8, -1.6, 1.2, O, 0))),
];
const tente = () => forme('M0 -44V-20', 'none', 3) + forme('M0 -44L19 -37L0 -30Z', '#E2413E', 2.2) + forme('M-46 12Q-20 -4 0 -24Q20 -4 46 12Q34 22 23 12Q11.500 22 0 12Q-11.500 22 -23 12Q-34 22 -46 12Z'.replaceAll('.500', '.5'), '#FFF3DC', 2.8) + deux(aplat('M2 -20Q12 -6 24 11Q17 16.500 11 14.500Q8 -4 2 -20Z'.replaceAll('.500', '.5'), '#E2413E') + aplat('M0 -21V13Q-1 13 0 13Z', '#E2413E')) + trait('M-46 12Q-20 -4 0 -24Q20 -4 46 12Q34 22 23 12Q11.5 22 0 12Q-11.5 22 -23 12Q-34 22 -46 12Z', O, 2.8) + rond(0, -23, 4.6, OR[1], 2.2);
const ballon = (c) => trait('M0 16Q-6 30 2 44', '#8A6F42', 2) + forme('M0 16C-15 8 -16 -18 0 -19C16 -18 15 8 0 16Z', c[1], 2.4) + aplat('M3 13C13 5 13 -11 5 -16C17 -13 14 7 3 13Z', c[2]) + trait('M-8 -7Q-7 -12 -3 -14', c[0], 2.4);
const coffre = () => forme('M-30 -8Q-30 -32 0 -32Q30 -32 30 -8Z', BOIS[1], 3) + aplat('M8 -30Q28 -27 28 -9H8Z', BOIS[2]) + deux(forme('M13 -30Q19 -28 20 -8H13Z', OR[1], 2)) + `${lueur(30, '#FFE98A', .9)}` + [[-17, -9, RUBIS, 6], [-3, -13, GLACE, 7], [12, -9, EMERAUDE, 6]].map(([x, y, c, r]) => g(`translate(${x} ${y})`, gemme(r, c))).join('') + forme('M-31 -7H31L28 21H-28Z', BOIS[1], 3) + aplat('M8 -5H29L26.500 19H8Z'.replace('.500', '.5'), BOIS[2]) + forme('M-31 -7H31V0H-31Z', OR[1], 2.2) + deux(forme('M14 0H21L20 21H14Z', OR[1], 2)) + forme('M-7 -3H7V11Q0 17 -7 11Z', OR[1], 2.4) + rond(0, 4, 2.4, O, 0);

export default {
  paliers: {
    griffes: {
      derriere: deux(suite(5, (i) => pose(129, 48 + i * 19, griffe(54 - i * 5), -4 + i * 5))),
      devant: bande(121, 138, CUIR) + trait(ligneArc(134.5, 0, 359.9), OS[1], 2, 'stroke-dasharray="7 7"') + deux(pose(130, 145, rivet(BRONZE), 0, 1.3) + pose(130, 28, rivet(BRONZE), 0, 1.3)) + droit(141, 0, forme('M-29 -12Q0 -36 29 -12Q32 14 0 31Q-32 14 -29 -12Z', CUIR[1], 3) + trait('M-24 -11Q-6 -27 12 -23', CUIR[0], 3) + forme('M-21 -8Q0 -25 21 -8Q22 11 0 23Q-22 11 -21 -8Z', '#3A1A1E', 2) + g('rotate(14)', entaille(-8, 14) + entaille(.5, 18) + entaille(9, 14))),
      plaque: plaque(CUIR, '#3A2016', '#FFEFD0', '#F0C69A', { plus: trait(boite(80, 50, 9, 4), OS[1], 1.6, 'stroke-dasharray="6 6"') + deux(g('translate(84 30) rotate(90)', griffe(24))) }) },
    bestiaire: {
      derriere: deux(suite(7, (i) => pose(134, 22 + i * 19, feuille(32 - i, i % 2 ? ['#CDE58E', '#7FA84A', '#507533'] : ['#A9D07A', '#5F8F42', '#3C632C']), (i % 2 ? 34 : -30)))),
      devant: bande(121, 137, BRONZE) + suite(20, (i) => pose(129, 18 * i + 9, rivet(BRONZE), 0, .7)) + [58, -58, 114, -114, 0].map((a, i) => droit(134, a, FAMILLES_M[[1, 2, 3, 4, 0][i]], a ? 1 : 1.18)).join(''),
      plaque: plaque(BRONZE, '#4C2A17', '#FFE3BC', '#F0C69A', { plus: deux(g('translate(72 12)', rivet(BRONZE)) + g('translate(72 46)', rivet(BRONZE))) }) },
    sphinx: {
      derriere: lueur(196, '#6FF6FF', .4) + deux(aile(LAPIS, { n: 8, l: 92, dessus: OR })),
      devant: bande(121, 139, OR) + suite(24, (i) => forme(arc(125, 135.5, 15 * i + 2.5, 15 * i + 10), i % 3 ? LAPIS[1] : '#D2453A', 1.8)) + deux(pose(131, 90, sertie(9, GLACE, OR))) + droit(143, 0, `${lueur(44, '#6FF6FF', .8)}` + deux(forme('M9 18Q32 10 30 -12Q22 -4 13 -4Z', OR[1], 2.4) + aplat('M12 15Q28 8 28.500 -7Q22 6 12 9Z'.replace('.500', '.5'), OR[2])) + forme('M0 -34L20 -6L0 24L-20 -6Z', GLACE[1], 3) + aplat('M0 -31L17 -6L0 -2Z', GLACE[2], 'opacity=".55"') + aplat('M0 -31L-17 -6L0 -2Z', GLACE[0], 'opacity=".7"') + mot('?', 0, 6, 27, '#0C3442')) + scintille(-30, -156, 9, '#fff', 0) + scintille(34, -128, 7, '#fff', 1.2),
      plaque: plaque(OR, '#124A5C', '#FFF0A8', '#A9E8F4', { l: 92, plus: deux(suite(3, (i) => forme(`M${70 + i * 5} 10H${73 + i * 5}V48H${70 + i * 5}Z`, i % 2 ? '#D2453A' : LAPIS[1], 1))) }) },
    legende: {
      derriere: rayons(16, 198, '#FFD34E', .75) + lueur(178, '#FFB02E', .65),
      devant: bande(121, 130, NUIT) + bande(130, 141, OR) + suite(32, (i) => pose(125.500, 11.25 * i, rond(0, 0, 1.7, '#FFE08A', 0))) + deux([34, 62, 90, 118].map((a, i) => pose(136, a, i % 2 ? sertie(8, [AMETHYSTE, RUBIS][i >> 1], OR) : forme(etoile(5, 15, 6.6), '#FFE27A', 2.4) + aplat('M0 -13L3.400 -5L0 0Z'.replace('.400', '.4'), '#fff'))).join('')) + droit(140, 0, couronne(OR, RUBIS), 1.3) + scintille(-58, -138, 9, '#fff', .6) + scintille(66, -130, 8, '#fff', 1.7),
      plaque: plaque(OR, '#3C1F5E', '#FFF0A8', '#EBD0FF', { l: 96, h: 62, plus: deux(g('translate(96 31)', forme(etoile(5, 17, 7.5), '#FFE27A', 2.6))) }) },
    fete: {
      derriere: lueur(180, '#FFC83E', .35) + deux(pose(158, 52, g('rotate(-44)', ballon(SAPHIR))) + pose(166, 74, g('rotate(-62)', ballon(['#FFE98A', '#FFB02E', '#D97E1A'])))),
      devant: forme(D.anneau(121, 138), '#FFF3DC', 3) + suite(16, (i) => aplat(arc(122.4, 136.6, 22.5 * i, 22.5 * i + 11.25), '#E2413E')) + trait(ligneArc(121, 0, 359.9), O, 2.6) + trait(ligneArc(138, 0, 359.9), O, 2.6) + suite(20, (i) => pose(138.5, 18 * i + 9, `<circle r="9" fill="#FFE27A" opacity=".35"/>` + rond(0, 0, 4.8, i % 2 ? '#FFE27A' : '#FFFBE0', 2.2) + (i % 4 ? '' : `<g class="scintille" style="animation-delay:-${i * .3}s"><circle r="3.4" fill="#fff"/></g>`))) + droit(137, 0, tente(), 1.08),
      plaque: (n, xp) => forme('M-92 0H92V18A11 11 0 0 0 92 40V58H-92V40A11 11 0 0 0 -92 18Z', '#FFE7B0', 3.2) + trait('M-72 6V52M72 6V52', '#C93B32', 2.4, 'stroke-dasharray="4 5"') + forme(arrondi(64, 46, 6, 6), '#C93B32', 2) + deux(aplat(etoile(5, 7, 3), '#C93B32', 'transform="translate(82 29)"')) + mot(`Niveau ${n}`, 0, 29, 24, '#FFF3DC') + petit(xp, 0, 44, 13, '#FFE1A8') },
    tresor: {
      derriere: lueur(192, '#FFC83E', .55) + deux([[139, 66], [152, 46], [126, 90], [160, 74], [146, 98], [112, 112], [132, 122], [160, 24]].map(([x, y], i) => piece(x, y, 1.15 - (i % 3) * .12)).join('')),
      devant: bande(121, 138, BOIS) + suite(8, (i) => pose(129.5, 45 * i + 22.5, forme('M-10 -10H10V10H-10Z', OR[1], 2.4) + trait('M-7 -7H5', OR[0], 2) + rivet(OR))) + deux(pose(131, 47, sertie(8, RUBIS, OR)) + pose(131, 90, sertie(8, EMERAUDE, OR)) + pose(131, 135, sertie(7, AMETHYSTE, OR))) + droit(146, 0, coffre(), 1.12) + scintille(26, -178, 8, '#fff', .4) + scintille(-34, -160, 7, '#fff', 1.5),
      plaque: plaque(BOIS, '#4A2A14', '#FFF0A8', '#FFE0A8', { l: 90, plus: deux(forme('M62 0H76V58H62Z', OR[1], 2.4) + trait('M65 4V52', OR[0], 2) + g('translate(69 14)', rivet(OR)) + g('translate(69 44)', rivet(OR))) + '' }) },
  },
};
