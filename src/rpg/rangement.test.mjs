import assert from 'node:assert/strict';
import test from 'node:test';
import { EMPLACEMENTS, OBJETS } from './objets.js';
import { NOMS, PLACES, ranger } from './rangement.js';

const eleve = { possedes: ['chapeau-aventurier', 'bouclier-acier'], niveau: 25, chapitres: {} };
test('chaque objet a sa place autour du personnage, une seule fois', () => {
  assert.deepEqual(PLACES.flat().sort(), Object.keys(NOMS).sort());
  const vus = Object.keys(EMPLACEMENTS).flatMap((p) => ranger(p, eleve).flatMap(([, l]) => l.map((x) => x.id)));
  assert.deepEqual(vus.sort(), Object.keys(OBJETS).sort());
});
test('ceux de l’élève d’abord, puis du plus rare au plus commun', () => {
  const [sac, ...reste] = ranger('tete', eleve);
  assert.deepEqual([sac[0], sac[1].map((x) => x.id)], ['Dans ton sac', ['chapeau-aventurier']]);
  const coffres = reste.find(([n]) => n === 'Dans les coffres')[1].map((x) => x.r), ordre = ['légendaire', 'épique', 'rare', 'commun'];
  assert.deepEqual(coffres, [...coffres].sort((a, b) => ordre.indexOf(a) - ordre.indexOf(b)));
  assert.ok(reste.every(([, l]) => l.every((x) => !x.gagne && x.comment && !/undefined/.test(x.comment))));
});
test('les filtres, et les cadres selon le niveau', () => {
  assert.equal(ranger('marque', { ...eleve, filtre: 'gagnes' }).length, 0);
  assert.ok(ranger('tete', { ...eleve, filtre: 'a-gagner' }).every(([, l]) => l.every((x) => !x.gagne)));
  assert.deepEqual(ranger('cadres', { ...eleve, filtre: 'gagnes' }).map(([, l]) => l.map((x) => x.palier)), Array(4).fill([10, 20, 25]));
});
