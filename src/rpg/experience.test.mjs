// Vérifications de l'XP et des niveaux. Lancer : npm test
import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { AIDES, BAREME, NIVEAUX_XP, etatNiveau, jourLocal, nettoyerGains, seuil, totalXp, xpAvecAides } from './experience.js';
import { quetesVides } from './quetes.js';
import { enIdentifiant, identifiantsExercices } from '../lib/identifiants.ts';

process.env.TZ = 'Europe/Paris';
const memoire = new Map();
let plein = false;
globalThis.localStorage = {
  getItem: (k) => memoire.get(k) ?? null, removeItem: (k) => memoire.delete(k),
  setItem: (k, v) => { if (plein) throw new Error('plein'); memoire.set(k, v); },
};
globalThis.window = new EventTarget();
const pr = await import('../scripts/progression.ts');

const CLE = 'mikatiques-progression';
const annonces = [];
window.addEventListener('gain-xp', (e) => annonces.push(e.detail));
/** XP des activités seules : celle des quêtes dépend du jour et se vérifie dans quetes.test.mjs. */
const xp = () => totalXp(Object.fromEntries(Object.entries(pr.lire().gains).filter(([id]) => !id.startsWith('quete:'))));
const ANCIENNE = {
  vus: { a: '2026-12-19' }, travailles: { a: '2026-12-20' }, favoris: ['b'], enigmes: { e1: '2026-12-07' }, records: { 'calcul-mental-1': 14 },
  reussis: { 'a-exo-1': '2026-12-19', 'a-exo-2': '2026-12-20', ...Object.fromEntries(Array.from({ length: 13 }, (_, i) => [`nature-angle-17660000000${10 + i}-${i}`, '2026-12-19'])) },
};
const XP_ANCIENNE = 2 * BAREME.exercice + BAREME.enigme + 2 * BAREME.calculMental + BAREME.aleatoireParJour; // 2 exercices, 1 énigme, paliers 5 et 10, exercices au hasard plafonnés
beforeEach(() => { memoire.clear(); plein = false; annonces.length = 0; mock.timers.reset(); });

test('au départ : niveau 1, 0 XP', () => {
  assert.deepEqual(etatNiveau(xp()), { niveau: 1, total: 0, max: false, dansNiveau: 0, pourMonter: NIVEAUX_XP.premier });
});

test('passage de niveau : pile au seuil, pas un point avant', () => {
  assert.deepEqual([1, 2, 3, 4, 10, 50].map(seuil), [0, 70, 154, 252, 1134, 19894]);
  for (let n = 2; n <= NIVEAUX_XP.max; n++) { assert.equal(etatNiveau(seuil(n) - 1).niveau, n - 1); assert.equal(etatNiveau(seuil(n)).niveau, n); }
  pr.marquerReussi('a'); pr.marquerReussi('b'); pr.marquerReussi('c'); pr.marquerReussi('d');
  assert.equal(annonces.length, 4);
  assert.equal(annonces.filter((a) => a.avant.niveau === 1 && a.apres.niveau === 2).length, 1);
  for (const a of annonces) assert.equal(a.apres.total - a.avant.total, a.xp);
});

test('niveau maximum : on ne le dépasse pas, la barre reste pleine et l’XP continue de compter', () => {
  assert.equal(etatNiveau(seuil(50) - 1).max, false);
  const e = etatNiveau(1e6);
  assert.deepEqual([e.niveau, e.max, e.total, e.dansNiveau === e.pourMonter], [50, true, 1e6, true]);
});

test('un même gain ne compte et ne s’annonce qu’une fois, même après rechargement', () => {
  for (let i = 0; i < 3; i++) { pr.marquerReussi('a'); pr.marquerFait('b'); pr.marquerFait('a'); pr.marquerReussi('b'); pr.marquerEnigme('e'); }
  assert.equal(xp(), BAREME.exercice + BAREME.exerciceLibre + BAREME.enigme);
  assert.equal(annonces.length, 3);
  assert.equal(Object.keys(JSON.parse(memoire.get(CLE)).gains).filter((id) => !id.startsWith('quete:')).length, 3);
});

test('calcul mental : chaque palier paie une fois, par niveau ; un score plus bas ne change rien', () => {
  pr.enregistrerRecord('calcul-mental-1', 4); assert.equal(xp(), 0);
  pr.enregistrerRecord('calcul-mental-1', 12); assert.equal(xp(), 2 * BAREME.calculMental);
  pr.enregistrerRecord('calcul-mental-1', 12); pr.enregistrerRecord('calcul-mental-1', 6); assert.equal(xp(), 2 * BAREME.calculMental);
  pr.enregistrerRecord('calcul-mental-1', 15); assert.equal(xp(), 3 * BAREME.calculMental);
  pr.enregistrerRecord('calcul-mental-3', 5); assert.equal(xp(), 4 * BAREME.calculMental);
});

test('jeux de la fête : chaque palier rapporte une seule fois, et ne compte ni comme calcul mental ni pour ses quêtes', () => {
  memoire.clear();
  const xp = () => totalXp(pr.lire().gains);
  pr.enregistrerRecord('multiples', 4); assert.equal(xp(), 0);
  pr.enregistrerRecord('multiples', 12); assert.equal(xp(), 2 * BAREME.jeu);
  pr.enregistrerRecord('multiples', 12); pr.enregistrerRecord('multiples', 3); assert.equal(xp(), 2 * BAREME.jeu);
  pr.enregistrerRecord('multiples', 99); pr.enregistrerRecord('ballons', 99); assert.equal(xp(), 2 * BAREME.paliersJeu.length * BAREME.jeu);
  pr.enregistrerRecord('memory', 100); assert.equal(xp(), 2 * BAREME.paliersJeu.length * BAREME.jeu);
  assert.equal(pr.lire().quetes.jour.calcul, 0);
  const code = pr.exporter(); memoire.clear(); pr.importer(code); assert.equal(xp(), 2 * BAREME.paliersJeu.length * BAREME.jeu);
});

test('ancienne sauvegarde : rien de perdu, XP donnée une seule fois, exercices au hasard sortis du compteur', () => {
  memoire.set(CLE, JSON.stringify(ANCIENNE));
  assert.equal(xp(), XP_ANCIENNE);
  pr.marquerVu('b'); pr.marquerReussi('a-exo-1');
  const p = pr.lire();
  assert.equal(xp(), XP_ANCIENNE);
  assert.equal(annonces.length, 0);
  assert.deepEqual(p.reussis, { 'a-exo-1': '2026-12-19', 'a-exo-2': '2026-12-20' });
  assert.deepEqual([p.travailles, p.favoris, p.enigmes, p.records], [ANCIENNE.travailles, ANCIENNE.favoris, ANCIENNE.enigmes, ANCIENNE.records]);
  assert.equal(p.gains['exo:a-exo-2'].le, '2026-12-20');
});

test('export et import transportent les gains, sans doubler', () => {
  pr.marquerReussi('a'); pr.marquerFait('b'); pr.marquerAleatoire();
  const code = pr.exporter(), avant = pr.lire();
  memoire.clear();
  for (let i = 0; i < 2; i++) { assert.equal(pr.importer(code), true); assert.deepEqual(pr.lire(), avant); }
});

test("un ancien code sans XP garde celle de l'appareil et ajoute la sienne une seule fois", () => {
  const ancien = btoa(JSON.stringify(ANCIENNE));
  pr.marquerFait('z');
  pr.importer(ancien); pr.importer(ancien);
  assert.equal(xp(), XP_ANCIENNE + BAREME.exerciceLibre);
});

test('une sauvegarde abîmée ou trafiquée est nettoyée sans bloquer le site', () => {
  const g = (xp, le = '2026-12-22') => ({ xp, le });
  assert.deepEqual(nettoyerGains({ 'exo:a': g(20), 'exo:b': g(-5), 'exo:c': g('20'), 'exo:d': g(1e9), 'exo:e': g(1.5), 'exo:f': g(20, '<img>'), 'x:g': g(20), 'exo:h': null }), { 'exo:a': g(20) });
  assert.deepEqual(nettoyerGains('x'), {});
  memoire.set(CLE, JSON.stringify({ reussis: null, favoris: {}, gains: [], enigmes: 'x', records: 3, vus: { a: '2026-12-22' } }));
  assert.deepEqual(pr.lire(), { vus: { a: '2026-12-22' }, travailles: {}, reussis: {}, favoris: [], enigmes: {}, rattrapages: {}, duels: {}, records: {}, gains: {}, aides: {}, objets: {}, aleatoires: { total: 0, jour: '', n: 0 }, coffres: { fermes: 0, avance: 0, jour: '', n: 0 }, tour: { n: 0, tirage: 0, coffre: '' }, quetes: quetesVides() });
  assert.equal(pr.importer(btoa('[]')), false);
});

test('indices : l’XP baisse à chaque indice, jamais sous le minimum', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 9].map((n) => xpAvecAides(60, n)), [60, 48, 36, 24, 24, 24]);
  pr.marquerAide('exo:a', 1); pr.marquerAide('exo:a', 1); pr.marquerReussi('a'); // rouvrir le même indice ne coûte rien de plus
  assert.equal(xp(), 20);
  pr.marquerAide('enigme:e', 1); pr.marquerAide('enigme:e', 2); pr.marquerEnigme('e');
  assert.equal(xp(), 20 + 36);
  pr.marquerAide('exo:l', 1); pr.marquerFait('l');
  assert.equal(xp(), 20 + 36 + 10);
});

test('correction : pas d’XP si elle est ouverte avant de réussir, même après rechargement ; sans effet après', () => {
  pr.marquerAide('exo:a', AIDES.correction); pr.marquerAide('exo:a', 1); pr.marquerReussi('a'); pr.marquerReussi('a'); pr.marquerVu('b');
  const p = pr.lire();
  assert.deepEqual([xp(), annonces.length, !!p.reussis.a], [0, 0, true]);
  assert.deepEqual([p.coffres.avance, p.quetes.jour.exercices ?? 0], [0, 0]); // ni coffre ni quête
  pr.marquerReussi('c'); pr.marquerAide('exo:c', AIDES.correction);
  assert.deepEqual([xp(), pr.lire().aides], [BAREME.exercice, { 'exo:a': AIDES.correction }]);
  const code = pr.exporter(); memoire.clear(); pr.importer(code);
  assert.equal(xp(), BAREME.exercice);
  memoire.set(CLE, JSON.stringify({ aides: { 'exo:a': -3, 'exo:b': 'x', 'autre:c': 2, 'exo:d': 1e9, 'exo:e': 2 } }));
  assert.deepEqual(pr.lire().aides, { 'exo:e': 2 });
});

test('plafond quotidien et changement de jour à minuit, heure locale', () => {
  mock.timers.enable({ apis: ['Date'], now: new Date('2026-12-22T23:30:00+01:00') });
  const max = BAREME.aleatoireParJour / BAREME.aleatoire;
  for (let i = 0; i < max; i++) assert.equal(pr.marquerAleatoire(), true);
  assert.equal(pr.marquerAleatoire(), false);
  assert.equal(xp(), BAREME.aleatoireParJour);
  assert.deepEqual(pr.lire().reussis, {}); // le compteur d'exercices ne bouge plus
  mock.timers.setTime(new Date('2026-12-23T00:30:00+01:00').getTime()); // encore le 22 en heure UTC
  assert.equal(jourLocal(), '2026-12-23');
  assert.equal(pr.marquerAleatoire(), true);
  pr.marquerReussi('a');
  assert.equal(pr.lire().reussis.a, '2026-12-23');
  assert.equal(xp(), BAREME.aleatoireParJour + BAREME.aleatoire + BAREME.exercice);
});

test("si le navigateur refuse d'enregistrer, aucun gain n'est annoncé", () => {
  plein = true;
  pr.marquerReussi('a');
  assert.equal(annonces.length, 0);
});

test('identifiant fixe : insérer un exercice ne décale pas les anciennes réussites', () => {
  assert.deepEqual(identifiantsExercices([{}, {}, {}]), ['1', '2', '3']);
  assert.deepEqual(identifiantsExercices([{}, { identifiant: 'cercle-1' }, { identifiant: '' }, {}]), ['1', 'cercle-1', '2', '3']);
  assert.throws(() => identifiantsExercices([{ identifiant: 'x' }, { identifiant: 'x' }], 'Les angles'), /Les angles/);
  assert.equal(enIdentifiant(' Périmètre n° 1 '), 'perimetre-n-1');
  assert.equal(enIdentifiant(null), '');
});
