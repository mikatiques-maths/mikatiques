// Vérifications des coffres. Lancer : npm test
import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { CHANCES, COFFRES, nettoyerCoffres, restants, tirer } from './coffres.js';
import { OBJETS } from './objets.js';

process.env.TZ = 'Europe/Paris';
const memoire = new Map();
let plein = false;
globalThis.localStorage = { getItem: (k) => memoire.get(k) ?? null, removeItem: (k) => memoire.delete(k), setItem: (k, v) => { if (plein) throw new Error('plein'); memoire.set(k, v); } };
globalThis.window = new EventTarget();
const pr = await import('../scripts/progression.ts');
let annonces = 0;
window.addEventListener('coffre-gagne', () => annonces++);
const c = () => pr.lire().coffres, faire = (n, nom) => { for (let i = 0; i < n; i++) pr.marquerReussi(`${nom}-exo-${i}`); };
const DE_COFFRE = Object.keys(OBJETS).filter((id) => OBJETS[id].rarete);
beforeEach(() => { memoire.clear(); annonces = 0; plein = false; mock.timers.reset(); });

test('un coffre tous les 5 exercices ; refaire le même exercice ne compte pas', () => {
  faire(4, 'a'); faire(4, 'a'); assert.deepEqual([c().fermes, c().avance], [0, 4]);
  pr.marquerFait('b-exo-1'); assert.deepEqual([c().fermes, c().avance, annonces], [1, 0, 1]);
});

test('5 coffres par jour au plus, l’énigme en plus, et on repart le lendemain', () => {
  mock.timers.enable({ apis: ['Date'], now: new Date('2026-12-22T23:30:00+01:00') });
  faire(60, 'a');
  assert.deepEqual([c().fermes, c().avance], [COFFRES.parJour, 0]); // au-delà du maximum, rien ne s'accumule
  pr.marquerEnigme('e'); pr.marquerEnigme('e'); assert.equal(c().fermes, COFFRES.parJour + 1);
  mock.timers.setTime(new Date('2026-12-23T00:30:00+01:00').getTime());
  faire(5, 'b'); assert.equal(c().fermes, COFFRES.parJour + 2);
});

test('les réussites d’avant les coffres n’en donnent pas, et un code ne les double pas', () => {
  pr.importer(btoa(JSON.stringify({ reussis: Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`a-exo-${i}`, '2026-12-19'])), enigmes: { e: '2026-12-14' } })));
  pr.marquerVu('x'); assert.equal(c().fermes, 0);
  faire(5, 'b'); const code = pr.exporter();
  memoire.clear(); pr.importer(code); pr.importer(code);
  assert.equal(c().fermes, 1);
});

test('ouvrir : un objet jamais possédé, rangé dans le sac, jusqu’à la collection complète', () => {
  assert.equal(pr.ouvrirCoffre(), undefined);
  const trouves = new Set();
  for (let i = 0; i < 2; i++) { // 100 coffres fermés au plus : on remplit deux fois
    memoire.set('mikatiques-progression', JSON.stringify({ ...pr.lire(), coffres: { fermes: 100 } }));
    for (let id; (id = pr.ouvrirCoffre());) { assert.ok(OBJETS[id].rarete && !trouves.has(id)); trouves.add(id); }
  }
  assert.equal(trouves.size, DE_COFFRE.length);
  assert.equal(c().fermes, 0);
  faire(10, 'a'); pr.marquerEnigme('e'); assert.equal(c().fermes, 0); // plus rien à trouver : plus de coffre
});

test('jamais plus de coffres que d’objets à trouver', () => {
  memoire.set('mikatiques-progression', JSON.stringify({ objets: Object.fromEntries(DE_COFFRE.slice(1).map((id) => [id, '2026-12-22'])) }));
  faire(20, 'a'); assert.equal(c().fermes, 1);
  assert.equal(pr.ouvrirCoffre(), DE_COFFRE[0]);
});

test('si le navigateur refuse d’enregistrer, le coffre ne se perd pas', () => {
  faire(5, 'a'); plein = true;
  assert.equal(pr.ouvrirCoffre(), undefined);
  assert.equal(c().fermes, 1);
});

test('les raretés sortent selon leurs chances', () => {
  assert.equal(Object.values(CHANCES).reduce((a, b) => a + b), 100);
  assert.deepEqual([...new Set(DE_COFFRE.map((id) => OBJETS[id].rarete))].sort(), Object.keys(CHANCES).sort());
  const n = { commun: 0, rare: 0, épique: 0, légendaire: 0 };
  let g = 1; const hasard = () => (g = (g * 16807) % 2147483647) / 2147483647; // suite fixe : le test donne toujours le même résultat
  for (let i = 0; i < 20000; i++) n[OBJETS[tirer({}, hasard)].rarete]++;
  for (const [r, chance] of Object.entries(CHANCES)) assert.ok(Math.abs(n[r] / 200 - chance) < 1.5, `${r} : ${n[r] / 200}`);
  assert.ok(OBJETS[tirer({}, () => 0.999999)].rarete === 'légendaire');
  assert.equal(restants({}).length, DE_COFFRE.length);
});

test('coffres trafiqués : bornés ou ignorés', () => {
  assert.deepEqual(nettoyerCoffres({ fermes: 1e9, avance: 99, jour: '<b>', n: -4 }), { fermes: 100, avance: 4, jour: '', n: 0 });
  assert.deepEqual(nettoyerCoffres('x'), { fermes: 0, avance: 0, jour: '', n: 0 });
});
