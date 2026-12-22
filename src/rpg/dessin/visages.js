// Visages composés de traits réglables : forme, yeux, sourcils, nez, bouche, oreilles, marques.
// Pour ajouter un visage : une entrée dans VISAGES.
import { ENCRE, gemme, piece, suivant } from './base.js';

export const PEAU_OMBRE = '#8a2b34';
export const HAUT_CRANE = '130 340 104 300 104C260 104 226 130';
export const FORMES = {
  ovale: `M224 180C221 226 228 256 248 282C266 304 285 317 300 319C315 317 334 304 352 282C372 256 379 226 376 180C374 ${HAUT_CRANE} 224 180Z`,
  douce: `M221 188C216 234 223 266 247 289C265 306 284 315 300 316C316 315 335 306 353 289C377 266 384 234 379 188C376 ${HAUT_CRANE} 221 188Z`,
  coeur: `M219 190C213 236 222 264 248 287C270 305 289 316 300 318C311 316 330 305 352 287C378 264 387 236 381 190C378 ${HAUT_CRANE} 219 190Z`,
  fine: `M225 180C224 224 230 250 248 276C266 302 286 321 300 326C314 321 334 302 352 276C370 250 376 224 375 180C374 ${HAUT_CRANE} 225 180Z`,
  anguleuse: `M226 180C223 220 225 246 234 268L262 304C276 320 289 326 300 326C311 326 324 320 338 304L366 268C375 246 377 220 374 180C373 ${HAUT_CRANE} 226 180Z`,
  carree: `M220 182C214 226 217 262 229 286C243 311 272 322 300 322C328 322 357 311 371 286C383 262 386 226 380 182C377 ${HAUT_CRANE} 220 182Z`,
};

/**
 * Un œil. l, h : demi-largeur et demi-hauteur ; incl : inclinaison (positif = coin extérieur relevé) ; ri, rj : iris ;
 * dx, dy : direction du regard ; trait : épaisseur de la paupière ; aile : longueur du trait vers l'extérieur ; cils ; eclat : reflets en plus ; fente : pupille verticale.
 */
export function oeil(x, m, { y = 230, l = 21, h = 18, incl = 0, ri = 13, rj = 16, dx = 0, dy = 0, trait = 5, aile = 4, cils = false, eclat = false, fente = false } = {}) {
  const n = 'o' + suivant(), pose = `translate(${x} ${y}) rotate(${m * incl}) scale(${m} 1)`;
  const forme = `M${-l} ${h * 0.15}C${-l * 0.85} ${-h * 0.95} ${l * 0.35} ${-h * 1.28} ${l} ${-h * 0.02}C${l * 0.85} ${h * 0.75} ${l * 0.35} ${h} ${-l * 0.15} ${h}C${-l * 0.65} ${h} ${-l * 0.95} ${h * 0.7} ${-l} ${h * 0.15}Z`;
  const cx = x + dx, cy = y + dy;
  return `<clipPath id="${n}"><path d="${forme}" transform="${pose}"/></clipPath><path d="${forme}" transform="${pose}" fill="#fffaf2"/>
  <g clip-path="url(#${n})"><ellipse cx="${cx}" cy="${cy}" rx="${ri}" ry="${rj}" fill="url(#iris)" stroke="${ENCRE}" stroke-width="2.2"/>
    <ellipse cx="${cx}" cy="${cy + rj * 0.5}" rx="${ri * 0.62}" ry="${rj * 0.28}" fill="var(--y1)" opacity=".7"/><ellipse cx="${cx}" cy="${cy - rj * 0.03}" rx="${ri * (fente ? 0.2 : 0.43)}" ry="${rj * (fente ? 0.74 : 0.48)}" fill="#150c14"/>
    <path d="${forme}" transform="${pose} translate(0 ${-h * 1.42})" fill="#20123f" fill-opacity=".38"/></g>
  <ellipse cx="${cx - ri * 0.38}" cy="${cy - rj * 0.36}" rx="${ri * 0.34}" ry="${rj * 0.3}" fill="#fff"/><circle cx="${cx + ri * 0.42}" cy="${cy + rj * 0.42}" r="${ri * 0.16}" fill="#fff"/>
  ${eclat ? `<circle cx="${cx + ri * 0.45}" cy="${cy - rj * 0.4}" r="${ri * 0.17}" fill="#fff"/><path d="M${cx - ri * 0.5} ${cy + rj * 0.62}Q${cx} ${cy + rj * 0.95} ${cx + ri * 0.5} ${cy + rj * 0.62}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2.4" stroke-linecap="round"/>` : ''}
  <g transform="${pose}"><path d="M${-l - aile} ${h * 0.12 - aile * 0.7}C${-l * 0.9} ${-h - trait * 0.8} ${l * 0.4} ${-h * 1.3 - trait * 0.8} ${l + 2} ${h * 0.02}C${l * 0.4} ${-h * 1.08} ${-l * 0.75} ${-h * 0.72} ${-l + 1.5} ${h * 0.3}Z" fill="${ENCRE}" stroke="${ENCRE}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M${-l * 0.55} ${h * 1.03}C${-l * 0.2} ${h * 1.14} ${l * 0.3} ${h * 1.1} ${l * 0.6} ${h * 0.78}" fill="none" stroke="${ENCRE}" stroke-width="2" stroke-opacity=".6" stroke-linecap="round"/>
    <path d="M${-l * 0.7} ${-h - trait - 2}C${-l * 0.2} ${-h * 1.3 - trait - 3} ${l * 0.4} ${-h * 1.2 - trait - 2} ${l * 0.75} ${-h * 0.7 - trait}" fill="none" stroke="${PEAU_OMBRE}" stroke-width="2" stroke-opacity=".5" stroke-linecap="round"/>
    ${cils ? `<path d="M${-l} ${-h * 0.2}l-11 -6M${-l * 0.86} ${-h * 0.55}l-9 -9M${-l * 0.6} ${-h * 0.9}l-5 -10" stroke="${ENCRE}" stroke-width="3" stroke-linecap="round"/>` : ''}</g>`;
}
/** Sourcil. ext, int : hauteurs des bouts extérieur et intérieur ; arc : courbure ; ep : épaisseur. */
export const sourcil = (x, m, { ext = 204, int = 206, arc = 14, ep = 8 }) => { const c = Math.min(ext, int) - arc / 2; return `<path transform="translate(${x} 0) scale(${m} 1)" d="M-29 ${ext}Q-8 ${c} 23 ${int - ep * 0.2}L25 ${int + ep * 0.8}Q-6 ${c + ep * 1.25} -29 ${ext}Z" fill="var(--sourcil)" stroke="var(--sourcil)" stroke-width="2" stroke-linejoin="round"/>`; };

export const fin = (d, w = 2.6, c = '#5a261c') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const NEZ = {
  petit: fin('M296 266Q300 269 304 266', 2.6),
  fin: `<path d="M302 236C306 250 311 258 309 264C305 268 301 268 298 267C302 258 303 248 302 236Z" fill="${PEAU_OMBRE}" fill-opacity=".28"/>` + fin('M292 264Q299 270 307 265'),
  droit: `<path d="M304 214C304 236 316 254 313 264C308 270 300 270 295 268C303 256 304 236 304 214Z" fill="${PEAU_OMBRE}" fill-opacity=".34"/>` + fin('M288 262C290 269 298 271 304 270C310 269 313 266 313 261', 2.8) ,
  retrousse: `<ellipse cx="300" cy="260" rx="14" ry="9" fill="#d9543f" fill-opacity=".22"/>` + fin('M289 262Q292 268 296 266M304 266Q308 268 311 262M294 256Q300 252 306 256') + '<ellipse cx="297" cy="257" rx="3.4" ry="2.2" fill="#fff" opacity=".55"/>',
  rond: `<path d="M284 262C280 246 292 236 302 238C316 240 322 252 318 264C312 274 290 274 284 262Z" fill="#d9543f" fill-opacity=".3"/><path d="M308 240C320 246 322 258 316 266C308 272 296 272 290 269C304 268 312 256 308 240Z" fill="${PEAU_OMBRE}" fill-opacity=".3"/>` + fin('M284 262C288 273 312 274 318 262C321 254 318 246 312 241M283 262C280 258 281 254 283 251', 3) + '<ellipse cx="295" cy="249" rx="5" ry="3.4" fill="#fff" opacity=".5"/>',
};
/** Lunettes et cache-œil : remplis par traits.js. */
export const SUR_YEUX = {};
export const LEVRE = '#4a1d18';
export const BOUCHES = {
  doux: fin('M284 289Q300 298 316 289', 3, LEVRE) + '<path d="M291 296Q300 301 309 296" fill="none" stroke="#c4604f" stroke-width="3" stroke-opacity=".6" stroke-linecap="round"/>',
  serieux: fin('M284 292Q300 288 316 292', 3.2, LEVRE) + fin('M293 301Q300 303 307 301', 2.2),
  coin: fin('M280 292C294 297 312 294 324 283M324 283L329 281', 3.2, LEVRE) + fin('M293 303Q301 305 309 302', 2.2),
  joie: `<path d="M282 285Q300 291 318 285C316 301 308 307 300 307C292 307 284 301 282 285Z" fill="#7a2230" stroke="${LEVRE}" stroke-width="3" stroke-linejoin="round"/><path d="M286 288Q300 293 314 288L313 292Q300 296 287 292Z" fill="#fff"/><path d="M290 303Q300 296 310 303Q300 309 290 303Z" fill="#e57b74"/>`,
  malice: fin('M278 287C290 296 306 295 322 281M322 281Q327 279 328 275', 3.2, LEVRE) + `<path d="M311 290L316 299L319 285Z" fill="#fff" stroke="${LEVRE}" stroke-width="2" stroke-linejoin="round"/>`,
  farouche: fin('M286 296Q300 290 314 296', 3.2, LEVRE) + '<path d="M290 298Q300 304 310 298" fill="none" stroke="#b5485a" stroke-width="3.6" stroke-opacity=".6" stroke-linecap="round"/>',
  franc: fin('M272 286C286 300 314 300 330 282M269 284L273 288M330 282L334 280', 3.4, LEVRE) + fin('M292 305Q302 308 311 304', 2.4),
};
const taches = (l) => `<g fill="#a4502f" fill-opacity=".62">${l.map(([x, y, r = 1.9]) => `<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${600 - x - 3}" cy="${y + 2}" r="${r}"/>`).join('')}</g>`;
export const MARQUES = {
  rousseurs: taches([[240, 262], [248, 268, 2.3], [257, 261], [252, 256, 1.6], [263, 268], [272, 263, 1.6], [280, 254, 1.5], [244, 274, 1.5]]),
  guerre: '<g fill="#8e2434"><path d="M238 262L252 260L247 272ZM256 266L268 264L263 275ZM243 276L254 276L249 285Z"/><path d="M362 262L348 260L353 272ZM344 266L332 264L337 275ZM357 276L346 276L351 285Z"/></g>',
  cicatrice: fin('M346 254L362 278', 5, '#f3c9a6') + fin('M348 254L364 278M349 264L357 259M355 273L363 268', 2, '#a5483a'),
  pansement: '<g transform="rotate(-14 350 270)"><rect x="334" y="264" width="32" height="12" rx="5" fill="#f3dfbd" stroke="#5a3524" stroke-width="2.4"/><path d="M345 265v10M355 265v10" stroke="#b98d63" stroke-width="1.8"/></g>',
};
// Bandeaux portés par-dessus les cheveux
export const BANDEAUX = {
  tribal: () => piece('M195 166C232 138 368 138 405 166L407 188C368 160 232 160 193 188Z', 'var(--cuir)', { s: 5, w: 3.6, brut: '<path d="M194 180L212 162L226 172L240 154L254 164L270 150L285 160L300 149L315 160L330 150L346 164L360 154L374 172L388 162L406 180" fill="none" stroke="#f3e6c8" stroke-width="4.5" stroke-linejoin="round"/>' })
    + [[206, 186], [394, 186]].map(([x, y]) => piece(`M${x - 5} ${y}L${x + 5} ${y}L${x + 7} ${y + 30}L${x} ${y + 44}L${x - 7} ${y + 30}Z`, '#f3e6c8', { s: 3, w: 2.8, t: `M${x} ${y + 8}V${y + 34}` }) + gemme(x, y, 7)).join(''),
  tissu: () => piece('M392 168C416 170 436 182 456 204L436 204L442 226C424 206 408 194 390 188Z', 'var(--bandeau)', { s: 5, w: 3.6, t: 'M398 176C414 180 428 190 438 202' })
    + piece('M202 170C236 144 364 144 398 168L400 190C364 166 236 166 201 192Z', 'var(--bandeau)', { s: 6, w: 3.6, t: 'M232 160C262 152 300 150 330 152M352 164C366 168 380 174 392 182' }) + piece('M388 164L402 166L404 192L390 190Z', 'var(--bandeau)', { s: 3, w: 3 }),
};
const miroir600 = (x) => `<g>${x}</g><g transform="matrix(-1 0 0 1 600 0)">${x}</g>`;
export const anneau = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="${ENCRE}" stroke-width="6.4"/><circle cx="${x}" cy="${y}" r="7" fill="none" stroke="url(#or)" stroke-width="3.2"/>`;
const OREILLES = {
  ronde: () => miroir600(piece('M228 206C211 194 198 203 200 222C202 243 216 258 234 254Z', 'var(--peau)', { s: 5, ombre: PEAU_OMBRE, t: 'M208 214C217 216 223 227 222 241' })),
  grande: () => miroir600(piece('M228 200C204 184 188 198 191 224C194 250 214 266 236 258Z', 'var(--peau)', { s: 6, ombre: PEAU_OMBRE, t: 'M200 212C212 212 220 226 218 246M206 228C212 228 214 234 212 240' })),
};

// ---------- Chevelures dans ce style (dos, contour, reflet, mèches) ----------
export const DOS_COURT = 'M212 150C196 190 200 236 214 270L224 256L232 288L246 262H356L370 288L378 256L392 268C404 230 404 190 390 150Z';
export const CHEVELURES = {
  rebelle: { nom: 'Rebelle', dos: DOS_COURT, d: 'M210 232C196 206 190 178 197 150L174 160C180 130 197 108 218 96L194 82C220 64 248 55 274 58L268 34C300 32 327 45 345 66L372 42C372 60 373 74 374 84C397 98 411 120 413 144L436 142C427 160 417 172 413 186C413 206 405 224 392 242C390 220 384 204 376 192C374 206 368 214 360 218C356 202 346 188 332 176C330 190 324 200 312 206C308 192 296 180 280 170C278 188 268 200 250 206C252 196 250 188 244 180C234 196 228 216 228 242C220 242 214 238 210 232Z',
    o: 'M332 176C346 188 356 202 360 218C368 214 374 206 376 192C384 204 390 220 392 242C405 224 413 206 413 186L436 142L413 144C408 164 384 178 356 158C362 172 350 180 332 176ZM280 170C296 180 308 192 312 206C324 200 330 190 332 176C322 164 306 158 292 156ZM244 180C250 188 252 196 250 206C268 200 278 188 280 170C268 168 252 170 244 180ZM197 150C188 178 196 208 210 232L228 242C218 206 214 174 224 150Z',
    l: 'M224 140C242 106 280 90 322 96L308 105L336 105L322 114L350 118L334 126C300 112 264 116 238 152L236 134Z', t: 'M280 170C274 144 284 122 304 108M332 176C334 152 328 134 314 120M244 180C238 158 248 132 270 114M376 192C378 166 370 144 352 126' },
  carre: { nom: 'Carré ondulé', dos: 'M204 150C178 200 170 262 182 318C192 316 200 308 206 300C206 318 212 330 226 336C234 328 240 318 244 308L258 326H344L358 308C362 320 368 330 376 336C388 330 394 318 394 300C400 308 408 316 418 318C430 262 422 200 396 150Z',
    d: 'M212 300C190 288 176 262 184 232C174 214 180 190 190 178C188 128 222 88 272 76C306 66 340 74 356 90C396 102 416 142 410 182C424 196 426 220 416 238C422 264 410 290 388 300C396 274 392 240 376 212C356 200 338 178 330 150C310 180 272 202 236 208C222 236 224 270 212 300Z',
    o: 'M330 150C338 178 356 200 376 212C392 240 396 274 388 300C410 290 422 264 416 238C426 220 424 196 410 182C402 196 372 190 350 166C346 162 336 154 330 150ZM184 232C176 262 190 288 212 300C224 270 222 236 236 208C214 214 200 210 190 196C184 208 180 220 184 232ZM236 208C272 202 310 180 330 150C318 150 300 156 290 164C270 180 252 196 236 208Z',
    l: 'M212 156C226 116 270 94 316 100L302 108L334 112L316 120L340 128C296 118 250 130 224 176L222 158Z', t: 'M330 150C328 128 334 110 346 98M296 162C270 180 246 192 216 200M206 226C200 250 204 272 212 286M392 226C400 250 398 270 392 284M356 176C372 192 388 202 402 206' },
  boucle: { nom: 'Boucles en bataille', dos: DOS_COURT, d: 'M206 230C188 218 186 198 197 185C180 172 184 147 203 143C197 120 215 102 236 107C238 84 264 74 283 87C297 68 328 70 337 89C360 78 383 93 382 114C404 114 415 137 404 153C422 165 420 192 403 199C411 216 402 235 388 238C388 220 382 206 374 197C366 210 350 210 343 197C332 208 313 206 305 192C292 206 272 206 264 193C254 208 238 210 230 200C222 211 216 224 214 240C210 238 208 234 206 230Z',
    o: 'M374 197C382 206 388 220 388 238C402 235 411 216 403 199C420 192 422 165 404 153C404 170 390 180 376 176C378 184 378 190 374 197ZM305 192C313 206 332 208 343 197C346 188 344 178 336 172C326 182 314 186 305 192ZM230 200C238 210 254 208 264 193C264 184 258 178 250 176C246 186 238 194 230 200ZM203 143C184 147 180 172 197 185C186 198 188 218 206 230L214 240C212 210 214 180 222 160Z',
    l: 'M226 132C240 112 262 104 282 110C270 114 256 122 246 136ZM298 104C318 94 340 100 350 114C336 110 320 110 308 116ZM368 130C382 132 390 142 390 154C382 146 374 142 366 142Z', t: 'M236 107C246 110 252 118 250 128M283 87C292 94 296 106 290 116M337 89C342 100 340 112 330 118M382 114C380 126 370 134 358 132M404 153C398 160 388 162 380 156M197 185C206 184 214 176 214 166M264 193C260 178 266 164 278 158M343 197C348 180 342 166 330 160' },
  ebouriffee: { nom: 'Ébouriffée', dos: 'M204 160C184 200 184 246 200 280C206 276 212 268 216 260C218 276 226 288 238 292C240 284 242 274 242 264H356C358 276 364 286 374 290C382 282 386 270 386 258C392 266 400 272 408 272C420 236 416 196 394 160Z',
    d: 'M208 264C184 252 172 226 179 202C172 202 166 205 160 210C160 192 166 177 178 167C170 163 161 162 152 164C161 145 178 133 197 131C194 122 189 115 181 110C202 101 223 98 240 99C239 80 252 65 275 60C267 72 268 81 277 86C302 76 334 79 353 92C360 82 370 76 382 75C376 89 378 102 385 112C394 107 405 105 415 107C405 121 404 136 410 148C421 147 432 150 441 158C427 162 419 173 418 187C426 191 433 198 437 208C425 205 416 210 412 222C416 241 406 258 389 266C394 246 390 226 380 210C376 221 370 228 361 232C360 214 352 200 340 188C334 204 322 216 306 224C308 208 304 196 296 186C284 202 268 212 248 218C250 206 248 198 242 192C232 208 224 226 222 246C220 256 215 262 208 264Z',
    o: 'M340 188C352 200 360 214 361 232C370 228 376 221 380 210C390 226 394 246 389 266C406 258 416 241 412 222C416 210 425 205 437 208C433 198 426 191 418 187C419 173 427 162 441 158L410 148C410 172 386 186 362 172C366 182 352 192 340 188ZM296 186C304 196 308 208 306 224C322 216 334 204 340 188C330 178 316 172 302 170ZM242 192C248 198 250 206 248 218C268 212 284 202 296 186C284 182 264 182 242 192ZM197 131C190 150 188 160 178 167C166 177 160 192 160 210L179 202C172 226 184 252 208 264L222 246C212 220 208 180 224 152Z',
    l: 'M222 142C240 108 282 92 324 99L308 108L340 110L322 118L356 126L338 130C300 116 262 122 238 158L236 138Z', t: 'M296 186C292 160 298 136 316 118M340 188C346 164 342 142 330 124M242 192C240 168 250 142 270 122M380 210C384 182 374 154 358 134M212 236C206 208 210 180 222 160M353 92C346 96 340 102 338 108M277 86C268 92 264 100 264 108M412 222C408 214 402 208 396 206' },
  longue: { nom: 'Longue', dos: 'M206 140C164 210 146 320 158 420C172 408 180 416 186 440C196 424 206 424 214 440C222 396 236 350 246 320H354C364 350 378 396 386 440C394 424 404 424 414 440C420 416 428 408 442 420C454 320 436 210 394 140Z',
    d: 'M206 346C186 290 178 214 196 154C212 102 256 74 304 74C352 74 392 102 406 156C420 214 414 290 394 346C392 300 388 246 370 208C346 194 320 170 306 136C288 172 256 198 230 208C214 244 210 298 206 346Z',
    o: 'M306 136C320 170 346 194 370 208C388 246 392 300 394 346C414 290 420 214 406 156C402 178 376 190 350 170C332 158 318 148 306 136ZM230 208C256 198 288 172 306 136C286 152 262 170 236 178C214 186 200 176 196 154C178 214 186 290 206 346C210 298 214 244 230 208Z',
    l: 'M212 164C226 118 268 92 318 98L302 106L338 112L318 120L366 134L346 138C306 118 256 128 226 184L226 164Z', t: 'M306 136C304 118 308 102 316 92M280 160C262 180 240 194 218 200M334 162C352 182 372 194 388 198M204 240C200 270 202 300 206 320M398 240C402 270 400 300 396 320M214 220C208 250 208 280 210 300' },
  chignon: { nom: 'Chignon fou', dos: DOS_COURT, arriere: () => piece('M246 92C226 84 220 60 236 46C236 26 262 16 278 28C296 18 318 32 314 52C326 66 314 90 296 90C282 100 260 102 246 92Z', 'var(--ch2)', { s: 9, ombre: 'var(--ch3)', force: 0.72, t: 'M236 46C248 44 260 50 262 60M278 28C284 40 280 54 270 62M314 52C304 48 290 54 288 66M246 92C252 82 262 78 272 80', l: 'M244 46C250 36 262 32 272 36C262 40 254 46 250 54Z' }),
    d: 'M214 244C196 204 198 150 224 118C248 90 290 80 328 86C376 94 406 132 404 182C414 190 420 204 416 216C408 210 402 206 396 206C398 222 396 236 390 248C388 224 382 206 372 192C350 188 326 172 314 148C296 178 262 196 232 200C222 212 218 228 214 244Z',
    o: 'M314 148C326 172 350 188 372 192C382 206 388 224 390 248C396 236 398 222 396 206L416 216C420 204 414 190 404 182C390 190 356 180 336 160ZM232 200C262 196 296 178 314 148C290 160 262 178 238 178C222 178 210 168 208 152C198 184 202 218 214 244C218 228 222 212 232 200Z',
    l: 'M226 148C240 114 280 98 326 104L310 112L344 118L326 124L364 138C312 120 262 130 238 166L238 148Z', t: 'M314 148C312 128 304 110 290 96M284 170C262 180 244 184 226 182M342 170C360 178 376 182 390 180M232 124C246 108 264 98 280 94M372 122C356 106 336 96 318 92' ,
    meches: 'M226 196C206 226 204 262 218 296C220 266 226 238 242 212ZM378 194C392 226 392 250 384 276C380 252 374 230 364 210Z' },
  herisse: { nom: 'Hérissée', dos: DOS_COURT, d: 'M212 230C202 206 198 184 203 164L172 180C174 150 188 130 208 119L180 108C204 92 230 87 251 91L238 60C270 60 294 70 309 85L330 46C350 58 361 77 364 96L402 78C400 102 396 116 391 128L424 132C413 150 404 162 399 173C402 194 398 216 388 234C384 216 380 204 374 194C364 206 352 210 338 208C340 198 336 190 328 182C314 196 294 202 270 200C274 192 274 186 270 178C256 192 240 200 226 204C220 210 216 220 212 230Z',
    o: 'M374 194C380 204 384 216 388 234C398 216 402 194 399 173L424 132L391 128C386 150 362 166 338 156C346 168 340 178 328 182C336 190 340 198 338 208C352 210 364 206 374 194ZM270 178C274 186 274 192 270 200C294 202 314 196 328 182C318 170 300 164 284 164ZM203 164C198 184 202 206 212 230L226 204C216 190 214 170 222 152Z',
    l: 'M226 138C244 108 282 94 322 102L306 110L340 114L322 122L354 132C312 116 268 120 240 152L238 134Z', t: 'M270 178C264 152 276 126 298 112M328 182C332 156 326 136 312 120M374 194C376 166 366 144 350 128M226 160C222 144 230 128 244 118M251 91C262 98 268 106 270 114M364 96C360 106 352 112 344 114' },
};
const yeuxFermes = (v) => [[300 - (v.ecart ?? 38), 1], [300 + (v.ecart ?? 38), -1]].map(([x, m]) => `<g transform="translate(${x} 230) scale(${m} 1)"><path d="M-22 6C-12 -13 12 -13 21 6" fill="none" stroke="${ENCRE}" stroke-width="6.5" stroke-linecap="round"/>${v.cilsFermes ? `<path d="M-22 4l-9 3M-17 -3l-9 -4M-9 -8l-5 -8" stroke="${ENCRE}" stroke-width="3.2" stroke-linecap="round"/>` : ''}</g>`).join('');
/** Les couches de tête d'un visage donné avec une chevelure donnée. */
export function composerTete(v, coiffure) {
  const c = CHEVELURES[coiffure], teint = 'var(--ch2)';
  return {
    cheveuxDos: () => piece(c.dos, 'var(--ch3)', { s: 9 }) + (c.arriere?.() ?? ''),
    cheveuxDevant: () => c.devant?.() ?? '',
    oreilles: () => OREILLES[v.oreilles ?? 'ronde']() + (v.anneau ? anneau(391, 262) : ''),
    tete: () => piece(FORMES[v.forme], 'var(--peau)', { s: 11, ombre: PEAU_OMBRE,
      brut: `<ellipse cx="247" cy="266" rx="23" ry="13" fill="url(#rouge)" opacity="${v.joues ?? 1}"/><ellipse cx="351" cy="266" rx="23" ry="13" fill="url(#rouge)" opacity="${v.joues ?? 1}"/><path d="${c.d}" transform="translate(5 13)" fill="${PEAU_OMBRE}" fill-opacity=".32"/><path d="M304 ${v.forme === 'carree' ? 322 : 326}C332 314 354 290 368 250C358 290 340 310 304 316Z" fill="${PEAU_OMBRE}" fill-opacity=".3"/>${MARQUES[v.marque] ?? ''}${v.pansement ? MARQUES.pansement : ''}` })
      + (v.ferme ? yeuxFermes(v) : oeil(300 - (v.ecart ?? 38), 1, v.yeux) + oeil(300 + (v.ecart ?? 38), -1, v.yeux)) + NEZ[v.nez] + BOUCHES[v.bouche] + (SUR_YEUX[v.surYeux] ?? ''),
    cheveux: () => piece(c.d, teint, { s: 12, ombre: 'var(--ch3)', force: 0.72, o: c.o, l: c.l, t: c.t, brut: c.brut }) + (c.dessus?.() ?? '') + (c.meches ? c.meches.split('Z').filter(Boolean).map((m) => piece(m + 'Z', teint, { s: 5, w: 3.4, ombre: 'var(--ch3)', force: 0.72 })).join('') : '')
      + (BANDEAUX[v.bandeau]?.() ?? '')
      + sourcil(300 - (v.ecart ?? 38), 1, v.sourcils) + sourcil(300 + (v.ecart ?? 38), -1, { ...v.sourcils, ext: v.sourcils.ext - (v.leve ?? 0), int: v.sourcils.int - (v.leve ?? 0) }),
  };
}
export const VISAGES = {
  franche: { pour: 'fille', nom: 'La franche', trait: 'Rond, taches de rousseur, regard droit', forme: 'douce', marque: 'rousseurs', nez: 'petit', bouche: 'doux', coiffure: 'carre', yeux: { l: 22, h: 21, ri: 15, rj: 19, trait: 5, aile: 5, cils: true }, sourcils: { ext: 203, int: 203, arc: 12, ep: 9 }, couleurs: { peau: '#f3c6a2', cheveux: '#8a5230', yeux: '#2f9a78' } },
  reserve: { pour: 'garcon', nom: 'Le réservé', trait: 'Petits yeux, bouche neutre, air grave', forme: 'ovale', nez: 'fin', bouche: 'serieux', joues: 0.35, coiffure: 'boucle', yeux: { l: 19, h: 13.5, ri: 9.5, rj: 11.5, dy: -1, trait: 4.5, aile: 2 }, sourcils: { ext: 208, int: 211, arc: 12, ep: 9 }, couleurs: { peau: '#c98552', cheveux: '#4a4048', yeux: '#6a4a38' } },
  farouche: { pour: 'fille', nom: 'La farouche', trait: 'Grands yeux, sourcils froncés, bandeau et peintures', forme: 'fine', marque: 'guerre', nez: 'petit', bouche: 'farouche', bandeau: 'tribal', joues: 0.5, coiffure: 'longue', yeux: { l: 25, h: 21, incl: 8, ri: 16, rj: 19, trait: 7, aile: 8, cils: true }, sourcils: { ext: 194, int: 212, arc: 2, ep: 8 }, couleurs: { peau: '#ecbf9c', cheveux: '#8e2440', yeux: '#9a4fd0' } },
  baroudeuse: { pour: 'fille', nom: 'La baroudeuse', trait: 'Nez retroussé, rousseurs, air sûr de soi', forme: 'ovale', marque: 'rousseurs', nez: 'retrousse', bouche: 'coin', oreilles: 'grande', coiffure: 'chignon', leve: 5, yeux: { l: 21, h: 16, ri: 12, rj: 14.5, trait: 5, aile: 5, cils: false }, sourcils: { ext: 203, int: 208, arc: 14, ep: 9 }, couleurs: { peau: '#e9a578', cheveux: '#9a4526', yeux: '#3f8f8a' } },
  determine: { pour: 'garcon', nom: 'Le déterminé', trait: 'Mâchoire nette, cicatrice, bandeau rouge', forme: 'anguleuse', marque: 'cicatrice', nez: 'droit', bouche: 'serieux', bandeau: 'tissu', joues: 0.3, coiffure: 'herisse', yeux: { l: 21, h: 14.5, incl: 6, ri: 10.5, rj: 13, trait: 5.5, aile: 3 }, sourcils: { ext: 197, int: 213, arc: 3, ep: 10 }, couleurs: { peau: '#d9935f', cheveux: '#3fa3a0', yeux: '#8a5a34' } },
  lumineuse: { pour: 'fille', nom: 'La lumineuse', trait: 'Très grands yeux brillants, joues roses', forme: 'coeur', nez: 'petit', bouche: 'joie', joues: 1.6, coiffure: 'carre', yeux: { l: 25, h: 26, y: 231, ri: 18, rj: 23, trait: 6, aile: 6, cils: true, eclat: true }, sourcils: { ext: 196, int: 196, arc: 12, ep: 5 }, couleurs: { peau: '#fbdcc4', cheveux: '#e6c678', yeux: '#4fae62' } },
  malicieuse: { pour: 'fille', nom: 'La malicieuse', trait: 'Paupières mi-closes, petit croc, anneau', forme: 'coeur', nez: 'petit', bouche: 'malice', anneau: true, joues: 1.3, coiffure: 'ebouriffee', leve: 7, yeux: { l: 24, h: 19, incl: 5, ri: 16, rj: 20, dy: -1, trait: 7, aile: 8, cils: false, eclat: true }, sourcils: { ext: 200, int: 208, arc: 6, ep: 6 }, couleurs: { peau: '#f8d3b8', cheveux: '#9068c0', yeux: '#8a55b8' } },
  bonvivant: { pour: 'garcon', nom: 'Le bon vivant', trait: 'Visage large, gros nez, sourire franc', forme: 'carree', nez: 'rond', bouche: 'franc', oreilles: 'grande', pansement: true, coiffure: 'rebelle', leve: 6, ecart: 36, yeux: { l: 19, h: 18, ri: 12, rj: 14.5, trait: 4.5, aile: 2 }, sourcils: { ext: 204, int: 203, arc: 14, ep: 12 }, couleurs: { peau: '#eeb088', cheveux: '#5d3d2c', yeux: '#2f8f7c' } },
  tenebreux: { pour: 'garcon', nom: 'Le ténébreux', trait: 'Traits anguleux, regard perçant, anneau', forme: 'anguleuse', nez: 'droit', bouche: 'coin', anneau: true, joues: 0.2, coiffure: 'herisse', yeux: { l: 22, h: 12.5, incl: 7, ri: 10, rj: 12.5, dy: -1, trait: 6.5, aile: 4 }, sourcils: { ext: 200, int: 215, arc: 2, ep: 11 }, couleurs: { peau: '#b36f47', cheveux: '#37476b', yeux: '#7a5a8a' } },
};
