import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { CALCULS, expliquer, fr, mancheDeFractions, nombreAAttraper, pointsMemory, valeurDe } from './questions.js';
import { ICONES, STANDS } from './dessins.js';
import { NB_STANDS } from './plan.js';

/** Recalcule un calcul écrit pour les élèves. */
const calculer = (t) => Function(`return ${t.replace(/(\d+)²/, '$1**2').replaceAll('−', '-').replaceAll('×', '*').replaceAll('÷', '/').replaceAll(',', '.')}`)();

test('calcul mental : le résultat attendu est le bon', () => {
  for (const niveau of [1, 2, 3]) for (let i = 0; i < 2000; i++) { const [t, r] = CALCULS[niveau](); assert.ok(Math.abs(calculer(t) - r) < 1e-9, `${t} = ${r}`); }
});
test('ballons : 4 bons et 4 mauvais, tous différents, avec une explication juste', () => {
  for (let i = 0; i < 4000; i++) {
    const { cible, ballons } = mancheDeFractions(i % 8), v = valeurDe(cible);
    assert.equal(ballons.length, 8); assert.equal(new Set(ballons.map((b) => b.texte)).size, 8, JSON.stringify(ballons));
    assert.equal(ballons.filter((b) => b.bon).length, 4);
    for (const b of ballons) {
      assert.equal(Math.abs(valeurDe(b.texte) - v) < 1e-9, b.bon, `${b.texte} et ${cible}`);
      const e = expliquer(b.texte, cible, b.bon); assert.doesNotMatch(e, /NaN|undefined|\d\.\d/, e);
      for (const [, p, q, signe, r] of e.matchAll(/(\d+) ÷ (\d+) ([=≈]) ([\d,]+)/g)) { const ecart = Math.abs(p / q - Number(r.replace(',', '.'))); assert.ok(signe === '=' ? ecart < 1e-9 : ecart <= 0.005 + 1e-9, e); }
    }
  }
});
test('ballons : jamais deux fois la même fraction de suite', () => { let avant = ''; for (let i = 0; i < 300; i++) { const { cible } = mancheDeFractions(0, avant); assert.notEqual(cible, avant); avant = cible; } });
test('saute-multiples : un nombre annoncé bon est un multiple', () => { for (let k = 3; k < 10; k++) for (let i = 0; i < 500; i++) { const { v, bon } = nombreAAttraper(k); assert.equal(v % k === 0, bon); } });
test('memory : points', () => { assert.equal(pointsMemory(8, 8), 100); assert.equal(pointsMemory(12, 8), 84); assert.equal(pointsMemory(99, 8), 10); });
test('écriture française des nombres', () => { assert.equal(fr(-1.5), '−1,5'); });
test('chaque attraction a son stand et chaque affiche son dessin', () => {
  const [jeux, projets] = readFileSync('src/data/jeux.ts', 'utf8').split('export const PROJETS').map((t) => [...t.matchAll(/\{ id: '([a-z-]+)'/g)].map((m) => m[1]));
  assert.equal(jeux.length, NB_STANDS);
  for (const id of jeux) assert.ok(STANDS[id] && ICONES[id], id);
  for (const id of [...projets, 'chantier']) assert.ok(ICONES[id], id);
});
