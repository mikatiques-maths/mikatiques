// Vérifications des exercices générés : chaque égalité des corrigés est recalculée. Lancer : npm test
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';
import katex from 'katex';
import { canonique } from '../lib/reponses.ts';
import { MODELES, TYPES, serie } from './modeles.ts';
import { dix, m, q, reglerHasard, t } from './outils.ts';

let g = 7;
reglerHasard(() => (g = (g * 48271) % 2147483647) / 2147483647); // suite fixe : le test donne toujours le même résultat
const TIRAGES = 400;
const chaque = (f) => { for (const x of MODELES) for (const d of [1, 2, 3]) for (let i = 0; i < TIRAGES; i++) f(x.generer(d), `${x.id} (difficulté ${d})`, d); };
const formules = (s) => [...s.matchAll(/\$([^$]+)\$/g)].map((x) => x[1]);
/** Calcule un membre d'égalité écrit en LaTeX ; null s'il contient autre chose que des nombres. */
function calculer(tex) {
  let s = tex.replaceAll('\\,', '').replaceAll('{,}', '.').replaceAll('\\times', '*').replaceAll('\\div', '/').replaceAll('°', '');
  for (let i = 0; i < 3; i++) s = s.replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))');
  s = s.replace(/\^\{?(-?\d+)\}?/g, '**($1)').replace(/(^|[(=\s])-(\d+(?:\.\d+)?)\*\*(\(\d+\))/g, '$1-($2**$3)');
  if (!/^[\d.+\-*/()\s]+$/.test(s)) return null;
  return Function(`"use strict"; return (${s});`)();
}

test('chaque chapitre a les trois types, et chaque modèle un chapitre qui existe', () => {
  const chapitres = readdirSync('src/content/chapitres', { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => { const x = f.split(/[\\/]/); return `${x[0]}-${x.at(-1).slice(0, -3)}`; });
  for (const c of new Set(MODELES.map((x) => x.chapitre))) {
    assert.ok(chapitres.includes(c), c);
    for (const type of Object.keys(TYPES)) assert.ok(MODELES.some((x) => x.chapitre === c && x.type === type), `${c} ${type}`);
  }
  assert.equal(new Set(MODELES.map((x) => x.id)).size, MODELES.length);
});

test('toutes les égalités des corrigés sont justes', () => {
  let n = 0;
  const vus = new Set();
  chaque((q, nom) => {
    for (const f of formules(q.correction)) {
      const membres = f.split('=').map(calculer);
      if (membres.length < 2 || membres.includes(null)) continue;
      for (const x of membres) assert.ok(Math.abs(x - membres[0]) < 1e-6 * Math.max(1, Math.abs(x)), `${nom} : ${f}`);
      n++;
      vus.add(nom);
    }
  });
  console.log(`${n} égalités recalculées, ${vus.size} cas sur ${MODELES.length * 3}`);
});

test('la réponse attendue est celle à laquelle mène le corrigé', () => {
  const plat = (s) => s.replaceAll('\\,', '').replaceAll('{,}', ',').replaceAll('\u202f', '').replaceAll('−', '-');
  chaque((q, nom) => {
    const [explication, fin] = q.correction.split('\nRéponse : ');
    assert.ok(fin, nom);
    const rep = plat(typeof q.reponse === 'number' ? t(q.reponse) : q.reponse);
    assert.ok(plat(explication).toLowerCase().includes(rep.toLowerCase()), `${nom} : « ${rep} » absent de « ${explication} »`);
  });
});

test('réponses lisibles par le correcteur, choix sans doublon', () => {
  chaque((q, nom) => {
    const tout = `${q.enonce}\n${q.correction}`;
    assert.doesNotMatch(tout, /undefined|NaN|Infinity|\[object|\d\.\d|\de[+-]\d/, `${nom} : ${tout}`);
    assert.doesNotMatch(tout, /\+ -|- -|\+ \+/, `${nom} : ${tout}`);
    assert.equal((tout.match(/\$/g) ?? []).length % 2, 0, nom);
    if (q.choix) {
      assert.ok(q.choix.includes(String(q.reponse)) && q.choix.length > 1 && new Set(q.choix).size === q.choix.length, `${nom} : ${q.choix}`);
      return;
    }
    const c = canonique(String(q.reponse));
    assert.match(c, /^-?\d+(\/\d+)?$/, `${nom} : ${q.reponse}`);
    assert.equal(canonique(typeof q.reponse === 'number' ? t(q.reponse) : q.reponse), c, nom); // l'élève peut recopier la réponse affichée
    assert.ok(q.texte || (typeof q.reponse === 'number' && q.reponse >= 0), `${nom} : ${q.reponse}, clavier incomplet`);
    if (q.unite) assert.ok(q.reponse > 0 || q.texte, `${nom} : ${q.reponse} ${q.unite}`);
  });
});

test('figures : dessins valides, et aucun nombre qui ne soit déjà dans l’énoncé', () => {
  const sans = (s) => s.replaceAll('\\,', '').replaceAll('{,}', ',').replaceAll('\u202f', '').replaceAll('−', '-'), avec = new Set();
  chaque((q, nom) => {
    if (!q.figure) return;
    avec.add(nom);
    assert.doesNotMatch(q.figure, /NaN|undefined|Infinity|null/, nom);
    const nombres = new Set(sans(q.enonce).match(/\d+(?:,\d+)?/g)), horloge = ['12', '3', '6', '9'];
    for (const [, texte] of q.figure.matchAll(/<text[^>]*>([^<]*)<\/text>/g)) for (const x of sans(texte).match(/\d+(?:,\d+)?/g) ?? [])
      assert.ok(nombres.has(x) || (/aiguille/.test(q.enonce) && horloge.includes(x)) || (nom.startsWith('distance-axe') && x === '0'), `${nom} : « ${texte} » sur la figure, absent de l’énoncé : ${q.enonce}`);
  });
  console.log(`${avec.size} cas avec figure`);
});

test('les formules s’affichent', () => {
  for (const x of MODELES) for (const d of [1, 2, 3]) for (let i = 0; i < 5; i++) {
    const q = x.generer(d);
    for (const f of formules(q.enonce + q.correction)) assert.doesNotThrow(() => katex.renderToString(f, { throwOnError: true, strict: false }), `${x.id} : ${f}`);
  }
});

test('écriture des nombres', () => {
  assert.equal(t(-1234567.5), '−1\u202f234\u202f567,5');
  assert.equal(m(0.00031), '0{,}00031');
  assert.equal(m(1000), '1\\,000');
  assert.equal(t(0.1 + 0.2), '0,3');
  assert.equal(t(400), '400');
  assert.equal(dix(-12), '10⁻¹²');
  assert.match(q('Il paie 9,3 € et 12 €.', 2.5, '$9{,}3 - 6{,}8 = 2{,}5$ €.', { unite: '€' }).enonce + q('', 2.5, '$1{,}5$ €', { unite: '€' }).correction, /9,30 € et 12 €.*1\{,\}50\$ €\nRéponse : \*\*2,50\u00a0€/s);
});

test('une série respecte les filtres, varie les types et ne se répète pas', () => {
  const s = serie({ chapitres: ['6e-les-angles', '4e-les-fractions'], types: ['automatisme', 'ouvert'], difficultes: [2, 3] }, 10);
  assert.equal(s.length, 10);
  assert.ok(s.every((x) => ['6e-les-angles', '4e-les-fractions'].includes(x.modele.chapitre) && x.modele.type !== 'probleme' && x.d > 1));
  assert.equal(s.filter((x) => x.modele.type === 'ouvert').length, 5);
  assert.equal(new Set(s.map((x) => x.question.enonce)).size, 10);
  assert.deepEqual(serie({ chapitres: [], types: ['ouvert'], difficultes: [1] }, 5), []);
  assert.deepEqual(serie({ chapitres: ['6e-les-angles'], types: ['ouvert'], difficultes: [] }, 5), []);
});
