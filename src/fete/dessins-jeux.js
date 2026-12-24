// Les dessins dont les jeux ont besoin dans le navigateur (à part de dessins.js, qui est bien plus lourd).
export const E1 = 'stroke="#36312b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
export const mot = (x, y, s, t, c = '#36312b') => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" font-weight="700" font-family="Kalam,cursive">${t}</text>`;
export const BANDES = ['#7fb069', '#b5c95a', '#f0dc7a', '#f2b950', '#ea8a45', '#cf4a2e'];
/** Le mât de force, avec ses marques de 5 en 5. */
export const MAT = `<svg viewBox="0 0 280 330" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path d="M12 304h256v26H12z" fill="#9a5a33" ${E1}/><path d="M104 44h72v260h-72z" fill="#6d3f2e" ${E1}/>${BANDES.map((c, i) => `<path d="M114 ${264 - i * 37}h52v37h-52z" fill="${c}"/>${mot(202, 272 - i * 37, 20, (i + 1) * 5, 'var(--chiffre)')}<path d="M168 ${264 - i * 37}h12" stroke="var(--chiffre)" stroke-width="3"/>`).join('')}
      <g class="cloche"><path d="M112 46q0-38 28-38t28 38z" fill="#f2c14e" ${E1}/><circle cx="140" cy="51" r="7" fill="#36312b"/></g><rect class="palet-jeu" x="100" y="285" width="80" height="18" rx="8" fill="#2f6672" ${E1}/></svg>`;
/** Un ballon qui porte une fraction ou un nombre décimal. */
export const ballonSvg = (texte, couleur) => { const [a, b] = texte.split('/'); return `<svg viewBox="0 0 84 104" aria-hidden="true"><path d="M42 82q-8 16 2 40" fill="none" stroke="#fff1df" stroke-width="2"/><path d="M42 84l-7 8h14z" fill="${couleur}"/><ellipse cx="42" cy="42" rx="38" ry="43" fill="${couleur}" stroke="#36312b" stroke-width="2.5"/><ellipse cx="22" cy="20" rx="6" ry="10" fill="#fff" opacity=".45" transform="rotate(28 22 20)"/>${b ? `${mot(42, 40, 27, a, '#fff')}<path d="M26 45h32" stroke="#fff" stroke-width="3.5"/>${mot(42, 70, 27, b, '#fff')}` : mot(42, 53, 28, texte, '#fff')}</svg>`; };
