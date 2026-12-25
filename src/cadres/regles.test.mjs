import assert from 'node:assert/strict';
import test from 'node:test';
import { FAMILLES, PALIERS, TROPHEES, cadrePorte, choix, nettoyerCadre, nomCadre, palierFranchi } from './regles.js';

test('cadre selon le niveau : rien avant 10, puis la famille maths d’office', () => {
  assert.equal(cadrePorte(undefined, 9), null);
  assert.deepEqual(cadrePorte(undefined, 10), { famille: 'maths', palier: 10 });
  assert.deepEqual(cadrePorte(undefined, 39), { famille: 'maths', palier: 25 });
  assert.deepEqual(cadrePorte(undefined, 50), { famille: 'maths', palier: 50 });
});
test('choix de l’élève : il suit le niveau, ou reste sur un ancien cadre, jamais au-dessus de son niveau', () => {
  assert.equal(choix('foret', 25, 30), 'foret');
  assert.equal(choix('foret', 10, 30), 'foret-10');
  assert.deepEqual(cadrePorte('foret', 41), { famille: 'foret', palier: 40 });
  assert.deepEqual(cadrePorte('foret-10', 41), { famille: 'foret', palier: 10 });
  assert.deepEqual(cadrePorte('cosmos-50', 22), { famille: 'cosmos', palier: 20 });
  assert.equal(cadrePorte('cosmos-50', 3), null);
});
test('un choix abîmé ou trafiqué revient au cadre d’office', () => {
  for (const c of [null, 12, {}, '', 'inconnu', 'foret-11', 'foret-', 'foret-10-20', 'constructor', '<b>']) assert.equal(nettoyerCadre(c), undefined);
  assert.equal(nettoyerCadre('maths-20'), 'maths-20');
});
test('cadre d’un exploit : à tout niveau, mais seulement s’il est gagné', () => {
  assert.equal(choix('trophees', 'griffes', 3), 'trophees-griffes');
  assert.deepEqual(cadrePorte('trophees-griffes', 3, ['griffes']), { famille: 'trophees', palier: 'griffes' });
  assert.equal(cadrePorte('trophees-griffes', 3, ['sphinx']), null);
  assert.deepEqual(cadrePorte('trophees-griffes', 22), { famille: 'maths', palier: 20 });
  for (const c of ['trophees', 'trophees-', 'trophees-10', 'trophees-constructor', 'trophees-griffes-1']) assert.equal(nettoyerCadre(c), undefined);
  assert.equal(nomCadre({ famille: 'trophees', palier: 'fete' }), 'Fête foraine');
});
test('palier franchi', () => {
  assert.equal(palierFranchi(9, 10), 10);
  assert.equal(palierFranchi(10, 11), 0);
  assert.equal(palierFranchi(18, 26), 25);
});
test('chaque famille a un dessin et un nom pour chaque palier', async () => {
  for (const [f, { paliers }] of [...Object.entries(FAMILLES), ['trophees', { paliers: TROPHEES }]]) {
    const { default: dessins } = await import(`./${f}.js`);
    for (const n of f === 'trophees' ? Object.keys(TROPHEES) : PALIERS) {
      const d = dessins.paliers[n], tout = (d.derriere ?? '') + d.devant + d.plaque(n, '12 / 34 XP');
      assert.ok(paliers[n], `${f} ${n}`);
      assert.doesNotMatch(tout, /NaN|undefined/, `${f} ${n}`);
      for (const [balise] of tout.matchAll(/<[a-zA-Z][^>]*>/g)) { const noms = [...balise.matchAll(/\s([\w:-]+)="/g)].map((m) => m[1]); assert.equal(new Set(noms).size, noms.length, `attribut en double, l'image .svg ne s'afficherait pas : ${balise.slice(0, 120)}`); }
    }
  }
});
