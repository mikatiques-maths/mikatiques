// Les pinceaux des monstres et des boss. Un dessin n'utilise que trois couleurs (--a, --b, --c) : ombres, lumières et contours en découlent (styles : duel.css).
let n = 0;
export const st = (c) => ({ a: 'fill:var(--a)', b: 'fill:var(--b)', c: 'fill:var(--c)', ao: 'fill:var(--ao)', bo: 'fill:var(--bo)', al: 'fill:var(--al)', bl: 'fill:var(--bl)', co: 'fill:var(--co)', noir: 'fill:var(--trait)' }[c] ?? `fill:${c}`);
export const trait = 'stroke:var(--trait)';
/** Une forme peinte : ombre en bas à droite, lumière en haut à gauche, contour. plus : détails coupés par la forme. */
export const f = (d, c = 'a', { o = 9, l = 4, w = 4.5, plus = '' } = {}) => { const i = `m${n++}`, v = 'M-400-400H700V700H-400Z'; return `<clipPath id="${i}"><path d="${d}"/></clipPath><path d="${d}" style="${st(c)}"/><g clip-path="url(#${i})">${plus}${o ? `<path fill-rule="evenodd" transform="translate(${-o} ${-o * .8})" d="${v}${d}" style="fill:var(--ombre)"/>` : ''}${l ? `<path fill-rule="evenodd" transform="translate(${l} ${l * 1.1})" d="${v}${d}" fill="#fff" opacity=".42"/>` : ''}</g><path d="${d}" fill="none" stroke-width="${w}" style="${trait}"/>`; };
export const t = (d, w = 4, c = 'var(--trait)') => `<path d="${d}" fill="none" stroke-width="${w}" style="stroke:${c}"/>`;
export const plein = (d, c, op = 1) => `<path d="${d}" style="${st(c)}" opacity="${op}"/>`;
export const rond = (x, y, r, s = r) => `M${x - r} ${y}A${r} ${s} 0 1 1 ${x + r} ${y}A${r} ${s} 0 1 1 ${x - r} ${y}Z`;
export const poly = (...p) => 'M' + p.map((q) => q.join(' ')).join('L') + 'Z';
/** Un œil : a = inclinaison de la paupière (négatif : méchant à gauche), p = part de l'œil couverte. */
export const oeil = (x, y, r, { s = r * 1.12, a = 0, p = .22, dx = -r * .28, dy = r * .1, iris = 'c', peau = 'a', fond = '#fffdf4' } = {}) => { const i = `m${n++}`, h = y - s + 2 * s * p; return `<g class="oeil"><clipPath id="${i}"><path d="${rond(x, y, r, s)}"/></clipPath><path d="${rond(x, y, r, s)}" style="${st(fond)}"/><g clip-path="url(#${i})"><path d="${rond(x + dx, y + dy, r * .6, s * .62)}" style="${st(iris)}"/><path d="${rond(x + dx, y + dy, r * .34, s * .4)}" fill="#1d1016"/><circle cx="${x + dx - r * .2}" cy="${y + dy - s * .26}" r="${r * .17}" fill="#fff"/><path d="${rond(x, y - s * .8, r * 1.2, s * .5)}" fill="#2a1030" opacity=".18"/>${p ? `<g transform="rotate(${a} ${x} ${h})"><path d="M${x - 3 * r} ${h - 4 * s}H${x + 3 * r}V${h}H${x - 3 * r}Z" style="${st(peau)}"/><path d="M${x - 3 * r} ${h}H${x + 3 * r}" stroke-width="5" style="${trait}"/></g>` : ''}</g><path d="${rond(x, y, r, s)}" fill="none" stroke-width="4" style="${trait}"/></g>`; };
/** Une bouche : gueule sombre, langue, dents (haut puis bas). */
export const bouche = (d, dents = '', langue = '') => { const i = `m${n++}`; return `<clipPath id="${i}"><path d="${d}"/></clipPath><path d="${d}" fill="#4a1420"/><g clip-path="url(#${i})">${langue ? `<path d="${langue}" fill="#e2616a"/>` : ''}<path d="${dents}" fill="#fffbea" stroke-width="2.6" style="${trait}"/></g><path d="${d}" fill="none" stroke-width="4.5" style="${trait}"/>`; };
/** Un cube vu de trois quarts. */
export const cube = (x, y, s, c = 'a', dans = '') => { const p = (a, b) => [x + a * s, y + b * s].map((v) => +v.toFixed(1)), A = p(0, 0), B = p(.9, .14), C = p(.9, 1.02), D = p(0, .84), E = p(.46, -.26), F = p(1.36, -.14), G = p(1.36, .7); return `${f(poly(B, F, G, C), c + 'o', { o: 0, l: 0 })}${f(poly(A, B, C, D), c, { o: s * .07, l: s * .035, plus: dans })}${f(poly(A, E, F, B), c + 'l', { o: 0, l: 0 })}`; };
export const ombreSol = (x, r, y = 222) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .13}" fill="#1d1016" opacity=".28"/>`;
export const texte = (x, y, s, q, c = 'var(--trait)', r = 0) => `<text x="${x}" y="${y}" font-family="Kalam" font-weight="700" font-size="${s}" text-anchor="middle" transform="rotate(${r} ${x} ${y})" style="fill:${c}">${q}</text>`;
export const lueur = (d, op = .9) => `<path d="${d}" style="fill:var(--c)" opacity="${op}" filter="url(#lueur)"/>`;

export const hexa = (x, y, r) => poly(...[0, 1, 2, 3, 4, 5].map((i) => [+(x + r * Math.cos(i * Math.PI / 3)).toFixed(1), +(y + r * .86 * Math.sin(i * Math.PI / 3)).toFixed(1)]));
/** Un corps de serpent : un trait épais, son ventre, son ombre. */
export const anneau = (d, w, c = 'a') => `<path d="${d}" fill="none" stroke-width="${w + 9}" style="${trait}"/><path d="${d}" fill="none" stroke-width="${w}" style="stroke:var(--${c})"/><path d="${d}" fill="none" stroke-width="${w * .3}" transform="translate(2 ${w * .33})" style="stroke:var(--${c}o)"/><path d="${d}" fill="none" stroke-width="${w * .16}" transform="translate(-2 ${-w * .3})" stroke="#fff" opacity=".45"/>`;

/** Un tentacule, une corne, une queue : une ligne de points épaissie de w0 à w1. d : son contour ; c : ses points, avec la normale et l'épaisseur. */
export const ruban = (pts, w0, w1) => { const c = [], P = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))], N = (pts.length - 1) * 9;
  for (let k = 0; k <= N; k++) { const i = Math.min(Math.floor(k / 9), pts.length - 2), u = k / 9 - i, [a, b, e, g] = [P(i - 1), P(i), P(i + 1), P(i + 2)], v = (j) => .5 * (2 * b[j] + (e[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * e[j] - g[j]) * u * u + (3 * b[j] - a[j] - 3 * e[j] + g[j]) * u ** 3), q = (j) => .5 * (e[j] - a[j] + 2 * (2 * a[j] - 5 * b[j] + 4 * e[j] - g[j]) * u + 3 * (3 * b[j] - a[j] - 3 * e[j] + g[j]) * u * u), l = Math.hypot(q(0), q(1)) || 1; c.push([v(0), v(1), -q(1) / l, q(0) / l, w0 + (w1 - w0) * k / N]); }
  const bord = (s) => c.map(([x, y, nx, ny, w]) => `${(x + s * nx * w / 2).toFixed(1)} ${(y + s * ny * w / 2).toFixed(1)}`), g = bord(1), h = bord(-1).reverse(); return { d: `M${g.join('L')}A${w1 / 2} ${w1 / 2} 0 0 0 ${h.join('L')}A${w0 / 2} ${w0 / 2} 0 0 0 ${g[0]}Z`, c }; };
/** Des rayures en travers d'un ruban. */
export const rayures = (c, pas, w = 3.5, coul = 'var(--trait)', debut = 1) => t(c.filter((_, k) => k >= debut && (k - debut) % pas === 0).map(([x, y, a, b, e]) => `M${(x + a * e).toFixed(1)} ${(y + b * e).toFixed(1)}L${(x - a * e).toFixed(1)} ${(y - b * e).toFixed(1)}`).join(''), w, coul);
/** Une forme qui brûle de l'intérieur : yeux des boss, runes. */
export const braise = (d, w = 3.5) => lueur(d, 1) + plein(d, 'c') + t(d, w);
export const miroir = (x, d) => `<g transform="translate(${2 * x} 0) scale(-1 1)">${d}</g>`;
