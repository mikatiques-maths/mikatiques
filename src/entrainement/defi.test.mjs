// Vérifications du défi du jour. Lancer : npm test
import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { defiDuJour } from './defi.ts';
import { MODELES } from './modeles.ts';

process.env.TZ = 'Europe/Paris';
const memoire = new Map();
globalThis.localStorage = { getItem: (k) => memoire.get(k) ?? null, setItem: (k, v) => memoire.set(k, v), removeItem: (k) => memoire.delete(k) };
globalThis.window = new EventTarget();
const pr = await import('../scripts/progression.ts');
const { AIDES, BAREME, totalXp } = await import('../rpg/experience.js');
const xp = () => totalXp(Object.fromEntries(Object.entries(pr.lire().gains).filter(([id]) => !id.startsWith('quete:'))));
beforeEach(() => { memoire.clear(); mock.timers.reset(); mock.timers.enable({ apis: ['Date'], now: new Date('2026-12-23T12:00:00') }); });

const chapitres = (classe) => [...new Set(MODELES.map((m) => m.chapitre))].filter((c) => c.startsWith(classe));
const jours = Array.from({ length: 200 }, (_, i) => new Date(Date.UTC(2026, 10, 30 + i)).toISOString().slice(0, 10));

test('le défi : le même pour toute la classe, un autre chaque jour, jamais deux fois avant d’avoir tout vu', () => {
  for (const classe of ['6e', '4e']) {
    const c = chapitres(classe), total = MODELES.filter((m) => m.type === 'probleme' && c.includes(m.chapitre)).length, vus = new Map();
    for (const j of jours) {
      const x = defiDuJour(classe, j, c);
      Math.random(); defiDuJour('4e', '2027-05-01', chapitres('4e'));
      assert.deepEqual(defiDuJour(classe, j, c).question, x.question);
      const bloc = Math.floor(Date.parse(j) / 864e5 / total), cle = bloc + x.modele.id;
      assert(!vus.has(cle), `${classe} ${j}`); vus.set(cle, j);
      assert(x.modele.chapitre.startsWith(classe));
    }
  }
});
test('XP du défi : le jour même, une fois, même en changeant de classe', () => {
  pr.marquerDefi('defi:2026-12-23:6e', '6e-les-angles');
  assert.equal(xp(), BAREME.defi);
  pr.marquerDefi('defi:2026-12-23:6e'); pr.marquerDefi('defi:2026-12-23:4e'); pr.marquerDefi('defi:2026-12-22:6e'); pr.marquerDefi('defi:2026-12-24:6e');
  assert.equal(xp(), BAREME.defi);
  assert.equal(pr.lire().aleatoires.total, 4); // chaque défi différent compte pour les quêtes et les coffres
});
test('correction ouverte avant : pas d’XP, même après avoir rechargé la page', () => {
  pr.marquerAide('defi:2026-12-23:6e', AIDES.correction);
  assert.equal(pr.lire().aides['defi:2026-12-23:6e'], AIDES.correction);
  pr.marquerDefi('defi:2026-12-23:6e');
  assert.equal(xp(), 0);
});
test('énigme retrouvée après sa semaine : notée, sans XP ni coffre ni exploit', () => {
  const coffres = pr.lire().coffres.fermes;
  pr.marquerEnigmePassee('e1');
  const p = pr.lire();
  assert.equal(p.rattrapages['enigme:e1'], '2026-12-23'); assert.equal(xp(), 0); assert.deepEqual(p.enigmes, {}); assert.equal(p.coffres.fermes, coffres);
});
test('sauvegarde : les défis suivent le code, et une donnée abîmée est écartée', () => {
  pr.marquerDefi('defi:2026-12-23:6e');
  const code = pr.exporter(); pr.toutEffacer(); assert(pr.importer(code));
  assert.equal(pr.lire().rattrapages['defi:2026-12-23:6e'], '2026-12-23'); assert.equal(xp(), BAREME.defi);
  for (const faux of [null, 'x', [], { 'defi:a': 3, x: '2026-12-23' }]) { memoire.set('mikatiques-progression', JSON.stringify({ rattrapages: faux })); assert.deepEqual(pr.lire().rattrapages, {}); }
});
