import assert from 'node:assert/strict';
import test from 'node:test';
import { insecables } from './directives.mjs';
import { ranger } from './ranger-lecon.mjs';

const el = (tagName, ...className) => ({ type: 'element', tagName, properties: { className }, children: [] });
const plan = (parties) => parties.map((p) => p.children.filter((x) => x.tagName === 'div').map((n) => n.children.map((c) => c.children.length)));

test('chaque règle a ses exemples et ses astuces en face', () => {
  const def = el('aside', 'bloc', 'bloc-def'), ex = el('aside', 'bloc', 'bloc-exemple'), astuce = el('aside', 'postit'), regle = el('aside', 'bloc', 'bloc-retenir');
  const [p] = ranger([el('h2'), { type: 'text', value: '\n' }, def, el('p'), astuce, ex, regle, el('aside', 'bloc', 'bloc-exemple')]);
  assert.deepEqual(plan([p]), [[[2, 2], [1, 1]]]);
  assert.deepEqual(p.children[1].children[1].children, [ex, astuce]); // l'exemple passe avant l'astuce
  assert.equal(def.properties.dataEncre, 'rouge');
  assert.equal(ex.properties.dataEncre, 'vert');
});
test('une nouvelle notion à la deuxième règle, à un sous-titre et après un exemple', () => {
  const r = () => el('aside', 'bloc', 'bloc-def');
  assert.deepEqual(plan(ranger([el('h2'), r(), r(), el('h3'), r(), el('aside', 'bloc', 'bloc-exemple'), el('p')])), [[[1], [1], [2, 1], [1]]]);
});
test('rien ne se perd, même avant le premier titre', () => {
  const tout = [el('p'), el('h2'), { type: 'raw', value: '<table></table>' }, el('h2')];
  const parties = ranger(tout);
  assert.equal(parties.length, 3);
  assert.equal(parties[1].children[1].children[0].children[0], tout[2]);
});
test('un grand nombre et une ponctuation ne passent pas à la ligne', () => {
  assert.equal(insecables('Le nombre 25 204 879 603 : lis « ceci » ?'), 'Le nombre 25\u00a0204\u00a0879\u00a0603\u00a0: lis «\u00a0ceci\u00a0»\u00a0?');
  assert.equal(insecables('en 2026 il y a 12 élèves'), 'en 2026 il y a 12 élèves');
});
