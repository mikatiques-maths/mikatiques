// Outils de dessin : contour foncé, aplats clair / moyen / ombre, comme les personnages. Repère : centre du portrait, anneau d'XP jusqu'au rayon 120.
export const O = '#2a1a12';
let compte = 0;
export const id = (n) => `${n}${++compte}`;
export const f1 = (x) => +x.toFixed(1);
export const P = (r, a) => [f1(r * Math.sin((a * Math.PI) / 180)), f1(-r * Math.cos((a * Math.PI) / 180))];
export const suite = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
export const g = (t, contenu, plus = '') => `<g transform="${t}" ${plus}>${contenu}</g>`;
/** Pose un dessin (pointé vers le haut) à un angle autour du portrait. */
export const pose = (r, a, contenu, tourne = 0, k = 1) => { const [x, y] = P(r, a); return g(`translate(${x} ${y}) rotate(${a + tourne}) scale(${k})`, contenu); };
export const droit = (r, a, contenu, k = 1) => { const [x, y] = P(r, a); return g(`translate(${x} ${y}) scale(${k})`, contenu); };
export const forme = (d, fill, l = 2.6, plus = '') => `<path d="${d}" fill="${fill}" stroke="${O}" stroke-width="${l}" stroke-linejoin="round" stroke-linecap="round" ${plus}/>`;
export const aplat = (d, fill, plus = '') => `<path d="${d}" fill="${fill}" ${plus}/>`;
export const trait = (d, c, l, plus = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round" ${plus}/>`;
export const rond = (x, y, r, fill, l = 2.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${l ? `stroke="${O}" stroke-width="${l}"` : ''}/>`;
export const anneau = (a, b) => `M0 ${-b}A${b} ${b} 0 1 1 -.01 ${-b}ZM0 ${-a}A${a} ${a} 0 1 0 .01 ${-a}Z`;
export const arc = (a, b, de, vers) => { const p = P(b, de), q = P(b, vers), r = P(a, vers), s = P(a, de), G = vers - de > 180 ? 1 : 0; return `M${p}A${b} ${b} 0 ${G} 1 ${q}L${r}A${a} ${a} 0 ${G} 0 ${s}Z`; };
export const ligneArc = (r, de, vers) => `M${P(r, de)}A${r} ${r} 0 ${vers - de > 180 ? 1 : 0} 1 ${P(r, vers)}`;
/** Bande de métal : [clair, moyen, ombre, creux] */
export const bande = (a, b, [cl, mo, om, cr]) => { const e = b - a;
  return forme(anneau(a, b), mo) + aplat(arc(a + 1.2, b - 1.2, 75, 215), om) + aplat(arc(b - e * .42, b - 1.2, -80, 40), cl) + aplat(arc(b - e * .3, b - 1.2, 215, 262), cl, 'opacity=".55"') + trait(ligneArc(a + e * .3, 0, 359.9), cr, 1.6); };
export const rivet = ([cl, mo, om]) => rond(0, 0, 4.2, mo, 2) + aplat('M-2.8 1.6A3.2 3.2 0 0 0 3 1A3.4 3.4 0 0 1 -2.8 1.6Z', om) + rond(-1.2, -1.4, 1.2, cl, 0);
export const gemme = (r, [cl, mo, om]) => { const n = 8, p = (k, i) => P(r * k, (360 / n) * i + 22.5);
  return suite(n, (i) => aplat(`M${p(1, i)}L${p(1, i + 1)}L${p(.52, i + 1)}L${p(.52, i)}Z`, [om, om, om, mo, cl, '#fff', cl, mo][i], i === 5 ? 'opacity=".9"' : '')) + aplat(`M${Array.from({ length: n }, (_, i) => p(.52, i)).join('L')}Z`, mo) + aplat(`M${p(.52, 4)}L${p(.52, 5)}L${p(.52, 6)}L${p(.52, 7)}Z`, cl) + `<path d="M${Array.from({ length: n }, (_, i) => p(1, i)).join('L')}Z" fill="none" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>`; };
export const sertie = (r, pierre, metal) => rond(0, 0, r + 4, metal[1]) + aplat(`M${-r - 2} 1A${r + 2} ${r + 2} 0 0 0 ${r + 2} 1A${r + 3} ${r + 1} 0 0 1 ${-r - 2} 1Z`, metal[2]) + gemme(r, pierre);
export const plume = (l, w, [cl, mo, om]) => forme(`M0 0C${w} ${-l * .25} ${w * 1.05} ${-l * .8} ${w * .15} ${-l}C${-w * .75} ${-l * .8} ${-w * .7} ${-l * .3} 0 0Z`, mo, 2.3) + aplat(`M0 -3C${-w * .55} ${-l * .3} ${-w * .6} ${-l * .78} ${w * .05} ${-l * .95}Q${-w * .1} ${-l * .5} 0 -3Z`, om) + trait(`M${w * .45} ${-l * .35}Q${w * .6} ${-l * .65} ${w * .32} ${-l * .85}`, cl, 1.8);
/** Aile droite accrochée au cadre ; pour la gauche, on la retourne. */
export const aile = (couleurs, { n = 7, l = 86, de = 28, a = 118, dessus = 0 } = {}) => suite(n, (j) => { const i = n - 1 - j, t = i / (n - 1); return g(`translate(${f1(118 + 10 * Math.sin(t * 3))} ${f1(-34 + t * 62)}) rotate(${f1(de + t * (a - de))})`, plume(l * (1 - t * .5), 11, couleurs)); }) + suite(n - 1, (j) => { const i = n - 2 - j, t = i / (n - 2); return g(`translate(${f1(117 + 8 * Math.sin(t * 3))} ${f1(-32 + t * 54)}) rotate(${f1(de - 4 + t * (a - de))})`, plume(l * (.56 - t * .24), 9, dessus || couleurs)); });
export const deux = (x) => x + g('scale(-1 1)', x);
export const feuille = (l, [cl, mo, om]) => { const w = l * .36; return forme(`M0 0C${w} ${-l * .2} ${w} ${-l * .7} 0 ${-l}C${-w} ${-l * .7} ${-w} ${-l * .2} 0 0Z`, mo, 2.1) + aplat(`M0 -1.5C${-w * .8} ${-l * .25} ${-w * .8} ${-l * .68} 0 ${-l * .93}Z`, om) + trait(`M0 ${-l * .12}L0 ${-l * .78}`, cl, 1.3); };
export const etoile = (n, R, r, a = 0) => 'M' + Array.from({ length: n * 2 }, (_, i) => P(i % 2 ? r : R, (180 / n) * i + a)).join('L') + 'Z';
export const eclat = (R, c = '#fff') => aplat(`M0 ${-R}Q${R * .12} ${-R * .12} ${R} 0Q${R * .12} ${R * .12} 0 ${R}Q${-R * .12} ${R * .12} ${-R} 0Q${-R * .12} ${-R * .12} 0 ${-R}Z`, c);
export const scintille = (x, y, R, c, t = 0) => g(`translate(${x} ${y})`, `<g class="scintille" style="animation-delay:${-t}s">${eclat(R, c)}</g>`);
export const lueur = (r, c, o = .7) => { const k = id('lu'); return `<radialGradient id="${k}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><circle r="${r}" fill="url(#${k})"/>`; };
export const rayons = (n, r, c, o) => { const k = id('ra'); return `<radialGradient id="${k}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${r}"><stop offset=".6" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><g class="tourne">${suite(n, (i) => aplat(`M0 0L${P(r * 1.05, (360 / n) * i - 180 / n * .5)}L${P(r * 1.05, (360 / n) * i + 180 / n * .5)}Z`, `url(#${k})`))}</g>`; };
export const couronne = ([cl, mo, om], pierre) => forme('M-34 0L-40 -26L-22 -14L-13 -34L0 -16L13 -34L22 -14L40 -26L34 0Q0 9 -34 0Z', mo) + aplat('M8 4L13 -30L22 -11L38 -22L33 -1Q20 4 8 4Z', om) + trait('M-35 -18L-32 -3', cl, 2.4) + trait('M-14 -26L-18 -9', cl, 2) + forme('M-35 -2Q0 8 35 -2L34 7Q0 17 -34 7Z', mo, 2.4) + trait('M-31 2Q-14 7 0 7', cl, 2) + [[-40, -28, 4], [-13, -36, 4.5], [13, -36, 4.5], [40, -28, 4]].map(([x, y, r]) => rond(x, y, r, cl, 2.2)).join('') + g('translate(0 -4)', gemme(8, pierre));

// ---------- Textes des plaques ----------
export const mot = (t, x, y, s, c, plus = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" class="main" ${plus}>${t}</text>`;
export const petit = (t, x, y, s, c, plus = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" class="texte" ${plus}>${t}</text>`;
/** Grand nombre avec contour foncé et dégradé. */
export const nombre = (n, x, y, s, [haut, bas], contour = O, e = 7) => { const k = id('no'); return `<linearGradient id="${k}" x1="0" y1="0" x2="0" y2="1"><stop offset=".15" stop-color="${haut}"/><stop offset=".55" stop-color="${haut}"/><stop offset=".62" stop-color="${bas}"/><stop offset="1" stop-color="${bas}"/></linearGradient><text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" class="main" fill="url(#${k})" stroke="${contour}" stroke-width="${e}" stroke-linejoin="round" paint-order="stroke">${n}</text>`; };
/** Ruban derrière une plaque : deux pans repliés. */
export const ruban = (demi, y, h, [cl, mo, om]) => deux(forme(`M${demi - 14} ${y + 6}L${demi + 34} ${y + 8}L${demi + 22} ${y + 8 + h / 2}L${demi + 34} ${y + 8 + h}L${demi - 14} ${y + 6 + h}Z`, mo) + aplat(`M${demi - 12} ${y + 8 + h * .6}L${demi + 25} ${y + 8 + h * .62}L${demi + 30} ${y + 6 + h}L${demi - 12} ${y + 4 + h}Z`, om) + trait(`M${demi + 4} ${y + 12}L${demi + 26} ${y + 13}`, cl, 2));
/** Plaque : contour quelconque, avec bord et fond. */
export const cartouche = (d, dInt, metal, fond) => forme(d, metal[1], 3) + `<path d="${d}" fill="none" stroke="${metal[0]}" stroke-width="2" opacity=".9" transform="translate(0 2.6) scale(.975 .93)"/>` + forme(dInt, fond, 2);
export const boite = (w, h, c, y = 0) => `M${-w + c} ${y}L${w - c} ${y}L${w} ${y + c}L${w} ${y + h - c}L${w - c} ${y + h}L${-w + c} ${y + h}L${-w} ${y + h - c}L${-w} ${y + c}Z`;
export const arrondi = (w, h, r, y = 0) => `M${-w + r} ${y}H${w - r}Q${w} ${y} ${w} ${y + r}V${y + h - r}Q${w} ${y + h} ${w - r} ${y + h}H${-w + r}Q${-w} ${y + h} ${-w} ${y + h - r}V${y + r}Q${-w} ${y} ${-w + r} ${y}Z`;
