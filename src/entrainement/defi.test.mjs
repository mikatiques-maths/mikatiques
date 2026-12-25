// Vérifications du défi du jour. Lancer : npm test
import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { BOSS, MONSTRES, bossDe, monstreDu } from '../rpg/duel.js';
import { monstre, nomMonstre, secret } from '../duel/monstres.js';
import { defiDuJour, questionDuel } from './defi.ts';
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
const vaincre = (cle, chapitre) => { while (!pr.lire().rattrapages[cle]) pr.frapper(cle, chapitre); };
const xpDu = (jour) => BAREME.defi[monstreDu(jour).rarete];

test('les monstres : tous différents dans la semaine, un légendaire et deux rares ; tous venus en cinq semaines', () => {
  for (let s = 0; s < 28; s++) {
    const semaine = jours.slice(s * 7, s * 7 + 7).map(monstreDu);
    assert.equal(new Set(semaine.map((m) => m.id)).size, 7);
    for (const m of semaine) assert(MONSTRES[m.rarete].includes(m.id));
    assert.deepEqual(semaine.map((m) => m.rarete).sort(), ['commun', 'commun', 'commun', 'commun', 'legendaire', 'rare', 'rare']);
    assert.equal(new Set(semaine.filter((m) => m.rarete !== 'legendaire').map((m) => m.palette)).size, 1);
    assert(semaine.every((m) => m.palette !== 'or' || m.rarete === 'legendaire'));
  }
  assert.equal(new Set(jours.slice(0, 35).map((j) => monstreDu(j).id)).size, 15);
});
test('chaque monstre et chaque boss a son dessin, son nom et sa phrase, dans toutes ses palettes', () => {
  const lundis = Array.from({ length: 12 }, (_, i) => new Date(Date.UTC(2026, 10, 30 + 7 * i)).toISOString().slice(0, 10)).map(bossDe);
  assert.deepEqual(lundis.slice(0, 6).map((b) => b.id), BOSS); assert.equal(new Set(lundis.map((b) => b.id + b.palette)).size, 12);
  for (const c of [...jours.map(monstreDu), ...lundis]) { assert(nomMonstre(c.id) && secret(c.id)); assert.doesNotMatch(monstre(c), /undefined|NaN/); }
});
test('les questions d’un duel : même chapitre, toutes différentes, et une autre après chaque correction', () => {
  for (const classe of ['6e', '4e']) for (const j of jours.slice(0, 60)) {
    const c = chapitres(classe), chapitre = defiDuJour(classe, j, c).modele.chapitre, vus = new Set();
    for (let coups = 0; coups < 5; coups++) { const x = questionDuel(classe, j, c, 5, coups, 0); assert.equal(x.modele.chapitre, chapitre); vus.add(x.question.enonce); }
    assert.equal(vus.size, 5, j);
    assert.deepEqual(questionDuel(classe, j, c, 5, 4, 0).question, defiDuJour(classe, j, c).question);
    for (const [vie, coups] of [[1, 0], [3, 1], [5, 4]]) for (let v = 0; v < 6; v++) assert.notEqual(questionDuel(classe, j, c, vie, coups, v).question.enonce, questionDuel(classe, j, c, vie, coups, v + 1).question.enonce);
  }
});
test('le duel : les coups restent, une correction ne les enlève pas, l’XP vient à la fin', () => {
  const jour = jours.find((j) => monstreDu(j).rarete === 'legendaire'), cle = `defi:${jour}:6e`;
  mock.timers.reset(); mock.timers.enable({ apis: ['Date'], now: new Date(jour + 'T12:00:00') });
  pr.frapper(cle); pr.frapper(cle); pr.passerQuestion(cle);
  assert.deepEqual(pr.lire().duels[cle], [2, 1]); assert.equal(xp(), 0);
  pr.frapper(cle); pr.frapper(cle); assert.deepEqual(pr.lire().duels[cle], [4, 0]); assert.equal(xp(), 0);
  pr.frapper(cle); assert.equal(xp(), 40); assert.deepEqual(pr.lire().duels, {}); assert.equal(pr.lire().aleatoires.total, 5);
  pr.frapper(cle); assert.equal(xp(), 40); assert.equal(pr.lire().aleatoires.total, 5); // déjà vaincu
});
test('XP du défi : le jour même, une fois, même en changeant de classe', () => {
  vaincre('defi:2026-12-23:6e', '6e-les-angles');
  assert.equal(xp(), xpDu('2026-12-23'));
  for (const cle of ['defi:2026-12-23:6e', 'defi:2026-12-23:4e', 'defi:2026-12-22:6e', 'defi:2026-12-24:6e']) vaincre(cle);
  assert.equal(xp(), xpDu('2026-12-23'));
});
test('défi réussi avant les monstres : son XP ne change pas', () => {
  memoire.set('mikatiques-progression', JSON.stringify({ rattrapages: { 'defi:2026-12-23:6e': '2026-12-23' }, gains: { 'defi:2026-12-23': { xp: 15, le: '2026-12-23' } } }));
  pr.frapper('defi:2026-12-23:6e'); vaincre('defi:2026-12-23:4e');
  assert.equal(xp(), 15);
});
test('correction ouverte avant les monstres : pas d’XP pour ce défi', () => {
  pr.marquerAide('defi:2026-12-23:6e', AIDES.correction);
  vaincre('defi:2026-12-23:6e');
  assert.equal(xp(), 0);
});
test('énigme retrouvée après sa semaine : notée, sans XP ni coffre ni exploit', () => {
  const coffres = pr.lire().coffres.fermes;
  pr.marquerEnigmePassee('e1');
  const p = pr.lire();
  assert.equal(p.rattrapages['enigme:e1'], '2026-12-23'); assert.equal(xp(), 0); assert.deepEqual(p.enigmes, {}); assert.equal(p.coffres.fermes, coffres);
});
test('sauvegarde : les défis suivent le code, et une donnée abîmée est écartée', () => {
  vaincre('defi:2026-12-23:6e'); pr.passerQuestion('defi:2026-12-22:6e');
  const code = pr.exporter(); pr.toutEffacer(); assert(pr.importer(code));
  assert.equal(pr.lire().rattrapages['defi:2026-12-23:6e'], '2026-12-23'); assert.equal(xp(), xpDu('2026-12-23')); assert.deepEqual(pr.lire().duels, { 'defi:2026-12-22:6e': [0, 1] });
  for (const faux of [null, 'x', [], { 'defi:a': 3, x: '2026-12-23' }]) { memoire.set('mikatiques-progression', JSON.stringify({ rattrapages: faux })); assert.deepEqual(pr.lire().rattrapages, {}); }
  for (const faux of [null, 'x', [], { 'defi:a': [1, 0], 'defi:2026-12-23:6e': [-1, 'a'] }]) { memoire.set('mikatiques-progression', JSON.stringify({ duels: faux })); assert.deepEqual(pr.lire().duels, {}); }
});
