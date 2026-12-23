// Équipements des chapitres, des niveaux 20 à 50 et premiers coffres.
// Même technique que le personnage (piece : encre, ombres, lumière). « coupe » : fille, garcon ou neutre (objet montré seul).
import { ENCRE, HEROS, gemme, piece, rivet } from './base.js';
import { CORPS } from './corps.js';

export const placer = (t, x) => `<g transform="${t}">${x}</g>`;
export const miroir = (x) => placer('matrix(-1 0 0 1 600 0)', x);
export const teinter = (couleurs, x) => `<g style="${Object.entries(couleurs).map(([k, c]) => `--${k}:${c}`).join(';')}">${x}</g>`;
export const texte = (x, y, taille, t, c = '#fff3cf', r = 0) => `<text x="${x}" y="${y}" font-family="Kalam,cursive" font-weight="700" font-size="${taille}" text-anchor="middle" dominant-baseline="central" fill="${c}" stroke="${ENCRE}" stroke-width="${taille * 0.17}" paint-order="stroke" stroke-linejoin="round" transform="rotate(${r} ${x} ${y})">${t}</text>`;
export const traits = (d, c = ENCRE, w = 3, plus = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${plus}/>`;
export const borde = (d, c, w) => traits(d, ENCRE, w + 5) + traits(d, c, w); // trait épais cerné d'encre
export const etoile = (x, y, r, c = '#ffe9a0') => `<path d="M${x} ${y - r}L${x + r * 0.28} ${y - r * 0.28}L${x + r} ${y}L${x + r * 0.28} ${y + r * 0.28}L${x} ${y + r}L${x - r * 0.28} ${y + r * 0.28}L${x - r} ${y}L${x - r * 0.28} ${y - r * 0.28}Z" fill="${c}"/>`;
export const OR = 'url(#or)', ACIER = 'url(#acier)';

// ---------- Tête (en coupe neutre, un peu réduit : cadres d'ImageObjet) ----------
const plume = (c = '#d9583f') => piece('M356 128C382 116 404 84 402 34C424 52 432 86 418 112C408 132 384 146 360 146Z', c, { s: 6, w: 3.4, t: 'M362 138C386 124 404 96 408 58M392 114L410 108M398 96L418 88' });
export const noeud = (x, y, c) => piece(`M${x} ${y}C${x - 14} ${y - 20} ${x - 36} ${y - 18} ${x - 36} ${y}C${x - 36} ${y + 18} ${x - 14} ${y + 20} ${x} ${y}Z`, c, { s: 4, w: 3.2 }) + piece(`M${x} ${y}C${x + 14} ${y - 20} ${x + 36} ${y - 18} ${x + 36} ${y}C${x + 36} ${y + 18} ${x + 14} ${y + 20} ${x} ${y}Z`, c, { s: 4, w: 3.2 }) + `<circle cx="${x}" cy="${y}" r="8" fill="${c}" stroke="${ENCRE}" stroke-width="3"/>`;
const COURONNE = 'M212 98L238 118L258 70L280 110L300 56L320 110L342 70L362 118L388 98L380 154C332 172 268 172 220 154Z';
const TETE = {
  couronneChiffres: (s) => piece(COURONNE, OR, { s: 8, brut: traits('M220 146C268 163 332 163 380 146M218 128C268 145 332 145 382 128', '#8a5318', 2.6) })
    + [[212, 96], [258, 68], [300, 54], [342, 68], [388, 96]].map(([x, y], i) => gemme(x, y, i === 2 ? 11 : 8, ['#5fa8b8', '#c2453a', '#f2b84a', '#5f8a68', '#8a5ac0'][i])).join('')
    + [['1', 242], ['2', 271], ['3', 300], ['4', 329], ['5', 358]].map(([t, x]) => texte(x, 143 - Math.abs(x - 300) * 0.12, 21, t)).join('') + (s === 'fille' ? gemme(300, 172, 8, '#f08cc0') + gemme(262, 168, 5, '#f08cc0') + gemme(338, 168, 5, '#f08cc0') : ''),
  chapeauPuissances: (s) => piece('M226 146C240 106 262 58 298 22C316 10 344 14 362 34C346 36 338 46 340 58C356 84 370 116 376 146C330 164 272 164 226 146Z', '#4b3f8f', { s: 11, o: 'M330 20C330 60 346 110 352 158L380 146C370 110 356 84 340 58C338 46 346 36 362 34Z', t: 'M268 70C286 80 306 80 322 72M284 44C296 52 308 52 318 46' })
    + etoile(262, 116, 9) + etoile(352, 116, 6) + etoile(298, 58, 7)
    + piece('M162 150C186 128 216 134 230 134C276 152 326 152 372 134C386 134 416 128 438 150C416 176 356 184 300 184C244 184 184 176 162 150Z', '#5a4ca6', { s: 8, t: 'M186 156C250 172 350 172 414 156' })
    + piece('M228 128C274 148 328 148 374 128L378 144C330 164 272 164 224 144Z', s === 'fille' ? '#d9689a' : '#e1a93f', { s: 4, w: 3.2 }) + texte(292, 110, 38, '10') + texte(327, 86, 27, 'n', '#ffd36b') + (s === 'fille' ? noeud(384, 142, '#d9689a') : piece('M286 134H314V162H286Z', OR, { s: 4, w: 3.2 })),
  chapeauAventurier: (s) => (s === 'fille' ? '' : plume()) + piece('M228 142C226 96 242 54 282 50C294 62 310 62 322 50C358 56 374 98 372 142C328 160 272 160 228 142Z', '#8a5a34', { s: 11, o: 'M334 54C350 90 352 120 350 154L374 142C374 98 358 56 322 50Z', t: 'M284 56C292 74 310 74 318 56' })
    + piece('M228 116C274 136 326 136 372 116L374 142C328 160 272 160 226 142Z', s === 'fille' ? '#c2566e' : '#3f6f63', { s: 4, w: 3.2 })
    + piece('M150 134C174 116 212 132 230 136C276 154 326 154 370 136C388 132 428 114 452 132C440 170 362 184 300 184C238 184 162 172 150 134Z', '#9a6a3c', { s: 9, t: 'M178 146C246 172 354 172 422 144' })
    + (s === 'fille' ? piece('M362 104C352 92 366 78 378 88C384 74 404 80 400 94C414 98 410 118 396 116C396 130 376 132 374 118C362 122 354 112 362 104Z', '#f0b7c4', { s: 4, w: 3 }) + gemme(382, 103, 7, '#f2b84a') : gemme(352, 134, 8, '#f2b84a')),
  beret: (s) => piece('M198 140C176 104 212 62 292 62C376 58 432 92 420 130C412 152 380 158 356 152C310 166 262 166 236 152C220 154 206 150 198 140Z', s === 'fille' ? '#b8405a' : '#3f6f9a', { s: 12, t: 'M232 92C262 78 304 76 338 82M356 150C366 134 384 128 402 130' })
    + piece('M286 64C284 54 290 44 298 42L306 48C300 54 300 60 302 66Z', s === 'fille' ? '#b8405a' : '#3f6f9a', { s: 3, w: 3 }) + piece('M224 142C270 160 326 160 366 142L368 158C324 176 270 176 222 158Z', '#3a2f3a', { s: 4, w: 3.2 }) + texte(352, 112, 34, 'π', '#ffe9a0', 10),
  lunettesExplorateur: (s) => piece('M206 140C262 122 338 122 394 140L396 164C340 146 260 146 204 164Z', 'var(--cuir)', { s: 5, w: 3.4 }) + [262, 338].map((x) => `<circle cx="${x}" cy="140" r="29" fill="${OR}" stroke="${ENCRE}" stroke-width="4"/><circle cx="${x}" cy="140" r="20" fill="#7cc4cc" stroke="${ENCRE}" stroke-width="3"/><path d="M${x - 12} 146L${x + 6} 126M${x - 4} 152L${x + 12} 134" stroke="#fff" stroke-width="5" stroke-opacity=".65" stroke-linecap="round"/>`).join('') + piece('M286 134H314V146H286Z', OR, { s: 3, w: 3 }) + (s === 'fille' ? noeud(214, 146, '#c2566e') : rivet(222, 146) + rivet(378, 146)),
  casqueChevalier: (s) => (s === 'fille' ? piece('M300 44C330 20 380 14 420 44C452 70 446 112 424 136C426 104 404 78 370 74C344 70 318 66 300 60Z', '#c2566e', { s: 9, t: 'M320 50C356 38 396 48 414 78M340 60C376 58 404 76 416 104' }) : piece('M288 74C272 36 292 8 326 10C312 18 318 24 330 26C356 30 372 52 366 80Z', '#b8402f', { s: 8, t: 'M306 66C300 46 306 32 318 28M328 66C328 52 334 44 344 42' }))
    + piece('M204 176C196 108 232 56 300 54C368 56 404 108 396 176L372 184C368 170 340 160 300 160C260 160 232 170 228 184Z', ACIER, { s: 13, o: 'M344 62C372 90 380 130 374 184L398 176C404 110 372 66 330 56Z', t: 'M232 130C246 104 268 88 288 82' })
    + piece('M290 54H310L312 160H288Z', OR, { s: 4, w: 3.2 }) + borde('M212 168C236 146 268 144 300 144C332 144 364 146 388 168', OR, 7) + [226, 374].map((x) => rivet(x, 158)).join('') + gemme(300, 144, 11, s === 'fille' ? '#e07aa0' : '#5fa8d8'),
  casqueAile: (s) => { const aile = piece('M222 150C176 150 146 118 128 60C150 72 162 76 172 74C158 60 154 46 154 28C178 52 208 66 224 84C238 102 240 128 236 146Z', '#fdf3df', { s: 8, t: 'M218 136C190 128 164 104 150 80M224 116C202 104 182 82 170 60M228 100C216 88 200 76 188 66' });
    return aile + miroir(aile) + piece('M212 170C206 108 240 62 300 60C360 62 394 108 388 170L364 178C356 162 330 154 300 154C270 154 244 162 236 178Z', OR, { s: 12, o: 'M340 68C366 96 372 134 366 178L390 170C396 110 366 72 328 62Z', t: 'M242 126C252 106 270 92 288 88' })
      + piece('M286 60L300 34L314 60L310 154H290Z', ACIER, { s: 4, w: 3.4 }) + borde('M220 164C242 144 270 140 300 140C330 140 358 144 380 164', ACIER, 6) + gemme(300, 128, 14, '#5fd3e0') + (s === 'fille' ? gemme(250, 142, 6, '#f08cc0') + gemme(350, 142, 6, '#f08cc0') : rivet(250, 142) + rivet(350, 142)); },
  couronneFlammes: (s) => `<ellipse cx="300" cy="104" rx="130" ry="84" fill="#ff9a3a" opacity=".18"/>` + piece('M216 150C196 118 204 88 226 66C224 86 234 92 242 84C240 54 256 34 280 14C274 44 290 48 298 40C304 24 314 14 330 6C324 34 344 44 354 62C360 70 368 62 368 48C396 78 404 116 384 150C334 168 266 168 216 150Z', '#e2562f', { s: 8, w: 3.6 })
    + piece('M238 146C226 118 238 104 250 98C252 110 262 110 264 98C266 78 278 70 288 62C286 82 300 88 306 74C310 66 316 60 324 56C322 80 340 86 344 100C350 108 356 102 356 92C370 110 370 130 362 146C324 158 276 158 238 146Z', '#f7a93a', { s: 5, w: 2.6 }) + piece('M264 146C258 126 270 118 280 104C284 118 294 116 300 98C308 114 316 118 322 108C334 120 340 134 334 146C312 152 288 152 264 146Z', '#ffe58a', { s: 3, w: 2 })
    + piece('M214 142C268 162 332 162 386 142L384 164C332 184 268 184 216 164Z', OR, { s: 5, w: 3.6 }) + gemme(300, 168, s === 'fille' ? 12 : 10, '#ff5a3a') + (s === 'fille' ? gemme(262, 165, 6, '#ffd36b') + gemme(338, 165, 6, '#ffd36b') : rivet(256, 163) + rivet(344, 163)),
};

// ---------- Main gauche : bâtons et lames ----------
export const manche = (c = '#7a4a2c', haut = 262) => piece(`M150 ${haut}L164 ${haut}C168 420 178 640 186 850L172 852C162 640 152 420 150 ${haut}Z`, c, { s: 5, w: 3.6, t: 'M160 380C162 430 165 480 166 520M168 580C170 660 174 740 177 820' });
export const lame = (x) => placer('rotate(-3 178 535)', x);
export const poignee = (c = 'var(--cuir)', bout = '#c2453a') => piece('M169 506H187V572H169Z', c, { s: 4, w: 3.4 }) + gemme(178, 580, 12, bout);
const MAIN = {
  compasLance: () => piece('M148 176L170 172C176 400 184 640 188 806L181 856L172 808C164 640 154 400 148 176Z', ACIER, { s: 5, w: 3.8, t: 'M160 240C164 340 168 440 170 510' })
    + piece('M146 172L164 182L88 420L68 412Z', ACIER, { s: 5, w: 3.8, t: 'M146 210L88 392' }) + piece('M66 400L94 410L84 446L58 436Z', OR, { s: 4, w: 3.4 }) + piece('M60 434L84 443L72 484L58 502L52 480Z', '#e9b64f', { s: 4, w: 3.4 }) + piece('M54 482L71 486L58 504Z', '#3b3a45', { s: 2, w: 2.4 })
    + traits('M100 330C122 344 142 346 158 342', OR, 7) + rivet(100, 330, 5) + rivet(158, 342, 5) + piece('M150 104H166V150H150Z', OR, { s: 4, w: 3.4, t: 'M150 116H166M150 128H166' }) + `<circle cx="158" cy="168" r="27" fill="${OR}" stroke="${ENCRE}" stroke-width="4"/>` + gemme(158, 168, 14),
  epeePartage: () => lame(piece('M158 494L156 268L178 222L200 268L198 494Z', ACIER, { s: 9, brut: '<path d="M178 222L200 268L198 494H178Z" fill="#33405a" fill-opacity=".22"/>', t: 'M178 262V480' }) + traits('M170 330H186', '#2f7468', 6) + `<circle cx="178" cy="316" r="4.6" fill="#2f7468"/><circle cx="178" cy="344" r="4.6" fill="#2f7468"/>`
    + piece('M116 494C130 480 150 486 160 484H196C206 486 226 480 240 494C234 512 214 514 200 510H156C142 514 122 512 116 494Z', OR, { s: 6 }) + poignee() + `<circle cx="178" cy="496" r="19" fill="#2f7468" stroke="${ENCRE}" stroke-width="3.6"/>` + traits('M168 496H188', '#ffe9a0', 4.5) + '<circle cx="178" cy="487" r="3.4" fill="#ffe9a0"/><circle cx="178" cy="505" r="3.4" fill="#ffe9a0"/>'),
  epeeHeros: () => `<ellipse cx="164" cy="330" rx="66" ry="160" fill="url(#halo)" opacity=".7"/>` + lame(piece('M160 490C150 420 146 360 152 290C156 250 166 216 178 188C190 216 200 250 204 290C210 360 206 420 196 490Z', '#cfeaf2', { s: 10, brut: '<path d="M178 188C190 216 200 250 204 290C210 360 206 420 196 490H178Z" fill="#2f6f9a" fill-opacity=".3"/>', t: 'M178 240V474' }) + traits('M178 300L186 316L178 332L170 316ZM178 350L186 366L178 382L170 366Z', '#2f86a6', 3)
    + piece('M178 480C150 474 122 460 100 470C112 482 112 492 106 502C130 494 150 508 178 512C206 508 226 494 250 502C244 492 244 482 256 470C234 460 206 474 178 480Z', OR, { s: 7, t: 'M120 480C140 482 152 492 166 496M236 480C216 482 204 492 190 496' }) + poignee('#33507a', 'var(--magie)') + gemme(178, 494, 14)),
  equerreTranchante: () => manche('#6a4630', 120) + piece('M160 118L176 300L30 296C76 254 124 188 160 118Z', ACIER, { s: 9, w: 4, t: 'M66 284C100 252 130 208 152 166' }) + piece('M146 196L153 272L88 270C110 248 130 224 146 196Z', 'var(--halo,#efdfb4)', { s: 0, w: 3.4 })
    + traits('M172 278L156 279L157 296', ENCRE, 3.4) + traits('M50 296V286M70 297V287M90 298V288M110 298V288M130 299V289', ENCRE, 2.6) + borde('M160 118L176 300', OR, 7) + rivet(162, 146) + rivet(172, 272) + borde('M148 318L172 330M149 334L173 346', '#c9a35c', 5),
  batonMarche: () => piece('M146 214C150 190 168 176 186 184C200 190 200 208 188 212C178 214 176 204 170 210C164 220 166 250 168 300C172 440 180 660 188 850L172 852C162 660 154 460 150 320C148 280 144 240 146 214Z', '#8a5a34', { s: 6, t: 'M158 300C160 380 164 460 166 520M168 580C170 660 174 740 177 820M152 262C158 266 162 270 163 278' })
    + piece('M154 262C130 262 112 250 104 230C126 226 146 236 156 252Z', '#6f9a58', { s: 5, w: 3.2, t: 'M114 236C128 242 142 250 152 258' }) + piece('M166 286C184 280 196 266 200 250C182 250 168 262 164 276Z', '#86b06a', { s: 4, w: 3.2 }) + borde('M150 330L172 340M151 346L173 356', '#c9a35c', 5),
  sceptreCristal: () => `<circle cx="157" cy="176" r="98" fill="url(#halo)"/>` + manche('#4a3f5c', 270) + piece('M157 78L190 130L182 224L157 262L132 224L124 130Z', 'var(--magie)', { s: 7, brut: '<path d="M157 78L190 130L160 146Z" fill="#fff" fill-opacity=".5"/><path d="M157 78L124 130L160 146L157 262L132 224Z" fill="#fff" fill-opacity=".22"/><path d="M190 130L160 146L157 262L182 224Z" fill="#1b1140" fill-opacity=".25"/>', t: 'M124 130L160 146L190 130M160 146L157 262' })
    + piece('M112 206L128 152L138 210L134 240Z', 'var(--magie)', { s: 4, w: 3.2 }) + piece('M202 206L188 156L176 212L180 240Z', 'var(--magie)', { s: 4, w: 3.2 }) + piece('M118 216C124 250 142 262 157 262C172 262 190 250 196 216C206 246 190 290 157 296C124 290 108 246 118 216Z', OR, { s: 6 }) + gemme(157, 278, 8, '#f08cc0') + etoile(96, 116, 11, '#fff') + etoile(222, 150, 8, '#fff') + etoile(206, 86, 6, '#fff'),
  batonNombreOr: () => `<circle cx="146" cy="190" r="104" fill="url(#halo)" style="--magie:#ffc94a"/>` + manche('#5a3a2a', 284)
    + borde('M157 290C96 292 62 246 66 190C70 134 118 104 164 112C206 120 228 158 218 194C210 224 176 238 152 224C132 212 130 184 148 174C162 168 174 178 170 190', OR, 15) + traits('M157 286C102 286 68 244 71 190C76 140 120 110 162 117', '#fff3c4', 3.4, 'opacity=".75"') + gemme(164, 192, 13, '#ff7a4a') + texte(157, 316, 30, 'φ', '#ffe9a0') + etoile(52, 116, 10, '#fff') + etoile(232, 236, 8, '#fff'),
};

// ---------- Avant-bras droit : boucliers, dessinés autour du point (300, 300) ----------
export const rond = (r) => `M${300 - r} 300A${r} ${r} 0 1 1 ${300 + r} 300A${r} ${r} 0 1 1 ${300 - r} 300Z`;
export const polaire = (r, a) => [300 + r * Math.cos((a * Math.PI) / 180), 300 - r * Math.sin((a * Math.PI) / 180)].map((v) => +v.toFixed(1));
export const secteur = (r, a, b) => `M300 300L${polaire(r, a)}A${r} ${r} 0 0 0 ${polaire(r, b)}Z`;
const BOUCLIER = {
  rapporteur: () => piece('M204 326A96 96 0 0 1 396 326V348C396 356 390 360 384 360H216C210 360 204 356 204 348Z', OR, { s: 8 }) + piece('M218 326A82 82 0 0 1 382 326V338H218Z', '#fbeecb', { s: 6, w: 3 })
    + Array.from({ length: 19 }, (_, i) => { const a = i * 10, p = (r) => { const [x, y] = polaire(r, a); return `${x} ${(y + 26).toFixed(1)}`; }; return traits(`M${p(81)}L${p(i % 3 ? 73 : 66)}`, ENCRE, i % 3 ? 1.8 : 3); }).join('')
    + piece('M268 326A32 32 0 0 1 332 326Z', '#5fa8b8', { s: 6, w: 3.4 }) + traits('M300 326L350 268', '#b8402f', 5) + texte(292, 277, 19, '90°') + gemme(300, 332, 10, '#c2453a'),
  fractions: () => piece(rond(86), OR, { s: 8 }) + [0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => `<path d="${secteur(73, a, a + 45)}" fill="${i < 2 ? '#fbeecb' : i % 2 ? '#c2453a' : '#d9693f'}" stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"/>`).join('') + `<path d="${rond(73)}" fill="url(#volume)"/>` + piece(rond(29), OR, { s: 5, w: 3.6 }) + texte(300, 287, 21, '3') + traits('M288 300H312', '#fff3cf', 3.4) + texte(300, 315, 21, '4'),
  acier: () => piece('M222 216C250 222 278 218 300 204C322 218 350 222 378 216C386 290 366 356 300 396C234 356 214 290 222 216Z', ACIER, { s: 10 }) + piece('M238 234C260 238 282 234 300 224C318 234 340 238 362 234C366 292 350 342 300 374C250 342 234 292 238 234Z', '#3f6f9a', { s: 8, w: 3.4, brut: '<path d="M300 224C318 234 340 238 362 234C366 292 350 342 300 374Z" fill="#1b2a55" fill-opacity=".35"/>' })
    + piece('M300 246L313 280L349 282L321 304L331 339L300 319L269 339L279 304L251 282L287 280Z', OR, { s: 5, w: 3.4 }) + [[234, 228], [366, 228], [300, 384]].map(([x, y]) => rivet(x, y)).join(''),
  bois: () => piece(rond(80), '#9a6a3c', { s: 10, t: 'M262 230V370M300 220V380M338 230V370M280 250V282M318 318V352M244 290V316M356 280V308' }) + borde(rond(80), ACIER, 9) + piece(rond(25), ACIER, { s: 6, w: 3.6 }) + [0, 60, 120, 180, 240, 300].map((a) => rivet(...polaire(80, a), 4)).join(''),
  soleil: () => piece(Array.from({ length: 32 }, (_, i) => (i ? 'L' : 'M') + polaire(i % 2 ? 78 : i % 4 ? 96 : 108, i * 11.25).join(' ')).join('') + 'Z', OR, { s: 7 }) + piece(rond(66), '#f2a63a', { s: 9, w: 3.6 }) + piece(rond(46), '#ffd978', { s: 6, w: 3 }) + traits('M280 294C284 288 290 288 294 294M306 294C310 288 316 288 320 294M284 310C292 322 308 322 316 310', ENCRE, 4) + gemme(300, 268, 9, '#e2562f'),
};
const POSE_BOUCLIER = { fille: 'translate(173 214) scale(.84)', garcon: 'translate(133 256) scale(.98)', neutre: 'translate(140 254) scale(.92)' };

// ---------- Épaules ----------
const POSE_EPAULE = { fille: 'translate(57 77) scale(.8)', garcon: 'translate(-56 -34) scale(1.12)', neutre: '' };
export const coque = (m, t = {}) => piece('M172 414C166 380 186 346 222 338C246 334 262 344 268 362C262 392 238 418 206 428C192 430 178 426 172 414Z', m, { s: 11, ...t }) ;
export const lameEpaule = (m) => piece('M176 416C190 432 220 426 246 402C250 418 236 440 210 448C190 452 176 440 176 416Z', m, { s: 7, w: 3.6 });
const EPAULE = {
  relatifs: () => { const e = (c, signe) => lameEpaule(OR) + coque(c) + borde('M176 412C188 420 200 420 210 418C236 410 256 388 264 364', OR, 6) + `<circle cx="216" cy="380" r="21" fill="#fbeecb" stroke="${ENCRE}" stroke-width="3.4"/>` + traits(signe, c, 7); return [e('#3f6f9a', 'M205 380H227M216 369V391'), e('#b8402f', 'M205 380H227')]; },
  ailees: (s) => { const e = piece('M180 352C150 340 132 312 130 274C150 294 162 300 174 300C164 286 162 272 166 254C184 286 214 304 232 340Z', '#fdf3df', { s: 7, w: 3.6, t: 'M190 344C168 330 150 308 142 290M204 336C190 322 178 304 172 284' }) + lameEpaule(ACIER) + coque(OR, { t: 'M184 408C186 382 204 360 232 352' }) + gemme(218, 382, 14, s === 'fille' ? '#f08cc0' : '#5fd3e0'); return [e, e]; },
};

// ---------- Taille ----------
const POSE_TAILLE = { fille: 'translate(42 58) scale(.86)', garcon: 'translate(-30 0) scale(1.1 1)', neutre: '' };
const TAILLE = {
  premiers: (s) => piece('M234 482C276 502 326 502 370 480L376 508C330 532 272 532 228 510Z', '#4a332c', { s: 7 }) + [[250, 504, 2], [283, 512, 3], [317, 512, 5], [350, 504, 7]].map(([x, y, n]) => piece(`M${x} ${y - 20}L${x + 17} ${y - 10}V${y + 10}L${x} ${y + 20}L${x - 17} ${y + 10}V${y - 10}Z`, OR, { s: 4, w: 3.2 }) + texte(x, y + 1, 22, n)).join('')
    + (s === 'fille' ? '' : piece('M286 532L314 532L310 590L300 604L290 590Z', '#5b4a8a', { s: 5, w: 3.4 }) + texte(300, 560, 20, '11')) + (s === 'fille' ? piece('M284 532L300 540L316 532L326 580L300 566L274 580Z', '#8a4f9a', { s: 5, w: 3.4 }) + gemme(300, 540, 6, '#f2b84a') : ''),
  champion: (s) => piece('M264 500L336 500L344 640L300 668L256 640Z', s === 'fille' ? '#8e2440' : '#7a2f2a', { s: 10, brut: traits('M268 632L300 652L332 632', OR, 6), t: 'M282 530V620M318 530V620' }) + piece('M232 474C276 496 326 496 370 472L378 512C332 538 270 538 224 514Z', '#2f2b38', { s: 8, brut: traits('M232 484C276 506 326 506 370 482M226 506C272 530 330 530 376 504', OR, 4.5) })
    + piece('M300 462L340 482V520L300 544L260 520V482Z', OR, { s: 7 }) + piece('M300 476L311 494L331 498L317 512L319 530L300 522L281 530L283 512L269 498L289 494Z', '#fbeecb', { s: 3, w: 2.8 }) + gemme(300, 506, 8, '#c2453a') + rivet(244, 500) + rivet(356, 498),
};

// ---------- Capes : la cape de chaque coupe, avec ses couleurs, un motif dans le tissu et son col ----------
const DOS = { neutre: 'M236 356C196 420 170 520 150 640L172 628L168 676L196 652L204 706L232 668L262 716L292 676L330 742L356 700L392 778L412 726L456 790L462 728L498 744C486 610 446 440 372 356Z', fille: 'M250 356C212 410 180 506 160 616C172 626 188 622 200 606C208 632 232 638 246 614C262 652 298 656 316 622C332 668 370 674 388 638C402 676 438 680 454 644C466 660 486 658 498 642C486 540 440 430 360 356Z' };
let decoupe = 0;
export const dansCape = (coupe, motif) => { const id = 'mc' + decoupe++, g = `<clipPath id="${id}"><path d="${DOS[coupe === 'fille' ? 'fille' : 'neutre']}"/></clipPath><g clip-path="url(#${id})">${motif}</g>`; return coupe === 'garcon' ? placer('translate(-30 0) scale(1.1 1)', g) : g; };
export const dosDe = (coupe) => (CORPS[coupe] ?? HEROS).capeDos(), colDe = (coupe) => (CORPS[coupe] ?? HEROS).echarpe();
export const contour = (coupe) => traits(DOS[coupe === 'fille' ? 'fille' : 'neutre'], ENCRE, 4);
export const cape = (couleurs, motif, plus = () => '') => (s) => ({ dos: teinter(couleurs, dosDe(s) + dansCape(s, motif(s) + contour(s))), col: teinter(couleurs, colDe(s) + plus(s)) });
const grille = (pas, c, w) => traits(Array.from({ length: Math.ceil(420 / pas) }, (_, i) => `M${120 + i * pas} 340V800`).join('') + Array.from({ length: Math.ceil(460 / pas) }, (_, i) => `M120 ${340 + i * pas}H520`).join(''), c, w);
export const poil = (s) => placer(s === 'fille' ? 'translate(42 6) scale(.86)' : 'translate(-6 2) scale(1.02)', piece('M226 344C214 356 222 372 234 372C236 390 256 396 266 386C276 402 298 402 306 390C318 402 338 398 344 384C358 390 374 380 372 366C386 362 388 344 376 336C366 346 340 352 300 352C262 352 240 350 226 344Z', '#fdf3df', { s: 7, w: 3.6, t: 'M248 368C250 374 254 378 260 380M286 376C288 382 292 386 298 388M326 374C328 380 332 382 338 382' }));
const CAPE = {
  virgule: cape({ cape: '#2f6f86', or2: '#f2b84a', magie: '#f2b84a' }, (s) => { const b = s === 'fille' ? 560 : 610; return [[436, b], [190, b - 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="19" fill="#ffd978"/><path d="M${x + 18} ${y - 4}C${x + 22} ${y + 24} ${x + 4} ${y + 44} ${x - 16} ${y + 50}C${x - 4} ${y + 36} ${x} ${y + 26} ${x - 2} ${y + 14}Z" fill="#ffd978"/>`).join('') + [[380, 500, 0], [452, 520, 1], [414, 470, 5], [212, 470, 2], [176, 590, 7], [470, 680, 3], [390, 660, 9], [300, 520, 4], [270, 600, 6], [330, 600, 8]].map(([x, y, t]) => texte(x, y, 26, t, '#cfeaf2', (x % 5) * 5 - 10)).join(''); }),
  quadrillee: cape({ cape: '#f3ead6', or2: '#b8402f', magie: '#c2453a' }, (s) => grille(17, '#8fb3cc', 1.8) + grille(85, '#5f8fb4', 3) + (s === 'fille' ? '<path d="M409 510H477V578H409ZM154 510H205V544H154Z" fill="#c2453a" fill-opacity=".5"/>' : '<path d="M409 578H477V663H409ZM154 527H205V595H154Z" fill="#c2453a" fill-opacity=".5"/>') + `<path d="M290 442H358V527H290Z" fill="#5f8a68" fill-opacity=".5"/>`),
  etoilee: cape({ cape: '#26305e', or2: '#ffe9a0', magie: '#8fd0ff' }, () => [[186, 520, 13], [214, 600, 8], [180, 580, 6], [436, 540, 15], [462, 610, 9], [404, 600, 8], [440, 680, 12], [380, 680, 9], [470, 700, 6], [414, 480, 7], [300, 470, 14], [260, 560, 10], [340, 560, 11], [300, 640, 9], [230, 450, 7], [360, 440, 8]].map(([x, y, r]) => etoile(x, y, r)).join('') + '<path d="M322 392A40 40 0 1 0 344 462A32 32 0 1 1 322 392Z" fill="#ffe9a0"/>', poil),
  feuilles: cape({ cape: '#4f7a48', or2: '#c98a3a', magie: '#c2453a' }, () => Array.from({ length: 70 }, (_, i) => { const r = Math.floor(i / 10), x = 130 + (i % 10) * 42 + (r % 2) * 21, y = 400 + r * 58; return `<path d="M${x} ${y}C${x + 22} ${y + 12} ${x + 22} ${y + 44} ${x} ${y + 64}C${x - 22} ${y + 44} ${x - 22} ${y + 12} ${x} ${y}Z" fill="${['#5f8a4a', '#7fa356', '#4f7a48', '#a8a04a'][(i * 7 + r) % 4]}" stroke="${ENCRE}" stroke-width="2.4"/><path d="M${x} ${y + 8}V${y + 52}" stroke="${ENCRE}" stroke-opacity=".5" stroke-width="2"/>`; }).join('')),
  infini: cape({ cape: '#5a2a78', or2: '#ffd36b', magie: '#ffd36b' }, (s) => { const b = s === 'fille' ? 560 : 640; const inf = (x, y, k) => { const d = `M${x} ${y}C${x + 14 * k} ${y - 20 * k} ${x + 36 * k} ${y - 16 * k} ${x + 36 * k} ${y}C${x + 36 * k} ${y + 16 * k} ${x + 14 * k} ${y + 20 * k} ${x} ${y}C${x - 14 * k} ${y - 20 * k} ${x - 36 * k} ${y - 16 * k} ${x - 36 * k} ${y}C${x - 36 * k} ${y + 16 * k} ${x - 14 * k} ${y + 20 * k} ${x} ${y}Z`; return borde(d, '#ffd36b', 7 * k); }; return inf(300, 480, 1.9) + inf(438, b, 1) + inf(188, 540, 0.75) + [[400, 500, 9], [466, b + 60, 8], [210, 610, 8], [260, 600, 9], [350, 590, 9]].map(([x, y, r]) => etoile(x, y, r)).join(''); }, poil),
  echarpeRayee: (s) => ({ dos: '', col: teinter({ cape: '#b8402f', magie: '#f2b84a' }, piece(s === 'fille' ? 'M320 372C338 420 344 470 338 520L306 520C312 470 306 420 292 380Z' : 'M322 392C344 440 350 500 344 560L306 560C312 500 306 440 290 396Z', '#b8402f', { s: 7, brut: [0, 1, 2, 3, 4].map((i) => traits(`M280 ${412 + i * 32}L360 ${406 + i * 32}`, '#fbeecb', 11)).join('') }) + traits(s === 'fille' ? 'M310 520V534M319 520V536M328 520V536M336 520V533' : 'M311 560V576M321 560V578M331 560V578M341 560V575', ENCRE, 4) + colDe(s))
    + traits(s === 'fille' ? 'M262 346L258 372M284 354L282 380M324 352L328 376M344 342L350 364' : 'M250 344L246 390M280 352L276 402M336 350L342 398M362 336L372 384', '#fbeecb', 9, 'opacity=".9"') }),
};

/** Dessins par objet (noms et façons de les gagner : ../objets.js). « couvre » : hauteur sous laquelle les cheveux restent visibles. */
export const DESSINS = {
  'couronne-chiffres': { dessin: TETE.couronneChiffres },
  'compas-lance': { dessin: MAIN.compasLance },
  'epee-partage': { dessin: MAIN.epeePartage },
  'cape-virgule': { dessin: CAPE.virgule },
  'bouclier-rapporteur': { dessin: BOUCLIER.rapporteur },
  'epaulieres-relatifs': { dessin: EPAULE.relatifs },
  'chapeau-puissances': { couvre: 140, dessin: TETE.chapeauPuissances },
  'cape-quadrillee': { dessin: CAPE.quadrillee },
  'ceinture-premiers': { dessin: TAILLE.premiers },
  'bouclier-fractions': { dessin: BOUCLIER.fractions },
  'chapeau-aventurier': { couvre: 130, dessin: TETE.chapeauAventurier },
  'bouclier-acier': { dessin: BOUCLIER.acier },
  'cape-etoilee': { dessin: CAPE.etoilee },
  'epee-heros': { dessin: MAIN.epeeHeros },
  'ceinturon-champion': { dessin: TAILLE.champion },
  'epaulieres-ailees': { dessin: EPAULE.ailees },
  'casque-aile': { couvre: 140, dessin: TETE.casqueAile },
  'beret': { couvre: 138, dessin: TETE.beret },
  'baton-marche': { dessin: MAIN.batonMarche },
  'bouclier-bois': { dessin: BOUCLIER.bois },
  'echarpe-rayee': { dessin: CAPE.echarpeRayee },
  'lunettes-explorateur': { dessin: TETE.lunettesExplorateur },
  'equerre-tranchante': { dessin: MAIN.equerreTranchante },
  'cape-feuilles': { dessin: CAPE.feuilles },
  'casque-chevalier': { couvre: 150, dessin: TETE.casqueChevalier },
  'sceptre-cristal': { dessin: MAIN.sceptreCristal },
  'bouclier-soleil': { dessin: BOUCLIER.soleil },
  'couronne-flammes': { dessin: TETE.couronneFlammes },
  'cape-infini': { dessin: CAPE.infini },
  'baton-nombre-or': { dessin: MAIN.batonNombreOr },
};
/** Couches du personnage remplacées ou complétées par une pièce. */
export function couchesDe(x, place, coupe) {
  if (place === 'tete') return { chapeau: coupe === 'neutre' ? placer('translate(66 14) scale(.78)', x) : x };
  if (place === 'baton' || place === 'marque' || place === 'accessoire') return { [place]: x };
  if (place === 'bouclier') return { bouclier: placer(POSE_BOUCLIER[coupe], x) };
  if (place === 'epaule') return { epaule: placer(POSE_EPAULE[coupe], x[0]) + miroir(placer(POSE_EPAULE[coupe], x[1])) };
  if (place === 'ceintures') return { ceintures: placer(POSE_TAILLE[coupe], x), baudrier: '' };
  return { capeDos: x.dos, echarpe: x.col };
}
