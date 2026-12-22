// Équipements des coffres et pièces exclusives des exploits.
import { ENCRE, gemme, piece, rivet } from './base.js';
import { ACIER, OR, borde, cape, coque, etoile, lame, lameEpaule, manche, miroir, noeud, placer, poignee, poil, polaire, rond, secteur, texte, traits } from './equipements.js';

const suite = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const cercle = (x, y, r, c, w = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ENCRE}" stroke-width="${w}"/>`;
const pointe = (n, grand, petit, dep = 90) => Array.from({ length: n * 2 }, (_, i) => (i ? 'L' : 'M') + polaire(i % 2 ? petit : grand, dep + (i * 180) / n).join(' ')).join('') + 'Z';
const polygone = (n, r, dep = 90) => Array.from({ length: n }, (_, i) => (i ? 'L' : 'M') + polaire(r, dep + (i * 360) / n).join(' ')).join('') + 'Z';
const clip = (() => { let n = 0; return (d, x) => { const id = 'mk' + n++; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${x}</g>`; }; })();
const feuille = (x, y, r, k = 1, c = '#6f9a58') => placer(`translate(${x} ${y}) rotate(${r}) scale(${k})`, `<path d="M0 0C14 -10 16 -32 0 -48C-16 -32 -14 -10 0 0Z" fill="${c}" stroke="${ENCRE}" stroke-width="${3 / k}" stroke-linejoin="round"/><path d="M0 -4V-36" stroke="${ENCRE}" stroke-opacity=".5" stroke-width="${2 / k}"/>`);
const fleur = (x, y, r, c, coeur = '#f2b84a') => suite(5, (i) => { const a = (i * 72 - 90) * Math.PI / 180; return cercle((x + r * 0.62 * Math.cos(a)).toFixed(1), (y + r * 0.62 * Math.sin(a)).toFixed(1), (r * 0.5).toFixed(1), c, 2.6); }) + cercle(x, y, (r * 0.38).toFixed(1), coeur, 2.4);
const flamme = (x, y, k) => placer(`translate(${x} ${y}) scale(${k})`, `<path d="M0 0C-34 -8 -40 -44 -20 -66C-20 -54 -10 -50 -6 -58C-10 -80 2 -98 18 -108C12 -88 34 -74 34 -42C36 -16 22 -2 0 0Z" fill="#e2562f" stroke="${ENCRE}" stroke-width="${3.6 / k}" stroke-linejoin="round"/><path d="M2 -6C-18 -12 -20 -34 -8 -48C-4 -36 4 -40 8 -58C22 -44 24 -12 2 -6Z" fill="#ffc34a"/>`);

const DOME = 'M212 150C210 92 248 54 300 54C352 54 390 92 388 150C334 168 266 168 212 150Z';
const cornes = (c) => { const x = piece('M226 124C178 122 150 86 154 30C172 66 200 82 238 84Z', c, { s: 7, w: 3.8, t: 'M206 118C208 106 212 96 218 86M184 106C188 96 192 88 198 80' }); return x + miroir(x); };
const TETE = {
  bonnet: (s) => { const [a, b] = s === 'fille' ? ['#c2566e', '#fbeecb'] : ['#3f6f9a', '#e1a93f']; return piece(DOME, a, { s: 12, brut: traits('M218 116C270 130 330 130 382 116', b, 12) + traits('M236 86C280 98 320 98 364 86', b, 8) }) + piece('M204 134C266 152 334 152 396 134L398 166C334 184 266 184 202 166Z', b, { s: 6, t: suite(11, (i) => `M${222 + i * 15.6} ${143 + Math.sin(i / 10 * Math.PI) * 5}V${168 + Math.sin(i / 10 * Math.PI) * 5}`) }) + piece('M300 18C310 10 322 16 320 26C332 28 334 42 324 46C326 58 312 64 304 56C296 66 280 60 282 48C270 46 268 32 280 28C278 16 292 10 300 18Z', b, { s: 5 }); },
  tricorne: (s) => piece('M230 112C232 58 368 58 370 112L360 146H240Z', '#2f2b38', { s: 9 }) + piece('M156 150C176 100 246 84 300 88C354 84 424 100 444 150C404 126 352 148 300 168C248 148 196 126 156 150Z', '#3b3546', { s: 10, brut: traits('M156 150C196 126 248 148 300 168C352 148 404 126 444 150', '#e9b64f', 13), t: 'M196 122C216 112 240 108 260 108' }) + texte(300, 122, 40, '×', '#fbeecb') + (s === 'fille' ? noeud(384, 134, '#b8405a') : ''),
  hautDeForme: (s) => piece('M246 142L234 34C270 22 330 22 366 34L354 142C320 154 280 154 246 142Z', '#3a2f4a', { s: 11, o: 'M332 24L324 150L356 142L368 34Z' }) + piece('M242 108C280 120 320 120 358 108L355 138C320 150 280 150 245 138Z', s === 'fille' ? '#d9689a' : '#b8402f', { s: 5, w: 3.4 }) + piece('M184 136C214 120 240 132 246 138C280 152 320 152 354 138C360 132 386 120 416 136C400 168 342 176 300 176C258 176 200 168 184 136Z', '#473a5a', { s: 7 }) + (s === 'fille' ? noeud(300, 128, '#d9689a') : piece('M330 128L352 76L366 116Z', '#fbeecb', { s: 3, w: 3 }) + texte(350, 106, 17, 'A', '#c2453a')),
  casqueCornes: (s) => cornes('#efe0bd') + piece(DOME, '#7b4a2e', { s: 12, t: 'M256 66C248 90 246 116 248 142M344 66C352 90 354 116 352 142' }) + borde('M212 150C266 170 334 170 388 150', ACIER, 13) + borde('M300 56V156', ACIER, 11) + [234, 268, 332, 366].map((x) => rivet(x, 158 - Math.abs(x - 300) * 0.05)).join('') + (s === 'fille' ? gemme(300, 130, 11, '#f08cc0') : gemme(300, 130, 9, '#c2453a')),
  laurier: () => { const d = suite(7, (i) => { const a = (178 - i * 13) * Math.PI / 180; return feuille((300 + 96 * Math.cos(a)).toFixed(1), (168 - 92 * Math.sin(a)).toFixed(1), 22 + i * 9, 1.05, i % 2 ? '#e9c45a' : '#c99a34'); }); return d + miroir(d) + gemme(300, 80, 10, '#c2453a'); },
  fleurs: () => traits('M212 152C240 126 270 116 300 116C330 116 360 126 388 152', '#5f8a4a', 9) + feuille(236, 132, -50, 0.7) + feuille(364, 132, 50, 0.7) + feuille(282, 116, -20, 0.6) + feuille(322, 116, 25, 0.6) + fleur(216, 152, 19, '#f0b7c4') + fleur(256, 126, 22, '#fdf3df') + fleur(300, 114, 26, '#d9689a') + fleur(344, 126, 22, '#fdf3df') + fleur(384, 152, 19, '#c9a8e8'),
  paille: (s) => piece('M232 140C230 92 252 60 300 60C348 60 370 92 368 140C326 156 274 156 232 140Z', '#e9c869', { s: 10, t: 'M240 96C280 106 320 106 360 96M234 116C276 128 324 128 366 116M262 72C286 80 314 80 338 72' }) + piece('M230 118C276 134 324 134 370 118L369 142C326 158 274 158 231 142Z', s === 'fille' ? '#5fa8b8' : '#a8453c', { s: 4, w: 3.2 }) + piece('M138 146C170 126 214 134 232 140C276 158 324 158 368 140C386 134 430 126 462 146C436 176 364 186 300 186C236 186 164 176 138 146Z', '#f0d684', { s: 8, t: 'M168 150C250 176 350 176 432 150M196 142C260 166 340 166 404 142' }) + (s === 'fille' ? fleur(366, 122, 20, '#fdf3df') : ''),
  diademe: () => piece('M206 146C240 130 270 122 284 98C292 84 296 74 300 62C304 74 308 84 316 98C330 122 360 130 394 146L390 158C350 142 322 138 300 138C278 138 250 142 210 158Z', OR, { s: 5 }) + gemme(300, 112, 13, '#5fd3e0') + gemme(262, 135, 7, '#c58cf0') + gemme(338, 135, 7, '#c58cf0') + gemme(230, 146, 5, '#f08cc0') + gemme(370, 146, 5, '#f08cc0'),
  casqueAudio: (s) => { const c = s === 'fille' ? '#d9689a' : '#3fa3a0', o = piece('M184 178C196 172 214 176 218 186V236C214 246 196 250 184 244C174 232 174 190 184 178Z', c, { s: 6 }) + borde('M198 196V226', '#fbeecb', 6); return borde('M202 186C194 66 406 66 398 186', '#3b3a45', 15) + traits('M212 150C222 96 262 82 300 82', '#8a8896', 4) + o + miroir(o); },
  turban: (s) => { const c = s === 'fille' ? '#8a4f9a' : '#c9793a'; return piece('M208 152C186 104 236 44 300 44C364 44 414 104 392 152C340 176 260 176 208 152Z', c, { s: 12, t: 'M214 138C250 96 310 70 364 72M226 154C270 116 330 96 384 104M290 164C324 140 360 130 392 134M232 82C250 70 270 62 292 58' }) + gemme(300, 110, 16, '#5fd3e0') + piece('M300 92C286 66 292 34 308 14C320 38 320 68 306 92Z', '#fdf3df', { s: 5, w: 3.2, t: 'M303 88C300 66 302 46 308 30' }); },
  champignon: () => piece('M176 150C168 82 226 36 300 36C374 36 432 82 424 150C384 172 216 172 176 150Z', '#c2453a', { s: 13, brut: `<g fill="#fdf3df"><ellipse cx="238" cy="96" rx="22" ry="18"/><ellipse cx="308" cy="66" rx="20" ry="14"/><ellipse cx="374" cy="104" rx="21" ry="19"/><ellipse cx="300" cy="126" rx="17" ry="14"/><ellipse cx="200" cy="138" rx="13" ry="11"/></g>` }) + piece('M190 154C250 172 350 172 410 154C396 180 204 180 190 154Z', '#f3e2c0', { s: 4, w: 3.2, t: 'M236 164V172M270 167V176M330 167V176M364 164V172' }),
  bandana: (s) => { const c = s === 'fille' ? '#3fa3a0' : '#a8453c'; return piece('M386 140C410 134 430 142 446 160C432 160 424 166 420 178C406 166 394 160 382 158Z', c, { s: 5, w: 3.4 }) + piece('M210 158C204 96 246 60 300 60C354 60 396 96 390 158C334 138 266 138 210 158Z', c, { s: 11, brut: `<g fill="#fdf3df">${[[250, 100], [290, 82], [332, 92], [364, 116], [272, 122], [314, 120], [232, 134], [352, 138]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/>`).join('')}</g>` }) + piece('M208 146C266 126 334 126 392 146L392 164C334 144 266 144 208 164Z', c, { s: 4, w: 3.2 }); },
  detective: (s) => piece('M214 146C208 88 250 50 300 50C350 50 392 88 386 146C334 162 266 162 214 146Z', '#a8875a', { s: 12, brut: traits('M240 60V160M270 50V166M330 50V166M360 60V160', '#7a5a38', 5, 'opacity=".55"') + traits('M210 88H390M206 118H394', '#7a5a38', 5, 'opacity=".55"') }) + piece('M208 134C250 152 350 152 392 134C426 144 436 164 424 178C380 160 220 160 176 178C164 164 174 144 208 134Z', '#8a6a42', { s: 7, t: 'M196 160C250 148 350 148 404 160' }) + piece('M288 48C278 34 254 36 252 52C262 62 280 62 290 56ZM312 48C322 34 346 36 348 52C338 62 320 62 310 56Z', s === 'fille' ? '#c2566e' : '#7a5a38', { s: 4, w: 3.2 }) + cercle(300, 50, 8, OR),
  toque: (s) => piece('M222 108C224 146 228 152 232 156C272 172 328 172 368 156C372 152 376 146 378 108Z', '#2f3550', { s: 8 }) + piece('M300 44L440 92L300 140L160 92Z', '#3b4468', { s: 9, t: 'M190 94L300 132L410 94' }) + cercle(300, 90, 8, OR) + borde('M300 90C350 96 396 104 408 116V152', '#e9b64f', 5) + piece('M400 148H416L422 186H394Z', '#e9b64f', { s: 3, w: 3, t: 'M404 158V182M412 158V182' }) + (s === 'fille' ? gemme(300, 154, 8, '#f08cc0') : ''),
};

const MAIN = {
  crayon: () => piece('M140 214L174 212L194 846L168 850Z', '#e9b64f', { s: 6, t: 'M150 220L176 846M164 220L186 846' }) + piece('M138 216L157 142L176 214C168 222 164 208 157 218C150 208 146 224 138 216Z', '#f3dcb4', { s: 5, w: 3.8 }) + piece('M149 172L157 142L165 171Z', '#3b3a45', { s: 2, w: 3 }) + piece('M164 796L194 794L195 816L166 818Z', ACIER, { s: 3, w: 3 }) + piece('M166 818L195 816L196 846C188 856 174 856 168 848Z', '#d9789a', { s: 4, w: 3.4 }),
  regle: () => lame(piece('M156 214H200V494H156Z', '#d9ab62', { s: 7, t: suite(17, (i) => `M156 ${230 + i * 15}H${i % 5 ? 168 : 178}`) }) + [0, 5, 10, 15].map((n) => texte(188, 230 + n * 15, 15, n, '#fff3cf')).join('') + piece('M138 490H218V508H138Z', ACIER, { s: 4, w: 3.6 }) + poignee('#5b4a8a', '#f2b84a')),
  hache: () => { const l = piece('M152 140C120 112 82 112 58 136C74 176 74 222 58 264C84 286 122 280 152 252Z', ACIER, { s: 8, t: 'M80 136C92 178 92 222 80 262' }); return manche('#6a4630', 96) + l + placer('translate(314 0) scale(-1 1)', l) + piece('M142 134H172V258H142Z', OR, { s: 4, w: 3.6 }) + gemme(157, 196, 12, '#c2453a') + borde('M148 318L172 330M149 334L173 346', '#c9a35c', 5); },
  marteauPierre: () => manche('#6a4630', 200) + piece('M84 142L104 130H212L230 144L234 218L214 232H102L82 216Z', '#9a968c', { s: 11, t: 'M104 150L126 164L120 186M196 210L208 190L200 176M150 140L160 152' }) + piece('M138 128H176V234H138Z', 'var(--cuir)', { s: 4, w: 3.4, t: 'M138 150L176 170M138 180L176 200M138 210L176 228' }),
  trident: () => manche('#2f6f86', 262) + borde('M106 128V176C106 226 208 226 208 176V128M157 110V268', OR, 13) + ['M106 84L122 134H90Z', 'M157 60L176 118H138Z', 'M208 84L224 134H192Z'].map((d) => piece(d, OR, { s: 4, w: 3.6 })).join('') + gemme(157, 220, 13, '#5fd3e0'),
  torche: () => `<circle cx="157" cy="150" r="96" fill="url(#halo)" style="--magie:#ff9a3a"/>` + manche('#5a3a2a', 240) + flamme(157, 222, 1.35) + piece('M126 208H190L180 262H138Z', ACIER, { s: 5, t: 'M130 226H186' }) + rivet(146, 244) + rivet(170, 244),
  lanterne: () => `<circle cx="84" cy="230" r="80" fill="url(#halo)" style="--magie:#ffd36b"/>` + manche('#5a4238', 160) + borde('M157 170C152 122 96 116 84 150V176', '#6b6f78', 7) + piece('M58 192C62 172 106 172 110 192Z', '#4a4d58', { s: 3, w: 3.4 }) + piece('M60 192H108L112 260H56Z', '#ffe08a', { s: 6, brut: '<path d="M84 246C70 238 74 220 84 206C94 220 98 238 84 246Z" fill="#ff8a3a"/>', t: 'M74 192L70 260M94 192L98 260' }) + piece('M52 258H116L108 274H60Z', '#4a4d58', { s: 3, w: 3.4 }),
  baguette: () => `<circle cx="172" cy="314" r="70" fill="url(#halo)"/>` + lame(piece('M170 340H186L184 572H172Z', '#5b4a8a', { s: 4, w: 3.4 }) + placer('translate(-122 14)', piece(pointe(5, 54, 24), '#ffd86b', { s: 6 })) + gemme(178, 314, 9, '#f08cc0') + piece('M166 356H190V370H166Z', OR, { s: 3, w: 3 })) + etoile(110, 262, 9, '#fff') + etoile(232, 280, 7, '#fff'),
  fleuret: () => lame(piece('M173 496L176 196L180 196L183 496Z', ACIER, { s: 2, w: 3.4 }) + piece('M132 494C136 462 220 462 224 494C214 516 142 516 132 494Z', ACIER, { s: 6, t: 'M146 492C160 480 196 480 210 492' }) + borde('M214 500C232 526 220 566 188 574', OR, 6) + poignee('#7a2f2a', '#e9b64f')),
  pinceau: () => piece('M148 268L168 268L190 846L174 850Z', '#a8453c', { s: 5, w: 3.6 }) + piece('M138 214H178L170 276H146Z', ACIER, { s: 5, t: 'M142 236H175M144 254H172' }) + piece('M136 216C118 178 138 128 170 92C172 130 200 160 180 216Z', '#e8d5b0', { s: 7, brut: '<path d="M110 150L206 166V80H110Z" fill="#5fa8d8"/>', t: 'M150 206C146 180 152 150 164 124M166 208C172 186 172 168 168 150' }) + cercle(104, 116, 8, '#5fa8d8') + cercle(210, 122, 6, '#5fa8d8'),
  lance: () => manche('#7a4a2c', 230) + piece('M157 66L186 156L170 232H144L128 156Z', ACIER, { s: 7, brut: '<path d="M157 66L186 156L170 232H157Z" fill="#33405a" fill-opacity=".25"/>', t: 'M157 100V226' }) + piece('M136 228H178V248H136Z', OR, { s: 3, w: 3.4 }) + piece('M144 248C130 270 126 292 132 312C142 300 150 296 158 314C164 296 176 294 184 306C186 284 180 264 172 248Z', '#b8402f', { s: 5, w: 3.4 }),
  sucette: () => piece('M151 270L163 270L186 846L174 850Z', '#fdf3df', { s: 3, w: 3.6 }) + placer('translate(-143 -110)', piece(rond(82), '#f0a0bc', { s: 9 }) + clip(rond(80), traits('M300 300C312 288 330 298 328 316C324 342 286 344 272 322C254 292 276 254 312 252C356 252 382 298 366 340C350 384 294 398 254 376', '#fdf3df', 15)) + `<path d="${rond(82)}" fill="none" stroke="${ENCRE}" stroke-width="4"/>`) + noeud(159, 282, '#5fa8b8'),
  serpent: () => manche('#3f5a48', 230) + borde('M176 620C120 590 220 540 168 500C118 462 214 420 164 378C118 340 206 300 176 262C150 226 116 214 122 176C130 138 178 136 186 164', '#5f9a58', 15) + piece('M172 150C186 132 214 138 220 160C222 180 198 192 180 182C168 176 164 162 172 150Z', '#6fae66', { s: 5 }) + cercle(198, 156, 5, '#ffd36b', 2.4) + traits('M220 166L240 172M240 172L250 164M240 172L250 180', '#c2453a', 3.4),
  marteauOr: () => `<circle cx="157" cy="180" r="112" fill="url(#halo)" style="--magie:#ffd36b"/>` + manche('#4a2620', 210) + piece('M70 122H122L134 134H180L192 122H244V240H192L180 228H134L122 240H70Z', OR, { s: 10, t: 'M86 136V226M228 136V226' }) + piece('M136 126L157 98L178 126V238H136Z', '#7a2f2a', { s: 5, w: 3.6 }) + texte(157, 184, 32, '500') + rivet(98, 180, 6) + rivet(216, 180, 6),
  loupe: () => manche('#5a3a2a', 280) + cercle(157, 176, 80, 'rgba(160,215,225,.45)', 4) + traits('M112 160C118 132 140 116 164 114M118 190L122 198', '#fff', 8, 'opacity=".8"') + borde('M77 176A80 80 0 1 1 237 176A80 80 0 1 1 77 176Z', OR, 12) + texte(157, 180, 62, '?', '#ffe9a0') + piece('M140 256H176L172 296H146Z', OR, { s: 4, w: 3.6 }),
};

const BOUCLIER = {
  echiquier: () => clip(rond(82), suite(64, (i) => `<rect x="${212 + (i % 8) * 22}" y="${212 + Math.floor(i / 8) * 22}" width="22" height="22" fill="${(i + Math.floor(i / 8)) % 2 ? '#3b3546' : '#f3e7cd'}"/>`) + `<path d="${rond(82)}" fill="url(#volume)"/>`) + borde(rond(82), OR, 9) + piece(rond(20), OR, { s: 4, w: 3.4 }),
  etoile: () => piece(pointe(5, 106, 52), OR, { s: 8 }) + piece(pointe(5, 78, 37), '#c2453a', { s: 7, w: 3.4 }) + gemme(300, 300, 18, '#ffe9a0'),
  tortue: () => piece('M300 212C358 212 390 254 390 302C390 356 350 394 300 394C250 394 210 356 210 302C210 254 242 212 300 212Z', '#8fae5a', { s: 9 }) + piece('M300 226C348 226 376 260 376 302C376 348 342 380 300 380C258 380 224 348 224 302C224 260 252 226 300 226Z', '#5a7a42', { s: 8, w: 3 }) + piece(polygone(6, 38, 0), '#a8bf6a', { s: 5, w: 3.4 }) + suite(6, (i) => traits(`M${polaire(38, i * 60).join(' ')}L${polaire(74, i * 60).join(' ')}`, ENCRE, 3.6)),
  glace: () => piece(pointe(6, 104, 66, 90), '#a8dcec', { s: 9, brut: suite(6, (i) => `<path d="${secteur(120, i * 60, i * 60 + 30)}" fill="#fff" fill-opacity=".28"/>`) }) + suite(6, (i) => { const p = (r, a) => polaire(r, i * 60 + 30 + a).join(' '); return traits(`M300 300L${p(66, 0)}M${p(42, 0)}L${p(56, 22)}M${p(42, 0)}L${p(56, -22)}`, '#fff', 5); }) + gemme(300, 300, 14, '#5fd3e0'),
  grimoire: () => piece('M226 218H366C376 218 382 226 382 236V368C382 378 376 384 366 384H226C214 384 208 376 208 366V236C208 226 214 218 226 218Z', '#6a2f4a', { s: 9 }) + piece('M218 372H380V384C360 390 240 390 222 386Z', '#fbeecb', { s: 3, w: 3 }) + traits('M232 218V372', ENCRE, 3.4) + borde('M250 236H364V354H250Z', '#e9b64f', 4) + cercle(307, 295, 36, '#3a2438') + texte(307, 297, 46, 'Σ', '#ffe08a') + gemme(258, 244, 6) + gemme(356, 244, 6) + gemme(258, 346, 6) + gemme(356, 346, 6),
  pendule: () => piece(rond(86), '#7a4a2c', { s: 8 }) + piece(rond(68), '#fbeecb', { s: 7, w: 3.4 }) + suite(12, (i) => traits(`M${polaire(62, i * 30).join(' ')}L${polaire(i % 3 ? 55 : 48, i * 30).join(' ')}`, ENCRE, i % 3 ? 3 : 5)) + traits('M300 300V256', ENCRE, 7) + traits('M300 300L334 318', ENCRE, 7) + traits('M300 300L268 336', '#b8402f', 3.4) + cercle(300, 300, 7, OR),
  ruche: () => piece(polygone(6, 104, 0), '#8a5318', { s: 8 }) + [[0, 0], [0, -1], [0, 1], [1, -0.5], [1, 0.5], [-1, -0.5], [-1, 0.5]].map(([a, b], i) => placer(`translate(${a * 48} ${b * 56})`, piece(polygone(6, 29, 0), i % 3 ? '#f2b84a' : '#ffd978', { s: 4, w: 3.2 }))).join('') + placer('translate(48 -28)', `<ellipse cx="300" cy="300" rx="13" ry="9" fill="#ffd86b" stroke="${ENCRE}" stroke-width="2.4"/><path d="M296 292V308M303 292V308" stroke="${ENCRE}" stroke-width="3.4"/><ellipse cx="298" cy="288" rx="7" ry="5" fill="#fff" stroke="${ENCRE}" stroke-width="2"/>`),
  lune: () => piece('M330 206C262 200 208 246 208 304C208 362 258 402 322 396C360 392 384 372 396 346C340 372 280 346 276 292C274 250 298 220 330 206Z', '#d9dcf0', { s: 9 }) + `<g fill="#1b2a55" fill-opacity=".16"><circle cx="246" cy="276" r="13"/><circle cx="238" cy="324" r="9"/><circle cx="282" cy="366" r="11"/></g>` + piece('M352 250L360 274L386 276L366 292L373 318L352 303L331 318L338 292L318 276L344 274Z', '#ffd86b', { s: 4, w: 3.4 }),
  pizza: () => piece(rond(86), '#d99a4a', { s: 8 }) + piece(rond(70), '#f7cf6a', { s: 5, w: 3 }) + [[270, 266], [336, 272], [262, 326], [318, 342], [350, 318], [302, 300]].map(([x, y]) => cercle(x, y, 13, '#c2453a', 2.8)).join('') + [[300, 250, 30], [240, 296, 80], [290, 350, 140], [352, 292, 10]].map(([x, y, r]) => feuille(x, y, r, 0.38)).join('') + suite(8, (i) => traits(`M300 300L${polaire(84, i * 45 + 22).join(' ')}`, ENCRE, 2.8)),
  de: () => piece('M300 206L384 246V346L300 394L216 346V246Z', '#fbeecb', { s: 6 }) + `<path d="M300 292L384 246V346L300 394Z" fill="#1b1140" fill-opacity=".2"/><path d="M300 292L216 246V346L300 394Z" fill="#1b1140" fill-opacity=".07"/>` + traits('M216 246L300 292L384 246M300 292V394', ENCRE, 3.6) + `<g fill="#b8402f"><ellipse cx="300" cy="248" rx="13" ry="7.500"/></g><g fill="${ENCRE}"><ellipse cx="238" cy="284" rx="6.500" ry="9"/><ellipse cx="278" cy="354" rx="6.500" ry="9"/><ellipse cx="258" cy="319" rx="6.500" ry="9"/><ellipse cx="322" cy="310" rx="6" ry="9"/><ellipse cx="362" cy="288" rx="6" ry="9"/><ellipse cx="322" cy="356" rx="6" ry="9"/><ellipse cx="362" cy="334" rx="6" ry="9"/></g>`,
  temps: () => piece(rond(92), OR, { s: 8 }) + suite(12, (i) => rivet(...polaire(80, i * 30), 4)) + piece(rond(68), '#26305e', { s: 7, w: 3.4 }) + suite(9, (i) => etoile(...polaire(56, i * 40 + 10), 6)) + piece('M268 254H332V264C332 284 312 292 310 300C312 308 332 316 332 336V346H268V336C268 316 288 308 290 300C288 292 268 284 268 264Z', '#cfeaf2', { s: 4, w: 3.4, brut: '<path d="M274 276H326L302 298V330L330 346H270L298 330V298Z" fill="#f2b84a"/>' }) + piece('M260 244H340V256H260ZM260 344H340V356H260Z', OR, { s: 3, w: 3.2 }),
};

const EPAULE = (couleur, plus, dessous = couleur, avant = '') => (s) => { const e = avant + lameEpaule(dessous) + coque(couleur) + plus(s); return [e, e]; };
const EPAULES = {
  cuir: EPAULE('#8a5a34', () => traits('M186 408C190 380 208 358 238 350', '#e8cf9a', 3.4, 'stroke-dasharray="9 7"') + rivet(222, 380, 7) + rivet(194, 402) + rivet(250, 360), '#6a4630'),
  cristal: EPAULE('#7a8ac8', () => gemme(222, 388, 11, '#c58cf0'), '#5a6aa8', piece('M190 366L166 292L204 330L214 268L234 332L262 300L254 356Z', '#c9b8f4', { s: 6, t: 'M204 330L210 360M234 332L230 356' })),
  fourrure: EPAULE('#7a5a42', () => piece('M160 408C148 396 156 380 168 380C160 362 178 350 190 356C190 338 212 332 220 344C230 330 252 334 252 348C268 344 276 360 266 370C250 366 236 372 230 384C214 380 202 388 198 402C184 400 172 402 160 408Z', '#efe0c8', { s: 7, w: 3.6, t: 'M184 372L190 382M214 358L218 370M244 356L242 366' }), '#5a4030'),
  roses: EPAULE('#5f8a4a', () => fleur(222, 366, 22, '#d9566e', '#8e2440') + fleur(194, 392, 17, '#f0a0b4', '#c2566e'), '#4a7040', feuille(186, 372, -70, 0.9) + feuille(232, 346, 20, 0.9)),
  pierre: EPAULE('#a09c92', () => traits('M190 384L210 392L204 410M232 350L226 368L246 376', ENCRE, 3) + traits('M206 362L222 376L238 392M222 376L214 396', '#5fd3e0', 5), '#7e7a72'),
  foudre: EPAULE('#33406e', () => piece('M228 340L196 384H216L204 418L246 370H224L244 344Z', '#ffd84a', { s: 4, w: 3.4 }), OR, piece('M184 366L148 344L166 340L138 306L180 326L176 300L206 340Z', '#ffd84a', { s: 5, w: 3.6 })),
};

const TAILLE = {
  corde: () => borde('M236 486C278 504 326 504 368 484', '#d9b98a', 15) + traits(suite(14, (i) => `M${240 + i * 9.3} ${482 + Math.sin(i / 13 * Math.PI) * 11}l8 12`), '#8a6a42', 3) + borde('M300 500C286 530 290 560 284 590M308 500C318 530 312 556 322 578', '#d9b98a', 10) + cercle(303, 500, 13, '#c9a35c'),
  potions: () => piece('M232 480C276 500 326 500 372 478L376 506C330 528 272 528 228 508Z', 'var(--cuir)', { s: 6 }) + [[254, '#c2453a'], [286, '#5fa8d8'], [318, '#7fc05a'], [348, '#c58cf0']].map(([x, c], i) => { const y = i === 0 || i === 3 ? 506 : 514; return piece(`M${x - 6} ${y}H${x + 6}V${y + 14}C${x + 16} ${y + 20} ${x + 16} ${y + 44} ${x} ${y + 46}C${x - 16} ${y + 44} ${x - 16} ${y + 20} ${x - 6} ${y + 14}Z`, c, { s: 4, w: 3.2 }) + piece(`M${x - 8} ${y - 8}H${x + 8}V${y + 2}H${x - 8}Z`, '#a8713e', { s: 2, w: 2.8 }); }).join(''),
  cles: () => piece('M232 480C276 500 326 500 372 478L376 506C330 528 272 528 228 508Z', '#5c5a5a', { s: 6 }) + piece('M282 480H320V514H282Z', OR, { s: 5, w: 3.4 }) + borde('M348 512A15 15 0 1 0 349 512', ACIER, 4) + [[338, 14], [350, 0], [362, -14]].map(([x, r], i) => placer(`rotate(${r} ${x} 536)`, borde(`M${x} 540V${584 - i * 5}M${x} ${574 - i * 5}H${x + 9}M${x} ${584 - i * 5}H${x + 11}`, ['#e9b64f', '#d9dce4', '#c98a5a'][i], 4))).join(''),
  foulard: (s) => { const c = s === 'fille' ? '#c2566e' : '#a8453c'; return piece('M250 502L286 506L276 600L256 588L238 604Z', c, { s: 7, w: 3.6, t: 'M262 512L256 580' }) + piece('M230 474C276 496 326 496 372 472L378 512C332 536 272 538 226 516Z', c, { s: 8, t: 'M240 490C282 508 326 508 366 490M238 504C280 522 330 522 370 502', brut: traits('M228 510C272 530 332 528 377 506', '#e9b64f', 5) }) + cercle(260, 506, 13, c) + suite(5, (i) => cercle(290 + i * 18, 528 - Math.abs(i - 1) * 1.5, 5, OR, 2.4)); },
  boussole: () => piece('M232 480C276 500 326 500 372 478L376 506C330 528 272 528 228 508Z', '#4a332c', { s: 6, brut: traits('M236 494C280 514 326 514 370 492', '#c9a35c', 3, 'stroke-dasharray="8 7"') }) + cercle(300, 508, 32, OR, 4) + cercle(300, 508, 23, '#fbeecb', 3) + piece('M300 490L307 508H293Z', '#c2453a', { s: 1, w: 2.4 }) + piece('M300 526L307 508H293Z', '#3f6f9a', { s: 1, w: 2.4 }) + rivet(300, 508, 3.4),
};

const seme = [[180, 520], [206, 590], [172, 590], [430, 520], [466, 590], [402, 590], [444, 670], [384, 680], [470, 710], [414, 460], [300, 470], [258, 560], [342, 560], [300, 640], [226, 450], [368, 440]];
const vagues = (y, c) => `<path d="M100 ${y}${suite(10, () => 'q22 -30 44 0')}V820H100Z" fill="${c}" stroke="${ENCRE}" stroke-opacity=".35" stroke-width="2.600"/>`;
const CAPE = {
  flammes: cape({ cape: '#3a2438', or2: '#ffc34a', magie: '#ff7a4a' }, (s) => { const k = s === 'fille' ? 0 : 90, rang = (y, c, h) => `<path d="M110 820V${y}${suite(9, (i) => `q6 -${h + (i % 3) * 22} 26 -${h + 30 + (i % 3) * 26}q0 ${h * 0.6} 22 ${h + 30 + (i % 3) * 26}`)}V820Z" fill="${c}"/>`; return rang(600 + k, '#e2562f', 60) + rang(636 + k, '#f7a93a', 40) + rang(668 + k, '#ffe58a', 18); }),
  ocean: cape({ cape: '#8fd0dc', or2: '#fdf3df', magie: '#5fd3e0' }, () => vagues(440, '#5fb0c8') + vagues(510, '#3f8fb0') + vagues(580, '#2f6f9a') + vagues(650, '#26507e') + traits(seme.slice(0, 9).map(([x, y]) => `M${x - 8} ${y - 60}q8 -8 16 0`).join(''), '#fff', 4)),
  damier: cape({ cape: '#f3e7cd', or2: '#c2453a', magie: '#c2453a' }, () => suite(140, (i) => ((i + Math.floor(i / 10)) % 2 ? '' : `<rect x="${120 + (i % 10) * 40}" y="${340 + Math.floor(i / 10) * 40}" width="40" height="40" fill="#3b3546" fill-opacity=".88"/>`))),
  neige: cape({ cape: '#5a8ac0', or2: '#fff', magie: '#cfeaf2' }, () => seme.map(([x, y], i) => { const r = 9 + (i % 3) * 5; return traits([0, 60, 120].map((a) => { const c = Math.cos(a * Math.PI / 180) * r, z = Math.sin(a * Math.PI / 180) * r; return `M${(x - c).toFixed(1)} ${(y - z).toFixed(1)}L${(x + c).toFixed(1)} ${(y + z).toFixed(1)}`; }).join(''), '#fff', 4); }).join(''), poil),
  arcEnCiel: cape({ cape: '#c2453a', or2: '#fff3cf', magie: '#f2b84a' }, (s) => ['#d9693f', '#e9b64f', '#7fa356', '#4f9aa8', '#4a5fa0', '#7a4f9a'].map((c, i) => { const y = 420 + i * (s === 'fille' ? 38 : 56); return `<path d="M100 ${y + 20}Q300 ${y - 40} 520 ${y + 20}V820H100Z" fill="${c}"/>`; }).join('')),
  plumes: cape({ cape: '#e8dcc8', or2: '#c9a35c', magie: '#5fa8b8' }, () => suite(63, (i) => { const r = Math.floor(i / 9), x = 130 + (i % 9) * 46 + (r % 2) * 23, y = 390 + r * 56; return `<path d="M${x - 22} ${y}C${x - 24} ${y + 50} ${x - 8} ${y + 72} ${x} ${y + 80}C${x + 8} ${y + 72} ${x + 24} ${y + 50} ${x + 22} ${y}Z" fill="${r > 4 ? '#7a5a42' : r > 2 ? '#c9ae8a' : '#fdf3df'}" stroke="${ENCRE}" stroke-width="2.4"/><path d="M${x} ${y + 10}V${y + 68}" stroke="${ENCRE}" stroke-opacity=".4" stroke-width="2"/>`; }), poil),
  rayures: cape({ cape: '#33507a', or2: '#e9b64f', magie: '#e9b64f' }, () => suite(12, (i) => traits(`M${90 + i * 42} 820L${190 + i * 24} 340`, '#e9dcc0', 12))),
  coeurs: cape({ cape: '#c2566e', or2: '#fbd9e0', magie: '#f08cc0' }, () => seme.map(([x, y], i) => { const k = 0.7 + (i % 3) * 0.3; return placer(`translate(${x} ${y}) scale(${k})`, `<path d="M0 16C-26 -2 -18 -22 0 -10C18 -22 26 -2 0 16Z" fill="#fbd9e0"/>`); }).join('')),
  pixels: cape({ cape: '#22303a', or2: '#5fe0a0', magie: '#5fe0a0' }, () => suite(150, (i) => { const n = (i * 7919) % 11; return n > 4 ? '' : `<rect x="${124 + (i % 15) * 26}" y="${380 + Math.floor(i / 15) * 40 + (n % 2) * 14}" width="18" height="18" fill="${['#5fe0a0', '#3f9a78', '#2f6f60', '#8ff0c0', '#3f9a78'][n]}"/>`; }) + [[440, 600], [186, 550], [300, 500]].map(([x, y], i) => texte(x, y, 34, ['01', '10', '11'][i], '#c8ffe4')).join('')),
  aurore: cape({ cape: '#1f2a52', or2: '#8ff0c0', magie: '#8ff0c0' }, () => ['#5fe0a0', '#5fc0e0', '#b08cf0'].map((c, i) => `<path d="M90 ${600 - i * 60}C180 ${480 - i * 50} 250 ${680 - i * 60} 330 ${560 - i * 50}C400 ${470 - i * 40} 440 ${600 - i * 60} 530 ${520 - i * 50}V${600 - i * 50}C440 ${690 - i * 60} 400 ${560 - i * 40} 330 ${650 - i * 50}C250 ${760 - i * 60} 180 ${570 - i * 50} 90 ${690 - i * 60}Z" fill="${c}" fill-opacity=".6"/>`).join('') + seme.map(([x, y], i) => etoile(x, y + 20, 4 + (i % 3) * 2, '#fff')).join(''), poil),
  millenaire: cape({ cape: '#6a1f2f', or2: '#ffd36b', magie: '#ffd36b' }, (s) => { const b = s === 'fille' ? 560 : 640; return texte(300, 480, 70, '1000', '#ffd36b') + texte(436, b, 38, '1000', '#ffd36b', -14) + texte(180, b - 60, 26, '1000', '#ffd36b', 14) + [[400, 520], [470, b + 60], [212, b - 10], [260, 600], [350, 600], [390, b + 50]].map(([x, y]) => etoile(x, y, 9)).join(''); }, poil),
  ailes: (s) => { const k = s === 'fille' ? 0.86 : 1, a = piece('M318 420C352 330 440 260 574 236C566 268 556 290 540 306C562 304 574 308 586 316C568 340 550 352 530 358C548 362 556 370 562 382C540 398 520 404 500 404C512 412 518 422 520 436C480 452 440 448 410 440C380 460 340 470 318 460Z', '#fdf6e4', { s: 11, t: 'M360 410C410 370 470 330 540 306M366 426C420 400 470 374 530 358M374 440C420 424 460 412 500 404', l: 'M340 400C380 330 450 280 560 250L520 280C450 310 390 350 350 410Z' }) + traits('M330 412C362 336 444 272 560 248', '#ffd36b', 6); const g = placer(`translate(${300 * (1 - k)} ${420 * (1 - k) + 6}) scale(${k})`, a); return { dos: `<ellipse cx="300" cy="360" rx="290" ry="150" fill="url(#halo)" style="--magie:#ffe9a0"/>` + g + miroir(g), col: '' }; },
};

export const DESSINS_COFFRES = {
  'bonnet': { couvre: 140, dessin: TETE.bonnet },
  'paille': { couvre: 140, dessin: TETE.paille },
  'bandana': { couvre: 140, dessin: TETE.bandana },
  'crayon': { dessin: MAIN.crayon },
  'regle': { dessin: MAIN.regle },
  'sucette': { dessin: MAIN.sucette },
  'torche': { dessin: MAIN.torche },
  'pizza': { dessin: BOUCLIER.pizza },
  'rayures': { dessin: CAPE.rayures },
  'coeurs': { dessin: CAPE.coeurs },
  'damier': { dessin: CAPE.damier },
  'epaule-cuir': { dessin: EPAULES.cuir },
  'corde': { dessin: TAILLE.corde },
  'foulard': { dessin: TAILLE.foulard },
  'tricorne': { couvre: 132, dessin: TETE.tricorne },
  'fleurs': { dessin: TETE.fleurs },
  'audio': { dessin: TETE.casqueAudio },
  'champignon': { couvre: 145, dessin: TETE.champignon },
  'lanterne': { dessin: MAIN.lanterne },
  'pinceau': { dessin: MAIN.pinceau },
  'lance': { dessin: MAIN.lance },
  'fleuret': { dessin: MAIN.fleuret },
  'marteau-pierre': { dessin: MAIN.marteauPierre },
  'echiquier': { dessin: BOUCLIER.echiquier },
  'tortue': { dessin: BOUCLIER.tortue },
  'de': { dessin: BOUCLIER.de },
  'pendule': { dessin: BOUCLIER.pendule },
  'ocean': { dessin: CAPE.ocean },
  'neige': { dessin: CAPE.neige },
  'pixels': { dessin: CAPE.pixels },
  'epaule-fourrure': { dessin: EPAULES.fourrure },
  'epaule-roses': { dessin: EPAULES.roses },
  'potions': { dessin: TAILLE.potions },
  'cles': { dessin: TAILLE.cles },
  'haut-de-forme': { couvre: 138, dessin: TETE.hautDeForme },
  'cornes': { couvre: 145, dessin: TETE.casqueCornes },
  'turban': { couvre: 142, dessin: TETE.turban },
  'hache': { dessin: MAIN.hache },
  'trident': { dessin: MAIN.trident },
  'serpent': { dessin: MAIN.serpent },
  'baguette': { dessin: MAIN.baguette },
  'ruche': { dessin: BOUCLIER.ruche },
  'glace': { dessin: BOUCLIER.glace },
  'grimoire': { dessin: BOUCLIER.grimoire },
  'plumes': { dessin: CAPE.plumes },
  'flammes': { dessin: CAPE.flammes },
  'epaule-pierre': { dessin: EPAULES.pierre },
  'boussole': { dessin: TAILLE.boussole },
  'diademe': { dessin: TETE.diademe },
  'lune': { dessin: BOUCLIER.lune },
  'etoile': { dessin: BOUCLIER.etoile },
  'arc-en-ciel': { dessin: CAPE.arcEnCiel },
  'aurore': { dessin: CAPE.aurore },
  'epaule-cristal': { dessin: EPAULES.cristal },
  'marteau-or': { dessin: MAIN.marteauOr },
  'cape-millenaire': { dessin: CAPE.millenaire },
  'ailes': { dessin: CAPE.ailes },
  'detective': { couvre: 135, dessin: TETE.detective },
  'loupe': { dessin: MAIN.loupe },
  'epaule-foudre': { dessin: EPAULES.foudre },
  'temps': { dessin: BOUCLIER.temps },
  'toque': { couvre: 140, dessin: TETE.toque },
  'laurier': { dessin: TETE.laurier },
};
