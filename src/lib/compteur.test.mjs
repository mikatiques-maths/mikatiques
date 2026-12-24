import assert from 'node:assert/strict';
import test from 'node:test';
import { adresseCompteur } from './compteur.ts';

const lire = (o) => { const p = new URL(adresseCompteur({ chemin: '/mikatiques/jeux/', base: '/mikatiques', titre: 'Jeux | MikaTiques', site: 'mikatiques-maths.github.io', largeur: 1366, ...o })).searchParams; p.delete('rnd'); return Object.fromEntries(p); };
test('seulement la page, son titre et la taille de l’écran', () => {
  assert.deepEqual(lire({}), { p: '/jeux/', t: 'Jeux', s: '1366' });
  assert.equal(lire({ chemin: '/mikatiques/' }).p, '/');
});
test('de la provenance, on ne garde que le nom du site, jamais l’adresse complète', () => {
  assert.equal(lire({ provenance: 'https://ent.exemple.fr/eleve/123?jeton=secret' }).r, 'ent.exemple.fr');
  assert.equal(lire({ provenance: 'https://mikatiques-maths.github.io/mikatiques/recherche/?q=mot' }).r, undefined);
  for (const provenance of ['', 'nimporte quoi', 'file:///C:/moi.html']) assert.equal(lire({ provenance }).r, undefined);
});
