// Vérifications du personnage et de sa sauvegarde. Lancer : npm test
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { hexVersHsl, hslVersHex, lireHex, nuances } from './couleurs.js';
import { ANCIENNES_ESPECES, ORDRE_ESPECES, actuel, charger, coiffuresDe, couleursDe, dessinerObjet, dessinerPerso, nettoyer, perso, styleDe, visagesDe, zones } from './personnage.js';
import { CREATURES, choixDuModele, modeleExact } from './dessin/creatures.js';
import { TRAITS, traitsDe } from './dessin/traits.js';
import { SCENES } from './dessin/scenes.js';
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
  const { personnage, gains, aides, objets, aleatoires, coffres, quetes, rattrapages, ...reste } = progression.lire();
  assert.deepEqual(reste, ANCIENNE);
  assert.deepEqual(nettoyer(personnage), copie(perso));
});

test('le personnage survit aux autres gestes : exercice réussi, favori, record', () => {
  progression.enregistrerPersonnage(perso);
  progression.marquerReussi('x'); progression.basculerFavori('y'); progression.enregistrerRecord('z', 5);
  assert.deepEqual(progression.lire().personnage, copie(perso));
});

test('le code de sauvegarde transporte le personnage', () => {
  perso.espece = 'golem'; perso.creatures.golem.sommet = 'flammes'; perso.creatures.golem.couleurs.peau = '#186279';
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
  const p = nettoyer({ espece: 'humain', sexe: 'garcon', humain: { garcon: { visage: 'franche', coiffure: 'couettes', traits: { nez: '<img onerror=x>', yeux: 'vifs', __proto__: 'x' }, couleurs: { peau: 'red;}</style>', cheveux: '#186279', inconnu: '#000000' } } }, creatures: { nain: { barbe: 'constructor', modele: '__proto__', couleurs: 'x' }, robot: { modele: 'vapeur', tete: 'ecran' } } });
  assert.equal(p.humain.garcon.visage, 'determine'); // visage de fille refusé pour un garçon
  assert.equal(p.humain.garcon.coiffure, null);
  assert.deepEqual(p.humain.garcon.traits, { yeux: 'vifs' });
  assert.deepEqual(p.humain.garcon.couleurs, { cheveux: '#186279' });
  assert.deepEqual(p.creatures.nain, { ...choixDuModele('nain'), couleurs: {} });
  assert.deepEqual(p.creatures.robot, { ...choixDuModele('robot', 'vapeur'), tete: 'ecran', couleurs: {} });
  assert.equal(modeleExact('robot', p.creatures.robot), null);
  assert.equal(modeleExact('nain', p.creatures.nain), 'forgeron');
});

test('un ancien lapin, chat, renard ou dragon garde son équipement et son titre', () => {
  for (const espece of ANCIENNES_ESPECES) {
    const p = nettoyer({ espece, sexe: 'garcon', equipement: { cape: 'cape' }, titre: 'enigmes-1', animaux: { [espece]: { queue: 'longue' } } });
    assert.deepEqual([p.espece, p.sexe, p.equipement, p.titre, 'animaux' in p], ['humain', 'garcon', { cape: 'cape' }, 'enigmes-1', false]);
  }
});

test('toutes les options se dessinent, pour toutes les espèces', () => {
  const verifier = (nom) => { const h = dessinerPerso(actuel(), 't-', { equipement: true }) + styleDe(couleursDe()); assert.doesNotMatch(h, /undefined|NaN|\[object/, nom); };
  for (const e of ORDRE_ESPECES.slice(1)) {
    charger({ espece: e });
    for (const m of Object.keys(CREATURES[e].modeles)) {
      Object.assign(perso.creatures[e], choixDuModele(e, m));
      for (const [k, l] of Object.entries(CREATURES[e].listes)) for (const o of Object.keys(l.options)) {
        perso.creatures[e][k] = o; verifier(`${e} ${m} ${k} ${o}`);
        for (const z of zones(true)) assert.ok(z.nom && z.choix && /^#/.test(z.couleur), `${e} ${z.id}`);
        const variables = styleDe(couleursDe()), dessin = dessinerPerso(actuel(), 't-', { equipement: true });
        for (const [, v] of dessin.matchAll(/var\(--(\w+)\)/g)) assert.ok(variables.includes(`--${v}:`), `${e} : couleur --${v} absente`);
      }
      const { modele, ...listes } = choixDuModele(e, m);
      assert.deepEqual(Object.keys(listes).sort(), Object.keys(CREATURES[e].listes).sort());
      for (const [k, v] of Object.entries(listes)) assert.ok(CREATURES[e].listes[k].options[v], `${e} ${m} ${k}`);
    }
    const { visage, cheveux, style } = CREATURES[e].rubriques;
    assert.deepEqual([...visage.slice(1), ...cheveux.slice(1), ...style].sort(), Object.keys(CREATURES[e].listes).sort()); // aucune liste oubliée à l'écran
  }
  for (const s of ['fille', 'garcon']) {
    charger({ espece: 'humain', sexe: s });
    for (const v of visagesDe(s)) { perso.humain[s].visage = v; verifier(v); }
    for (const c of coiffuresDe(s)) { perso.humain[s].coiffure = c; verifier(c); }
    for (const k of Object.keys(TRAITS)) for (const o of traitsDe(k, s)) { perso.humain[s].traits[k] = o; verifier(`${s} ${k} ${o}`); }
  }
});

test('aucune coiffure commune aux filles et aux garçons', () => {
  assert.deepEqual([coiffuresDe('fille').length, coiffuresDe('garcon').length], [12, 12]); // toutes branchées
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
  assert.deepEqual(nettoyer({ espece: 'nain' }).equipement, {}); // personnage créé avant le sac
  for (const faux of [null, 'x', [], { cape: 'baton' }, { cape: 'constructor' }, { autre: 'cape' }, { cape: {} }]) assert.deepEqual(nettoyerEquipement(faux), {});
  assert.deepEqual(nettoyerEquipement({ cape: 'cape', ceintures: 'harnais' }, ['harnais']), { ceintures: 'harnais' }); // cape pas encore gagnée
});

test('seuls les objets portés sont dessinés ; une épaulière remplace la mousse du golem', () => {
  const couches = (options) => [...dessinerPerso(actuel(), 't-', options).matchAll(/data-couche="(\w+)"/g)].map((m) => m[1]);
  for (const e of ORDRE_ESPECES) {
    charger({ espece: e });
    assert.ok(!couches().some((c) => ['capeDos', 'echarpe', 'baton', 'ceintures', ...(e === 'golem' ? [] : ['epaule'])].includes(c)), e);
    assert.ok(couches({ equipement: { cape: 'cape' } }).includes('capeDos'));
  }
  charger({ espece: 'golem' });
  const nu = dessinerPerso(actuel(), 't-'), epaule = (svg) => svg.split('data-couche="epaule"')[1].split('data-couche=')[0].replace(/a\d+/g, '');
  assert.notEqual(epaule(nu), epaule(dessinerPerso(actuel(), 't-', { equipement: { epaule: 'epaule-cuir' } })));
  for (const p of [{ espece: 'humain', sexe: 'fille' }, { espece: 'humain', sexe: 'garcon' }, { espece: 'zombie' }]) { // main ouverte, sauf si elle tient un objet
    charger(p);
    const main = (equipement) => dessinerPerso(actuel(), 't-', { equipement }).split('data-couche="mainG"')[1].replace(/a\d+/g, '');
    assert.notEqual(main({}), main({ baton: 'baton' }), p.espece);
  }
});

test('marque et accessoire se portent avec un chapeau ; des lunettes gagnées remplacent celles de la création', () => {
  charger({ espece: 'humain', sexe: 'fille', humain: { fille: { visage: 'franche', traits: { accessoire: 'rondes' } } } });
  const dessin = (equipement) => dessinerPerso(actuel(), 't-', { equipement }), rondes = 'M291 231A29 29';
  const tout = dessin({ tete: 'm-paille', marque: 'marque-coeur', accessoire: 'acc-noires' });
  assert.ok(tout.includes('data-couche="marque"') && tout.includes('data-couche="accessoire"'));
  assert.ok(!dessin({}).includes('data-couche="marque"') && dessin({}).includes(rondes) && !tout.includes(rondes));
  assert.ok(dessin({ accessoire: 'acc-goutte' }).includes(rondes));
});

test('tous les objets se dessinent, portés et seuls, dans toutes les coupes', () => {
  for (const [espece, sexe] of [['humain', 'fille'], ['humain', 'garcon'], ['robot'], ['nain'], ['golem'], ['zombie']]) {
    charger({ espece, sexe });
    for (const [id, o] of Object.entries(OBJETS)) {
      const porte = dessinerPerso(actuel(), 't-', { equipement: { [o.emplacement]: id } }), seul = dessinerObjet(id, 't-');
      assert.doesNotMatch(porte + seul, /undefined|NaN|\[object/, `${espece} ${id}`);
      assert.ok(/<(path|circle)/.test(seul) && porte !== dessinerPerso(actuel(), 't-'), `${espece} ${id}`);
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

test('chaque scène se dessine pour toutes les espèces, avec les couches et les objets portés', () => {
  const equipement = Object.fromEntries(Object.entries(OBJETS).map(([id, o]) => [o.emplacement, id]));
  for (const scene of Object.keys(SCENES)) for (const espece of ORDRE_ESPECES) for (const sexe of ['fille', 'garcon']) {
    charger({ espece, sexe, equipement });
    const nu = dessinerPerso(actuel(), 'x-', { scene }), habille = dessinerPerso(actuel(), 'x-', { scene, equipement });
    for (const svg of [nu, habille]) {
      assert.doesNotMatch(svg, /undefined|NaN|\[object/);
      const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
      for (const [, id] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(id), `${id} manque : ${scene}`);
    }
    assert.doesNotMatch(nu, /data-pose/);
    assert.equal(habille.match(/data-pose/g)?.length ?? 0, SCENES[scene].surLivre ? 0 : 2); // sur un livre, ni arme ni bouclier
  }
});

test('chaque pose sur un livre a son dessin', async () => {
  const { POSES, placerSurLivre } = await import('./dessin/surLivre.js');
  assert.deepEqual(Object.keys(POSES).map((p) => 'livre-' + p).sort(), Object.keys(SCENES).filter((s) => SCENES[s].surLivre).sort());
  for (const p of Object.values(POSES)) assert.doesNotMatch(placerSurLivre(p), /undefined|NaN/);
  assert.ok(Object.values(POSES).filter((p) => !p.grand).length >= 2); // sur téléphone aussi, la pose change
});

test('marques et accessoires : posés d’après le vrai visage, sur toutes les têtes', async () => {
  const { demiLargeur, sousLeVisage, reperesHumain } = await import('./dessin/reperes.js'), { FORMES } = await import('./dessin/visages.js'), { TRAITS } = await import('./dessin/traits.js'), { CREATURES } = await import('./dessin/creatures.js');
  assert.deepEqual(Object.keys(FORMES).sort(), Object.keys(TRAITS.forme.options).sort());
  const tetes = Object.keys(FORMES).map((forme) => ({ espece: 'humain', sexe: TRAITS.forme.options[forme].pour ?? 'fille', forme }));
  for (const espece of Object.keys(CREATURES)) for (const cle of ['tete', 'forme']) for (const v of Object.keys(CREATURES[espece].listes[cle]?.options ?? {})) tetes.push({ espece, [cle]: v });
  tetes.push({ espece: 'nain' }, { espece: 'golem' });
  const objets = Object.keys(OBJETS).filter((id) => ['marque', 'accessoire', 'tete'].includes(OBJETS[id].emplacement));
  for (const t of tetes) for (const id of objets) {
    const { espece, sexe = 'fille', ...plus } = t, equipement = { [OBJETS[id].emplacement]: id };
    charger(espece === 'humain' ? { espece, sexe, humain: { [sexe]: { traits: plus } } } : { espece, creatures: { [espece]: plus } });
    const svg = dessinerPerso(actuel(), 'x-', { portrait: 'gros', equipement });
    assert.doesNotMatch(svg, /undefined|NaN|Infinity/, `${id} sur ${JSON.stringify(t)}`);
    if (t.tete === 'ecran') assert.ok(Number(svg.match(/id="x-coupe3"><rect y="(\d+)"/)?.[1] ?? 0) <= 150, id); // un chapeau n'efface jamais l'écran
    if (id.startsWith('marque-')) assert.match(svg.split('data-couche="marque"')[1], /^[^>]*><clipPath/, id); // rien ne peut sortir du visage
  }
  for (const forme of Object.keys(FORMES)) {
    const v = reperesHumain({ forme }), joues = demiLargeur(v.contour, 270);
    assert.ok(joues > 45 && joues < 90, forme); assert.equal(demiLargeur(v.contour, 400), 0);
    const { large } = sousLeVisage(v, 250, 4);
    assert.ok(large > demiLargeur(v.contour, 250) && large < demiLargeur(v.contour, 250) + 6, forme); // un masque suit la mâchoire
  }
});

test('plusieurs objets du visage à la fois : un par endroit, le nouveau remplace l’ancien', async () => {
  const { ENDROITS, endroitsDe, enlever, estPorte, mettre, nettoyerEquipement } = await import('./objets.js');
  const porter = (...ids) => ids.reduce((e, id) => mettre(e, id), {}), noms = (e) => Object.values(e).sort();
  const trio = porter('acc-colere', 'acc-nez-rouge', 'acc-virgules');
  assert.deepEqual(noms(trio), ['acc-colere', 'acc-nez-rouge', 'acc-virgules']);
  assert.deepEqual(noms(mettre(trio, 'acc-lunettes')), ['acc-colere', 'acc-lunettes', 'acc-nez-rouge']); // mêmes yeux
  assert.deepEqual(noms(enlever(trio, 'acc-colere')), ['acc-nez-rouge', 'acc-virgules']);
  assert.deepEqual(noms(porter('marque-flamme', 'marque-coeur')), ['marque-coeur', 'marque-flamme']); // une joue chacune
  assert.deepEqual(noms(porter('marque-flamme', 'marque-coeur', 'marque-crocs')), ['marque-crocs']);
  assert.deepEqual(noms(porter('marque-coeur', 'acc-nez-rouge', 'acc-perles', 'acc-masque-ninja')), ['acc-masque-ninja', 'acc-perles']);
  assert.deepEqual(noms(porter('m-paille', 'bonnet', 'acc-goutte')), ['acc-goutte', 'bonnet']); // un seul chapeau
  // Sauvegardes : l'ancienne forme est reprise, la nouvelle relue à l'identique, le reste écarté
  assert.deepEqual(nettoyerEquipement({ tete: 'bonnet', marque: 'marque-coeur', accessoire: 'acc-noires' }), { tete: 'bonnet', 'marque-coeur': 'marque-coeur', 'acc-noires': 'acc-noires' });
  assert.deepEqual(nettoyerEquipement(trio), trio);
  assert.deepEqual(nettoyerEquipement({ ...trio, bonnet: 'bonnet', 'acc-perles': 'acc-cartes', x: 'y', tete: 'acc-goutte' }), trio);
  assert.deepEqual(noms(nettoyerEquipement({ ...trio, 'acc-noires': 'acc-noires' })), ['acc-colere', 'acc-nez-rouge', 'acc-noires']);
  assert.deepEqual(noms(nettoyerEquipement(trio, ['acc-colere'])), ['acc-colere']);
  for (const [id, o] of Object.entries(OBJETS)) if (['marque', 'accessoire'].includes(o.emplacement)) assert.ok(endroitsDe(id).every((e) => ENDROITS.includes(e)) && estPorte(mettre({}, id), id), id);
  charger({ espece: 'golem', equipement: trio });
  const svg = dessinerPerso(actuel(), 'x-', { equipement: perso.equipement });
  assert.equal(svg.match(/data-couche="accessoire"/g).length, 1);
  assert.ok(svg.includes('#d9202a') && svg.includes('fill="#e2302f"') && svg.includes('stroke="#e2302f"')); // les yeux, le nez et la veine
});
