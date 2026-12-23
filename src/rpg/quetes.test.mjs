// Vérifications des quêtes. Lancer : npm test
import { OBJETS, pieceDeQuete } from './objets.js';
import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { RECOMPENSES, lundi, nettoyerQuetes, quetesDuJour, quetesSemaine, quetesVides } from './quetes.js';
import { totalXp } from './experience.js';

process.env.TZ = 'Europe/Paris';
const memoire = new Map();
globalThis.localStorage = { getItem: (k) => memoire.get(k) ?? null, removeItem: (k) => memoire.delete(k), setItem: (k, v) => memoire.set(k, v) };
globalThis.window = new EventTarget();
const pr = await import('../scripts/progression.ts');
const annonces = [];
window.addEventListener('quete-reussie', (e) => annonces.push(e.detail.id));
const jours = (n, debut = '2026-12-21') => Array.from({ length: n }, (_, i) => new Date(Date.parse(debut + 'T00:00:00Z') + i * 864e5).toISOString().slice(0, 10));
const midi = (jour) => new Date(jour + 'T12:00:00+01:00');
const aller = (jour) => { mock.timers.reset(); mock.timers.enable({ apis: ['Date'], now: midi(jour) }); };
const xpQuetes = () => totalXp(Object.fromEntries(Object.entries(pr.lire().gains).filter(([id]) => id.startsWith('quete:'))));
/** Un jour ou une semaine où une quête donnée est proposée. */
const jourAvec = (id) => jours(60).find((j) => quetesDuJour(j).some((q) => q.id === id));
const semaineAvec = (id) => jours(200).filter((j) => lundi(j) === j).find((j) => quetesSemaine(j).some((q) => q.id === id));
beforeEach(() => { memoire.clear(); annonces.length = 0; mock.timers.reset(); });

test('les pièces des quêtes se suivent sans trou et ne sortent jamais des coffres', () => {
  const pieces = Object.values(OBJETS).filter((o) => o.quete);
  assert.deepEqual(pieces.map((o) => o.quete).sort((a, b) => a - b), pieces.map((_, i) => i + 1));
  assert.ok(pieces.every((o) => !o.rarete && !o.niveau && !o.exploit && !o.chapitre));
});

test('trois quêtes différentes par jour et par semaine ; chacune revient', () => {
  const vues = new Set();
  for (const j of jours(60)) { const q = quetesDuJour(j); assert.equal(new Set(q.map((x) => x.id)).size, 3); q.forEach((x) => vues.add('j' + x.id)); quetesSemaine(j).forEach((x) => vues.add('s' + x.id)); }
  assert.equal([...vues].filter((v) => v[0] === 'j').length, 7);
  assert.equal([...vues].filter((v) => v[0] === 's').length, 7);
});

test('la semaine va du lundi au dimanche', () => {
  assert.equal(lundi('2026-12-21'), '2026-12-21'); assert.equal(lundi('2026-12-27'), '2026-12-21'); assert.equal(lundi('2026-12-28'), '2026-12-28'); assert.equal(lundi('2027-01-01'), '2026-12-28');
  assert.deepEqual(quetesSemaine('2026-12-21'), quetesSemaine('2026-12-27'));
});

test('quête d’exercices : payée et annoncée une seule fois', () => {
  aller(jourAvec('exercices-3'));
  pr.marquerReussi('c-exo-1'); pr.marquerReussi('c-exo-1'); pr.marquerFait('c-exo-2'); assert.equal(xpQuetes(), 0);
  pr.marquerReussi('c-exo-3'); pr.marquerReussi('c-exo-4');
  assert.deepEqual(annonces, ['exercices-3']);
  assert.equal(xpQuetes(), RECOMPENSES.jour);
});

test('le lendemain, les compteurs repartent et les gains restent', () => {
  const [j1, j2] = [jourAvec('exercices-3'), jours(2, jourAvec('exercices-3'))[1]];
  aller(j1); for (let i = 0; i < 4; i++) pr.marquerReussi(`c-exo-${i}`);
  const avant = xpQuetes();
  aller(j2); pr.marquerReussi('c-exo-9');
  assert.equal(pr.lire().quetes.jour.exercices, 1);
  assert.equal(pr.lire().quetes.semaine.exercices, lundi(j1) === lundi(j2) ? 5 : 1);
  assert.equal(xpQuetes(), avant);
});

test('calcul mental : meilleur score et nombre de parties', () => {
  aller(jourAvec('calcul-10'));
  pr.enregistrerRecord('calcul-mental-1', 9); assert.ok(!annonces.includes('calcul-10'));
  pr.enregistrerRecord('calcul-mental-1', 30); pr.enregistrerRecord('calcul-mental-1', 12);
  assert.equal(annonces.filter((x) => x === 'calcul-10').length, 1);
  memoire.clear(); annonces.length = 0;
  aller(jourAvec('parties-2'));
  pr.enregistrerRecord('calcul-mental-1', 2); pr.enregistrerRecord('calcul-mental-1', 6); assert.ok(!annonces.includes('parties-2'));
  pr.enregistrerRecord('calcul-mental-1', 6); assert.ok(annonces.includes('parties-2'));
});

test('chapitres différents : exercices de chapitre et à volonté', () => {
  aller(jourAvec('chapitres-2'));
  pr.marquerReussi('6e-les-angles-exo-1'); pr.marquerReussi('6e-les-angles-exo-2'); assert.ok(!annonces.includes('chapitres-2'));
  pr.marquerAleatoire('4e-les-puissances'); assert.ok(annonces.includes('chapitres-2'));
});

test('les trois quêtes de la semaine donnent un seul coffre en plus', () => {
  const debut = semaineAvec('jours-3'), sem = quetesSemaine(debut);
  jours(5, debut).forEach((j, k) => { aller(j); for (let i = 0; i < 8; i++) { pr.marquerReussi(`c${i % 4}-exo-${k}-${i}`); pr.marquerAleatoire('d'); } pr.enregistrerRecord('calcul-mental-1', 20); });
  assert.deepEqual([...pr.lire().quetes.semaine.payees].sort(), sem.map((q) => q.id).sort());
  const c = pr.lire().coffres.fermes; // 80 exercices en 5 jours : 16 coffres, plus celui de la semaine
  assert.equal(c, 17);
  assert.deepEqual(Object.keys(pr.lire().objets), ['acc-virgules']); // et la première pièce des quêtes, une seule fois
  assert.equal(pieceDeQuete(pr.lire().objets), 'm-lune-noire');
});

test('anciennes réussites, import et code : aucune quête offerte ni doublée', () => {
  aller(jourAvec('exercices-3'));
  pr.importer(btoa(JSON.stringify({ reussis: Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`a-exo-${i}`, '2026-12-19'])) })));
  pr.marquerVu('x'); assert.equal(xpQuetes(), 0);
  for (let i = 0; i < 3; i++) pr.marquerReussi(`b-exo-${i}`);
  const code = pr.exporter(), xp = xpQuetes(); memoire.clear(); pr.importer(code); pr.marquerReussi('b-exo-9');
  assert.equal(xpQuetes(), xp);
});

test('compteurs trafiqués : ignorés', () => {
  assert.deepEqual(nettoyerQuetes('x'), quetesVides());
  assert.deepEqual(nettoyerQuetes({ jour: { debut: '<b>', exercices: '5', volonte: -1, chapitres: 'a', payees: [1, {}] } }), quetesVides());
});
