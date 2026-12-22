// Variantes des espèces animales : regards, coupes, oreilles ou cornes, motifs, queues, ailes. Tout se combine.
// Pour ajouter une variante : une entrée dans la bonne liste.
import { ENCRE, piece } from './base.js';
import { LEVRE, PEAU_OMBRE, anneau, fin, oeil, sourcil } from './visages.js';
import { lien, tresser } from './chevelures.js';
import { ANIMAUX, TETE_POIL, TOUPETS, ailesDragon, claire, enDouble, fourrure, joues, ombreMenton, ombreToupet, oreille, queueLapin, queueRenard, toupet } from './animaux.js';

const tourner = (a, x, y, dessin) => `<g transform="rotate(${a} ${x} ${y})">${dessin}</g>`;
const agrandir = (k, x, y, dessin) => `<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${dessin}</g>`;
const auMotif = (d) => `<path d="${d}" fill="var(--motif)"/>`;
const auClair = (d) => `<path d="${d}" fill="var(--clair)"/>`;
const symetrique = (x) => x + `<g transform="matrix(-1 0 0 1 600 0)">${x}</g>`;

// ---------- Regards : yeux, sourcils et bouche, communs aux quatre espèces ----------
const croc = (x, y, s = 1) => `<path d="M${x - 4 * s} ${y}L${x} ${y + 10}L${x + 4 * s} ${y - 2}Z" fill="#fff" stroke="${LEVRE}" stroke-width="1.8" stroke-linejoin="round"/>`;
export const LANGUE = '<path d="M288 290C288 312 312 312 312 290C304 294 296 294 288 290Z" fill="#e57b74" stroke="#4a1d18" stroke-width="2.4" stroke-linejoin="round"/><path d="M300 293V302" stroke="#b5485a" stroke-width="1.8" stroke-linecap="round"/>';
/** Chaque bouche existe pour un museau à truffe (p) et pour le museau large du dragon (d). */
const GUEULES = {
  sourire: { p: fin('M273 279C280 288 294 287 300 277C306 287 320 288 327 279', 3, LEVRE), d: fin('M260 282C278 298 322 298 340 282', 3.4, LEVRE) + croc(276, 290) + croc(324, 291) },
  coin: { p: fin('M273 281C280 288 292 288 300 278C312 290 328 286 337 272M337 272L341 269', 3.2, LEVRE) + croc(322, 284), d: fin('M262 284C278 296 318 298 340 280M340 280L345 275', 3.4, LEVRE) + croc(326, 291) },
  plate: { p: fin('M279 283C287 281 295 282 300 277C305 282 313 281 321 283', 3, LEVRE), d: fin('M266 289C286 285 314 285 334 289', 3.4, LEVRE) },
  petite: { p: fin('M288 281C293 287 298 284 300 277C302 284 307 287 312 281', 3, LEVRE), d: fin('M282 287C292 294 308 294 318 287', 3.2, LEVRE) },
  ouverte: { p: `<path d="M274 280C284 287 294 285 300 278C306 285 316 287 326 280C326 301 315 313 300 313C285 313 274 301 274 280Z" fill="#7a2230" stroke="${LEVRE}" stroke-width="3" stroke-linejoin="round"/><path d="M286 305C291 297 309 297 314 305C310 311 290 311 286 305Z" fill="#e57b74"/>`,
    d: `<path d="M264 281C284 289 316 289 336 281C334 304 318 317 300 317C282 317 266 304 264 281Z" fill="#7a2230" stroke="${LEVRE}" stroke-width="3" stroke-linejoin="round"/><path d="M284 308C290 299 310 299 316 308C311 315 289 315 284 308Z" fill="#e57b74"/>` + croc(276, 287) + croc(324, 287) },
  grogne: { p: fin('M300 271V278M271 291C278 279 291 279 300 284C309 279 322 279 329 291', 3.2, LEVRE) + croc(282, 285) + croc(318, 285), d: fin('M262 296C276 280 324 280 338 296', 3.6, LEVRE) + croc(276, 288) + croc(292, 284) + croc(308, 284) + croc(324, 288) },
  oh: { p: `<ellipse cx="300" cy="291" rx="6.5" ry="8" fill="#7a2230" stroke="${LEVRE}" stroke-width="3"/>`, d: `<ellipse cx="300" cy="294" rx="8" ry="9" fill="#7a2230" stroke="${LEVRE}" stroke-width="3"/>` },
  langue: { p: LANGUE + fin('M273 279C280 292 294 291 300 279C306 291 320 292 327 279', 3, LEVRE), d: `<g transform="translate(0 3)">${LANGUE}</g>` + fin('M260 282C278 297 322 297 340 282', 3.4, LEVRE) + croc(272, 288) },
};
const oeilFerme = (x, y) => `<path d="M${x - 21} ${y + 6}C${x - 12} ${y - 12} ${x + 12} ${y - 12} ${x + 21} ${y + 6}" fill="none" stroke="${ENCRE}" stroke-width="6.5" stroke-linecap="round"/>`;
const REGARDS = {
  curieux: { nom: 'Curieux', bouche: 'sourire', yeux: { l: 23, h: 23, ri: 16, rj: 20.5, trait: 5, aile: 4, eclat: true }, sourcils: { ext: 196, int: 194, arc: 14, ep: 6 }, leve: 5 },
  malin: { nom: 'Malin', bouche: 'coin', yeux: { l: 23, h: 17, incl: 7, ri: 14, rj: 17, trait: 6, aile: 7 }, sourcils: { ext: 197, int: 207, arc: 6, ep: 7 }, leve: 8 },
  blase: { nom: 'Blasé', bouche: 'plate', yeux: { l: 24, h: 12, ri: 14, rj: 16, dy: -2, trait: 8, aile: 6 }, sourcils: { ext: 205, int: 205, arc: 3, ep: 6 } },
  doux: { nom: 'Doux', bouche: 'petite', joues: 1.5, yeux: { l: 24, h: 26, ri: 18, rj: 23, trait: 5, aile: 4, eclat: true }, sourcils: { ext: 198, int: 188, arc: 8, ep: 5 } },
  joyeux: { nom: 'Joyeux', bouche: 'ouverte', joues: 1.5, ferme: 2, sourcils: { ext: 200, int: 198, arc: 18, ep: 6 } },
  fier: { nom: 'Fier', bouche: 'coin', yeux: { l: 23, h: 15.5, incl: 9, ri: 12.5, rj: 15.5, trait: 7, aile: 5 }, sourcils: { ext: 188, int: 211, arc: 0, ep: 10 } },
  farouche: { nom: 'Farouche', bouche: 'grogne', yeux: { l: 24, h: 15, incl: 12, ri: 9.5, rj: 12, trait: 8, aile: 8 }, sourcils: { ext: 186, int: 216, arc: -4, ep: 12 } },
  reveur: { nom: 'Rêveur', bouche: 'oh', yeux: { l: 23, h: 22, ri: 15, rj: 18, dx: 4, dy: -6, trait: 5, aile: 5, eclat: true }, sourcils: { ext: 194, int: 188, arc: 12, ep: 5 } },
  farceur: { nom: 'Farceur', bouche: 'langue', joues: 1.3, ferme: 1, yeux: { l: 23, h: 21, ri: 15, rj: 19, trait: 6, aile: 5, eclat: true }, sourcils: { ext: 198, int: 200, arc: 14, ep: 7 }, leve: 8 },
};

// ---------- Motifs ----------
// base : le museau propre à l'espèce ; « motif » : la couleur est réglable ; « seul » : remplace le museau
const MUSEAUX = {
  lapin: 'M244 280C242 254 270 240 300 246C330 240 358 254 356 280C354 306 328 324 300 324C272 324 246 306 244 280Z',
  chat: 'M244 276C244 254 270 244 300 248C330 244 356 254 356 276C356 304 328 324 300 324C272 324 244 304 244 276Z',
  renard: 'M240 278C240 252 270 242 300 246C330 242 360 252 360 278C358 306 328 324 300 324C272 324 242 306 240 278Z',
  dragon: 'M238 274C238 250 268 240 300 242C332 240 362 250 362 274C360 304 330 326 300 326C270 326 240 304 238 274Z',
};
const MOTIFS = {
  uni: { nom: 'Uni', avant: '' },
  liste: { nom: 'Liste blanche', avant: auClair('M282 104C292 150 294 200 276 246H324C306 200 308 150 318 104Z') },
  masque: { nom: 'Masque clair', avant: auClair('M196 246C236 230 266 240 284 256C294 264 306 264 316 256C334 240 364 230 404 246V330H196Z') + `<g opacity=".5">${auClair('M292 184C296 206 296 226 293 246H307C304 226 304 206 308 184Z')}</g>` },
  tigre: { nom: 'Tigré', motif: true, avant: auMotif('M196 222L232 232L198 238ZM200 252L236 254L208 266ZM404 222L368 232L402 238ZM400 252L364 254L392 266ZM291 150L300 224L309 150ZM268 152L283 212L286 156ZM332 152L317 212L314 156ZM222 178L244 194L218 196ZM378 178L356 194L382 196Z') },
  taches: { nom: 'Taches', motif: true, avant: auMotif('M314 214C312 190 344 180 368 192C386 206 384 246 360 256C334 262 316 240 314 214ZM232 142C240 118 276 112 282 134C286 158 252 172 238 162C232 158 230 150 232 142ZM214 236C222 230 236 236 234 248C230 258 214 256 212 248Z') },
  panda: { nom: 'Lunettes', motif: true, avant: symetrique(auMotif('M234 208C246 194 278 200 285 222C290 248 266 262 244 256C226 248 222 220 234 208Z')) },
  bandit: { nom: 'Bandit', motif: true, avant: auMotif('M196 212C236 196 278 206 300 220C322 206 364 196 404 212L390 252C352 260 322 252 300 242C278 252 248 260 210 252Z') },
  siamois: { nom: 'Pointes foncées', motif: true, seul: true, avant: auMotif('M242 252C238 206 266 184 300 184C334 184 362 206 358 252C356 302 332 326 300 326C268 326 244 302 242 252Z') },
  bicolore: { nom: 'Moitié-moitié', motif: true, avant: auMotif('M300 100H410V330H300C312 290 288 250 300 210C310 170 290 140 300 100Z') },
  etoile: { nom: 'Étoile', avant: auClair('M300 158L307 184L332 192L307 200L300 228L293 200L268 192L293 184Z') },
};

// ---------- Coupes ----------
const TOUPETS2 = {
  boucle: { nom: 'Bouclé', d: TOUPETS.lapin, t: 'M270 100C280 104 284 112 282 122M298 78C304 88 304 98 298 106M336 84C336 94 330 102 322 104M354 114C346 120 336 120 330 114M278 154C278 146 284 138 292 136M312 154C312 144 318 138 326 136', l: 'M274 106C282 92 298 88 312 94C300 96 288 102 282 114Z' },
  meche: { nom: 'Mèche lisse', d: TOUPETS.chat, t: 'M340 160C346 140 342 122 328 110M262 174C290 162 310 142 316 116M278 154C288 142 294 130 296 116', l: 'M254 132C266 112 290 102 316 106C300 110 286 116 276 128C286 124 298 122 308 124C290 130 274 138 264 150Z' },
  ebouriffe: { nom: 'Ébouriffé', d: TOUPETS.renard, t: 'M246 160C250 138 262 122 282 112M292 154C294 134 302 118 316 108M341 153C344 136 340 122 330 112', l: 'M250 134C260 114 280 102 304 104C290 108 280 114 272 124C284 120 296 120 306 124C286 128 270 138 260 152Z' },
  pics: { nom: 'En pics', d: 'M242 172C231 147 232 126 243 112L224 102L253 91L247 62L276 79L286 40L305 74L331 45L333 82L362 71L352 98L379 107L356 121C367 140 367 156 358 173L341 150L325 176L306 148L288 178L271 150Z', t: 'M271 150C268 128 274 108 284 92M306 148C304 122 308 100 316 84M341 150C342 130 338 114 330 100', l: 'M258 124C264 108 280 98 296 98L286 110L302 112C284 116 270 124 264 142Z' },
  frange: { nom: 'Frange', d: 'M229 180C220 138 244 95 300 91C356 95 380 138 371 180C364 189 355 190 348 184C342 192 332 192 326 185C320 193 308 193 302 186C296 193 284 193 278 185C272 192 260 192 254 184C247 190 236 189 229 180Z', t: 'M254 184C254 158 264 132 282 114M278 185C278 158 284 134 294 114M302 186C304 158 304 134 302 112M326 185C328 158 322 134 312 114M348 184C350 158 340 132 322 116', l: 'M244 148C250 122 274 104 304 104L294 116L312 118C284 122 262 136 254 160Z' },
  rideau: { nom: 'Raie au milieu', d: 'M220 220C208 160 234 98 300 90C366 98 392 160 380 220C368 200 361 181 355 168C332 162 312 148 300 127C288 148 268 162 245 168C239 181 232 200 220 220Z', t: 'M300 127C298 114 300 104 304 96M280 146C262 158 244 162 232 164M320 146C338 158 356 162 368 164', l: 'M238 142C246 118 268 104 292 102L284 114L294 118C268 122 250 138 244 156Z' },
  crete: { nom: 'Crête', d: 'M270 180C257 142 256 100 266 58L282 80L292 26L307 65L328 28L328 78L348 64C346 112 339 152 328 182C321 170 315 170 309 186C303 172 297 172 291 188C286 174 280 170 270 180Z', t: 'M284 170C280 136 282 106 290 78M306 172C306 138 308 104 316 74M322 160C328 134 332 110 334 90', l: 'M274 130C272 106 274 88 278 72L286 92L294 62C292 96 288 122 282 144Z' },
  balayee: { nom: 'Grande mèche', d: 'M238 172C226 130 246 94 300 88C352 89 387 123 391 181C394 224 389 262 375 294C371 267 364 244 353 225C351 208 343 193 329 183C306 177 283 167 269 147C261 159 250 168 238 172Z', t: 'M269 147C274 128 288 112 308 104M329 183C340 164 344 142 334 120M353 225C370 200 376 170 366 142', l: 'M252 134C262 112 288 100 318 104L306 114L330 118C296 118 272 130 262 154Z' },
  nuage: { nom: 'Gros nuage', d: 'M230 164C209 153 207 124 227 117C222 91 246 75 266 84C275 59 307 55 319 73C341 60 367 76 364 100C386 103 397 131 379 145C388 165 370 181 354 171C343 187 320 187 312 173C299 189 278 189 270 173C255 184 235 180 230 164Z', t: 'M227 117C238 118 246 126 246 136M266 84C276 88 282 98 278 108M319 73C324 84 322 96 312 102M364 100C364 112 356 122 344 122M379 145C370 154 358 154 350 146M270 173C268 162 274 152 284 150M312 173C310 162 316 152 326 150', l: 'M246 116C256 100 276 94 292 100C278 104 264 112 256 126Z' },
  palmier: { nom: 'Palmier', d: 'M246 158C247 118 271 96 302 96C333 96 355 118 356 158C343 138 324 129 302 129C280 129 260 138 246 158Z', t: 'M262 142C268 124 280 112 294 106M340 142C334 124 324 112 312 106', arriere: () => toupet('M280 98C260 72 238 58 212 55C236 40 262 45 277 56C272 32 282 13 299 -2C301 20 307 35 313 46C323 28 340 17 362 17C348 32 341 45 341 58C358 51 377 53 392 62C364 68 341 79 324 100Z', { t: 'M288 86C280 66 266 56 246 52M302 84C300 60 298 40 298 16M314 84C322 62 332 44 348 28' }) + lien('M275 88H331L334 106H272Z') },
  tresses: { nom: 'Petites tresses', d: 'M220 206C210 156 236 98 300 90C364 98 390 156 380 206C370 190 362 176 355 166C332 160 312 146 300 126C288 146 268 160 245 166C238 176 230 190 220 206Z', t: 'M300 126C298 114 300 104 304 96M280 146C262 158 244 162 232 164M320 146C338 158 356 162 368 164', l: 'M238 142C246 118 268 104 292 102L284 114L294 118C268 122 250 138 244 156Z', dessus: () => enDouble(() => tresser('M226 184C206 226 202 268 212 306', 11)) },
  flamme: { nom: 'Flamme', d: 'M270 172C258 150 254 126 262 104L276 112C276 84 286 58 304 38C314 58 320 82 320 106L338 96C346 122 342 148 330 170C322 162 314 164 308 190C300 206 296 206 292 190C288 166 278 164 270 172Z', t: 'M292 184C286 150 290 110 302 74M276 160C272 142 272 126 276 112M322 160C326 142 326 124 322 108', l: 'M286 130C286 104 292 82 302 62C304 90 300 118 296 146Z' },
  voile: { nom: 'Voile', d: 'M248 172C230 118 246 54 300 4C354 54 370 118 352 172C338 158 319 156 300 166C281 156 262 158 248 172Z', t: 'M300 160V22M280 158C272 116 278 74 294 36M320 158C328 116 322 74 306 36M262 160C252 124 256 88 274 56M338 160C348 124 344 88 326 56', l: 'M264 120C264 90 276 62 294 40C284 74 278 106 278 140Z' },
  epines: { nom: 'Épines', d: 'M244 160L250 104L274 142L282 66L300 34L318 66L326 142L350 104L356 160C340 148 320 152 312 172C304 184 296 184 288 172C280 152 260 148 244 160Z', t: 'M282 66L292 150M318 66L308 150M250 104L262 148M350 104L338 148', l: 'M288 120L298 56L300 138Z' },
};
const COUPES_POIL = ['boucle', 'meche', 'ebouriffe', 'pics', 'frange', 'rideau', 'crete', 'balayee', 'nuage', 'palmier', 'tresses'];
const COUPES_DRAGON = ['flamme', 'voile', 'epines', 'crete', 'pics', 'ebouriffe', 'balayee', 'nuage', 'palmier'];

// ---------- Oreilles et cornes ----------
const interieur = (d, o = {}) => piece(d, 'var(--rose)', { s: 7, w: 2.6, ombre: PEAU_OMBRE, ...o });
const oreilleDroite = () => fourrure('M232 134C203 92 184 28 193 -36C198 -66 222 -69 236 -46C261 -4 273 60 276 114Z', { s: 11 }) + interieur('M238 112C217 76 206 26 210 -22C213 -40 223 -39 230 -26C247 8 255 60 258 104Z');
const oreillePliee = () => fourrure('M324 114C328 62 344 14 374 -16C391 -29 409 -16 409 6C409 52 392 102 368 136Z', { s: 11 }) + interieur('M340 106C344 66 356 30 376 6C388 -2 396 6 395 20C392 56 378 96 362 122Z', { o: 'M340 40H410V86C388 84 366 70 356 44Z' })
  + fourrure('M368 -10C352 12 362 48 396 74C420 56 432 26 422 0C412 -26 384 -32 368 -10Z', { s: 8, t: 'M378 -4C374 14 380 34 396 50', l: 'M376 -10C386 -20 400 -18 408 -8C396 -12 386 -8 380 2Z' });
const enMiroir600 = (x) => `<g transform="matrix(-1 0 0 1 600 0)">${x}</g>`;
const oreilleChat = () => fourrure('M218 166C194 118 184 62 194 12C234 28 268 60 288 104Z', { s: 9 }) + interieur('M226 148C209 110 202 74 206 42C232 56 254 80 268 110L252 106L252 122L238 116L238 134Z');
const corne = (d, t = '', o = {}) => piece(d, 'var(--corne)', { s: 9, t, ...o });
const nageoires = () => enDouble(() => piece('M232 192L142 158C158 184 156 200 138 218C160 226 164 240 154 266C180 254 204 254 232 266Z', 'var(--membrane)', { s: 8, t: 'M226 200L156 176M226 216L150 216M226 238L168 250' }));
const OREILLES_ANIMAUX = {
  lapin: {
    pliee: { nom: 'Une pliée', dessin: () => oreilleDroite() + oreillePliee() },
    droites: { nom: 'Droites', dessin: () => enDouble(oreilleDroite) },
    pliees: { nom: 'Deux pliées', dessin: () => enMiroir600(oreillePliee()) + oreillePliee() },
    tombantes: { nom: 'Tombantes', dessin: () => enDouble(() => fourrure('M250 118C206 96 168 130 152 190C138 248 146 312 176 330C204 340 222 306 224 262C226 220 238 178 268 146Z', { s: 12, t: 'M196 150C176 180 166 224 170 276' }) + interieur('M178 214C168 254 170 292 184 304C200 306 208 280 208 246C206 226 196 206 178 214Z')) },
    courtes: { nom: 'Courtes', dessin: () => enDouble(() => fourrure('M230 142C206 110 200 56 216 28C232 8 256 24 264 56C272 82 276 102 278 118Z', { s: 9 }) + interieur('M236 120C220 94 216 60 226 44C238 38 248 54 252 76C256 92 258 104 258 112Z')) },
    ecartees: { nom: 'Écartées', dessin: () => enDouble(() => tourner(-24, 252, 130, oreilleDroite())) },
  },
  chat: {
    pointues: { nom: 'Pointues', dessin: () => enDouble(oreilleChat) },
    rondes: { nom: 'Rondes', dessin: () => enDouble(() => fourrure('M216 164C190 122 186 66 216 46C248 32 280 62 290 104Z', { s: 9 }) + interieur('M226 144C208 112 206 78 222 66C242 58 262 82 270 108Z')) },
    lynx: { nom: 'Lynx', bouts: true, dessin: () => enDouble(() => piece('M186 40C182 8 172 -20 156 -42C184 -32 202 -10 212 18L208 40Z', 'var(--bouts)', { s: 5, w: 3.4, t: 'M194 20C190 0 184 -14 174 -26' }) + oreilleChat()) },
    repliees: { nom: 'Repliées', dessin: () => enDouble(() => fourrure('M214 160C196 130 198 92 220 78C250 74 280 88 292 110C272 132 244 152 214 160Z', { s: 9, t: 'M210 110C232 104 258 108 280 118' }) + fourrure('M212 112C216 92 238 82 262 92C276 98 286 106 290 114C270 126 238 134 214 130C210 124 210 118 212 112Z', { s: 6, w: 3.4 })) },
    grandes: { nom: 'Grandes', dessin: () => enDouble(() => tourner(-10, 252, 130, agrandir(1.24, 252, 136, oreilleChat()))) },
    ebrechee: { nom: 'Ébréchée', dessin: () => fourrure('M218 166C200 130 189 92 189 56L212 62L196 34L195 12C234 28 268 60 288 104Z', { s: 9 }) + interieur('M226 148C214 120 207 96 206 76L224 72L214 50C236 62 256 84 268 110L252 106L252 122L238 116L238 134Z') + enMiroir600(oreilleChat()) + anneau(398, 88) },
  },
  renard: {
    pointues: { nom: 'Pointues', bouts: true, dessin: () => enDouble(() => oreille()) },
    anneaux: { nom: 'À anneaux', bouts: true, dessin: () => oreille(anneau(195, 96) + anneau(202, 116)) + enMiroir600(oreille(anneau(195, 96))) },
    fennec: { nom: 'Fennec', bouts: true, dessin: () => enDouble(() => tourner(-14, 250, 130, agrandir(1.32, 250, 134, oreille()))) },
    basse: { nom: 'Une baissée', bouts: true, dessin: () => oreille() + enMiroir600(tourner(-52, 246, 128, oreille())) },
    rondes: { nom: 'Rondes', dessin: () => enDouble(() => fourrure('M216 162C188 122 184 60 214 40C248 28 280 60 290 106Z', { s: 9, brut: '<path d="M180 20H262L240 62L226 52L214 68L204 56L188 74Z" fill="var(--bouts)"/>' }) + claire('M226 144C206 112 204 78 220 66C242 60 262 84 270 110Z')), bouts: true },
    couchees: { nom: 'Couchées', bouts: true, dessin: () => enDouble(() => tourner(-46, 246, 128, oreille())) },
  },
  dragon: {
    droites: { nom: 'Droites', dessin: () => enDouble(() => corne('M232 134C200 112 182 64 196 6C202 -20 222 -18 224 4C228 50 248 86 284 104Z', 'M194 40C204 46 216 44 226 36M200 74C212 80 226 76 236 66M214 106C226 110 240 104 250 94')) + nageoires() },
    belier: { nom: 'Bélier', dessin: () => nageoires() + enDouble(() => corne('M262 100C220 66 160 76 146 128C138 170 164 204 200 198C226 192 234 164 218 148C206 138 190 146 192 160C178 154 178 130 196 122C222 112 240 128 246 146Z', 'M204 82C202 92 206 102 214 108M166 102C174 108 182 116 186 126M150 146C160 146 170 148 178 152M168 184C174 178 182 172 190 168')) },
    arriere: { nom: 'Vers l’arrière', dessin: () => enDouble(() => corne('M236 134C202 122 158 118 112 134C104 138 98 126 106 116C150 66 226 62 280 100Z', 'M196 82C194 96 196 110 202 122M158 94C158 106 162 116 168 122M132 108C134 116 136 122 140 126')) + nageoires() },
    bois: { nom: 'Bois de cerf', dessin: () => enDouble(() => corne('M246 120C234 94 226 72 224 50C208 46 190 32 182 12C200 10 214 18 224 28C222 6 214 -8 202 -24C222 -24 238 -8 244 12C250 -8 262 -24 280 -32C276 -10 266 8 260 28C258 56 268 80 286 102Z', 'M236 60C242 84 252 100 262 112')) + nageoires() },
    petites: { nom: 'Petites', dessin: () => enDouble(() => corne('M238 126C224 100 224 72 238 52C258 62 274 84 282 106Z', 'M230 88C240 92 252 90 262 82')) + nageoires() },
    unique: { nom: 'Corne unique', dessin: () => corne('M270 122C276 66 286 12 300 -34C314 12 324 66 330 122Z', 'M282 60C294 68 308 66 320 56M276 92C292 100 312 98 326 88M288 26C296 32 304 30 312 24') + nageoires() },
    quatre: { nom: 'Quatre cornes', dessin: () => enDouble(() => corne('M228 150C196 142 166 118 154 82C150 68 164 62 172 74C190 98 220 114 250 118Z', 'M176 98C184 98 190 92 192 86', { w: 3.6 }) + corne('M240 128C212 104 198 62 210 10C216 -14 234 -10 236 8C238 50 256 84 284 104Z', 'M208 44C218 50 228 46 236 38M216 80C228 84 240 80 248 70')) + nageoires() },
  },
};

// ---------- Queues et ailes ----------
const BASE_QUEUE_DRAGON = () => fourrure('M262 536C226 622 166 694 92 692C52 690 28 660 34 622L50 624C54 646 78 654 104 646C160 626 208 566 236 506Z', { s: 12, brut: '<path d="M262 540C226 626 166 700 92 698L88 676C150 676 206 614 244 530Z" fill="var(--clair)" opacity=".75"/>', t: 'M226 600L212 588M200 636L186 622M166 666L154 650M126 684L120 666' })
  + [[98, 640, -10], [140, 622, -28], [176, 590, -42], [204, 552, -52]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-11 6L0 -20L11 6Z" fill="var(--membrane)" stroke="${ENCRE}" stroke-width="3.4" stroke-linejoin="round"/></g>`).join('');
const queueDragon = (bout) => `<g transform="translate(33 0) scale(.89 1)">${BASE_QUEUE_DRAGON()}${bout}</g>`;
const RAYURES_QUEUE = auMotif('M70 352C96 366 116 366 140 352L144 392C120 402 100 402 76 392ZM80 430C100 440 124 440 150 430L148 456C122 464 100 464 80 456ZM74 500C100 500 124 494 148 480L156 508C130 526 104 532 82 530ZM120 604C124 580 138 558 156 542L186 552C168 568 156 590 152 614ZM204 612C204 586 212 562 226 544L252 540C240 560 234 584 236 604Z');
const queueChat = (motif) => fourrure('M262 566C196 612 116 598 92 534C74 484 102 444 88 398C80 366 104 346 124 364C156 394 142 444 140 484C140 532 192 546 252 516Z', { s: 12, brut: motif === 'tigre' ? RAYURES_QUEUE : '' });
const QUEUES = {
  lapin: {
    boule: { nom: 'Boule', dessin: () => `<g transform="translate(-26 48)">${queueLapin()}</g>` },
    grosse: { nom: 'Gros pompon', dessin: () => `<g transform="translate(-22 40)">${agrandir(1.5, 236, 540, queueLapin())}</g>` },
    houppe: { nom: 'Houppe', dessin: () => `<g transform="translate(-34 44)">${claire('M258 566C214 590 158 572 142 526C134 494 152 470 144 440C170 448 184 464 190 484C196 470 208 462 222 462C216 484 226 502 248 506Z', { s: 10, w: 4, t: 'M166 532C182 548 206 552 226 546M168 500C176 514 190 522 206 522' })}</g>` },
  },
  chat: {
    longue: { nom: 'Longue', dessin: (m) => queueChat(m) },
    plumeau: { nom: 'Plumeau', dessin: (m) => fourrure('M262 570C186 630 88 604 64 520C50 462 76 416 58 360C84 360 102 370 112 386C118 366 134 354 154 354C146 378 156 392 172 402C158 434 162 470 178 494C200 516 232 520 254 512Z', { s: 14, brut: m === 'tigre' ? RAYURES_QUEUE : '', t: 'M96 470C98 506 116 540 148 558M128 440C124 476 136 510 162 530' }) },
    courte: { nom: 'Courte', dessin: () => `<g transform="translate(-26 40)">${fourrure('M258 562C214 582 166 566 154 526C150 502 172 486 194 498C208 512 230 516 252 508Z', { s: 9, t: 'M178 522C188 534 204 540 220 540' })}</g>` },
    double: { nom: 'Double', dessin: (m) => tourner(30, 256, 540, agrandir(0.86, 256, 540, queueChat(m))) + tourner(-14, 256, 540, agrandir(0.92, 256, 540, queueChat(m))) },
  },
  renard: {
    classique: { nom: 'Classique', dessin: queueRenard },
    dressee: { nom: 'Dressée', dessin: () => tourner(26, 256, 548, queueRenard()) },
    triple: { nom: 'Trois queues', dessin: () => tourner(40, 256, 548, agrandir(0.86, 256, 548, queueRenard())) + tourner(12, 256, 548, agrandir(0.88, 256, 548, queueRenard())) + tourner(-18, 256, 548, agrandir(0.86, 256, 548, queueRenard())) },
    fine: { nom: 'Fine', dessin: () => fourrure('M262 566C196 612 116 598 92 534C74 484 102 444 88 398C80 366 104 346 124 364C156 394 142 444 140 484C140 532 192 546 252 516Z', { s: 12, brut: auClair('M60 330H170V440L152 424L140 446L124 428L108 448L92 430L78 444Z') }) },
  },
  dragon: {
    feuille: { nom: 'Feuille', dessin: () => queueDragon(piece('M52 630L30 628L12 640C8 604 22 578 48 556C68 582 76 610 68 644Z', 'var(--membrane)', { s: 7, w: 3.8, t: 'M44 622C42 604 44 588 48 574' })) },
    massue: { nom: 'Massue', dessin: () => queueDragon(piece('M42 634C16 632 2 608 14 588L4 570L26 572L38 550L54 568L78 564L74 588C86 608 70 634 42 634Z', 'var(--corne)', { s: 9, w: 3.8, t: 'M26 572C32 578 34 584 34 590M54 568C54 576 56 584 60 588' })) },
    lames: { nom: 'Lames', dessin: () => queueDragon(piece('M40 636L6 604L30 606L14 566L42 588L50 544L62 590L88 574L72 610L92 616Z', 'var(--corne)', { s: 6, w: 3.8, t: 'M42 588L44 622M62 590L56 620' })) },
    flamme: { nom: 'Flamme', dessin: () => queueDragon(toupet('M38 634C10 624 6 592 24 574C22 586 28 592 34 594C28 566 38 544 60 530C58 552 68 562 78 576C90 598 78 628 54 636Z', { t: 'M44 620C38 604 44 588 54 574', l: 'M34 612C30 600 34 590 40 584C38 596 42 606 48 614Z' })) },
  },
};
const AILES = {
  grandes: { nom: 'Grandes', dessin: () => ailesDragon() },
  petites: { nom: 'Petites', dessin: () => agrandir(0.62, 300, 420, ailesDragon()) },
  repliees: { nom: 'Repliées', dessin: () => symetrique(tourner(26, 268, 440, `<g transform="translate(36 0) scale(.88 1)">${piece('M262 420C214 340 130 286 34 278C58 318 56 362 26 404C64 396 88 416 98 456C128 436 158 448 172 488C198 466 232 470 262 490Z', 'var(--membrane)', { s: 13, t: 'M256 424C200 380 130 320 36 280M256 436C190 420 130 412 98 456M258 452C226 450 196 462 172 488' }) + fourrure('M268 428C220 344 132 278 30 268L26 284C122 300 206 362 256 440Z', { s: 5, w: 3.6 })}</g>`)) },
  plumes: { nom: 'À plumes', dessin: () => enDouble(() => piece('M262 420C216 346 142 302 48 300C52 322 66 334 84 340C66 342 54 350 46 364C66 378 86 380 104 376C92 384 84 396 82 412C104 416 122 412 138 402C130 414 128 428 132 442C152 440 168 430 180 418C178 434 182 450 192 462C214 452 236 456 260 484Z', 'var(--membrane)', { s: 11, t: 'M84 340C130 342 180 366 226 404M104 376C146 372 190 388 232 420M138 402C172 398 206 410 238 434M180 418C204 418 224 428 244 448' })) },
  sans: { nom: 'Sans ailes', dessin: () => '' },
};

// ---------- Composition ----------
/** Catégories de choix de chaque espèce ; la première option de chaque liste sert de repère, « depart » fixe l'apparence initiale. */
export const CATEGORIES = Object.fromEntries(Object.keys(ANIMAUX).map((e) => [e, {
  regard: { nom: 'Visage', options: REGARDS },
  coupe: { nom: e === 'dragon' ? 'Crête' : 'Coupe', options: { sans: { nom: 'Sans' }, ...Object.fromEntries((e === 'dragon' ? COUPES_DRAGON : COUPES_POIL).map((k) => [k, TOUPETS2[k]])) } },
  oreilles: { nom: e === 'dragon' ? 'Cornes' : 'Oreilles', options: OREILLES_ANIMAUX[e] },
  motif: { nom: 'Motif', options: MOTIFS },
  queue: { nom: 'Queue', options: QUEUES[e], corps: true },
  ...(e === 'dragon' ? { ailes: { nom: 'Ailes', options: AILES, corps: true } } : {}),
}]));
export const DEPART = {
  lapin: { regard: 'curieux', coupe: 'boucle', oreilles: 'pliee', motif: 'liste', queue: 'boule' },
  chat: { regard: 'blase', coupe: 'meche', oreilles: 'pointues', motif: 'tigre', queue: 'longue' },
  renard: { regard: 'malin', coupe: 'ebouriffe', oreilles: 'anneaux', motif: 'masque', queue: 'classique' },
  dragon: { regard: 'fier', coupe: 'flamme', oreilles: 'droites', motif: 'uni', queue: 'feuille', ailes: 'grandes' },
};
const TRUFFES = {
  lapin: `<path d="M289 256C295 250 305 250 311 256C312 263 305 269 300 269C295 269 288 263 289 256Z" fill="#d9776a" stroke="${ENCRE}" stroke-width="2.4"/><ellipse cx="296" cy="256" rx="3.4" ry="1.7" fill="#fff" opacity=".7"/>`,
  chat: `<path d="M290 260C296 256 304 256 310 260C310 266 304 271 300 271C296 271 290 266 290 260Z" fill="#d98a88" stroke="${ENCRE}" stroke-width="2.4"/>`,
  renard: `<path d="M288 257C295 251 305 251 312 257C313 264 305 271 300 271C295 271 287 264 288 257Z" fill="#2d1a1a" stroke="${ENCRE}" stroke-width="2.2"/><ellipse cx="296" cy="257" rx="4" ry="1.8" fill="#fff" opacity=".7"/>`,
  dragon: `<g fill="${ENCRE}"><ellipse cx="288" cy="257" rx="4.6" ry="2.8" transform="rotate(-24 288 257)"/><ellipse cx="312" cy="257" rx="4.6" ry="2.8" transform="rotate(24 312 257)"/></g>`,
};
const TETE_DRAGON = 'M221 176C214 214 218 248 232 272C246 300 274 321 300 322C326 321 354 300 368 272C382 248 386 214 379 176C375 128 340 104 300 104C260 104 225 128 221 176Z';
const MOUSTACHES = fin('M254 274L204 264M254 282L206 286M256 290L214 304M346 274L396 264M346 282L394 286M344 290L386 304', 1.9, ENCRE);
const ECART = { lapin: 42, chat: 39, renard: 39, dragon: 40 };

export function composerAnimal(espece, choix) {
  const dragon = espece === 'dragon', r = REGARDS[choix.regard], m = MOTIFS[choix.motif], c = TOUPETS2[choix.coupe], ecart = ECART[espece], y = dragon ? 224 : 228;
  const options = { ...r.yeux, y, fente: espece === 'chat' || dragon };
  const yeux = () => (r.ferme === 2 ? oeilFerme(300 - ecart, y) : oeil(300 - ecart, 1, options)) + (r.ferme ? oeilFerme(300 + ecart, y) : oeil(300 + ecart, -1, options));
  const ecailles = `<g fill="none" stroke="${ENCRE}" stroke-opacity=".32" stroke-width="2.4" stroke-linecap="round"><path d="M230 164q8 9 16 0M246 152q8 9 16 0M354 164q8 9 16 0M338 152q8 9 16 0M226 252q6 7 12 0M362 252q6 7 12 0M224 238q6 7 12 0M364 238q6 7 12 0"/></g><path d="M238 272C240 250 268 240 300 242C332 240 360 250 362 272" fill="none" stroke="${ENCRE}" stroke-opacity=".45" stroke-width="2.4"/>`;
  return {
    cheveuxDos: () => c?.arriere?.() ?? '',
    queue: () => QUEUES[espece][choix.queue].dessin(choix.motif),
    ...(dragon ? { ailes: () => AILES[choix.ailes].dessin() } : {}),
    oreilles: () => OREILLES_ANIMAUX[espece][choix.oreilles].dessin(),
    tete: () => fourrure(dragon ? TETE_DRAGON : TETE_POIL, { s: 11, brut: m.avant + (m.seul ? '' : auClair(MUSEAUX[espece])) + joues(268, r.joues ?? 0.9) + (dragon ? ecailles : '') + (c ? ombreToupet(c.d) : '') + ombreMenton })
      + yeux() + sourcil(300 - ecart, 1, r.sourcils) + sourcil(300 + ecart, -1, { ...r.sourcils, ext: r.sourcils.ext - (r.leve ?? 0), int: r.sourcils.int - (r.leve ?? 0) })
      + (espece === 'lapin' && ['sourire', 'coin', 'plate'].includes(r.bouche) ? `<path d="M292 283H308V297C308 301 292 301 292 297Z" fill="#fff" stroke="${LEVRE}" stroke-width="2.2" stroke-linejoin="round"/><path d="M300 284V299" stroke="${LEVRE}" stroke-width="1.6"/>` : '')
      + TRUFFES[espece] + GUEULES[r.bouche][dragon ? 'd' : 'p'] + (dragon || espece === 'renard' ? '' : MOUSTACHES),
    cheveux: () => (c ? (c.dessus?.() ?? '') + toupet(c.d, { t: c.t, l: c.l }) : ''),
  };
}
/** Les couleurs utiles pour ces choix : inutile de proposer une zone qu'on ne voit pas. */
export const zonesAnimal = (espece, choix) => ({ motif: !!MOTIFS[choix.motif].motif, bouts: !!OREILLES_ANIMAUX[espece][choix.oreilles].bouts });
