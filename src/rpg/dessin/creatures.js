// Les quatre espèces non humaines : robot, nain, golem, zombie (unisexes). Elles portent les équipements dans la coupe du garçon.
// CREATURES, en bas, décrit chacune : couleurs, modèles, listes de choix. Pour ajouter une option : une entrée dans sa liste.
import { ENCRE, gemme, membre, piece, rivet, suivant } from './base.js';
import { CORPS } from './corps.js';
import { reperes } from './reperes.js';
import { BOUCHES, CHEVELURES, FORMES, NEZ, PEAU_OMBRE, SUR_YEUX, fin, oeil, sourcil } from './visages.js';
import './traits.js'; // complète NEZ, BOUCHES et SUR_YEUX

const placer = (t, x) => `<g transform="${t}">${x}</g>`;
const miroir = (x) => placer('matrix(-1 0 0 1 600 0)', x);
const deux = (f) => f() + miroir(f());
const rond = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Z`;
const cheveu = (d, o = {}) => piece(d, 'var(--ch2)', { s: 9, ombre: 'var(--ch3)', force: 0.72, ...o });
const peau = (d, o = {}) => piece(d, 'var(--peau)', { s: 8, ombre: 'var(--ombre)', ...o });
const lueur = (d, w = 5) => `<path d="${d}" fill="none" stroke="var(--lueur)" stroke-width="${w * 2.6}" stroke-opacity=".28" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="var(--lueur)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w * 0.35}" stroke-opacity=".8" stroke-linecap="round" stroke-linejoin="round"/>`;
/** Œil lumineux, avec sa paupière : haut = part cachée. */
const phare = (x, y, r, { haut = 0, incl = 0, cercle = '' } = {}) => {
  const n = 'f' + suivant();
  return `<circle cx="${x}" cy="${y}" r="${r * 1.6}" fill="var(--lueur)" opacity=".2"/>${cercle && `<circle cx="${x}" cy="${y}" r="${r + 6}" fill="${cercle}" stroke="${ENCRE}" stroke-width="3.6"/>`}<circle cx="${x}" cy="${y}" r="${r}" fill="var(--lueur)" stroke="${ENCRE}" stroke-width="3.6"/><circle cx="${x}" cy="${y}" r="${r * 0.6}" fill="#fff" opacity=".6"/><circle cx="${x - r * 0.34}" cy="${y - r * 0.36}" r="${r * 0.24}" fill="#fff"/>${haut ? `<clipPath id="${n}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${n})"><rect x="${x - 60}" y="${y - r - 40}" width="120" height="${40 + r * 2 * haut}" transform="rotate(${incl} ${x} ${y})" fill="var(--paupiere)" stroke="${ENCRE}" stroke-width="4"/></g>` : ''}`;
};

// ==================== ROBOT ====================
const metal = (d, o = {}) => piece(d, 'var(--peau)', { s: 9, ...o });
const sombre = (d, o = {}) => piece(d, 'var(--motif)', { s: 6, ...o });
const accent = (d, o = {}) => piece(d, 'var(--clair)', { s: 5, w: 3.4, ...o });
const anneaux = ([x1, y1], [x2, y2], r, n) => sombre(membre([x1, y1], [x2, y2], r, r)) + Array.from({ length: n }, (_, i) => { const k = (i + 1) / (n + 1), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return `<path transform="translate(${x1 + (x2 - x1) * k} ${y1 + (y2 - y1) * k}) rotate(${a})" d="M0 ${-r + 2}Q4 0 0 ${r - 2}" fill="none" stroke="${ENCRE}" stroke-width="3"/>`; }).join('');
const doigtsRobot = (x, y) => sombre(`M${x - 24} ${y - 20}C${x - 10} ${y - 28} ${x + 14} ${y - 28} ${x + 26} ${y - 18}C${x + 32} ${y} ${x + 28} ${y + 22} ${x + 14} ${y + 32}C${x - 4} ${y + 38} ${x - 22} ${y + 32} ${x - 28} ${y + 18}C${x - 32} ${y + 4} ${x - 30} ${y - 12} ${x - 24} ${y - 20}Z`, { t: `M${x - 22} ${y + 2}H${x + 6}M${x - 24} ${y + 13}H${x + 6}M${x - 18} ${y + 24}H${x + 8}M${x + 6} ${y - 4}C${x + 16} ${y - 2} ${x + 18} ${y + 8} ${x + 10} ${y + 14}` });
const antenne = (x, y, h, p = 0) => `<path d="M${x} ${y}L${x + p} ${y - h}" stroke="${ENCRE}" stroke-width="11" stroke-linecap="round"/><path d="M${x} ${y}L${x + p} ${y - h}" stroke="var(--peau)" stroke-width="5" stroke-linecap="round"/>` + `<circle cx="${x + p}" cy="${y - h}" r="20" fill="var(--lueur)" opacity=".25"/>` + gemme(x + p, y - h, 9, 'var(--lueur)');
const CRANE_ROBOT = 'M206 214C206 134 246 96 300 96C354 96 394 134 394 214C394 256 380 290 352 308H248C220 290 206 256 206 214Z';
const TETES_ROBOT = {
  automate: { nom: 'Souriante', dessin: () => metal(CRANE_ROBOT, { s: 12, t: 'M208 196C236 184 364 184 392 196', l: 'M228 170C236 136 262 116 288 110C262 126 246 150 242 178Z' })
    + accent('M272 97C290 93 310 93 328 97L334 150C312 144 288 144 266 150Z') + rivet(238, 172, 4) + rivet(362, 172, 4)
    + phare(258, 228, 25, { cercle: 'var(--motif)' }) + phare(342, 228, 25, { cercle: 'var(--motif)' })
    + accent('M232 272C262 290 338 290 368 272C366 296 356 312 340 322H260C244 312 234 296 232 272Z', { t: 'M262 284L268 320M338 284L332 320' }) + `<path d="M250 288Q300 318 350 288" fill="none" stroke="${ENCRE}" stroke-width="7" stroke-linecap="round"/>` },
  chevalier: { nom: 'Casque à grille', dessin: () => metal('M204 220C204 140 244 98 300 88C356 98 396 140 396 220L388 286L340 322H260L212 286Z', { s: 13, l: 'M226 180C232 142 256 120 284 110C260 130 246 154 242 184Z' })
    + metal('M288 84H312L318 190L300 206L282 190Z', { s: 5 })
    + sombre('M218 206L382 206L376 262L300 276L224 262Z') + phare(262, 234, 15) + phare(338, 234, 15)
    + [236, 260, 284, 316, 340, 364].map((x) => metal(`M${x - 5} 204H${x + 5}L${300 + (x - 300) * 0.96 + 5} 272H${300 + (x - 300) * 0.96 - 5}Z`, { s: 3, w: 3 })).join('') + metal('M208 194C262 180 338 180 392 194L390 212C338 198 262 198 210 212Z', { s: 5 }) + metal('M218 262L300 278L382 262L374 292L336 322H264L226 292Z', { s: 8, t: 'M300 280V320M260 296L272 312M340 296L328 312' }) + rivet(222, 220, 6) + rivet(378, 220, 6) },
  eclaireur: { nom: 'Lunettes', dessin: () => metal(CRANE_ROBOT, { s: 12 }) + accent('M206 200C204 134 246 96 300 96C354 96 396 134 394 200C356 176 244 176 206 200Z', { s: 10, t: 'M300 96V178M250 110C240 134 238 156 240 182M350 110C360 134 362 156 360 182' })
    + piece('M204 200C250 178 350 178 396 200V220C350 202 250 202 204 220Z', 'var(--cuir)', { s: 5, w: 3.6 }) + phare(258, 232, 29, { cercle: 'url(#or)', haut: 0.22 }) + phare(342, 232, 29, { cercle: 'url(#or)', haut: 0.22 }) + metal('M286 224H314V238H286Z', { s: 3, w: 3 }) + `<path d="M272 288Q300 304 328 288" fill="none" stroke="${ENCRE}" stroke-width="5" stroke-linecap="round"/>` + rivet(236, 278) + rivet(364, 278) },
  ecran: { nom: 'Écran', dessin: () => metal('M196 140C196 120 210 108 230 106H370C390 108 404 120 404 140V280C404 300 390 312 370 314H230C210 312 196 300 196 280Z', { s: 12 }) + `<rect x="216" y="128" width="168" height="164" rx="28" fill="#142a36" stroke="${ENCRE}" stroke-width="4.5"/><path d="M230 158Q234 142 252 140H286L244 200H230Z" fill="#fff" opacity=".12"/>` + lueur('M244 214Q258 190 272 214M328 214Q342 190 356 214', 9) + lueur('M268 246Q300 276 332 246', 8) + rivet(208, 210) + rivet(392, 210) },
};
const REPERES_ROBOT = {
  automate: reperes({ contour: CRANE_ROBOT, coque: 'M206 214C206 134 246 96 300 96C354 96 394 134 394 214C394 256 386 294 344 322H256C214 294 206 256 206 214Z', yeux: { x: 42, y: 228, r: 25 }, nez: { y: 263, r: 15 }, bouche: 298, oreille: [195, 256], joues: 2, menton: false }),
  chevalier: reperes({ contour: 'M204 220C204 140 244 98 300 88C356 98 396 140 396 220L388 286L340 322H260L212 286Z', yeux: { x: 38, y: 234, r: 17 }, nez: { y: 270, r: 16 }, bouche: 298, oreille: [195, 256], joues: 12, menton: false }),
  eclaireur: reperes({ contour: CRANE_ROBOT, yeux: { x: 42, y: 232, r: 28 }, nez: { y: 266, r: 15 }, bouche: 294, oreille: [195, 256], joues: 13, menton: false }),
  ecran: reperes({ contour: 'M216 128H384V292H216Z', coque: 'M196 140C196 120 210 108 230 106H370C390 108 404 120 404 140V280C404 300 390 312 370 314H230C210 312 196 300 196 280Z', yeux: { x: 42, y: 206, r: 19 }, nez: { y: 232, r: 15 }, bouche: 262, oreille: [195, 256], joues: -9, menton: false, sombre: true, carre: true }),
};
const ANTENNES = {
  deux: { nom: 'Deux antennes', dessin: () => antenne(216, 176, 96, -14) + antenne(384, 176, 78, 14) },
  longues: { nom: 'Longues', dessin: () => antenne(222, 170, 116, -22) + antenne(378, 170, 116, 22) },
  une: { nom: 'Une seule', dessin: () => antenne(300, 116, 70) },
  tuyaux: { nom: 'Cheminées', dessin: () => deux(() => sombre('M178 262L206 256L212 158L186 154Z') + metal('M178 148H218V170H178Z', { w: 3.6 })) },
  aucune: { nom: 'Aucune', dessin: () => '' },
};
const EMBLEMES = {
  coeur: { nom: 'Cristal rond', dessin: () => gemme(300, 414, 22, 'var(--lueur)') },
  engrenage: { nom: 'Engrenage', dessin: () => `<path d="${Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8, k = i % 2 ? 17 : 26; return `${i ? 'L' : 'M'}${(300 + k * Math.cos(a - 0.12)).toFixed(1)} ${(414 + k * Math.sin(a - 0.12)).toFixed(1)}L${(300 + k * Math.cos(a + 0.12)).toFixed(1)} ${(414 + k * Math.sin(a + 0.12)).toFixed(1)}`; }).join('')}Z" fill="url(#or)" stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"/>` + gemme(300, 414, 9, 'var(--lueur)') },
  pi: { nom: 'Pi', dessin: () => lueur('M286 404H314M293 404V426M307 404V421Q307 427 313 425', 4.5) },
  amour: { nom: 'Cœur', dessin: () => `<path d="M300 432C282 418 278 408 284 401C290 395 298 398 300 406C302 398 310 395 316 401C322 408 318 418 300 432Z" fill="var(--lueur)" stroke="#fff" stroke-width="2"/>` },
};
const ROBOT = (o) => ({
  reperes: REPERES_ROBOT[o.tete],
  cheveuxDos: () => ANTENNES[o.antennes].dessin(),
  oreilles: () => deux(() => metal('M212 190C192 188 182 204 182 224C182 244 192 260 212 258Z') + accent(rond(194, 224, 11))),
  cou: () => anneaux([300, 296], [300, 352], 26, 4),
  tete: () => TETES_ROBOT[o.tete].dessin(), cheveux: () => '', cheveuxDevant: () => '',
  jambes: () => deux(() => anneaux([258, 580], [246, 672], 22, 4)) + metal('M232 520C262 510 338 510 368 520C378 548 366 580 340 590L300 612L260 590C234 580 222 548 232 520Z', { t: 'M300 556V610M240 548C262 556 280 560 300 560C320 560 338 556 360 548' }),
  bottes: () => deux(() => metal('M218 700C226 690 270 690 280 700C290 740 288 776 284 806H214C206 772 206 736 218 700Z', { t: 'M212 740H288M212 784H286' }) + accent('M232 716H264V770H232Z', { t: 'M240 730H256M240 744H256M240 758H256' }) + metal(rond(248, 684, 25)) + sombre(rond(248, 684, 11), { s: 3, w: 3.4 }) + metal('M188 838C188 812 214 798 248 798C282 798 296 814 294 840L292 852H190Z', { s: 9, t: 'M226 802C222 818 222 836 224 850M190 836H292' })),
  tunique: () => anneaux([300, 440], [300, 530], 44, 4) + metal('M216 368C240 344 360 344 384 368C398 404 386 446 356 470C322 484 278 484 244 470C214 446 202 404 216 368Z', { s: 14, t: 'M222 420C240 440 262 450 270 470M378 420C360 440 338 450 330 470M244 366C262 358 338 358 356 366', l: 'M230 384C226 406 232 428 246 444C242 420 242 400 248 380Z' })
    + `<circle cx="300" cy="414" r="50" fill="var(--lueur)" opacity=".22"/><circle cx="300" cy="414" r="32" fill="var(--motif)" stroke="${ENCRE}" stroke-width="4"/>` + EMBLEMES[o.embleme].dessin() + rivet(246, 392) + rivet(354, 392)
    + (o.bas === 'robe' ? piece('M236 480C270 494 330 494 364 480C388 560 404 640 410 716L372 700L340 728L300 706L260 728L228 700L190 716C196 640 212 560 236 480Z', 'var(--haut)', { s: 14, brut: '<path d="M192 704L228 688L260 716L300 694L340 716L372 688L408 704" fill="none" stroke="var(--or2)" stroke-width="7"/>', t: 'M270 500C258 570 250 640 252 704M330 500C342 570 350 640 348 704M300 500V690' }) + gemme(300, 600, 12, 'var(--lueur)') : ''),
  brasG: () => anneaux([232, 396], [186, 456], 20, 3) + metal('M160 452C176 440 212 448 222 466C224 490 214 514 206 528L150 520C146 496 148 470 160 452Z', { t: 'M152 500L212 508' }) + accent('M174 464L204 470L200 494L170 490Z') + metal('M250 356C216 344 190 366 188 396C190 418 214 428 236 420C254 410 262 380 250 356Z', { s: 10 }) + rivet(216, 388, 6),
  mainG: () => doigtsRobot(180, 540),
  brasD: () => anneaux([368, 396], [414, 456], 20, 3) + metal('M440 452C424 440 388 448 378 466C376 490 386 514 394 528L450 520C454 496 452 470 440 452Z', { t: 'M448 500L388 508' }) + accent('M426 464L396 470L400 494L430 490Z') + miroir(doigtsRobot(180, 546)) + miroir(metal('M250 356C216 344 190 366 188 396C190 418 214 428 236 420C254 410 262 380 250 356Z', { s: 10 }) + rivet(216, 388, 6)),
});

// ==================== NAIN ====================
const tresse = (x, y, n, r) => Array.from({ length: n }, (_, i) => cheveu(`M${x - r} ${y + i * r * 1.15}C${x - r * 1.2} ${y + i * r * 1.15 + r} ${x - r * 0.2} ${y + i * r * 1.15 + r * 1.7} ${x} ${y + i * r * 1.15 + r * 1.8}C${x + r * 0.2} ${y + i * r * 1.15 + r * 1.7} ${x + r * 1.2} ${y + i * r * 1.15 + r} ${x + r} ${y + i * r * 1.15}C${x + r * 0.4} ${y + i * r * 1.15 - r * 0.3} ${x - r * 0.4} ${y + i * r * 1.15 - r * 0.3} ${x - r} ${y + i * r * 1.15}Z`, { s: 4, w: 3.4 })).join('')
  + piece(`M${x - r * 0.8} ${y + n * r * 1.15 + r * 0.3}H${x + r * 0.8}V${y + n * r * 1.15 + r * 1.2}H${x - r * 0.8}Z`, 'url(#or)', { s: 3, w: 3.2 }) + cheveu(`M${x - r * 0.7} ${y + n * r * 1.15 + r * 1.2}H${x + r * 0.7}L${x} ${y + n * r * 1.15 + r * 3}Z`, { s: 3, w: 3.2 });
const MOUSTACHE = () => cheveu('M300 272C284 260 258 264 242 284C232 296 218 300 206 294C212 318 240 330 268 320C284 314 294 304 300 294C306 304 316 314 332 320C360 330 388 318 394 294C382 300 368 296 358 284C342 264 316 260 300 272Z', { s: 6, t: 'M280 280C264 284 252 294 240 306M320 280C336 284 348 294 360 306', l: 'M292 274C276 268 260 272 250 284C264 276 278 276 292 280Z' });
const SOURIRE = `<path d="M264 308Q300 318 336 308C334 332 318 340 300 340C282 340 266 332 264 308Z" fill="#fff" stroke="#4a1d18" stroke-width="3.6" stroke-linejoin="round"/><path d="M282 313V337M300 315V340M318 313V337M268 322Q300 330 332 322" stroke="#4a1d18" stroke-opacity=".35" stroke-width="2"/>`;
const BARBE = 'M214 214C206 262 208 316 226 360C240 392 262 416 276 432L300 470L324 432C338 416 360 392 374 360C392 316 394 262 386 214C380 246 368 268 350 280C334 270 316 272 300 280C284 272 266 270 250 280C232 268 220 246 214 214Z';
const BARBE_T = { t: 'M232 280C232 320 244 356 262 384M368 280C368 320 356 356 338 384M280 344C282 376 288 404 298 430M320 344C318 376 312 404 302 430M256 330C258 352 264 372 272 388M344 330C342 352 336 372 328 388', l: 'M222 250C220 290 226 326 240 352C234 316 234 284 238 264Z', s: 12 };
const COIFFURES_NAIN = {
  houppe: { nom: 'Houppe', d: 'M206 226C196 190 198 158 208 138L194 122C214 116 226 104 236 88L240 60C258 66 268 60 280 42L298 26C300 44 312 50 328 44L346 36C342 54 350 66 366 74L392 84C384 96 390 112 400 128L396 144C404 170 404 200 394 226C388 206 382 190 374 176C350 168 330 156 318 138C308 156 276 170 232 172C220 188 212 206 206 226Z' },
  crete: { nom: 'Crête', d: 'M262 132C258 96 266 58 286 26C290 44 296 50 306 52C312 38 322 30 336 26C332 44 336 60 342 74C346 96 344 116 338 132C318 124 282 124 262 132Z', mat: true },
  casquette: { nom: 'Casque de vol', d: 'M208 226C200 196 200 166 208 146C230 100 268 84 300 84C332 84 370 100 392 146C400 166 400 196 392 226C386 204 380 190 372 178C330 160 270 160 228 178C220 190 214 204 208 226Z', casquette: true },
  longs: { nom: 'Longs', d: 'M204 240C188 196 194 142 226 112C262 76 338 76 374 112C406 142 412 196 396 240C392 212 384 190 372 176C344 170 316 154 300 136C284 154 256 170 228 176C216 190 208 212 204 240Z', dos: 'M204 150C178 220 176 300 192 372C204 366 212 356 218 344H382C388 356 396 366 408 372C424 300 422 220 396 150Z' },
  raie: { nom: 'Raie au milieu', d: 'M204 262C190 222 190 172 210 138C236 92 268 82 300 82C332 82 364 92 390 138C410 172 410 222 396 262C392 230 384 206 372 190C338 178 314 156 302 130C288 160 252 184 228 190C216 206 208 230 204 262Z' },
};
const BOUCHE_NAIN = '<path d="M280 330Q300 342 322 328" fill="none" stroke="#4a1d18" stroke-width="4" stroke-linecap="round"/>';
const BARBES = {
  tressee: { nom: 'Trois tresses', dessin: () => cheveu(BARBE, BARBE_T) + SOURIRE + MOUSTACHE() + tresse(256, 356, 3, 16) + tresse(344, 356, 3, 16) + tresse(300, 384, 3, 17) },
  natte: { nom: 'Une natte', dessin: () => cheveu(BARBE, BARBE_T) + MOUSTACHE() + tresse(300, 380, 4, 18) },
  longue: { nom: 'Très longue', dessin: () => cheveu('M212 214C196 280 196 350 218 410C232 446 262 480 286 500L300 520L314 500C338 480 368 446 382 410C404 350 404 280 388 214C380 246 368 268 350 280C334 270 316 272 300 280C284 272 266 270 250 280C232 268 220 246 212 214Z', { ...BARBE_T, t: BARBE_T.t + 'M250 400C262 436 278 462 292 484M350 400C338 436 322 462 308 484' }) + MOUSTACHE() + piece('M280 448H320V466H280Z', 'url(#or)', { s: 4, w: 3.4 }) },
  moustache: { nom: 'Moustache', dessin: () => MOUSTACHE() + BOUCHE_NAIN },
  nattes: { nom: 'Deux nattes', dessin: () => BOUCHES.franc + tresse(208, 250, 7, 20) + tresse(392, 250, 7, 20) },
  sans: { nom: 'Sans barbe', dessin: () => BOUCHES.franc },
};
const REGARDS_NAIN = {
  decide: { nom: 'Décidé', yeux: { y: 226, l: 20, h: 16, ri: 12, rj: 14.5, trait: 5, aile: 2 }, sourcils: { ext: 196, int: 207, arc: 8, ep: 15 } },
  bon: { nom: 'Bienveillant', yeux: { y: 226, l: 20, h: 18, ri: 13, rj: 16, trait: 4.5, aile: 2, eclat: true }, sourcils: { ext: 202, int: 194, arc: 14, ep: 13 } },
  cils: { nom: 'Grands cils', yeux: { y: 226, l: 22, h: 20, ri: 14.5, rj: 18, trait: 5.5, aile: 6, cils: true }, sourcils: { ext: 198, int: 202, arc: 12, ep: 8 } },
};
const PEINTURES = {
  sans: { nom: 'Aucune', dessin: '' },
  runes: { nom: 'Runes', dessin: '<path d="M236 252L262 266M232 266L256 280M364 252L338 266M368 266L344 280M300 150V190M284 160L300 176L316 160" stroke="#3f6f9a" stroke-width="7" stroke-linecap="round" fill="none"/>' },
  rousseurs: { nom: 'Rousseurs', dessin: '<g fill="#a4502f" fill-opacity=".7"><circle cx="240" cy="262" r="3"/><circle cx="252" cy="268" r="2.6"/><circle cx="262" cy="260" r="3"/><circle cx="338" cy="260" r="3"/><circle cx="348" cy="268" r="2.6"/><circle cx="360" cy="262" r="3"/></g>' },
};
const BRAS_NAIN = (nus) => (nus ? peau(membre([222, 396], [172, 462], 38, 32), { t: 'M196 412C204 424 204 436 198 446', brut: '<path d="M186 408L206 432M176 424L196 448" stroke="#3f6f9a" stroke-width="6"/>' }) : piece(membre([222, 396], [172, 462], 40, 32), 'var(--chemise)', { s: 10 })) + piece('M136 456C164 436 206 448 220 474C222 496 214 516 206 530L146 524C134 502 130 476 136 456Z', 'var(--cuir)', { s: 9 }) + piece('M150 470L196 480L190 512L150 506Z', 'var(--cuir2)', { s: 5, w: 3.4, brut: '<path d="M172 480V506M162 488L172 498L182 488" stroke="#ffd36b" stroke-width="4" fill="none"/>' })
    + (nus ? '' : piece('M180 410C172 372 204 342 246 348C264 366 258 396 236 412C216 424 196 424 180 410Z', 'var(--cuir2)', { s: 10, brut: '<path d="M186 408C182 376 208 354 244 358" fill="none" stroke="var(--or2)" stroke-width="6"/>' }));
const MAIN_NAIN = () => piece('M146 516C166 508 200 510 214 522C222 540 216 562 200 572C178 580 152 574 140 560C132 544 134 526 146 516Z', 'var(--gant)', { s: 7, t: 'M140 538H178M142 550H180M150 562H186M178 534C188 532 194 526 196 518' });
const REPERES_NAIN = reperes({ contour: 'M214 178C210 226 212 264 226 290C242 314 272 326 300 326C328 326 358 314 374 290C388 264 390 226 386 178C380 126 344 98 300 98C256 98 220 126 214 178Z',
  coque: 'M214 178C210 226 212 268 224 298C238 330 270 350 300 350C330 350 362 330 376 298C388 268 390 226 386 178C380 126 344 98 300 98C256 98 220 126 214 178Z', yeux: { x: 38, y: 227, r: 17 }, nez: { y: 256, r: 27 }, bouche: 304, oreille: [198, 262], joues: -7, menton: false });
const NAIN = (o) => { const L = COIFFURES_NAIN[o.coiffure], R = REGARDS_NAIN[o.regard], nus = o.manches === 'nus'; return {
  reperes: REPERES_NAIN,
  cheveuxDos: () => (L.dos ? piece(L.dos, 'var(--ch3)', { s: 9 }) : ''),
  oreilles: () => deux(() => peau('M226 206C206 190 188 200 190 226C192 250 212 266 234 258Z', { s: 6, t: 'M200 214C212 214 220 228 218 246' })) + `<circle cx="198" cy="256" r="8" fill="none" stroke="${ENCRE}" stroke-width="7"/><circle cx="198" cy="256" r="8" fill="none" stroke="url(#or)" stroke-width="3.6"/>`,
  tete: () => peau('M214 178C210 226 212 264 226 290C242 314 272 326 300 326C328 326 358 314 374 290C388 264 390 226 386 178C380 126 344 98 300 98C256 98 220 126 214 178Z', { s: 11, brut: `<ellipse cx="244" cy="262" rx="24" ry="14" fill="url(#rouge)"/><ellipse cx="356" cy="262" rx="24" ry="14" fill="url(#rouge)"/><path d="${L.d}" transform="translate(4 12)" fill="${PEAU_OMBRE}" fill-opacity=".28"/>${PEINTURES[o.peinture].dessin}` })
    + oeil(262, 1, R.yeux) + oeil(338, -1, R.yeux)
    + BARBES[o.barbe].dessin() + (o.nez === 'petit' ? NEZ.large : peau('M282 236C286 226 314 226 318 236C332 246 334 270 318 276C308 282 292 282 282 276C266 270 268 246 282 236Z', { s: 6, w: 3.4, brut: '<ellipse cx="300" cy="262" rx="26" ry="16" fill="url(#rouge)"/><ellipse cx="292" cy="248" rx="7" ry="4.5" fill="#fff" opacity=".55"/>', t: 'M282 272Q286 264 292 268M318 272Q314 264 308 268' })),
  cheveux: () => cheveu(L.d, { s: 11, l: L.mat ? '' : 'M232 150C246 118 276 104 306 108C280 116 258 132 246 158Z' })
    + sourcil(262, 1, R.sourcils) + sourcil(338, -1, R.sourcils)
    + (L.casquette ? piece('M200 168C198 108 244 74 300 74C356 74 402 108 400 168C370 146 230 146 200 168Z', 'var(--cuir)', { s: 11, t: 'M300 74V150M240 92C230 112 226 130 226 152M360 92C370 112 374 130 374 152' }) + piece('M196 160C250 136 350 136 404 160L406 182C350 160 250 160 194 182Z', 'var(--cuir2)', { s: 5, w: 3.6 }) + [262, 338].map((x) => `<circle cx="${x}" cy="138" r="27" fill="url(#or)" stroke="${ENCRE}" stroke-width="4"/><circle cx="${x}" cy="138" r="18" fill="#7fd0dc" stroke="${ENCRE}" stroke-width="3.4"/><path d="M${x - 10} 138L${x + 2} 126" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`).join('') : ''),
  cheveuxDevant: () => '',
  cou: () => peau('M262 300H338L346 372H254Z', { t: 'M276 340Q300 352 324 340' }),
  jambes: () => piece('M206 580C196 640 194 680 200 730H292L300 640L308 730H400C406 680 404 640 394 580Z', 'var(--bas)', { s: 12, t: 'M300 600V640M216 650C234 660 254 660 270 652M384 650C366 660 346 660 330 652' }),
  bottes: () => deux(() => piece('M194 716H292V806C294 834 288 850 262 852H176C160 846 160 818 182 806C194 780 196 746 194 716Z', 'var(--cuir)', { s: 11, t: 'M196 756C224 766 262 766 290 758M184 806C212 820 262 822 290 812' }) + piece('M162 830C200 842 250 842 292 832V854H164Z', '#3a2620', { s: 4, w: 3.4 }) + piece('M184 704C200 694 218 704 230 696C246 706 262 694 276 704C292 698 304 710 298 728C286 738 270 730 258 738C244 730 228 740 214 732C196 738 178 722 184 704Z', '#e8d9bd', { s: 6, w: 3.6 }) + piece('M216 648L248 636L278 648L272 686L246 700L222 686Z', 'url(#acier)', { s: 6, w: 3.6, t: 'M246 640V696' })),
  tunique: () => piece('M200 366C240 340 360 340 400 366C416 420 410 480 404 520C410 560 414 590 416 622H184C186 590 190 560 196 520C190 480 184 420 200 366Z', 'var(--haut)', { s: 16, t: 'M250 540L242 616M350 540L358 616', brut: `<path d="M184 606H416" stroke="var(--or2)" stroke-width="7"/>` })
    + piece('M214 372C240 352 360 352 386 372C398 416 394 468 384 504H216C206 468 202 416 214 372Z', 'var(--cuir)', { s: 14, t: 'M300 362V504', brut: '<g stroke="#1d1420" stroke-opacity=".35" stroke-width="3"><path d="M200 400L300 500M230 370L370 510M290 360L400 470M400 400L300 500M370 370L230 510M310 360L200 470"/></g><path d="M214 498H386" stroke="var(--or2)" stroke-width="6"/>' })
    + piece('M192 498C250 516 350 516 408 498L412 540C350 558 250 558 188 540Z', 'var(--cuir2)', { s: 7 }) + rivet(222, 524, 5) + rivet(378, 524, 5)
    + piece('M264 546H336L342 640L300 668L258 640Z', 'var(--cape)', { s: 8, brut: '<path d="M300 566L320 596L300 630L280 596Z" fill="none" stroke="var(--or2)" stroke-width="6"/>' })
    + piece('M300 484L342 504V544L300 566L258 544V504Z', 'url(#or)', { s: 7 }) + piece('M300 502L322 514V536L300 548L278 536V514Z', 'var(--cuir)', { s: 4, w: 3, brut: '<path d="M300 512V538M288 520L300 530L312 520" stroke="#ffd36b" stroke-width="4" fill="none"/>' }),
  brasG: () => BRAS_NAIN(nus), mainG: MAIN_NAIN,
  brasD: () => miroir(BRAS_NAIN(nus) + MAIN_NAIN()),
}; };

// ==================== GOLEM ====================
const roc = (d, o = {}) => piece(d, 'var(--peau)', { s: 11, w: 4.4, ...o });
const mousse = (d, o = {}) => piece(d, 'var(--motif)', { s: 6, w: 3.6, ...o });
const fleur = (x, y, r, c) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<circle transform="rotate(${a})" cy="${-r}" r="${r * 0.72}" fill="${c}" stroke="${ENCRE}" stroke-width="2.6"/>`).join('')}<circle r="${r * 0.6}" fill="#ffd36b" stroke="${ENCRE}" stroke-width="2.4"/></g>`;
const cristal = (x, y, h, a, c = 'var(--cristal)') => placer(`translate(${x - 300} ${y - 400}) rotate(${a} 300 400)`, piece(`M${300 - h * 0.2} 404L${300 - h * 0.24} ${400 - h * 0.62}L300 ${400 - h}L${300 + h * 0.24} ${400 - h * 0.62}L${300 + h * 0.2} 404Z`, c, { s: 5, w: 3.6, l: `M${300 - h * 0.18} ${400 - h * 0.6}L300 ${400 - h}L${300 - h * 0.03} ${400 - h * 0.58}L${300 - h * 0.05} 400H${300 - h * 0.15}Z`, t: `M300 ${400 - h}V${400 - h * 0.55}L${300 - h * 0.22} ${400 - h * 0.62}M300 ${400 - h * 0.55}L${300 + h * 0.22} ${400 - h * 0.62}M300 ${400 - h * 0.55}V400` }));
const flamme = (x, y, k, a = 0) => placer(`translate(${x} ${y}) rotate(${a}) scale(${k})`, `<path d="M0 0C-34 -6 -40 -40 -22 -62C-22 -48 -16 -42 -10 -40C-14 -66 -2 -88 14 -104C12 -84 22 -72 30 -56C42 -30 30 -4 0 0Z" fill="#ff6a2a" stroke="${ENCRE}" stroke-width="4" stroke-linejoin="round"/><path d="M0 -4C-18 -8 -20 -28 -10 -38C-6 -30 0 -30 2 -34C2 -48 8 -58 12 -64C14 -50 22 -42 22 -28C22 -12 14 -4 0 -4Z" fill="#ffd04a"/>`);
const FISSURES = 'M240 380L262 404L250 430L274 452M360 372L344 400L358 424L332 450M300 456L290 490L306 520L296 556';
const SOMMETS = {
  fleuri: { nom: 'Mousse fleurie', dessin: () => placer('translate(0 -10)', mousse('M226 146C222 122 240 112 254 114C262 96 288 92 300 98C314 88 340 94 348 110C366 112 378 130 370 148C356 142 350 154 340 148C330 158 316 146 304 150C290 158 280 146 268 152C252 146 240 158 226 146Z') + fleur(250, 124, 9, '#f08cb0') + fleur(346, 122, 8, '#8fb8f0') + mousse('M352 140C366 146 372 160 368 178C360 172 354 180 348 168C342 160 344 148 352 140Z')) },
  mousse: { nom: 'Buisson', dessin: () => mousse('M212 168C202 132 228 104 252 106C262 84 292 82 304 92C324 80 350 88 356 106C382 110 398 138 386 170C374 160 364 174 352 164C338 176 326 160 312 168C296 176 284 162 270 170C254 162 240 176 228 164Z') + fleur(330, 104, 9, '#c58cf0') },
  cristaux: { nom: 'Cristaux', dessin: () => [[-26, 236, 66], [-12, 266, 92], [0, 300, 112], [12, 334, 92], [26, 364, 66]].map(([a, x, h]) => cristal(x, 150, h, a)).join('') },
  flammes: { nom: 'Flammes', dessin: () => flamme(300, 138, 0.95) + flamme(254, 144, 0.62, -16) + flamme(346, 144, 0.62, 16) + lueur('M232 180L250 196M368 176L352 194M300 140L296 162', 5) },
  aucun: { nom: 'Rien', dessin: () => '' },
};
const EPAULES_GOLEM = {
  fleuri: { nom: 'Mousse fleurie', dessin: () => mousse('M150 356C158 336 186 322 214 326C238 328 250 342 246 356C234 352 226 364 214 358C202 370 190 358 178 366C168 360 158 368 150 356Z') + fleur(188, 334, 10, '#f08cb0') + fleur(216, 340, 7, '#fff0c4') + miroir(mousse('M150 356C158 336 186 322 214 326C238 328 250 342 246 356C234 352 226 364 214 358C202 370 190 358 178 366C168 360 158 368 150 356Z')) + cristal(398, 344, 52, 14) + cristal(424, 350, 38, 32) },
  mousse: { nom: 'Buisson', dessin: () => deux(() => mousse('M138 380C136 344 170 316 212 320C246 322 262 344 254 366C240 360 232 378 216 370C202 386 188 370 174 382C162 374 148 392 138 380Z')) + fleur(190, 336, 10, '#c58cf0') },
  cristaux: { nom: 'Cristaux', dessin: () => cristal(176, 366, 84, -32) + cristal(212, 356, 70, -8) + cristal(424, 366, 84, 32) + cristal(388, 356, 70, 8) },
  flammes: { nom: 'Flammes', dessin: () => flamme(180, 350, 0.62, -14) + flamme(420, 350, 0.62, 14) },
  aucun: { nom: 'Rien', dessin: () => '' },
};
const TORSES = {
  spirale: { nom: 'Spirale', dessin: () => lueur('M352 412V424H338V394H372V446H322M238 400L250 416L238 432M262 446L276 460', 6) },
  jupe: { nom: 'Pagne de mousse', dessin: () => mousse('M216 528C250 516 350 516 384 528C396 570 402 610 398 650L384 632L372 668L354 640L340 680L322 646L304 690L286 646L266 682L250 640L230 668L218 634L202 650C198 610 204 570 216 528Z', { t: 'M250 560L244 620M286 566L284 628M322 566L326 628M354 560L362 620' }) + fleur(262, 540, 9, '#f08cb0') + fleur(300, 546, 8, '#8fb8f0') + mousse('M330 372C350 366 372 378 372 396C364 392 360 404 350 400C340 404 330 392 330 372Z') },
  gemme: { nom: 'Gemme', dessin: () => gemme(300, 416, 22, 'var(--cristal)') + lueur('M262 384L278 402M338 384L322 402M262 448L278 432M338 448L322 432', 4) },
  fissures: { nom: 'Fissures', dessin: () => lueur(FISSURES, 7) },
  aucun: { nom: 'Rien', dessin: () => '' },
};
const REPERES_GOLEM = reperes({ contour: 'M200 206C200 160 220 122 252 104L300 92L350 104C380 122 400 160 400 206L395 266L386 304L350 334L300 344L250 334L214 304L205 266Z', yeux: { x: 44, y: 224, r: 25 }, nez: { y: 258, r: 16 }, bouche: 300, oreille: [204, 256], joues: -3 });
const GOLEM = (o) => { const fier = o.regard === 'fier', fis = (d) => (o.torse === 'fissures' ? lueur(d, 6) : ''); return {
  reperes: REPERES_GOLEM,
  cheveuxDos: () => '', cheveuxDevant: () => '', oreilles: () => '',
  cou: () => roc('M256 300H344L352 360H248Z'),
  tete: () => roc('M200 206C200 160 220 122 252 104L300 92L350 104C380 122 400 160 400 206L394 270L360 316L300 330L240 316L206 270Z', { s: 15, t: 'M252 104L270 128L254 150M350 104L336 124M400 206L380 196L374 170M206 252L222 246M394 256L380 244L384 226M300 92L306 112', l: 'M216 186C222 154 238 132 260 122C246 146 238 168 238 192Z' })
    + phare(256, 224, 25, { haut: fier ? 0.36 : 0.14, incl: fier ? 14 : 0 }) + phare(344, 224, 25, { haut: fier ? 0.36 : 0.14, incl: fier ? -14 : 0 })
    + deux(() => roc('M216 178L280 172L286 192L220 204Z', { s: 5, w: 3.6 }))
    + roc('M206 266L240 262L300 270L360 262L394 266L386 304L350 334L300 344L250 334L214 304Z', { s: 9, t: 'M262 300L268 334M340 300L330 336' }) + `<path d="M232 282Q300 310 368 282M232 282L226 274M368 282L374 274" fill="none" stroke="${ENCRE}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`
    + (o.barbe === 'mousse' ? mousse('M222 262C240 274 262 268 272 262C284 274 316 274 328 262C340 268 360 274 378 262C384 306 372 350 346 376C340 366 334 384 324 394C318 384 308 410 298 420C292 404 284 398 276 388C268 392 262 378 254 374C230 350 216 306 222 262Z', { s: 9, t: 'M250 300C252 322 258 340 266 352M350 300C348 322 342 340 334 352M300 310V370' }) + `<path d="M276 292Q300 304 324 292" fill="none" stroke="${ENCRE}" stroke-width="5" stroke-linecap="round"/>` : ''),
  cheveux: () => SOMMETS[o.sommet].dessin(),
  jambes: () => deux(() => roc('M222 572L288 580L294 640L280 690L218 688L204 634Z', { t: 'M222 634L250 646L284 636M250 646L246 686' })) + roc('M230 528L370 528L380 566L340 596L300 616L260 596L220 566Z', { t: 'M300 560V612M262 530L272 556L300 560L328 556L338 530' }) + fis('M240 600L252 630L240 660M360 600L346 632L358 664'),
  bottes: () => deux(() => roc('M210 684L286 686L294 742L284 806H204L196 744Z', { t: 'M198 744L236 752L292 742M236 752L240 804' }) + roc('M176 838L184 804L216 792H276L296 812V852H178Z', { t: 'M210 822L206 850M240 818V850M270 820L272 850' })) + fis('M226 710L244 740L230 780M374 710L356 742L370 780'),
  tunique: () => roc('M246 470L354 470L364 508L352 548H248L236 508Z', { t: 'M300 470V548M238 508H362' }) + roc('M298 356L298 470L262 480L222 452L198 408L212 366L254 348Z', { s: 13, t: 'M212 366L236 384L226 414M262 480L268 456' }) + roc('M302 356L302 470L338 480L378 452L402 408L388 366L346 348Z', { s: 13, t: 'M388 366L364 384L370 420M338 480L332 452' }) + TORSES[o.torse].dessin(),
  brasG: () => roc('M196 410L232 424L214 474L166 468L160 430Z') + roc('M150 452L204 456L222 490L208 528H146L130 490Z', { s: 12, t: 'M134 490L172 496L218 488M172 496L176 526' }) + fis('M150 470L170 494L156 516') + roc('M166 372L204 338L250 352L258 392L226 430L176 424Z', { s: 13, t: 'M204 338L212 370L258 392M212 370L176 390' }),
  mainG: () => roc('M144 516L200 512L218 534L210 568L176 582L140 570L130 540Z', { s: 9, t: 'M134 544H174M138 560H176M174 532L196 536L200 552L180 556Z' }),
  brasD: () => miroir(GOLEM(o).brasG() + GOLEM(o).mainG()),
  epauleNue: () => EPAULES_GOLEM[o.epaules].dessin(),
}; };

// ==================== ZOMBIE ====================
const chair = (d, o = {}) => piece(d, 'var(--peau)', { s: 7, ombre: 'var(--ombre)', ...o });
const points = (x, y, a, n = 4) => placer(`translate(${x} ${y}) rotate(${a})`, `<path d="M0 0H${n * 9}" stroke="#5a2f3a" stroke-width="3.4" stroke-linecap="round"/><path d="${Array.from({ length: n }, (_, i) => `M${i * 9 + 4} -6V6`).join('')}" stroke="#5a2f3a" stroke-width="2.8" stroke-linecap="round"/>`);
const os = (x, y, a, k = 1) => placer(`translate(${x} ${y}) rotate(${a}) scale(${k})`, `<path d="M-26 -5C-34 -18 -50 -8 -42 2C-52 10 -38 22 -26 9H26C38 22 52 10 42 2C50 -8 34 -18 26 -5Z" fill="#f3ead2" stroke="${ENCRE}" stroke-width="4" stroke-linejoin="round"/>`);
const RIRE = '<path d="M264 278Q300 290 336 276C336 304 320 318 300 318C280 318 266 304 264 278Z" fill="#5a1c30" stroke="#33141c" stroke-width="3.6" stroke-linejoin="round"/><path d="M272 282L280 296L288 285ZM314 285L321 297L328 280Z" fill="#fff" stroke="#33141c" stroke-width="2" stroke-linejoin="round"/><path d="M280 310Q300 296 320 310Q300 322 280 310Z" fill="#e57b8a"/>';
const COIFFURES_ZOMBIE = { ebouriffee: 'Ébouriffée', rebelle: 'Rebelle', herisse: 'Hérissée', boucle: 'Boucles', longue: 'Longue', carre: 'Carré', chignon: 'Chignon fou' };
const BOUCHES_ZOMBIE = { rire: ['Grand rire', RIRE], dents: ['Toutes dents', BOUCHES.dents], coin: ['En coin', BOUCHES.coin], croc: ['Petit croc', BOUCHES.malice], langue: ['Langue tirée', BOUCHES.langue] };
const REGARDS_ZOMBIE = { ouvert: ['Grands ouverts', 0.08], mi: ['Mi-clos', 0.22], endormi: ['Endormis', 0.4] };
const ZOMBIE = (o) => { const c = CHEVELURES[o.coiffure], haut = REGARDS_ZOMBIE[o.regard][1], capuche = o.accessoire === 'capuche', cache = o.accessoire === 'cache'; return {
  reperes: reperes({ contour: FORMES[o.forme], yeux: { x: 42, y: 230, r: 21 }, nez: { y: 260, r: 17 }, bouche: 296, oreille: [219, 254], menton: false }),
  cheveuxDos: () => piece(c.dos, 'var(--ch3)', { s: 9 }) + (c.arriere?.() ?? '') + (capuche ? piece('M300 40C214 44 170 120 172 214C174 280 196 330 226 356H374C404 330 426 280 428 214C430 120 386 44 300 40Z', 'var(--cape)', { s: 12 }) : ''),
  cheveuxDevant: () => '',
  oreilles: () => chair('M228 206L182 176C176 206 192 244 232 256Z', { s: 6, t: 'M194 192C206 204 214 220 216 240' }) + chair('M372 206L418 176C424 206 408 244 368 256Z', { s: 6, t: 'M406 192C394 204 386 220 384 240M412 212L402 216' }),
  cou: () => chair('M278 296H322V352H278Z') + points(284, 338, 8, 4),
  tete: () => chair(FORMES[o.forme], { s: 11, brut: `<path d="${c.d}" transform="translate(5 13)" fill="var(--ombre)" fill-opacity=".32"/><ellipse cx="258" cy="236" rx="35" ry="30" fill="var(--ombre)" opacity=".28"/><ellipse cx="342" cy="236" rx="35" ry="30" fill="var(--ombre)" opacity=".28"/>${o.barbe === 'courte' ? '<path d="M226 250C236 300 270 322 300 322C330 322 364 300 374 250C360 280 340 276 300 274C260 276 240 280 226 250Z" fill="var(--ch3)" opacity=".85"/>' : ''}` })
    + phare(258, 230, 23, { haut, incl: 8 }) + `<circle cx="260" cy="232" r="5" fill="${ENCRE}"/>` + (cache ? '' : phare(342, 231, 19, { haut, incl: -8 }) + `<circle cx="340" cy="233" r="5" fill="${ENCRE}"/>`)
    + fin('M294 262Q300 268 307 262', 3) + (cache ? SUR_YEUX.bandeauOeil : '') + BOUCHES_ZOMBIE[o.bouche][1] + points(226, 266, 24, 4) + points(338, 300, -40, 3),
  cheveux: () => cheveu(c.d, { s: 12, o: c.o, l: c.l, t: c.t }) + sourcil(258, 1, { ext: 198, int: 205, arc: 10, ep: 9 }) + (cache ? '' : sourcil(342, -1, { ext: 192, int: 203, arc: 10, ep: 9 })) + (o.accessoire === 'os' ? os(366, 128, -38, 0.8) : '')
    + (capuche ? piece('M300 36C206 40 164 124 166 220C168 286 190 334 222 358C214 300 208 262 212 222C216 160 252 116 300 112C348 116 384 160 388 222C392 262 386 300 378 358C410 334 432 286 434 220C436 124 394 40 300 36Z', 'var(--cape)', { s: 13, t: 'M300 40V110M206 120C194 170 192 230 200 290M394 120C406 170 408 230 400 290' }) : ''),
  jambes: () => piece('M236 520C222 600 216 652 218 700L236 688L250 716L266 694L290 704C294 660 298 630 300 604C304 634 310 664 312 730L330 716L346 742L360 716L384 726C388 660 378 600 364 520Z', 'var(--bas)', { s: 11, t: 'M300 604V584M330 640C346 650 362 648 376 640' }) + piece('M242 622L276 616L282 650L248 656Z', 'var(--cuir2)', { s: 4, w: 3.2 }) + points(246, 620, -8, 3) + chair('M336 660C346 650 362 654 364 666C362 680 344 682 336 660Z', { s: 3, w: 3 }) ,
  bottes: () => { const pied = () => chair('M236 690L280 694C278 740 278 776 282 806C288 830 288 844 274 850H204C188 846 186 830 204 818C224 808 232 800 234 780C236 750 236 720 236 690Z', { t: 'M208 830V846M222 826V848M236 824V849' }); return pied() + miroir(pied()) + piece('M230 744L284 740L284 760L230 766ZM230 772L284 764L284 784L230 792Z', '#e8dcc0', { s: 4, w: 3.2 }) + miroir(piece('M224 716L288 712L286 772L262 764L248 784L226 770Z', 'var(--cuir)', { s: 7, t: 'M228 738H284' })); },
  tunique: () => chair('M244 470H356L360 512H240Z', { t: 'M262 482Q270 490 280 484M320 484Q330 490 338 482M300 494V500' }) + CHEMISE_ZOMBIE() + piece('M232 354L282 350L272 420L280 486L262 476L246 494L228 470C222 430 220 390 232 354Z', 'var(--haut)', { s: 10, t: 'M240 420H268V446H240Z' }) + piece('M368 354L318 350L328 420L320 486L338 474L354 496L372 470C378 430 380 390 368 354Z', 'var(--haut)', { s: 10 }) + piece('M334 416L362 412L366 440L338 444Z', 'var(--cuir2)', { s: 4, w: 3 }) + points(336, 414, -6, 3)
    + piece('M232 504C270 520 330 520 368 504L372 532C330 548 270 548 228 532Z', 'var(--cuir)', { s: 6 }) + piece('M282 506H318V546H282Z', 'url(#or)', { s: 5, w: 3.4 }) + piece('M291 516H309V536H291Z', 'var(--cuir)', { s: 2, w: 2.6 })
    + piece('M236 334C222 348 224 372 244 382C280 396 330 394 358 378C378 366 378 344 362 332C330 348 270 350 236 334Z', 'var(--cape)', { s: 9, brut: '<path d="M250 330L262 392M284 340L288 396M318 342L316 396M350 334L340 390" stroke="var(--bandeau)" stroke-width="8" stroke-opacity=".75"/>', t: 'M240 356C280 372 330 370 366 352' }) + piece('M330 380L362 372L380 450L364 442L354 458L342 446L330 452Z', 'var(--cape)', { s: 6, w: 3.6, brut: '<path d="M334 404L372 396M338 430L378 420" stroke="var(--bandeau)" stroke-width="8" stroke-opacity=".75"/>' }),
  brasG: () => chair(membre([242, 392], [186, 464], 20, 17)) + chair(membre([186, 464], [180, 516], 18, 16)) + piece('M166 470L206 474L204 508L164 500Z', '#e8dcc0', { s: 4, w: 3.2, t: 'M166 480L206 488M164 492L204 500' }) + piece('M254 354C226 350 208 366 202 396L214 410L222 400L232 422L244 408L258 418C266 398 264 372 254 354Z', 'var(--chemise)', { s: 8 }) + points(192, 440, -50, 3),
  mainG: () => chair('M158 510C172 516 194 522 206 518C212 534 206 552 192 560C176 566 156 562 148 550C142 536 148 520 158 510Z', { t: 'M148 530H178M150 541H182M156 552H186M178 530C186 526 190 520 192 514' }),
  mainLibre: () => placer('translate(0 -18)', miroir(griffes())),
  brasD: () => chair(membre([358, 392], [414, 464], 20, 17)) + chair(membre([414, 464], [420, 520], 18, 16)) + piece('M396 500L440 498L444 532L398 534Z', 'var(--cuir)', { s: 5, w: 3.4 }) + griffes() + miroir(piece('M254 354C226 350 208 366 202 396L214 410L222 400L232 422L244 408L258 418C266 398 264 372 254 354Z', 'var(--chemise)', { s: 8 })) + points(384, 424, 50, 3),
}; };
const griffes = () => chair('M398 532C412 538 432 538 442 530C450 548 450 566 444 580L436 604L428 582L422 610L414 584L406 604L402 580C392 568 390 548 398 532Z', { t: 'M412 560V584M428 560V582' });
const CHEMISE_ZOMBIE = () => piece('M246 352H354C362 390 356 436 350 478L334 466L318 482L300 468L282 482L266 466L250 478C244 436 238 390 246 352Z', 'var(--chemise)', { s: 11, t: 'M300 360V466' });

// ==================== BRAS ET JAMBES DES SCÈNES (scenes.js) ====================
const POING = 'M274 286C280 270 312 268 324 280C334 292 334 314 324 326C310 338 284 336 274 322C268 310 268 298 274 286Z';
const DOIGTS = 'M304 286C316 286 324 290 328 296M304 300C316 300 326 302 330 306M304 314C314 314 322 316 326 320M284 280C294 286 298 296 294 306';
const main = (dessin, k = 1) => ([x, y], angle) => placer(`translate(${x} ${y}) rotate(${angle}) scale(${k}) translate(-300 -300)`, dessin(POING, { t: DOIGTS }));
const vers = ([x1, y1], [x2, y2], k) => [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k];
/** Contour anguleux d'un membre de pierre. */
function bloc([x1, y1], [x2, y2], ra, rb) {
  const n = Math.hypot(x2 - x1, y2 - y1), c = (x2 - x1) / n, s = (y2 - y1) / n;
  return 'M' + [[-ra * 0.5, -ra * 0.6], [n * 0.3, -ra * 1.05], [n * 0.85, -rb * 1.05], [n + rb * 0.4, -rb * 0.5], [n + rb * 0.4, rb * 0.6], [n * 0.8, rb * 1.1], [n * 0.2, ra], [-ra * 0.5, ra * 0.5]].map(([u, v]) => `${(x1 + u * c - v * s).toFixed(1)} ${(y1 + u * s + v * c).toFixed(1)}`).join('L') + 'Z';
}
const bandage = (a, b) => piece(membre(vers(a, b, 0.35), vers(a, b, 0.75), 20, 19), '#e8dcc0', { s: 4, w: 3.2 });

// ==================== CATALOGUE ====================
const noms = (liste) => Object.fromEntries(Object.entries(liste).map(([k, v]) => [k, { nom: v.nom ?? (Array.isArray(v) ? v[0] : v) }]));
/**
 * carrure : largeur du corps ; taille : hauteur du corps ; tete : taille de la tête ; portrait : cadre du portrait ; couleurs : [nom, couleur de départ] par zone ;
 * modeles : choix et couleurs remplis d'un coup, le premier sert de départ ; listes : choix séparés (« corps » : vignette en pied) ; rubriques : où ranger les listes ;
 * inutiles(choix) : zones de couleur sans effet ; toujours : zones d'équipement visibles même sans équipement ; membres(choix) : bras et jambes des scènes.
 */
export const CREATURES = {
  robot: {
    nom: 'Robot', caractere: 'Logique et serviable : il adore les énoncés bien écrits.', carrure: 1.04, portrait: '80 26 440 440', dessin: ROBOT,
    couleurs: { peau: ['Métal', '#c58f45'], motif: ['Articulations', '#4d5560'], clair: ['Détails', '#4f9088'], lueur: ['Lumière', '#5fe0ea'], haut: ['Robe', '#4a3a72'], cuir: ['Cuir', '#7b4a2e'], cape: ['Cape', '#a8453c'], magie: ['Magie', '#5fd3e0'] },
    modeles: {
      automate: { nom: 'Automate', choix: { tete: 'automate', antennes: 'deux', embleme: 'coeur', bas: 'sans' }, couleurs: {} },
      vapeur: { nom: 'Guerrier vapeur', choix: { tete: 'chevalier', antennes: 'tuyaux', embleme: 'engrenage', bas: 'sans' }, couleurs: { peau: '#b58a3c', clair: '#7b5a2e', lueur: '#ffb347' } },
      magitech: { nom: 'Éclaireur', choix: { tete: 'eclaireur', antennes: 'longues', embleme: 'coeur', bas: 'sans' }, couleurs: { peau: '#c8764a', clair: '#3f8f8a' } },
      artificier: { nom: 'Artificier', choix: { tete: 'ecran', antennes: 'une', embleme: 'pi', bas: 'robe' }, couleurs: { peau: '#7d6aa6', motif: '#3a3450', clair: '#c9a35c' } },
    },
    listes: { tete: { nom: 'Tête', options: noms(TETES_ROBOT) }, antennes: { nom: 'Antennes', options: noms(ANTENNES) }, embleme: { nom: 'Emblème', corps: true, options: noms(EMBLEMES) }, bas: { nom: 'Robe', corps: true, options: { sans: { nom: 'Sans robe' }, robe: { nom: 'Robe de mage' } } } },
    rubriques: { visage: ['modele', 'tete'], cheveux: ['Antennes', 'antennes'], style: ['embleme', 'bas'] },
    inutiles: (c) => [...(c.bas === 'robe' ? [] : ['haut']), ...(c.tete === 'eclaireur' ? [] : ['cuir'])],
    membres: () => ({ cuisse: (d, o) => metal(d, o), poing: main(sombre),
      bras: (e, c, p) => anneaux(e, c, 21, 3) + metal(rond(...e, 35), { s: 9 }) + rivet(...e, 6) + metal(membre(c, p, 32, 26)) + accent(rond(...vers(c, p, 0.4), 11)) }),
  },
  nain: {
    nom: 'Nain', caractere: 'Têtu et généreux : il forge chaque réponse avec soin.', carrure: 1.02, taille: 0.78, portrait: '80 120 440 440', dessin: NAIN,
    couleurs: { peau: ['Peau', '#eab08a'], cheveux: ['Barbe et cheveux', '#c4562a'], yeux: ['Yeux', '#7a4a2a'], haut: ['Tunique', '#6a5a44'], chemise: ['Chemise', '#efe3cb'], bas: ['Pantalon', '#4a3f3c'], cuir: ['Cuir', '#7b4a2e'], cape: ['Pan et cape', '#8e3b30'], magie: ['Magie', '#5fd3e0'] },
    modeles: {
      forgeron: { nom: 'Forgeron', choix: { coiffure: 'houppe', barbe: 'tressee', regard: 'decide', nez: 'gros', peinture: 'sans', manches: 'chemise' }, couleurs: {} },
      berserker: { nom: 'Berserker', choix: { coiffure: 'crete', barbe: 'natte', regard: 'decide', nez: 'gros', peinture: 'runes', manches: 'nus' }, couleurs: { cheveux: '#9a3a22', peau: '#d9966a' } },
      ingenieur: { nom: 'Ingénieur', choix: { coiffure: 'casquette', barbe: 'moustache', regard: 'bon', nez: 'gros', peinture: 'sans', manches: 'chemise' }, couleurs: { cheveux: '#e6c05a', haut: '#5a6a48', yeux: '#3f86a6' } },
      garde: { nom: 'Garde', choix: { coiffure: 'longs', barbe: 'longue', regard: 'decide', nez: 'gros', peinture: 'sans', manches: 'chemise' }, couleurs: { cheveux: '#d9d4c4', haut: '#4a5a72', cape: '#2f6a68' } },
      forgeronne: { nom: 'Forgeronne', choix: { coiffure: 'raie', barbe: 'nattes', regard: 'cils', nez: 'petit', peinture: 'rousseurs', manches: 'chemise' }, couleurs: { cheveux: '#b8512a', haut: '#6a4a5a', yeux: '#2f9a78' } },
    },
    listes: { regard: { nom: 'Regard', options: noms(REGARDS_NAIN) }, nez: { nom: 'Nez', options: { gros: { nom: 'Gros nez' }, petit: { nom: 'Petit nez' } } }, coiffure: { nom: 'Coiffure', options: noms(COIFFURES_NAIN) }, barbe: { nom: 'Barbe', options: noms(BARBES) }, peinture: { nom: 'Marques', options: noms(PEINTURES) }, manches: { nom: 'Bras', corps: true, options: { chemise: { nom: 'Chemise' }, nus: { nom: 'Bras nus' } } } },
    rubriques: { visage: ['modele', 'regard', 'nez'], cheveux: ['Barbe', 'barbe', 'coiffure'], style: ['peinture', 'manches'] },
    inutiles: (c) => (c.manches === 'nus' ? ['chemise'] : []), toujours: ['cape'],
    membres: (o) => ({ poing: main((d, x) => piece(d, 'var(--gant)', { s: 7, ...x }), 1.12),
      bras: (e, c, p) => (o.manches === 'nus' ? peau(membre(e, c, 38, 31)) : piece(membre(e, c, 40, 32), 'var(--chemise)', { s: 10 })) + piece(membre(c, p, 34, 28), 'var(--cuir)', { s: 9 }) + piece(membre(vers(c, p, 0.2), vers(c, p, 0.7), 31, 29), 'var(--cuir2)', { s: 5, w: 3.4 }) }),
  },
  golem: {
    nom: 'Golem', caractere: 'Calme et solide : il ne lâche jamais un problème.', carrure: 1.26, tete: 0.94, portrait: '60 30 480 480', dessin: GOLEM,
    couleurs: { peau: ['Pierre', '#9aa09c'], motif: ['Mousse', '#7aa048'], cristal: ['Cristaux', '#8f9cf0'], lueur: ['Lumière', '#5fe0ea'], cape: ['Cape', '#5b4a8a'], magie: ['Magie', '#5fd3e0'] },
    modeles: {
      gardien: { nom: 'Gardien de pierre', choix: { sommet: 'fleuri', barbe: 'sans', regard: 'doux', epaules: 'fleuri', torse: 'spirale' }, couleurs: {} },
      mousse: { nom: 'Guerrier de mousse', choix: { sommet: 'mousse', barbe: 'mousse', regard: 'doux', epaules: 'mousse', torse: 'jupe' }, couleurs: { peau: '#8d8a78', lueur: '#ffd36b' } },
      cristal: { nom: 'Gardien de cristal', choix: { sommet: 'cristaux', barbe: 'sans', regard: 'doux', epaules: 'cristaux', torse: 'gemme' }, couleurs: { peau: '#a9b4d8', cristal: '#b98cf0' } },
      volcan: { nom: 'Forge-feu', choix: { sommet: 'flammes', barbe: 'sans', regard: 'fier', epaules: 'flammes', torse: 'fissures' }, couleurs: { peau: '#5a4a4a', lueur: '#ff9a3a' } },
    },
    listes: { regard: { nom: 'Regard', options: { doux: { nom: 'Doux' }, fier: { nom: 'Fier' } } }, barbe: { nom: 'Barbe', options: { sans: { nom: 'Sans barbe' }, mousse: { nom: 'Barbe de mousse' } } }, sommet: { nom: 'Sur la tête', options: noms(SOMMETS) }, epaules: { nom: 'Épaules', corps: true, options: noms(EPAULES_GOLEM) }, torse: { nom: 'Corps', corps: true, options: noms(TORSES) } },
    rubriques: { visage: ['modele', 'regard', 'barbe'], cheveux: ['Tête', 'sommet'], style: ['epaules', 'torse'] },
    inutiles: (c) => [...(['fleuri', 'mousse'].some((x) => c.sommet === x || c.epaules === x) || c.barbe === 'mousse' || c.torse === 'jupe' ? [] : ['motif']), ...(c.sommet === 'cristaux' || ['cristaux', 'fleuri'].includes(c.epaules) || c.torse === 'gemme' ? [] : ['cristal'])],
    membres: () => ({ cuisse: (d, o) => roc(d, o), poing: main(roc, 1.3),
      bras: (e, c, p) => roc(bloc(e, c, 38, 34)) + roc(bloc(c, p, 40, 36), { s: 12 }) + roc(bloc([e[0] - 18, e[1] - 6], [e[0] + 18, e[1] + 6], 38, 38)) }),
  },
  zombie: {
    nom: 'Zombie', caractere: 'Farceur et courageux : il se relève après chaque erreur.', carrure: 0.96, inclinaison: -3, portrait: '90 6 420 420', dessin: ZOMBIE,
    couleurs: { peau: ['Peau', '#8fc4a8'], cheveux: ['Cheveux', '#3f3658'], lueur: ['Yeux', '#ffe04a'], haut: ['Gilet', '#80593a'], chemise: ['Chemise', '#d8cdb0'], bas: ['Pantalon', '#4a5a72'], cuir: ['Cuir', '#7b4a2e'], cape: ['Écharpe et cape', '#4a5f86'], bandeau: ['Rayures', '#79b8a0'], magie: ['Magie', '#9be06a'] },
    modeles: {
      farceur: { nom: 'Farceur', choix: { forme: 'ovale', regard: 'ouvert', bouche: 'rire', barbe: 'sans', coiffure: 'ebouriffee', accessoire: 'os' }, couleurs: {} },
      pirate: { nom: 'Pirate maudit', choix: { forme: 'ovale', regard: 'ouvert', bouche: 'dents', barbe: 'courte', coiffure: 'rebelle', accessoire: 'cache' }, couleurs: { cheveux: '#2f2b38', haut: '#2f4a68', cape: '#a8332f', bandeau: '#efe3cb' } },
      alchimiste: { nom: 'Alchimiste', choix: { forme: 'coeur', regard: 'mi', bouche: 'coin', barbe: 'sans', coiffure: 'longue', accessoire: 'aucun' }, couleurs: { cheveux: '#7f8fc0', haut: '#5b3f7a', cape: '#5b3f7a', bas: '#3f3658' } },
      rodeur: { nom: 'Rôdeur sombre', choix: { forme: 'ovale', regard: 'endormi', bouche: 'croc', barbe: 'sans', coiffure: 'herisse', accessoire: 'capuche' }, couleurs: { haut: '#3b3a45', cape: '#33323e', bandeau: '#4c4a5a', bas: '#2f2f3a', lueur: '#7dff9a' } },
    },
    listes: { forme: { nom: 'Forme', options: { ovale: { nom: 'Ovale' }, coeur: { nom: 'En cœur' } } }, regard: { nom: 'Yeux', options: noms(REGARDS_ZOMBIE) }, bouche: { nom: 'Bouche', options: noms(BOUCHES_ZOMBIE) }, barbe: { nom: 'Barbe', options: { sans: { nom: 'Sans barbe' }, courte: { nom: 'Barbe courte' } } }, coiffure: { nom: 'Coiffure', options: noms(COIFFURES_ZOMBIE) }, accessoire: { nom: 'Accessoires', options: { aucun: { nom: 'Aucun' }, os: { nom: 'Petit os' }, cache: { nom: 'Cache-œil' }, capuche: { nom: 'Capuche' } } } },
    rubriques: { visage: ['modele', 'forme', 'regard', 'bouche', 'barbe'], cheveux: ['Coiffure', 'coiffure'], style: ['accessoire'] },
    toujours: ['cape'],
    membres: () => ({ poing: main(chair),
      bras: (e, c, p) => chair(membre(e, c, 21, 18)) + chair(membre(c, p, 19, 17)) + bandage(c, p) + piece(membre(e, vers(e, c, 0.42), 33, 29), 'var(--chemise)', { s: 8 }) }),
  },
};
/** Couches d'une créature, avec la coupe des équipements de départ. « epauleNue » : décor des épaules quand aucune épaulière n'est portée ; « mainLibre » : main ouverte quand elle ne tient rien. */
export function composerCreature(espece, choix) {
  const { capeDos, ceintures, baudrier, epaule, echarpe } = CORPS.garcon;
  return { capeDos, ceintures, baudrier, epaule, echarpe, ...CREATURES[espece].dessin(choix) };
}
/** Choix de départ d'une espèce, ou d'un de ses modèles. */
export const choixDuModele = (espece, modele = Object.keys(CREATURES[espece].modeles)[0]) => ({ modele, ...CREATURES[espece].modeles[modele].choix });
/** Le modèle suivi à la lettre, ou null si l'élève a changé quelque chose. */
export const modeleExact = (espece, choix) => (Object.entries(CREATURES[espece].modeles[choix.modele].choix).every(([k, v]) => choix[k] === v) ? choix.modele : null);
