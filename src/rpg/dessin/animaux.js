// Les quatre espèces animales, en une seule version (unisexe). Elles portent la coupe neutre des équipements (HEROS).
// « masque » : couches à cacher quand un équipement est porté.
import { piece } from './base.js';
import { PEAU_OMBRE } from './visages.js';

export const fourrure = (d, options = {}) => piece(d, 'var(--peau)', { s: 9, ombre: PEAU_OMBRE, ...options });
export const claire = (d, options = {}) => piece(d, 'var(--clair)', { s: 6, w: 2.6, ombre: PEAU_OMBRE, ...options });
export const toupet = (d, options = {}) => piece(d, 'var(--ch2)', { s: 8, ombre: 'var(--ch3)', force: 0.72, ...options });
export const enDouble = (f) => f(1) + `<g transform="matrix(-1 0 0 1 600 0)">${f(-1)}</g>`;
/** Tête à joues touffues, commune au lapin, au chat et au renard. */
export const TETE_POIL = 'M226 172C219 198 214 216 201 238L220 237L207 264L231 263C239 280 252 295 270 307C282 315 292 319 300 320C308 319 318 315 330 307C348 295 361 280 369 263L393 264L380 237L399 238C386 216 381 198 374 172C370 127 338 104 300 104C262 104 230 127 226 172Z';
export const ombreToupet = (d) => `<path d="${d}" transform="translate(5 12)" fill="${PEAU_OMBRE}" fill-opacity=".3"/>`;
export const ombreMenton = `<path d="M302 321C332 312 356 290 372 252C358 288 338 306 302 311Z" fill="${PEAU_OMBRE}" fill-opacity=".3"/>`;
export const joues = (y = 268, o = 1) => `<ellipse cx="246" cy="${y}" rx="22" ry="12" fill="url(#rouge)" opacity="${o}"/><ellipse cx="354" cy="${y}" rx="22" ry="12" fill="url(#rouge)" opacity="${o}"/>`;

export const TOUPETS = {
  lapin: 'M254 146C246 126 252 106 270 100C264 84 282 70 298 78C308 64 332 68 336 84C354 82 364 100 354 114C364 126 356 144 342 144C338 158 322 164 312 154C304 168 284 168 278 154C268 160 258 156 254 146Z',
  chat: 'M236 176C226 140 240 106 272 96C300 86 336 90 354 108C374 128 378 156 370 184C362 170 352 162 340 160C318 176 288 180 262 174C270 168 276 162 278 154C262 158 248 166 236 176Z',
  renard: 'M230 176C221 140 235 107 262 96L250 75C276 71 297 78 309 91L324 62C342 76 352 94 354 111C373 125 380 150 372 178C362 164 352 156 341 153C340 170 332 183 319 192C317 174 307 161 292 154C284 173 266 186 246 190C251 177 250 167 246 160C240 165 235 170 230 176Z',
};

export const ANIMAUX = {
  lapin: {
    nom: 'Lapin', caractere: 'Vif et curieux : toujours une question d’avance.', carrure: 0.94, inclinaison: 3,
    couleurs: { peau: ['Pelage', '#c99a6c'], clair: ['Museau et motif clair', '#fff1dd'], motif: ['Motif', '#7a5232'], cheveux: ['Toupet', '#9a6a42'], yeux: ['Yeux', '#4f9a5c'], cape: ['Cape', '#3f6f9a'], haut: ['Tunique', '#e0b95c'], bas: ['Pantalon', '#5d5a4a'], magie: ['Magie', '#9be06a'] },
  },
  chat: {
    nom: 'Chat', caractere: 'Indépendant et malin : il fait semblant de s’en moquer.', carrure: 0.93, inclinaison: -4,
    couleurs: { peau: ['Pelage', '#8d8a9a'], clair: ['Museau et motif clair', '#f1eef2'], motif: ['Motif', '#4c4960'], bouts: ['Bouts des oreilles', '#3a3748'], cheveux: ['Mèche', '#55526a'], yeux: ['Yeux', '#d9a62e'], cape: ['Cape', '#7a3f6e'], haut: ['Tunique', '#5c7f8c'], bas: ['Pantalon', '#4a4456'], magie: ['Magie', '#c58cf0'] },
  },
  renard: {
    nom: 'Renard', caractere: 'Rusé et joueur : il a déjà un plan.', carrure: 0.98, inclinaison: 2,
    couleurs: { peau: ['Pelage', '#e58543'], clair: ['Museau et motif clair', '#fff0da'], motif: ['Motif', '#8a3a1c'], bouts: ['Bouts des oreilles', '#4a2620'], cheveux: ['Mèche', '#b8512a'], yeux: ['Yeux', '#3f9a78'], cape: ['Cape', '#5b4a8a'], haut: ['Tunique', '#5f8a68'], bas: ['Pantalon', '#6b4a3a'], magie: ['Magie', '#ffb04a'] },
  },
  dragon: {
    nom: 'Dragon', caractere: 'Fier et courageux : il ne recule devant aucun problème.', carrure: 1.08, inclinaison: 0, masque: { cape: 'ailes' },
    couleurs: { peau: ['Écailles', '#4f9478'], clair: ['Museau et motif clair', '#f3e7bd'], motif: ['Motif', '#2c5a4a'], membrane: ['Ailes', '#e0944a'], corne: ['Cornes', '#e8d5a4'], cheveux: ['Crête', '#c2553a'], yeux: ['Yeux', '#e0a02a'], cape: ['Cape', '#8a3434'], haut: ['Tunique', '#7a5a48'], bas: ['Pantalon', '#3f4650'], magie: ['Magie', '#ff7a4a'] },
  },
};

// ---------- Pièces de départ, reprises par variantes.js ----------
export const oreille = (dedans) => piece('M218 150C190 106 178 52 188 4C224 20 260 58 282 108Z', 'var(--peau)', { s: 9, brut: '<path d="M180 0H250L214 62L204 50L196 66L188 54L180 66Z" fill="var(--bouts)"/>' })
  + piece('M224 138C206 106 198 72 200 42C224 58 246 84 262 112L248 108L250 122L236 116L238 132Z', 'var(--clair)', { s: 9, w: 2.6, ombre: '#8a2b34' }) + (dedans ?? '');
export const queueRenard = () => piece('M262 566C214 640 118 656 66 590C26 536 34 452 86 398C84 420 90 436 100 446L104 424C112 452 130 470 152 482L150 464C190 486 236 506 262 530Z', 'var(--peau)', { s: 16,
    brut: '<path d="M20 380H130L152 482L132 470L128 494L108 476L96 502L80 480L62 502L50 478L30 490Z" fill="var(--clair)"/>', o: 'M262 566C214 640 118 656 66 590C110 616 190 600 256 540Z', t: 'M112 560C140 574 176 572 204 556M92 520C108 536 128 544 148 542M176 520C196 530 214 534 230 534' });
export const queueLapin = () => `<g transform="translate(-24 -6)">${claire('M196 560C176 556 168 534 182 520C178 500 198 486 216 494C230 480 256 490 258 510C274 520 272 546 256 554C250 574 224 580 212 568C206 570 200 568 196 560Z', { s: 9, w: 4, t: 'M200 528C208 524 216 526 220 532M222 506C230 504 238 508 240 516M224 552C232 554 240 550 242 542' })}</g>`;
export const ailesDragon = () => `<g transform="translate(36 0) scale(.88 1)">${enDouble(() => piece('M262 420C214 340 130 286 34 278C58 318 56 362 26 404C64 396 88 416 98 456C128 436 158 448 172 488C198 466 232 470 262 490Z', 'var(--membrane)', { s: 13, t: 'M256 424C200 380 130 320 36 280M256 436C190 420 130 412 98 456M258 452C226 450 196 462 172 488' })
        + fourrure('M268 428C220 344 132 278 30 268L26 284C122 300 206 362 256 440Z', { s: 5, w: 3.6 }) + piece('M30 270L8 250L36 252L48 272Z', 'var(--corne)', { s: 3, w: 3 }))}</g>`;
