// Inventaire de l'accueil : le personnage en entier et son sac. Chaque objet mis ou enlevé est enregistré tout de suite.
import { possedes as objetsPossedes } from '../exploits.js';
import { EMPLACEMENTS, nettoyerEquipement } from '../objets.js';
import { actuel, charger, couleursDe, dessinerPerso, peindre, perso } from '../personnage.js';
import { enregistrerPersonnage, lire } from '../../scripts/progression';
import { afficherSac, basculerObjet, marquerSac } from './sac.js';

let emplacement = '';
export function ouvrirInventaire(menu) {
  const zone = (nom) => menu.querySelector(`[data-inv-${nom}]`), chapitres = JSON.parse(zone('chapitres').textContent);
  charger(lire().personnage);
  const possedes = objetsPossedes(lire());
  perso.equipement = nettoyerEquipement(perso.equipement, possedes);
  const dessiner = () => {
    zone('perso').innerHTML = dessinerPerso(actuel(), 'inv-', { equipement: perso.equipement, portrait: 'corps' }).replace(/viewBox="[^"]*"/, 'viewBox="-90 -80 780 960"');
    marquerSac(zone('sac'));
  };
  const ranger = () => {
    zone('tri').innerHTML = Object.entries({ '': 'Tout', ...EMPLACEMENTS }).map(([k, nom]) => `<button type="button" data-place="${k}" aria-pressed="${k === emplacement}">${nom}</button>`).join('');
    afficherSac(zone('sac'), emplacement, possedes, chapitres);
    zone('sac').scrollTop = 0;
    marquerSac(zone('sac'));
  };
  peindre(zone('corps'), couleursDe());
  zone('message').textContent = possedes.length ? 'Clique sur un objet pour le mettre ou l’enlever.' : 'Ton sac est encore vide. Réussis des exercices pour gagner tes premiers objets !';
  zone('tri').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    emplacement = b.dataset.place;
    ranger();
    zone('tri').querySelector(`[data-place="${emplacement}"]`).focus({ preventScroll: true });
  };
  zone('sac').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    basculerObjet(b.dataset.equiper);
    dessiner();
    if (!enregistrerPersonnage(perso)) zone('message').textContent = "Ton navigateur refuse d'enregistrer. Tu es peut-être en navigation privée, ou sa mémoire est pleine.";
  };
  ranger();
  dessiner();
}
