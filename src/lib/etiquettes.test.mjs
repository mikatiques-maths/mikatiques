import assert from 'node:assert/strict';
import test from 'node:test';
import { choisirIntrus, erreurs, reponsesJustes, sEchangent } from './etiquettes.mjs';

test('deux mots reliés par « ou » ou « et » s\'échangent, pas deux morceaux de phrase', () => {
  for (const entre of [' ou quand on ', ' et ', ', ou ', ' ou de ']) assert.ok(sEchangent(entre), entre);
  for (const entre of [' et on ', ', on ajoute des ', ' est le ']) assert.ok(!sEchangent(entre), entre);
});
test('deux lignes de même forme s\'échangent en entier', () => {
  const justes = reponsesJustes(['changer l\'ordre', 'commutative', 'regrouper', 'associative'], [[[0, 1], [2, 3]]]);
  assert.deepEqual(erreurs(['regrouper', 'associative', 'changer l\'ordre', 'commutative'], justes), []);
  assert.deepEqual(erreurs(['changer l\'ordre', 'associative', 'regrouper', 'commutative'], justes), [1, 3]);
  assert.equal(reponsesJustes(['a', 'b', 'c'], [[[0], [1]], [[0], [2]]]).length, 6);
});
test('les intrus ne ressemblent pas aux bonnes réponses', () => {
  const autres = ['34 578', 'terme', 'produit', 'différence'].map((texte) => ({ texte }));
  assert.deepEqual(choisirIntrus(['termes'], autres).map((m) => m.texte), ['produit', 'différence']);
  assert.equal(choisirIntrus(['un', 'deux', 'trois', 'quatre', 'cinq'], autres).length, 0);
});
