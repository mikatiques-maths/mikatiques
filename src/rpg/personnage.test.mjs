// Vérifications du personnage et de sa sauvegarde. Lancer : npm test
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { hexVersHsl, hslVersHex, lireHex, nuances } from './couleurs.js';
import { ORDRE_ESPECES, actuel, charger, coiffuresDe, couleursDe, dessinerObjet, dessinerPerso, nettoyer, perso, styleDe, visagesDe } from './personnage.js';
import { CATEGORIES } from './dessin/variantes.js';
import { TRAITS, traitsDe } from './dessin/traits.js';
import { OBJETS, exercicesManquants, nettoyerEquipement, nettoyerObjets, objetDuChapitre, objetsGagnes, prochainObjet } from './objets.js';
import { possedes } from './exploits.js';
import { readdirSync } from 'node:fs';

// Un navigateur minuscule, juste assez pour progression.ts
const memoire = new Map();
let plein = false;
globalThis.localStorage = {
  getItem: (k) => memoire.get(k) ?? null, removeItem: (k) => memoire.delete(k),
  setItem: (k, v) => { if (plein) throw new Error('plein'); memoire.set(k, v); },
};
globalThis.window = new EventTarget();
const progression = await import('../scripts/progression.ts');

const CLE = 'mikatiques-progression';
const ANCIENNE = { vus: { '6e-les-angles': '2026-12-19' }, travailles: { '6e-les-angles': '2026-12-20' }, reussis: { '6e-les-angles-exo-1': '2026-12-19' }, favoris: ['4e-les-fractions'], enigmes: { e1: '2026-12-07' }, records: { 'calcul-mental-1': 14 } };
const copie = (x) => JSON.parse(JSON.stringify(x));
beforeEach(() => { memoire.clear(); plein = false; charger(null); });

test('une ancienne sauvegarde garde tout quand on ajoute un personnage', () => {
  memoire.set(CLE, JSON.stringify(ANCIENNE));
  assert.equal(progression.enregistrerPersonnage(perso), true);
  const { personnage, gains, objets, aleatoires, coffres, quetes, ...reste } = progression.lire();
  assert.deepEqual(reste, ANCIENNE);
  assert.deepEqual(nettoyer(personnage), copie(perso));
});

test('le personnage survit aux autres gestes : exercice réussi, favori, record', () => {
  progression.enregistrerPersonnage(perso);
  progression.marquerReussi('x'); progression.basculerFavori('y'); progression.enregistrerRecord('z', 5);
  assert.deepEqual(progression.lire().personnage, copie(perso));
});

test('le code de sauvegarde transporte le personnage', () => {
  perso.espece = 'dragon'; perso.animaux.dragon.oreilles = 'belier'; perso.animaux.dragon.couleurs.peau = '#186279';
  progression.enregistrerPersonnage(perso);
  const code = progression.exporter();
  memoire.clear();
  assert.equal(progression.importer(code), true);
  assert.deepEqual(progression.lire().personnage, copie(perso));
});

test('un ancien code sans personnage ne supprime pas celui de cet appareil', () => {
  memoire.set(CLE, JSON.stringify(ANCIENNE));
  const ancienCode = progression.exporter();
  memoire.clear();
  progression.enregistrerPersonnage(perso);
  assert.equal(progression.importer(ancienCode), true);
  assert.deepEqual(progression.lire().vus, ANCIENNE.vus);
  assert.deepEqual(progression.lire().personnage, copie(perso));
});

test('tout effacer supprime aussi le personnage', () => {
  progression.enregistrerPersonnage(perso);
  progression.toutEffacer();
  assert.equal(progression.lire().personnage, undefined);
});

test("un enregistrement refusé par le navigateur est signalé", () => {
  plein = true;
  assert.equal(progression.enregistrerPersonnage(perso), false);
});

test('un personnage trafiqué est nettoyé', () => {
  for (const faux of [null, undefined, 'x', 12, [], {}, { espece: 'elfe' }, { espece: '__proto__' }]) assert.equal(nettoyer(faux), null);
  const p = nettoyer({ espece: 'humain', sexe: 'garcon', humain: { garcon: { visage: 'franche', coiffure: 'couettes', traits: { nez: '<img onerror=x>', yeux: 'vifs', __proto__: 'x' }, couleurs: { peau: 'red;}</style>', cheveux: '#186279', inconnu: '#000000' } } }, animaux: { chat: { queue: 'constructor', couleurs: 'x' } } });
  assert.equal(p.humain.garcon.visage, 'determine'); // visage de fille refusé pour un garçon
  assert.equal(p.humain.garcon.coiffure, null);
  assert.deepEqual(p.humain.garcon.traits, { yeux: 'vifs' });
  assert.deepEqual(p.humain.garcon.couleurs, { cheveux: '#186279' });
  assert.equal(p.animaux.chat.queue, 'longue');
});

test('toutes les options se dessinent, pour toutes les espèces', () => {
  const verifier = (nom) => { const h = dessinerPerso(actuel(), 't-', { equipement: true }) + styleDe(couleursDe()); assert.doesNotMatch(h, /undefined|NaN|\[object/, nom); };
  for (const e of ORDRE_ESPECES.slice(1)) {
    charger({ espece: e });
    for (const [k, c] of Object.entries(CATEGORIES[e])) for (const o of Object.keys(c.options)) { perso.animaux[e][k] = o; verifier(`${e} ${k} ${o}`); }
  }
  for (const s of ['fille', 'garcon']) {
    charger({ espece: 'humain', sexe: s });
    for (const v of visagesDe(s)) { perso.humain[s].visage = v; verifier(v); }
    for (const c of coiffuresDe(s)) { perso.humain[s].coiffure = c; verifier(c); }
    for (const k of Object.keys(TRAITS)) for (const o of traitsDe(k, s)) { perso.humain[s].traits[k] = o; verifier(`${s} ${k} ${o}`); }
  }
});

test('aucune coiffure commune aux filles et aux garçons', () => {
  assert.deepEqual(coiffuresDe('fille').filter((c) => coiffuresDe('garcon').includes(c)), []);
});

test('couleurs : aller-retour exact et codes acceptés', () => {
  for (let i = 0; i < 4096; i++) {
    const hex = '#' + [i >> 8, (i >> 4) & 15, i & 15].map((x) => x.toString(16).repeat(2)).join('');
    assert.equal(hslVersHex(...hexVersHsl(hex)), hex);
    for (const c of nuances(hex)) assert.match(c, /^#[0-9a-f]{6}$/);
  }
  assert.equal(lireHex(' ABC '), '#aabbcc');
  assert.equal(lireHex('rouge'), null);
});

test('objets : débloqués au bon niveau, une seule annonce par palier', () => {
  assert.deepEqual(objetsGagnes(1), []);
  assert.deepEqual(objetsGagnes(5), ['harnais', 'cape']);
  assert.deepEqual(objetsGagnes(5, 4), ['cape']);
  assert.deepEqual(objetsGagnes(9, 5), []);
  assert.equal(prochainObjet(2), OBJETS.cape);
  assert.equal(prochainObjet(50), undefined);
});

test("équipement : enregistré avec le personnage, relu et vérifié", () => {
  perso.equipement = { cape: 'cape' };
  progression.enregistrerPersonnage(perso);
  assert.equal(progression.importer(progression.exporter()), true);
  assert.deepEqual(nettoyer(progression.lire().personnage).equipement, { cape: 'cape' });
  assert.deepEqual(nettoyer({ espece: 'chat' }).equipement, {}); // personnage créé avant le sac
  for (const faux of [null, 'x', [], { cape: 'baton' }, { cape: 'constructor' }, { autre: 'cape' }, { cape: {} }]) assert.deepEqual(nettoyerEquipement(faux), {});
  assert.deepEqual(nettoyerEquipement({ cape: 'cape', ceintures: 'harnais' }, ['harnais']), { ceintures: 'harnais' }); // cape pas encore gagnée
});

test('seuls les objets portés sont dessinés ; la cape remplace les ailes du dragon', () => {
  const couches = (options) => [...dessinerPerso(actuel(), 't-', options).matchAll(/data-couche="(\w+)"/g)].map((m) => m[1]);
  for (const e of ORDRE_ESPECES) {
    charger({ espece: e });
    assert.ok(!couches().some((c) => ['capeDos', 'echarpe', 'epaule', 'baton', 'ceintures'].includes(c)), e);
  }
  assert.ok(couches().includes('ailes'));
  assert.ok(couches({ equipement: { baton: 'baton' } }).includes('ailes'));
  const cape = couches({ equipement: { cape: 'cape' } });
  assert.ok(cape.includes('capeDos') && !cape.includes('ailes') && !cape.includes('baton'));
});

test('tous les objets se dessinent, portés et seuls, dans toutes les coupes', () => {
  for (const [espece, sexe] of [['humain', 'fille'], ['humain', 'garcon'], ['chat'], ['dragon']]) {
    charger({ espece, sexe });
    for (const [id, o] of Object.entries(OBJETS)) {
      const porte = dessinerPerso(actuel(), 't-', { equipement: { [o.emplacement]: id } }), seul = dessinerObjet(id, 't-');
      assert.doesNotMatch(porte + seul, /undefined|NaN|\[object/, `${espece} ${id}`);
      assert.ok(seul.includes('<path') && porte !== dessinerPerso(actuel(), 't-'), `${espece} ${id}`);
    }
  }
});

test('chaque pièce de chapitre correspond à un chapitre qui existe', () => {
  const fichiers = readdirSync('src/content/chapitres', { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => { const m = f.split(/[\\/]/); return `${m[0]}-${m.at(-1).slice(0, -3)}`; });
  for (const o of Object.values(OBJETS)) if (o.chapitre) assert.ok(fichiers.includes(o.chapitre), o.nom);
});

test('pièce de chapitre : la moitié des exercices ET « travaillé », une seule fois, puis acquise', () => {
  const ids = ['1', '2', '3', '4', '5'].map((n) => `6e-les-angles-exo-${n}`), id = '6e-les-angles', annonces = [];
  const ecouter = (e) => annonces.push(e.detail.id);
  window.addEventListener('objet-gagne', ecouter);
  assert.equal(objetDuChapitre(id), 'bouclier-rapporteur');
  assert.equal(exercicesManquants(ids, {}), 3); // la moitié de 5, arrondie au-dessus
  progression.basculerTravaille(id);
  progression.marquerFait(ids[0]); progression.marquerReussi(ids[1]); progression.marquerReussi('4e-les-fractions-exo-1');
  assert.deepEqual(progression.recompenserChapitre(id, ids), { piece: 'bouclier-rapporteur', gagnee: false, manquants: 1 });
  progression.basculerTravaille(id); progression.marquerFait(ids[2]);
  assert.equal(progression.recompenserChapitre(id, ids).gagnee, false); // assez d'exercices, mais pas marqué
  progression.basculerTravaille(id);
  for (let i = 0; i < 3; i++) assert.equal(progression.recompenserChapitre(id, ids).gagnee, true);
  assert.deepEqual(annonces, ['bouclier-rapporteur']);
  progression.basculerTravaille(id); // décoché : la pièce reste
  assert.equal(progression.recompenserChapitre(id, ids).gagnee, true);
  assert.deepEqual(possedes(progression.lire()), ['harnais', 'bouclier-rapporteur']);
  window.removeEventListener('objet-gagne', ecouter);
});

test('objets : export, ancien code et sauvegarde trafiquée', () => {
  const ancien = btoa(JSON.stringify(ANCIENNE));
  memoire.set(CLE, JSON.stringify({ objets: { 'epee-partage': '2026-12-22', 'casque-aile': '2026-12-22', inconnu: '2026-12-22', constructor: '2026-12-22', 'compas-lance': 'x' } }));
  assert.deepEqual(progression.lire().objets, { 'epee-partage': '2026-12-22' }); // le casque est un objet de niveau : il ne s'enregistre pas
  const code = progression.exporter();
  progression.importer(ancien);
  assert.deepEqual(progression.lire().objets, { 'epee-partage': '2026-12-22' });
  memoire.clear(); progression.importer(code);
  assert.deepEqual(progression.lire().objets, { 'epee-partage': '2026-12-22' });
  assert.deepEqual(nettoyerObjets('x'), {});
});
