// Les quinze monstres du jour, en cinq familles, et leurs palettes. Rareté et calendrier : rpg/duel.js ; boss : boss.js ; pinceaux : encre.js
import { BOSS } from './boss.js';
import { PAYS } from './fonds.js';
import { anneau, bouche, cube, f, hexa, lueur, oeil, ombreSol, plein, poly, rond, t, texte, trait } from './encre.js';
let n = 0;
const st = (c) => `fill:var(--${c})`;
const M = {
  // Les Bévues : Les erreurs classiques, en chair et en os.
  virgulin: { nom: 'Virgulin', dit: 'Il déplace la virgule dès que tu regardes ailleurs.', pal: ['#8a63b8', '#f0a04b', '#ffe066'], d: () =>
      ombreSol(116, 62) + f('M92 192Q84 214 62 216Q56 224 76 224H100Q108 212 112 196Z', 'ao', { o: 4 }) + f('M138 192Q136 214 120 217Q114 225 134 225H156Q162 210 160 190Z', 'ao', { o: 4 })
      + f('M66 62Q44 40 48 12Q72 22 92 48Z', 'b', { o: 6 }) + f('M150 50Q170 26 196 24Q192 52 172 72Z', 'b', { o: 6 })
      + f('M196 114Q196 168 150 194Q112 214 66 200Q42 192 34 172Q56 184 82 178Q96 174 104 168Q46 168 42 112Q42 42 118 40Q196 42 196 114Z', 'a', { o: 14, l: 6, plus: plein('M60 60Q90 40 120 52Q84 58 66 84Z', '#fff', .25) + plein('M150 176l10-6 6 10zM164 154l9-5 5 9zM128 186l9-5 6 9z', 'ao') })
      + oeil(86, 100, 22, { a: 14, p: .27 }) + oeil(140, 98, 20, { a: -16, p: .27 })
      + bouche('M62 130Q104 156 158 126Q152 166 108 166Q70 164 62 130Z', 'M70 128L78 146L88 134ZM126 140L138 152L146 128ZM92 170L100 154L110 170ZM112 170L122 156L132 168Z', 'M80 172Q108 144 140 170Z')
      + f('M186 130Q214 128 218 104Q224 98 230 106Q232 142 196 156Z', 'a', { o: 5 }) + `<g class="flotte">${f(rond(222, 82, 13), 'c', { o: 4, l: 3 })}${f('M214 90Q222 100 208 112Q226 110 233 92Z', 'c', { o: 0, l: 0 })}</g>` },
  signos: { nom: 'Signos', dit: 'Une tête dit plus, l’autre dit moins. Vérifie le signe !', pal: ['#3f8f8a', '#d95a3a', '#ffd25e'], d: () =>
      ombreSol(122, 84) + f('M82 184L76 214Q58 216 60 224H108L112 190Z', 'ao', { o: 5 }) + f('M140 188L144 224H190Q190 214 172 212L166 182Z', 'ao', { o: 5 })
      + f('M190 122Q226 132 224 176Q226 196 208 196Q194 196 198 176Q196 158 178 154Z', 'a')
      + f('M54 126Q58 96 122 96Q190 96 194 132Q200 200 122 202Q46 200 54 126Z', 'a', { o: 13, l: 5, plus: plein('M84 206Q78 146 122 144Q168 146 160 206Z', 'al') + t('M98 164Q122 172 146 164M96 182Q122 190 148 182', 4, 'var(--ao)') })
      + f('M60 122Q28 134 24 172Q14 178 20 194Q34 206 48 192Q54 180 46 172Q54 156 74 152Z', 'a')
      + f('M52 176H190V192H52Z', 'b', { o: 4, l: 3 }) + f(rond(122, 184, 15), 'c', { o: 4 }) + t('M114 184H130', 5)
      + f('M130 108Q124 40 176 38Q226 40 218 92Q210 124 172 124Q140 124 130 108Z', 'b', { o: 10, l: 5 }) + f('M150 30H202V46H150Z', 'c', { o: 4, l: 3 })
      + oeil(156, 78, 14, { a: 20, p: .36, peau: 'b' }) + oeil(188, 78, 14, { a: -20, p: .36, peau: 'b' }) + bouche('M148 108Q170 92 196 106Q194 114 172 112Q154 114 148 108Z', 'M152 116L158 102L165 116ZM182 116L188 101L194 116Z')
      + f('M22 86Q14 30 66 26Q118 28 118 78Q118 122 72 122Q30 122 22 86Z', 'a', { o: 11, l: 5 }) + f('M60 -2H76V12H90V28H76V42H60V28H46V12H60Z', 'c', { o: 4, l: 3 })
      + oeil(50, 74, 15, { p: .06, a: 0 }) + oeil(84, 74, 14, { p: .06, a: 0 }) + bouche('M42 94Q66 106 94 92Q90 114 68 114Q48 114 42 94Z', 'M50 90L54 103L62 98L70 104L78 98L86 90Z') },
  retenard: { nom: 'Retenard', dit: 'Il vole les retenues. Note-les, il repartira bredouille.', pal: ['#e27a35', '#3d3a5c', '#ffe9b8'], d: () =>
      ombreSol(124, 82) + f('M150 186Q206 206 224 160Q238 116 212 84Q214 116 194 132Q168 146 150 160Z', 'a', { o: 12, l: 5, plus: plein('M196 74L240 70V128Q222 116 210 120Q212 100 196 74Z', 'c') })
      + `<g transform="translate(6 -20)"><g class="flotte">${f('M168 66Q158 54 166 40L176 46L184 34L194 44L206 38Q208 54 198 64Q232 78 226 112Q218 138 184 136Q150 134 146 108Q144 82 168 66Z', 'b', { o: 9, l: 5 })}${t('M168 66Q184 72 198 64', 6, 'var(--c)')}${texte(196, 116, 38, '+1', 'var(--c)', 6)}</g></g>`
      + f('M98 176L92 212Q74 214 74 224H116L126 184Z', 'b', { o: 5 }) + f('M136 180L144 224H182Q182 214 164 211L162 172Z', 'b', { o: 5 })
      + f('M88 118Q74 178 96 194Q128 206 158 194Q176 172 156 118Z', 'a', { o: 10, plus: plein('M84 120Q104 150 100 200H124Q128 150 118 120Z', 'c') })
      + f('M152 124Q178 128 172 104Q176 92 188 100Q196 138 158 152Z', 'a', { o: 5 }) + f('M92 126Q66 138 58 162Q48 162 48 174Q58 186 70 176Q84 160 102 150Z', 'a', { o: 5, plus: plein('M40 158H74V190H40Z', 'b') })
      + f('M84 116Q120 132 160 112L164 126Q124 146 82 130Z', 'b', { o: 4, l: 3 })
      + f('M70 50L62 -2Q92 8 108 38Z', 'a', { o: 6, plus: plein('M76 44L70 12Q86 20 96 40Z', 'b') }) + f('M124 36Q146 6 174 6Q176 36 156 62Z', 'a', { o: 6, plus: plein('M136 40Q150 20 164 16Q164 34 152 52Z', 'b') })
      + f('M112 30Q164 30 166 78Q162 116 118 122Q88 124 62 108Q36 96 20 98Q22 82 48 70Q66 30 112 30Z', 'a', { o: 10, l: 5, plus: plein('M0 130V92Q50 82 74 100Q104 116 142 98L170 90V140Z', 'c') + plein('M56 62Q86 50 108 74Q124 52 164 60V78Q132 98 104 88Q78 98 52 84Z', 'b') })
      + f(rond(24, 94, 8, 7), 'noir', { o: 0, l: 2, w: 2 }) + oeil(84, 74, 12, { s: 11, a: 16, p: .3, iris: 'a', peau: 'b' }) + oeil(134, 72, 13, { s: 12, a: -16, p: .3, iris: 'a', peau: 'b' }) + t('M42 106Q74 118 104 102Q108 98 106 92', 4.5) + plein('M62 109L67 120L74 111Z', '#fffbea') + t('M62 109L67 120L74 111', 3) },
  // Le Bestiaire : De vrais animaux, mutés par la géométrie.
  rapporthibou: { nom: 'Rapporthibou', dit: 'Il tourne la tête à 180°. Pas un degré de plus.', pal: ['#8d6a4a', '#f3dfae', '#f4a62a'], d: () =>
      ombreSol(120, 62) + f('M84 200L74 222L88 217L94 225L102 216L114 220L106 198Z', 'c', { o: 4 }) + f('M132 200L126 221L138 216L146 225L152 216L166 221L156 198Z', 'c', { o: 4 })
      + f('M186 92Q226 112 214 188Q204 180 200 190Q190 180 184 188Q172 170 170 140Z', 'ao', { o: 6 })
      + f('M120 26Q196 26 196 112Q196 208 120 210Q44 208 44 112Q44 26 120 26Z', 'a', { o: 14, l: 6 })
      + f('M58 200A62 62 0 0 1 182 200Q160 212 120 212Q80 212 58 200Z', 'b', { o: 0, l: 3, plus: Array.from({ length: 19 }, (_, i) => { const a = Math.PI * i / 18, l = i % 3 ? 53 : 45; return t(`M${120 - 62 * Math.cos(a)} ${200 - 62 * Math.sin(a)}L${120 - l * Math.cos(a)} ${200 - l * Math.sin(a)}`, 3); }).join('') + t('M94 202A26 26 0 0 1 146 202M120 200L98 166', 3.5) })
      + f('M54 96Q14 116 26 190Q36 180 42 192Q50 180 58 188Q72 164 70 138Z', 'a', { o: 7, plus: t('M34 142Q44 150 58 144M34 162Q44 170 58 162', 4, 'var(--ao)') })
      + f('M56 58L36 10Q74 14 100 36Z', 'ao', { o: 5 }) + f('M184 58L206 10Q168 14 142 36Z', 'ao', { o: 5 })
      + f('M120 60Q104 26 72 36Q38 48 46 88Q54 124 92 120Q112 116 120 98Q130 116 150 120Q188 122 194 86Q200 48 166 36Q136 28 120 60Z', 'b', { o: 7, l: 4 })
      + oeil(84, 78, 26, { s: 26, a: 12, p: .2, dx: -5, peau: 'b' }) + oeil(156, 78, 26, { s: 26, a: -12, p: .2, dx: -5, peau: 'b' }) + f('M108 96Q120 84 132 96L118 124Z', 'c', { o: 4, l: 3 }) },
  hexatortue: { nom: 'Hexatortue', dit: 'Six côtés partout : sa carapace ne laisse aucun trou.', pal: ['#6fae7a', '#2f6f86', '#f5c84c'], d: () =>
      ombreSol(126, 100) + f('M206 176Q234 174 236 160Q240 184 214 194Z', 'a', { o: 4 }) + f('M172 176Q206 176 204 214Q204 224 178 224Q160 222 162 196Z', 'ao', { o: 6 }) + f('M104 180Q132 180 130 214Q130 222 108 222Q92 222 94 196Z', 'ao', { o: 6 })
      + f('M88 160Q86 118 52 106Q12 102 10 140Q12 172 48 172Q62 178 72 190Z', 'a', { o: 9, l: 5, plus: t('M70 134Q80 140 78 156', 4, 'var(--ao)') })
      + oeil(36, 126, 12, { a: 16, p: .3 }) + oeil(62, 126, 12, { a: -14, p: .3 }) + t('M18 148Q36 160 60 150', 5) + plein('M28 152L32 163L39 155Z', '#fffbea') + t('M28 152L32 163L39 155', 3)
      + f('M64 176Q62 60 144 50Q226 58 222 172Q146 200 64 176Z', 'b', { o: 16, l: 6, plus: [[144, 78], [144, 138], [92, 108], [196, 108], [92, 168], [196, 168], [144, 198], [92, 48], [196, 48], [40, 138], [248, 138]].map(([x, y]) => `<path d="${hexa(x, y, 31)}" style="${st(x === 144 && y === 138 ? 'c' : 'bl')}"/><path d="${hexa(x, y + 5, 24)}" style="${st(x === 144 && y === 138 ? 'co' : 'b')}"/>`).join('') })
      + f('M54 168Q144 200 230 162Q238 170 228 182Q144 216 58 188Q46 178 54 168Z', 'c', { o: 5, l: 4 })
      + f('M70 178Q104 178 104 214Q104 225 78 225Q56 224 58 200Z', 'a', { o: 7, plus: t('M66 222V214M78 224V214M90 224V214', 3.5, 'var(--ao)') }) + f('M196 176Q226 172 228 206Q228 220 206 221Q188 220 190 198Z', 'a', { o: 6 }) },
  pythonagore: { nom: 'Pythonagore', dit: 'Son capuchon a un angle droit. Il en est très fier.', pal: ['#c9a227', '#2c7a6b', '#e8503a'], d: () =>
      ombreSol(124, 98) + anneau('M210 156Q236 150 228 126Q222 112 210 118', 13) + f('M196 112L226 92L222 126Z', 'c', { o: 4 })
      + anneau('M48 196Q44 214 124 214Q210 212 208 190Q204 172 124 172Q48 174 48 196', 29) + anneau('M66 166Q64 182 126 182Q190 180 188 162Q184 146 124 146Q68 148 66 166', 27)
      + [[66, 214], [96, 219], [128, 221], [160, 219], [190, 211]].map(([x, y]) => plein(`M${x - 9} ${y + 4}V${y - 11}L${x + 9} ${y + 4}Z`, 'b')).join('') + [[88, 184], [118, 188], [150, 187], [176, 179]].map(([x, y]) => plein(`M${x - 8} ${y + 3}V${y - 10}L${x + 8} ${y + 3}Z`, 'b')).join('')
      + f('M58 128L58 6L196 128Z', 'b', { o: 10, l: 6, plus: plein('M74 114V44L152 114Z', 'bo') + t('M58 112H74V128', 5, 'var(--c)') })
      + anneau('M146 172Q172 116 136 96', 33) + `<clipPath id="col${++n}"><path d="M100 161H184V240H100Z"/></clipPath><g clip-path="url(#col${n})">${anneau('M66 166Q64 182 126 182Q190 180 188 162Q184 146 124 146Q68 148 66 166', 27)}${[[118, 188], [150, 187], [176, 179]].map(([x, y]) => plein(`M${x - 8} ${y + 3}V${y - 10}L${x + 8} ${y + 3}Z`, 'b')).join('')}</g>`
      + f('M148 66Q168 86 150 108Q132 124 96 116Q58 114 34 98Q22 86 40 78Q66 74 84 56Q116 40 148 66Z', 'a', { o: 10, l: 5, plus: plein('M20 98Q70 112 110 106Q140 104 160 92V130H20Z', 'al') })
      + oeil(82, 76, 13, { a: 18, p: .34, iris: 'c' }) + oeil(122, 74, 14, { a: -14, p: .34, iris: 'c' }) + t('M34 97Q76 110 118 98', 5) + plein('M44 100L49 116L56 103ZM76 105L82 120L88 105Z', '#fffbea') + t('M44 100L49 116L56 103M76 105L82 120L88 105', 3) + `<g class="flotte">${t('M32 98Q18 106 14 118M22 108Q12 106 4 110', 5, '#d23a4a')}</g>` },
  // Les Géants de pierre : Des solides réveillés par la magie.
  kubor: { nom: 'Kubor', dit: '6 faces, 8 sommets, 12 arêtes et zéro patience.', pal: ['#9a8f80', '#6f9a4a', '#5fe3e0'], d: () =>
      ombreSol(124, 92) + cube(66, 190, 34) + cube(132, 194, 32) + `<g class="flotte">${cube(190, 118, 34)}</g>`
      + cube(52, 86, 104, 'a', t('M52 128L74 132L82 150L70 166M128 104L118 122L130 134M108 188L112 172L132 164', 4, 'var(--ao)') + plein('M40 60H160V98L148 118L138 100L122 116L108 96L92 108L80 92L66 112L40 90Z', 'b'))
      + f('M52 86L100 59L193 71L146 101Z', 'b', { o: 0, l: 4 }) + plein('M92 78L112 68L132 71L112 82Z', 'bl')
      + `<path d="M62 122L132 132V158L62 146Z" style="fill:var(--trait)"/>` + lueur('M70 130L92 137L90 146L72 142ZM106 140L128 137L126 151L108 149Z') + plein('M70 130L92 137L90 146L72 142ZM106 140L128 137L126 151L108 149Z', 'c') + t('M76 164L88 160L98 168L108 163L120 171', 5)
      + lueur('M158 124L172 114L182 134L168 144Z', .5) + t('M158 132L164 128L168 146L176 112L188 104', 5, 'var(--c)')
      + `<g class="flotte f2">${cube(4, 138, 42)}${cube(116, 22, 20, 'b')}</g>` },
  pyrax: { nom: 'Pyrax', dit: 'Son volume ? Un tiers de l’aire de la base fois la hauteur.', pal: ['#d9a35a', '#7a3f5c', '#ff7a3c'], d: () => {
      const S = [120, 14], L = [18, 192], F = [124, 216], R = [222, 178], B = [116, 160], q = (P, k, y) => [+(S[0] + (P[0] - S[0]) * k).toFixed(1), +(S[1] + (P[1] - S[1]) * k + y).toFixed(1)];
      const tr = (a, b, y, g = '', d = '') => f(poly(q(F, a, y), q(R, a, y), q(R, b, y), q(F, b, y)), 'ao', { o: 0, l: 0, plus: d }) + f(poly(q(L, a, y), q(F, a, y), q(F, b, y), q(L, b, y)), 'a', { o: 0, l: 4, plus: g }) + (a > .05 ? f(poly(q(L, a, y), q(F, a, y), q(R, a, y), q(B, a, y)), 'c', { o: 0, l: 0 }) : '');
      return ombreSol(122, 104) + lueur('M40 150L124 176L206 142L160 90H80Z', .55) + tr(.7, 1, 0, t('M30 196L134 220M66 160V200M96 166V210', 4, 'var(--ao)'), t('M126 200L222 162M170 150V200', 4, 'var(--b)')) + `<g class="flotte f2">${tr(.36, .64, -6)}${oeil(98, 98, 19, { a: 14, p: .22, s: 19 })}</g>` + `<g class="flotte">${tr(0, .29, -10, plein('M80-20H140V20L120 34L100 24Z', 'b'), plein('M110-20H160V16L132 26L120 34Z', 'bo'))}</g>`
        + bouche('M52 178L70 172L88 188L112 184L116 200L92 198L72 194Z', 'M58 174L66 186L72 176ZM84 200L92 186L100 200Z') + `<g class="flotte">${cube(4, 116, 22, 'b')}${cube(204, 96, 24, 'b')}</g>`; } },
  octaedros: { nom: 'Octaèdros', dit: 'Huit triangles parfaits, taillés dans la lumière.', pal: ['#4f7fd6', '#a45fd0', '#b8fbff'], d: () => {
      const T = [122, 22], L = [48, 108], M = [106, 124], R = [194, 100], D = [122, 206], gemme = (x, y, s, r = 0, c = 'b') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${f('M0-30L-13-2L0 30Z', c + 'l', { o: 0, l: 0 })}${f('M0-30L14-4L0 30Z', c, { o: 0, l: 0 })}</g>`;
      return ombreSol(122, 60) + lueur(poly(T, R, D, L), .6) + gemme(172, 52, 1.2, 38) + gemme(74, 58, 1.2, -38) + gemme(200, 80, .9, 66)
        + f(poly(T, M, R), 'a', { o: 0, l: 0, plus: plein('M122 22L150 112L170 90Z', 'al') }) + f(poly(M, R, D), 'ao', { o: 0, l: 0, plus: plein('M194 100L150 112L122 206Z', '#1d1040', .25) }) + f(poly(L, M, D), 'a', { o: 0, l: 0, plus: plein('M48 108L80 118L122 206Z', 'ao', .6) }) + f(poly(T, L, M), 'al', { o: 0, l: 5, plus: plein('M122 22L74 116L100 124Z', '#fff', .35) })
        + oeil(84, 98, 14, { a: 20, p: .3, peau: 'al', iris: 'b' }) + oeil(134, 98, 15, { a: -18, p: .3, iris: 'b' }) + bouche('M76 132L92 138L106 134L124 140L144 130L132 154L108 160L88 152Z', 'M80 130L86 142L93 136ZM100 134L107 146L114 136ZM126 138L132 148L138 132ZM96 162L103 150L110 162Z')
        + `<g class="flotte">${gemme(24, 142, 1.15, 16)}${gemme(216, 142, 1.15, -16)}</g><g class="flotte f2">${gemme(12, 84, .6, -12)}${gemme(228, 92, .55, 20)}${gemme(60, 206, .6, 30)}</g>` + plein('M150 34l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM60 78l3 7 7 3-7 3-3 7-3-7-7-3 7-3z', '#fff'); } },
  // La Trousse maudite : Le matériel de classe se rebelle.
  gommator: { nom: 'Gommator', dit: 'Il efface tout, surtout les bonnes réponses.', pal: ['#f08a9b', '#3f7fb5', '#fff3d0'], d: () =>
      ombreSol(120, 74) + f('M84 196L80 214Q64 216 64 225H106L108 200Z', 'bo', { o: 4 }) + f('M134 200L138 225H178Q178 216 162 213L158 194Z', 'bo', { o: 4 })
      + f('M178 122Q214 128 216 158Q226 164 220 180Q206 190 196 176Q194 158 176 154Z', 'a', { o: 6 })
      + f('M150 26L186 14Q198 12 200 26L190 186Q188 198 176 200L148 206Z', 'ao', { o: 0, l: 0, plus: plein('M120 118L210 106V220H120Z', 'bo') })
      + f('M62 34Q62 22 76 24L92 26Q96 38 108 36Q112 26 122 28L148 28Q156 30 155 40L156 196Q156 208 144 206L66 200Q54 198 54 186Z', 'a', { o: 12, l: 6, plus: plein('M40 124L170 128V220H40Z', 'b') + plein('M40 138L170 142V152L40 148Z', 'c') + t('M40 124L170 128', 5) })
      + texte(106, 188, 27, 'GOM', 'var(--c)', 3) + oeil(82, 72, 17, { a: 18, p: .3 }) + oeil(126, 74, 17, { a: -18, p: .3 })
      + bouche('M66 98Q104 108 144 100Q142 122 106 120Q70 120 66 98Z', 'M66 96H80V110H66ZM81 98H94V112H81ZM95 100H109V113H95ZM110 100H124V113H110ZM125 98H140V111H125Z')
      + f('M60 128Q30 130 26 160Q14 164 18 182Q30 194 44 182Q50 172 44 164Q48 154 62 156Z', 'a', { o: 6 }) + `<g class="flotte">${plein('M20 120l12-4 4 10-10 4zM8 142l8-2 3 7-8 3zM206 96l10-3 4 9-10 3zM224 118l7-2 2 6-7 3z', 'a')}${t('M20 120l12-4 4 10-10 4zM8 142l8-2 3 7-8 3zM206 96l10-3 4 9-10 3zM224 118l7-2 2 6-7 3z', 3)}</g>` },
  calculox: { nom: 'Calculox', dit: 'Il connaît tous les résultats, mais aucune méthode.', pal: ['#50597a', '#e8b23a', '#a6f06a'], d: () =>
      ombreSol(122, 82) + f('M78 200L68 216Q58 224 72 225H104L106 204Z', 'ao', { o: 4 }) + f('M146 204L148 225H182Q194 222 180 214L170 200Z', 'ao', { o: 4 })
      + f('M172 136L196 126L198 188L172 206Z', 'ao', { o: 0, l: 0 }) + f('M48 148Q46 136 60 138L166 142Q176 142 175 154L172 196Q170 208 158 208L64 204Q52 202 51 190Z', 'a', { o: 10, l: 5 })
      + [0, 1, 2, 3].map((i) => [0, 1].map((j) => f(`M${64 + i * 26} ${160 + j * 21}h18v14h-18Z`, i === 3 ? 'c' : 'b', { o: 3, l: 2, w: 3.5 })).join('')).join('')
      + plein('M56 136L70 104L180 108L176 142Z', '#4a1420') + t('M56 138L70 104M176 142L182 108', 5)
      + f('M96 128Q88 168 52 176Q34 184 30 206L50 214Q56 198 74 192Q120 178 124 130Z', '#fffbea', { o: 6, l: 0 }) + texte(58, 196, 17, '3,14', '#5b4a44', -28) + texte(98, 164, 15, '159…', '#5b4a44', -54)
      + plein('M60 138L68 122L77 138ZM80 139L88 124L96 139ZM128 141L137 126L146 141ZM150 142L159 127L168 142Z', '#fffbea') + t('M60 138L68 122L77 138M80 139L88 124L96 139M128 141L137 126L146 141M150 142L159 127L168 142', 3)
      + f('M186 26L208 34L204 104L182 112Z', 'ao', { o: 0, l: 0 }) + f('M66 26Q66 12 80 13L176 16Q190 17 189 30L186 100Q185 113 172 112L72 108Q58 107 60 94Z', 'a', { o: 10, l: 6 })
      + f('M78 30L176 33L174 84L76 80Z', 'c', { o: 6, l: 0, plus: t('M70 42H180M70 54H180M70 66H180', 1.5, '#1d3a1866') }) + `<path d="M88 42L114 50V68H92ZM164 45L140 51V69H160Z" fill="#17301a"/><path d="M98 54h8v8h-8zM144 55h8v8h-8z" fill="#fff"/>`
      + plein('M72 106L82 122L92 107ZM100 108L110 123L120 108ZM132 109L142 124L152 110ZM158 111L166 124L174 111Z', '#fffbea') + t('M72 107L82 122L92 107M100 108L110 123L120 108M132 109L142 124L152 110M158 111L166 124L174 111', 3)
      + f('M184 146Q220 140 222 112Q216 100 228 98Q240 102 238 118Q236 158 190 166Z', 'a', { o: 5 }) },
  kompassor: { nom: 'Kompassor', dit: 'Où qu’il pique, tout reste à la même distance.', pal: ['#8fa3b8', '#c93f4a', '#ffd15a'], d: () =>
      ombreSol(122, 90) + `<path d="M34 214A92 14 0 0 0 208 214" fill="none" stroke-width="5" stroke-dasharray="2 11" style="stroke:var(--c)"/>`
      + f('M140 88L156 80L206 138L200 158L184 154Z', 'ao', { o: 6 }) + f('M182 140L210 140L204 196L186 196Z', 'b', { o: 7, l: 4, plus: t('M192 136L190 200M201 136L198 200', 3, 'var(--bo)') }) + f('M186 194H204L194 222Z', '#f3d9a4', { o: 4, plus: plein('M186 210H204V226H186Z', 'noir') })
      + f('M104 88L88 80L32 136L38 158L54 152Z', 'a', { o: 6 }) + f('M32 134L56 142L52 190L42 222L34 190Z', 'a', { o: 7, l: 4 })
      + f('M74 124Q122 98 172 124L168 136Q122 112 78 136Z', 'c', { o: 4, l: 3 }) + f(rond(122, 116, 12), 'c', { o: 4 }) + t('M116 116H128', 4)
      + f('M110 6H136V34H110Z', 'c', { o: 5, l: 3, plus: t('M116 0V40M123 0V40M130 0V40', 3, 'var(--co)') })
      + f('M122 24Q178 24 178 68Q176 108 122 110Q68 108 66 68Q66 24 122 24Z', 'a', { o: 12, l: 6 }) + f('M70 52Q122 34 176 52L178 66Q122 48 66 66Z', 'b', { o: 4, l: 3 })
      + oeil(98, 68, 16, { a: 14, p: .24 }) + oeil(142, 68, 16, { a: -14, p: .24 }) + bouche('M88 88Q120 98 154 88Q148 106 120 106Q94 106 88 88Z', 'M92 86L99 99L106 91ZM112 92L119 102L126 92ZM134 91L142 99L149 86Z')
      + f(rond(48, 146, 12), 'c', { o: 4 }) + f(rond(196, 146, 12), 'c', { o: 4 }) },
  // Les Gluants : Des gelées rigolotes, très simples.
  troikar: { nom: 'Troikar', dit: 'Rempli aux trois quarts, jamais plus.', pal: ['#f2776b', '#ffe3c2', '#ffd24a'], d: () =>
      ombreSol(120, 88) + f('M22 206Q24 178 38 158Q44 36 120 34Q196 36 202 158Q216 178 218 206Q216 224 190 222Q170 216 150 223Q120 228 92 222Q66 217 48 223Q22 222 22 206Z', 'b', { o: 13, l: 6, plus: plein('M0 82Q40 72 80 84T160 82T240 84V240H0Z', 'a') + plein('M0 82Q40 72 80 84T160 82T240 84V94Q200 82 160 93T80 94T0 94Z', 'al') + t('M180 82H214M186 126H220M188 170H224', 5, 'var(--ao)') + plein(rond(64, 178, 7) + rond(82, 200, 5) + rond(168, 196, 8) + rond(150, 178, 4), 'al') + plein('M62 118Q64 62 104 50Q82 78 78 122Z', '#fff', .4) })
      + oeil(92, 126, 18, { p: .14, a: 8 }) + oeil(144, 126, 18, { p: .14, a: -8 }) + bouche('M88 156Q118 166 150 156Q146 192 118 192Q92 190 88 156Z', 'M100 154L107 170L115 160Z', 'M92 200Q118 166 146 200Z') },
  dedoublob: { nom: 'Dédoublob', dit: '1, 2, 4, 8… laisse-le et il remplit la salle.', pal: ['#58b368', '#2f7f62', '#fff06a'], d: () =>
      ombreSol(128, 100) + f('M36 208Q34 168 50 146Q46 78 92 70Q118 68 130 92Q140 44 180 46Q222 52 214 112Q212 146 190 158Q196 182 184 214Q160 226 140 220Q112 228 88 221Q38 228 36 208Z', 'a', { o: 13, l: 6, plus: t('M132 82Q124 122 138 150', 6, 'var(--ao)') + plein('M62 140Q58 96 90 84Q76 108 78 142ZM152 92Q152 66 176 60Q166 76 166 98Z', '#fff', .4) + plein(rond(108, 190, 7) + rond(92, 204, 5) + rond(150, 188, 6), 'al') })
      + oeil(78, 128, 15, { p: .16, a: 10 }) + oeil(114, 128, 15, { p: .16, a: -10 }) + bouche('M76 152Q96 160 118 152Q114 178 96 178Q80 176 76 152Z', 'M84 150L90 162L96 154Z', 'M78 184Q96 160 114 184Z') + oeil(162, 94, 12, { p: .16, a: 10 }) + oeil(190, 94, 12, { p: .16, a: -10 }) + bouche('M162 114Q176 120 190 114Q188 130 176 130Q164 130 162 114Z', 'M180 113L184 122L188 113Z')
      + f('M8 216Q10 184 36 182Q64 186 66 216Q64 226 38 224Q10 226 8 216Z', 'b', { o: 6, l: 4 }) + oeil(28, 204, 7.5, { p: 0 }) + oeil(46, 204, 7.5, { p: 0 })
      + f('M168 224Q162 176 194 172Q228 174 236 216Q238 226 220 223Z', 'b', { o: 7, l: 4 }) + oeil(190, 198, 8, { p: 0 }) + oeil(210, 198, 8, { p: 0 }) + t('M192 211Q200 217 208 211', 4) },
  zeros: { nom: 'Zéros', dit: 'Multiplie-toi par lui : il ne reste rien.', pal: ['#3d3f8f', '#8d6bd1', '#ff9ad5'], d: () => {
      const d = 'M120 26Q212 28 212 122Q210 204 120 206Q28 204 28 122Q28 28 120 26ZM120 82Q86 84 86 118Q86 150 120 152Q156 150 156 118Q156 84 120 82Z', i = `z${n++}`;
      return ombreSol(120, 74) + lueur(rond(120, 116, 46), .8) + f('M44 180Q40 226 54 222Q66 218 62 196ZM92 198Q88 232 102 228Q112 222 110 200ZM150 198Q152 224 164 218Q174 210 168 190Z', 'a', { o: 4, l: 3 })
        + `<clipPath id="${i}"><path clip-rule="evenodd" d="${d}"/></clipPath><path fill-rule="evenodd" d="${d}" style="fill:var(--a)"/><g clip-path="url(#${i})">${plein('M20 24H220V74Q196 96 180 76T138 78T96 74T58 86T20 70Z', 'b')}<path d="M206 60Q222 200 110 212H230V40Z" style="fill:var(--ombre)"/><path d="M36 126Q36 44 112 34Q56 58 50 128Z" fill="#fff" opacity=".4"/>${plein('M80 166l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM186 132l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM150 176l2 5 5 2-5 2-2 5-2-5-5-2 5-2z', 'c')}</g><path d="${d}" fill="none" stroke-width="4.5" style="${trait}"/>`
        + oeil(78, 66, 17, { a: 16, p: .28, peau: 'b' }) + oeil(144, 62, 17, { a: -16, p: .28, peau: 'b' }) + bouche('M66 168Q118 184 176 164Q168 196 120 196Q76 194 66 168Z', 'M74 166L82 182L91 172ZM104 174L112 187L120 175ZM146 170L155 180L162 164ZM128 200L136 186L144 200Z')
        + `<g class="flotte">${plein(rond(120, 116, 9), 'c')}${plein('M96 100l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM142 132l2 5 5 2-5 2-2 5-2-5-5-2 5-2z', '#fff')}</g>`; } },
};
/** Trois couleurs (corps, seconde, éclat), posées sur n'importe quel monstre. « origine » : les siennes. */
const PALETTES = { foret: ['#6a9a50', '#b9783a', '#ffd76a'], braise: ['#d2482a', '#4c2a3a', '#ffbf3d'], abysses: ['#2a7f96', '#263f6e', '#79f2cf'], givre: ['#a9d6ec', '#5c86c6', '#ff9f6b'], nuit: ['#454287', '#9a86dc', '#ffd866'], bonbon: ['#f28db4', '#79c7bb', '#fff0a0'], or: ['#f0b63a', '#a3531f', '#fff4c4'] };
const qui = (id) => M[id] ?? BOSS[id];
export const nomMonstre = (id) => qui(id).nom;
/** Ce que raconte sa carte. */
export const secret = (id) => qui(id).dit;
export const lieu = (c) => BOSS[c.id]?.lieu ?? PAYS[c.rarete];
/** c : { id, palette }. visage : seulement la tête d'un boss, pour les vignettes rondes. */
export function monstre({ id, palette }, visage) {
  const m = qui(id), [a, b, c] = PALETTES[palette] ?? (BOSS[id] ? m.pal[palette] : m.pal);
  return `<svg class="monstre" viewBox="${!BOSS[id] ? '0 0 240 236' : visage ? m.visage : '-30 -44 500 366'}" style="--a:${a};--b:${b};--c:${c}" aria-hidden="true"><defs><filter id="lueur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter></defs><g stroke-linejoin="round" stroke-linecap="round">${m.d()}</g></svg>`;
}
