// Vérifications de la tour aux cent étages. Lancer : npm test
import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { questionTour } from '../entrainement/defi.ts';
import { MODELES } from '../entrainement/modeles.ts';
import { BOSS, MONSTRES } from './duel.js';
import { BAREME, totalXp } from './experience.js';
import { cadresGagnes, exploitsReussis } from './exploits.js';
import { OBJETS } from './objets.js';
import { ETAGES, RECOMPENSES, coupsDe, gardien, monstreDeLetage, nettoyerTour } from './tour.js';

process.env.TZ = 'Europe/Paris';
const memoire = new Map(), CLE = 'mikatiques-progression';
globalThis.localStorage = { getItem: (k) => memoire.get(k) ?? null, setItem: (k, v) => memoire.set(k, v), removeItem: (k) => memoire.delete(k) };
globalThis.window = new EventTarget();
const pr = await import('../scripts/progression.ts');
const chapitres = (classe) => [...new Set(MODELES.map((m) => m.chapitre))].filter((c) => c.startsWith(classe + '-'));
const xpTour = () => totalXp(Object.fromEntries(Object.entries(pr.lire().gains).filter(([id]) => id.startsWith('tour:'))));
const partirDe = (n, plus = {}) => memoire.set(CLE, JSON.stringify({ tour: { n, tirage: 3 }, ...plus }));
beforeEach(() => { memoire.clear(); mock.timers.reset(); mock.timers.enable({ apis: ['Date'], now: new Date('2027-01-06T12:00:00') }); });

test('cent étages : un monstre connu, des coups, et un gardien tous les dix étages', () => {
  for (let n = 1; n <= ETAGES; n++) {
    const c = coupsDe(n);
    assert.ok(c.length >= 2 && c.length <= 5, `étage ${n}`);
    assert.ok((gardien(n) ? BOSS : Object.values(MONSTRES).flat()).includes(monstreDeLetage(n)), `étage ${n}`);
    if (n > 1 && !gardien(n)) assert.notEqual(monstreDeLetage(n), monstreDeLetage(n - 1));
    assert.equal(!!RECOMPENSES[n], gardien(n));
  }
  assert.equal(monstreDeLetage(100), 'dragon');
});

test('chaque étage a ses questions, dans chaque classe, à toutes les difficultés demandées', () => {
  for (const classe of ['6e', '4e']) for (let n = 1; n <= ETAGES; n++) coupsDe(n).forEach(([genre, d], i) => {
    const { modele, question } = questionTour(classe, chapitres(classe), n, i, genre, d);
    assert.equal(modele.type, genre); assert.ok(modele.chapitre.startsWith(classe)); assert.ok(question.enonce);
  });
});

test('recharger la page ne change pas la question ; répondre en amène une autre', () => {
  const q = (t) => questionTour('6e', chapitres('6e'), 12, t, 'automatisme', 1);
  assert.deepEqual(q(0).question, q(0).question);
  assert.notEqual(q(0).modele.id, q(1).modele.id);
  pr.repondreTour(false); pr.repondreTour(true, '6e-les-angles');
  assert.equal(pr.lire().tour.tirage, 2);
  assert.equal(pr.lire().aleatoires.total, 1); // seule la bonne réponse compte
  assert.equal(xpTour(), 0);
});

test('un étage se gagne une seule fois, dans l’ordre, avec son XP', () => {
  assert.equal(pr.gagnerEtage(2), null); assert.equal(pr.lire().tour.n, 0);
  assert.deepEqual(pr.gagnerEtage(1), []);
  assert.equal(pr.gagnerEtage(1), null);
  assert.equal(xpTour(), BAREME.tour.etage);
  for (let n = 2; n <= 10; n++) pr.gagnerEtage(n);
  assert.equal(xpTour(), 9 * BAREME.tour.etage + BAREME.tour.gardien);
  assert.equal(pr.lire().coffres.fermes, RECOMPENSES[10].coffres);
  assert.equal(pr.lire().tour.tirage, 0);
});

test('étage 50 : un objet épique que l’élève n’a pas', () => {
  partirDe(49);
  const [id, ...reste] = pr.gagnerEtage(50);
  assert.equal(OBJETS[id].rarete, 'épique'); assert.deepEqual(reste, []);
  const epiques = Object.keys(OBJETS).filter((i) => OBJETS[i].rarete === 'épique');
  partirDe(49, { objets: Object.fromEntries(epiques.map((i) => [i, '2026-12-22'])) });
  assert.equal(OBJETS[pr.gagnerEtage(50)[0]].rarete, 'légendaire'); // plus d'épique : mieux
});

test('titres et cadres : par les exploits, au bon étage', () => {
  partirDe(39); assert.deepEqual(cadresGagnes(pr.lire()), []);
  pr.gagnerEtage(40); assert.deepEqual(cadresGagnes(pr.lire()), ['tour']);
  partirDe(100); assert.deepEqual(cadresGagnes(pr.lire()), ['tour', 'constellation']);
  assert.deepEqual(exploitsReussis(pr.lire()).filter((x) => x.famille.id === 'tour').map((x) => x.nombre), [20, 40, 70, 90, 100]);
});

test('le sommet : un seul coffre légendaire, jamais avant l’étage 100', () => {
  partirDe(99); assert.equal(pr.ouvrirCoffreTour(), '');
  pr.gagnerEtage(100);
  const id = pr.ouvrirCoffreTour();
  assert.equal(OBJETS[id].rarete, 'légendaire'); assert.ok(pr.lire().objets[id]);
  assert.equal(pr.ouvrirCoffreTour(), id); assert.equal(Object.keys(pr.lire().objets).length, 1);
  partirDe(100, { objets: Object.fromEntries(Object.keys(OBJETS).filter((i) => OBJETS[i].rarete).map((i) => [i, '2026-12-22'])) });
  assert.equal(pr.ouvrirCoffreTour(), 'vide');
});

test('collection complète : pas de coffre vide, et on n’en perd pas', () => {
  partirDe(9, { objets: Object.fromEntries(Object.keys(OBJETS).filter((i) => OBJETS[i].rarete).map((i) => [i, '2026-12-22'])) });
  pr.gagnerEtage(10); assert.equal(pr.lire().coffres.fermes, 0);
});

test('une tour abîmée ou trafiquée est nettoyée ; un vieux code garde celle de l’appareil', () => {
  for (const brut of [null, 3, 'x', [], { n: -4 }, { n: 1.5 }, { n: '12' }]) assert.deepEqual(nettoyerTour(brut), { n: 0, tirage: 0, coffre: '' });
  assert.deepEqual(nettoyerTour({ n: 999, tirage: 2, coffre: '<img>' }), { n: 100, tirage: 2, coffre: '' });
  assert.equal(nettoyerTour({ n: 50, coffre: 'vide' }).coffre, '');
  partirDe(12); pr.importer(btoa(JSON.stringify({ vus: { a: '2026-12-22' } }))); assert.equal(pr.lire().tour.n, 12);
  const code = pr.exporter(); memoire.clear(); pr.importer(code); assert.equal(pr.lire().tour.n, 12);
});
