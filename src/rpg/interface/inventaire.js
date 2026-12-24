// Inventaire de l'accueil : le personnage en entier et son sac. Chaque objet mis ou enlevé est enregistré tout de suite ; un objet pas encore gagné s'essaie, sans être enregistré.
import { afficherCadres, choisirCadre, consigneCadres, enEssai, finirEssai, marquerCadres, montrerCadre } from '../../cadres/onglet.js';
import { possedes as objetsPossedes } from '../exploits.js';
import { EMPLACEMENTS, OBJETS, enlever, estPorte, genants, mettre, nettoyerEquipement } from '../objets.js';
import { peindre } from '../dessin/assembler.js';
import { aspect, charger, perso } from '../personnage.js';
import { enregistrerPersonnage, lire } from '../../scripts/progression';
import { afficherSac, aideDuTri, basculerObjet, marquerSac } from './sac.js';

let emplacement = '';
const cadres = () => emplacement === 'cadres', REFUS = "Ton navigateur refuse d'enregistrer. Tu es peut-être en navigation privée, ou sa mémoire est pleine.";
export function ouvrirInventaire(menu) {
  const zone = (nom) => menu.querySelector(`[data-inv-${nom}]`), chapitres = JSON.parse(zone('chapitres').textContent);
  charger(lire().personnage);
  const possedes = objetsPossedes(lire());
  perso.equipement = nettoyerEquipement(perso.equipement, possedes);
  let tour = 0, essais = {}; // tour : seul le dernier dessin demandé s'affiche ; essais : objets essayés, rangés comme l'équipement
  const dessiner = () => {
    if (cadres()) { tour++; montrerCadre(zone('perso')).catch(() => {}); return marquer(); }
    const n = ++tour, toile = document.createElement('canvas');
    toile.setAttribute('role', 'img'); toile.setAttribute('aria-label', 'Ton personnage');
    peindre(toile, aspect(perso, Object.values(essais).reduce(mettre, perso.equipement))).then(() => { if (n === tour) zone('perso').replaceChildren(toile); }, () => {});
    marquer();
  };
  const marquer = () => {
    if (cadres()) { marquerCadres(zone('sac')); zone('apercu').hidden = !enEssai(); return; }
    marquerSac(zone('sac'));
    zone('sac').querySelectorAll('.a-gagner').forEach((b) => b.setAttribute('aria-pressed', Object.values(essais).includes(b.dataset.equiper)));
    zone('apercu').hidden = !Object.keys(essais).length;
  };
  const ranger = () => {
    zone('tri').innerHTML = Object.entries({ '': 'Tout', cadres: 'Cadres', ...EMPLACEMENTS }).map(([k, nom]) => `<button type="button" data-place="${k}" aria-pressed="${k === emplacement}">${nom}</button>`).join('');
    if (cadres()) afficherCadres(zone('sac')); else afficherSac(zone('sac'), emplacement, possedes, chapitres, true);
    zone('sac').scrollTop = 0;
    marquer();
  };
  const consigne = possedes.length ? 'Clique sur un objet pour le mettre ou l’enlever. Tu peux aussi essayer ceux que tu n’as pas encore.' : 'Ton sac est encore vide. Clique sur un objet pour l’essayer, et réussis des exercices pour le gagner !';
  const conseiller = () => { zone('message').textContent = cadres() ? consigneCadres() : aideDuTri(emplacement) || consigne; };
  conseiller();
  zone('nombre').textContent = `${possedes.length} / ${Object.keys(OBJETS).length}`;
  zone('tri').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const change = cadres() !== (b.dataset.place === 'cadres'); // le portrait encadré remplace le personnage, ou l'inverse
    emplacement = b.dataset.place;
    finirEssai();
    ranger();
    if (change) dessiner();
    conseiller();
    zone('tri').querySelector(`[data-place="${emplacement}"]`).focus({ preventScroll: true });
  };
  zone('sac').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (cadres()) {
      const enregistre = choisirCadre(b);
      conseiller();
      dessiner();
      if (!enregistre) zone('message').textContent = REFUS;
      return;
    }
    const id = b.dataset.equiper;
    if (b.classList.contains('a-gagner')) {
      essais = estPorte(essais, id) ? enlever(essais, id) : mettre(essais, id);
      if (estPorte(essais, id)) zone('message').textContent = `Aperçu : ${OBJETS[id].nom}. Pour le gagner : ${b.querySelector('b').textContent}.`; else conseiller();
      dessiner();
      return;
    }
    const enTrop = genants(essais, id);
    if (enTrop.length) { essais = enTrop.reduce(enlever, essais); if (!estPorte(perso.equipement, id)) basculerObjet(id); } // on revient à l'objet gagné, même s'il était déjà porté
    else basculerObjet(id);
    conseiller();
    dessiner();
    if (!enregistrerPersonnage(perso)) zone('message').textContent = REFUS;
  };
  zone('fin').onclick = () => { essais = {}; finirEssai(); conseiller(); dessiner(); zone('sac').querySelector('button')?.focus({ preventScroll: true }); };
  ranger();
  dessiner();
}
