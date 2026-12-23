// Inventaire de l'accueil : le personnage en entier et son sac. Chaque objet mis ou enlevé est enregistré tout de suite ; un objet pas encore gagné s'essaie, sans être enregistré.
import { possedes as objetsPossedes } from '../exploits.js';
import { EMPLACEMENTS, OBJETS, nettoyerEquipement } from '../objets.js';
import { actuel, charger, couleursDe, dessinerPerso, peindre, perso } from '../personnage.js';
import { enregistrerPersonnage, lire } from '../../scripts/progression';
import { afficherSac, basculerObjet, marquerSac } from './sac.js';

let emplacement = '';
export function ouvrirInventaire(menu) {
  const zone = (nom) => menu.querySelector(`[data-inv-${nom}]`), chapitres = JSON.parse(zone('chapitres').textContent);
  charger(lire().personnage);
  const possedes = objetsPossedes(lire());
  perso.equipement = nettoyerEquipement(perso.equipement, possedes);
  let essais = {}; // objets essayés : { emplacement: objet }
  const dessiner = () => {
    zone('perso').innerHTML = dessinerPerso(actuel(), 'inv-', { equipement: { ...perso.equipement, ...essais }, portrait: 'corps' }).replace(/viewBox="[^"]*"/, 'viewBox="-90 -80 780 960"');
    marquer();
  };
  const marquer = () => {
    marquerSac(zone('sac'));
    zone('sac').querySelectorAll('.a-gagner').forEach((b) => b.setAttribute('aria-pressed', Object.values(essais).includes(b.dataset.equiper)));
    zone('apercu').hidden = !Object.keys(essais).length;
  };
  const ranger = () => {
    zone('tri').innerHTML = Object.entries({ '': 'Tout', ...EMPLACEMENTS }).map(([k, nom]) => `<button type="button" data-place="${k}" aria-pressed="${k === emplacement}">${nom}</button>`).join('');
    afficherSac(zone('sac'), emplacement, possedes, chapitres, true);
    zone('sac').scrollTop = 0;
    marquer();
  };
  peindre(zone('corps'), couleursDe());
  const consigne = possedes.length ? 'Clique sur un objet pour le mettre ou l’enlever. Tu peux aussi essayer ceux que tu n’as pas encore.' : 'Ton sac est encore vide. Clique sur un objet pour l’essayer, et réussis des exercices pour le gagner !';
  zone('message').textContent = consigne;
  zone('nombre').textContent = `${possedes.length} / ${Object.keys(OBJETS).length}`;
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
    const id = b.dataset.equiper, place = OBJETS[id].emplacement;
    if (b.classList.contains('a-gagner')) {
      if (essais[place] === id) delete essais[place]; else essais[place] = id;
      zone('message').textContent = essais[place] ? `Aperçu : ${OBJETS[id].nom}. Pour le gagner : ${b.querySelector('b').textContent}.` : consigne;
      dessiner();
      return;
    }
    if (essais[place]) { delete essais[place]; if (perso.equipement[place] !== id) basculerObjet(id); } // on revient à l'objet gagné, même s'il était déjà porté
    else basculerObjet(id);
    zone('message').textContent = consigne;
    dessiner();
    if (!enregistrerPersonnage(perso)) zone('message').textContent = "Ton navigateur refuse d'enregistrer. Tu es peut-être en navigation privée, ou sa mémoire est pleine.";
  };
  zone('fin').onclick = () => { essais = {}; zone('message').textContent = consigne; dessiner(); zone('sac').querySelector('button')?.focus({ preventScroll: true }); };
  ranger();
  dessiner();
}
