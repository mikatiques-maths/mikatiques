// Vérifications du personnage et de sa sauvegarde. Lancer : npm test
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { hexVersHsl, hslVersHex, lireHex } from './couleurs.js';
import { ANCIENNES_ESPECES, COULEURS, LISTES, TRAITS_VISAGE, VISAGES, aspect, changerSexe, charger, nettoyer, perso, zones, nomDe } from './personnage.js';
import { CALQUES } from './dessin/calques.js';
import { place, zonesDe } from './dessin/assembler.js';
import { pieces, piecesPose } from './dessin/pieces.js';
import { POSES } from './dessin/poses.js';
import './dessin/calques-marche.js';
import { CADRE, POINTS, placerSurLivre } from './dessin/surLivre.js';
import { ENSEMBLES } from './dessin/tenue.js';
import { modele, traits } from './dessin/visage.js';
import { OBJETS, enlever, exercicesManquants, mettre, nettoyerEquipement, nettoyerObjets, objetDuChapitre, objetsGagnes, prochainObjet } from './objets.js';
import { possedes } from './exploits.js';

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
  const { personnage, gains, aides, objets, aleatoires, coffres, quetes, rattrapages, duels, tour, ...reste } = progression.lire();
  assert.deepEqual(reste, ANCIENNE);
  assert.deepEqual(nettoyer(personnage), copie(perso));
});

test('le personnage survit aux autres gestes : exercice réussi, favori, record', () => {
  progression.enregistrerPersonnage(perso);
  progression.marquerReussi('x'); progression.basculerFavori('y'); progression.enregistrerRecord('z', 5);
  assert.deepEqual(progression.lire().personnage, copie(perso));
});

test('le code de sauvegarde transporte le personnage', () => {
  perso.sexe = 'garcon'; perso.apparence.cheveux = 'crete'; perso.apparence.yeuxTaille = -3; perso.apparence.couleurs.peau = '#186279';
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
  const depart = nettoyer({ version: 2, espece: 'humain', sexe: 'garcon' });
  const p = nettoyer({ version: 2, espece: 'humain', sexe: 'garcon', apparence: { nez: '<img onerror=x>', yeux: 'vifs', cheveux: 'constructor', haut: '__proto__', yeuxTaille: 99, yeuxEcart: '2', boucheTaille: 2, inconnu: 'x', couleurs: { peau: 'red;}</style>', cheveux: '#186279', inconnu: '#000000' } } });
  assert.deepEqual(p, { ...depart, apparence: { ...depart.apparence, yeux: 'vifs', boucheTaille: 2, couleurs: { ...depart.apparence.couleurs, cheveux: '#186279' } } });
  for (const x of ['x', null, 3, { couleurs: 'x' }]) assert.deepEqual(nettoyer({ version: 2, espece: 'humain', sexe: 'garcon', apparence: x }), depart);
  assert.deepEqual(nettoyer(p), p); // relire ne change plus rien
});

test('une ancienne espèce garde son équipement et son titre', () => {
  for (const espece of ANCIENNES_ESPECES) {
    const p = nettoyer({ version: 1, espece, sexe: 'garcon', equipement: { cape: 'cape' }, titre: 'enigmes-1', creatures: { [espece]: { modele: 'x' } }, humain: { garcon: { couleurs: { peau: '#186279' } } } });
    assert.deepEqual([p.version, p.espece, p.sexe, p.equipement, p.titre, 'creatures' in p], [2, 'humain', 'garcon', { cape: 'cape' }, 'enigmes-1', false]);
  }
});

test('un humain d’avant est converti : chaque visage, trait, coiffure et couleur trouve sa place', () => {
  const AVANT = { // tout ce qu'un élève pouvait choisir jusqu'en décembre 2026
    fille: { visage: ['franche', 'farouche', 'baroudeuse', 'lumineuse', 'malicieuse'], coiffure: ['longue', 'carre', 'chignon', 'ebouriffee', 'couettes', 'tresses', 'cote', 'queue', 'puffs', 'macarons', 'ruban', 'nattes'] },
    garcon: { visage: ['reserve', 'determine', 'bonvivant', 'tenebreux'], coiffure: ['rebelle', 'herisse', 'boucle', 'flamme', 'meche', 'rasee', 'crete', 'locks', 'criniere', 'samourai', 'catogan', 'degrade'] },
  };
  const TRAITS_AVANT = { forme: 'douce coeur fine ovale anguleuse carree triangle pleine', yeux: 'franche farouche baroudeuse lumineuse malicieuse reserve determine bonvivant tenebreux tendres rieurs vifs las', sourcils: 'franche farouche baroudeuse lumineuse malicieuse reserve determine bonvivant tenebreux arques inquiets plats',
    nez: 'petit bouton fin retrousse droit large bosse rond', bouche: 'doux coin franc joie dents malice serieux farouche moue surprise langue', marque: 'aucune rousseurs grain cicatrice pansement guerre traits etoile pi', accessoire: 'aucun rondes carrees monocle bandeauOeil' };
  const converti = (sexe, b) => nettoyer({ version: 1, espece: 'humain', sexe, humain: { [sexe]: b } }).apparence;
  for (const [sexe, { visage, coiffure }] of Object.entries(AVANT)) {
    for (const v of visage) { const a = converti(sexe, { visage: v, traits: {}, coiffure: null, couleurs: {} }); assert.deepEqual([a.yeux, a.sourcils, a.coiffe], [v, v, 'aucune']); assert.notEqual(a.couleurs.peau, nettoyer({ version: 2, espece: 'humain', sexe }).apparence.couleurs.peau); }
    for (const c of coiffure) assert.ok(LISTES.cheveux[converti(sexe, { coiffure: c }).cheveux], c);
    for (const [k, liste] of Object.entries(TRAITS_AVANT)) for (const o of liste.split(' ')) assert.equal(converti(sexe, { traits: { [k]: o } })[k], o, `${k} ${o}`);
  }
  assert.equal(converti('garcon', { traits: { yeux: 'joyeux' } }).yeux, 'rieurs');
  assert.equal(converti('garcon', { visage: 'determine', coiffure: 'crete' }).cheveux, 'crete');
  for (const [sexe, avant, nom] of [['garcon', 'degrade', 'Dégradé'], ['garcon', 'locks', 'Locks'], ['garcon', 'criniere', 'Crinière'], ['garcon', 'catogan', 'Catogan'], ['fille', 'macarons', 'Macarons'], ['fille', 'carre', 'Carré']]) assert.equal(nomDe(LISTES.cheveux[converti(sexe, { coiffure: avant }).cheveux], sexe), nom);
  assert.equal(converti('fille', { traits: { accessoire: 'anneau' } }).accessoire, 'aucun'); // n'existe plus
  const c = converti('fille', { couleurs: { peau: '#111111', cheveux: '#222222', yeux: '#333333', haut: '#444444', bas: '#555555', cuir: '#666666', bandeau: '#777777', cape: '#888888', magie: '#999999', motif: '#000000' } }).couleurs;
  assert.deepEqual(c, { peau: '#111111', cheveux: '#222222', iris: '#333333', tissu1: '#444444', bas: '#555555', cuir: '#666666', tissu2: '#777777', cape: '#888888', magie: '#999999' });
  for (const b of [undefined, null, 'x', { visage: '__proto__', coiffure: 'constructor', traits: 'x', couleurs: 3 }]) assert.equal(converti('garcon', b).yeux, 'determine');
});

/** Les noms des pièces d'un aspect, tête comprise. */
const toutes = (e) => [...pieces(e), `tete-${e.forme}-${e.sexe}`, `nez-${e.forme}-${e.nez}-${e.sexe}`, `oreilles-${e.forme}-${e.oreilles}-${e.sexe}`];
const personnages = () => ['fille', 'garcon'].map((sexe) => nettoyer({ version: 2, espece: 'humain', sexe }));

test('chaque calque annoncé existe dans public/perso, et aucun fichier n’est de trop', () => {
  const fichiers = new Set(readdirSync('public/perso'));
  for (const nom of Object.keys(CALQUES)) for (const plan of ['c', 'p']) for (let a = 0; a < 8; a++) if (place(plan, nom, a)) assert.ok(fichiers.delete(`${plan}-${nom}-${a}.webp`), `${plan}-${nom}-${a}`);
  for (const forme of Object.keys(LISTES.forme)) for (const s of ['fille', 'garcon']) for (const a of [0, 1, 5, 6, 7]) assert.ok(fichiers.delete(`carte-${forme}-${s}-${a}.webp`), forme);
  assert.deepEqual([...fichiers], []);
});

test('toutes les options et tous les objets ont leurs calques, pour la fille et le garçon', () => {
  const verifier = (p, equipement, nom) => {
    for (const x of toutes(aspect(p, equipement))) {
      assert.ok(CALQUES[x], `${nom} : ${x}`);
      for (const z of zonesDe(x)) assert.ok(COULEURS[z], `${nom} : couleur ${z}`);
    }
    assert.doesNotMatch(traits(aspect(p, equipement), p.apparence.couleurs).join(''), /undefined|NaN|\[object/, nom);
  };
  for (const p of personnages()) {
    for (const [k, options] of Object.entries(LISTES)) for (const o of Object.keys(options)) {
      const q = structuredClone(p); q.apparence[k] = o;
      verifier(q, {}, `${k} ${o}`);
      if (k === 'forme' || k === 'cheveux') for (const [id, x] of Object.entries(OBJETS)) verifier(q, { [x.emplacement]: id }, `${o} ${id}`);
    }
    for (const id of VISAGES(p.sexe)) { const q = structuredClone(p); Object.assign(q.apparence, modele(id)); verifier(q, {}, id); }
    for (const E of Object.values(ENSEMBLES)) for (const [k, o] of Object.entries(E[p.sexe].pieces)) assert.ok(LISTES[k][o], `${E.nom} : ${o}`); // un ensemble tout prêt ne contient aucun objet à gagner
  }
});

test('chaque objet a son image, et change le dessin quand on le porte', () => {
  for (const [id, o] of Object.entries(OBJETS)) {
    assert.ok(existsSync(`public/objets/${id}.webp`), id);
    for (const p of personnages()) {
      const dessin = (eq) => { const e = aspect(p, eq); return pieces(e).join() + traits(e, e.couleurs).join(''); };
      assert.notEqual(dessin({ [o.emplacement]: id }), dessin({}), id);
    }
  }
  for (let n = 1; n <= 5; n++) assert.ok(existsSync(`public/bustes/${n}.webp`));
});

test('passer de fille à garçon garde ce qui a été réglé, et rien d’autre', () => {
  const [fille, garcon] = personnages();
  assert.deepEqual(changerSexe(fille, 'garcon'), garcon);
  fille.apparence.cheveux = 'crete'; fille.apparence.haut = 'kimono'; fille.equipement = { cape: 'cape' };
  const g = changerSexe(fille, 'garcon');
  assert.deepEqual([g.sexe, g.apparence.cheveux, g.apparence.haut, g.equipement], ['garcon', 'crete', 'kimono', { cape: 'cape' }]);
  for (const k of TRAITS_VISAGE) assert.equal(g.apparence[k], garcon.apparence[k], k);
});

test('couleurs : aller-retour exact et codes acceptés', () => {
  for (let i = 0; i < 4096; i++) {
    const hex = '#' + [i >> 8, (i >> 4) & 15, i & 15].map((x) => x.toString(16).repeat(2)).join('');
    assert.equal(hslVersHex(...hexVersHsl(hex)), hex);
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

test('la cape et la magie ne se colorent que si un objet porté les utilise', () => {
  const ids = (eq) => zones(perso, eq).map((z) => z.id);
  assert.deepEqual(['cape', 'magie'].filter((z) => ids({}).includes(z)), []);
  assert.ok(ids({ cape: 'cape' }).includes('cape') && !ids({ cape: 'plumes' }).includes('cape') && ids({ baton: 'baton' }).includes('magie'));
  for (const z of zones(perso, { ceintures: 'harnais' })) assert.ok(z.nom && z.choix && /^#/.test(z.couleur) && /^#/.test(z.origine), z.id);
});

test('un objet remplace ce qu’il recouvre : lunettes, coiffe, ceinture, cheveux', () => {
  const [p] = personnages();
  Object.assign(p.apparence, { accessoire: 'rondes', coiffe: 'cone', cheveux: 'boucles', ceinture: 'double' });
  const dessin = (eq) => pieces(aspect(p, eq));
  assert.ok(dessin({}).includes('acc-rondes') && dessin({}).includes('coiffe-cone') && dessin({}).includes('sous-boucles'));
  const tout = dessin({ tete: 'm-paille', marque: 'marque-coeur', accessoire: 'acc-noires', ceintures: 'potions' });
  assert.ok(!tout.some((x) => ['acc-rondes', 'coiffe-cone', 'ceinture-double-fille'].includes(x)));
  for (const x of ['port-acc-noires', 'coiffe-m-paille', 'ceinture-potions-fille']) assert.ok(tout.includes(x), x);
  assert.ok(dessin({ accessoire: 'acc-goutte' }).includes('acc-rondes'));
  assert.ok(!dessin({ tete: 'm-guerrier' }).some((x) => /^(cheveux|sous|cache)-/.test(x))); // une perruque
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

test('chaque scène du site a sa pose, avec tous ses calques', () => {
  const scenes = [...readFileSync('src/components/ScenePersonnage.astro', 'utf8').split('---')[1].matchAll(/[?:] '([a-z]+)'/g)].map((m) => m[1]);
  assert.equal(scenes.length, 9);
  for (const s of scenes) assert.ok(POSES[s]?.decor, s);
  for (const p of personnages()) for (const pose of Object.keys(POSES)) {
    const verifier = (x, eq) => { for (const { nom } of piecesPose(aspect(x, eq), pose)) assert.ok(CALQUES[nom], `${pose} : ${nom}`); };
    for (const k of ['haut', 'bas', 'pieds', 'gants', 'ceinture', 'cou', 'cheveux', 'coiffe']) for (const o of Object.keys(LISTES[k])) { const q = structuredClone(p); q.apparence[k] = o; verifier(q, {}); }
    for (const [id, o] of Object.entries(OBJETS)) verifier(p, { [o.emplacement]: id });
  }
});

test('fille et garçon n’ont aucune coupe de cheveux en commun', () => {
  const coupes = personnages().map((p) => Object.keys(LISTES.cheveux).map((cheveux) => pieces({ ...aspect(p, {}), cheveux, coiffe: 'aucune' }).find((x) => x.startsWith('cheveux-'))));
  assert.equal(new Set(coupes.flat()).size, 2 * Object.keys(LISTES.cheveux).length);
});

test('sans arme, le bras pend le long du corps ; avec une arme, il se tend', () => {
  for (const p of personnages()) {
    const sans = pieces(aspect(p, {})), avec = pieces(aspect(p, { baton: 'compas-lance' }));
    assert.ok(sans.includes(`x-repos-peau-${p.sexe}`) && !sans.includes(`peau-${p.sexe}`));
    assert.ok(avec.includes(`peau-${p.sexe}`) && !avec.some((n) => n.startsWith('x-repos-')));
    assert.ok(piecesPose(aspect(p, {}), 'salut').some(({ nom }) => nom === `x-salut2-peau-${p.sexe}`));
    assert.ok(piecesPose(aspect(p, { baton: 'compas-lance' }), 'salut').some(({ nom }) => nom === `x-salut-peau-${p.sexe}`));
  }
});

test('page Niveaux : chaque image du personnage a sa pose et sa place', () => {
  for (const [nom, p] of Object.entries(POINTS)) { assert.ok(POSES[nom] && !POSES[nom].decor, nom); assert.doesNotMatch(placerSurLivre(nom), /undefined|NaN/); assert.ok(p.every((v, i) => v > CADRE[i] && v < CADRE[i] + CADRE[i + 2])); }
  for (const nom of readFileSync('src/scripts/sauteur.ts', 'utf8').matchAll(/'((?:bord|plie|saut)\d?)'/g)) assert.ok(nom[1] in POINTS || (nom[1] + 'D' in POINTS && nom[1] + 'G' in POINTS) || nom[1] === 'bord', nom[1]);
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
  charger({ version: 2, espece: 'humain', equipement: trio });
  const e = aspect(), [visage] = traits(e, e.couleurs);
  assert.deepEqual(e.porte.toSorted(), ['acc-colere', 'acc-nez-rouge', 'acc-virgules']);
  assert.ok(pieces(e).includes('port-acc-colere') && pieces(e).includes('port-acc-nez-rouge') && visage.includes('#e0302a')); // la veine, le nez et les yeux rouges
});

test('un haut, un pantalon ou des chaussures gagnés remplacent l’habit choisi, qui revient quand on les enlève', () => {
  for (const p of personnages()) for (const [place, id] of [['haut', 'h-dix'], ['bas', 'p-golf'], ['pieds', 'c-rollers']]) {
    const e = mettre({}, id);
    assert.equal(aspect(p, e)[place], id);
    assert.equal(aspect(p, enlever(e, id))[place], p.apparence[place]);
    assert.deepEqual(nettoyer({ ...p, equipement: e }).equipement, e);
    assert.equal(nettoyer({ ...p, apparence: { ...p.apparence, [place]: id } }).apparence[place], p.apparence[place]); // un code trafiqué ne donne pas l'objet
  }
});
