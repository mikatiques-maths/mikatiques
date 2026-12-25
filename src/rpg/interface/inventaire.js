// « Mon personnage », sur l'accueil : le héros, ses emplacements et ses objets (page : components/Inventaire.astro ; rangement : rpg/rangement.js ; styles : styles/inventaire.css).
// Chaque objet mis ou enlevé est enregistré tout de suite ; un objet pas encore gagné s'essaie, sans être enregistré.
import { finirEssai, cadreVu, choisirCadre, montrerCadre } from '../../cadres/onglet.js';
import { peindre } from '../dessin/assembler.js';
import { etatNiveau, totalXp } from '../experience.js';
import { cadresGagnes, possedes as objetsPossedes } from '../exploits.js';
import { OBJETS, PLACES_VISAGE, enlever, estPorte, genants, mettre, nettoyerEquipement } from '../objets.js';
import { aspect, charger, perso } from '../personnage.js';
import { NOMS, PLACES, ranger } from '../rangement.js';
import { enregistrerPersonnage, lire } from '../../scripts/progression';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '') + '/', REFUS = "Ton navigateur refuse d'enregistrer. Tu es peut-être en navigation privée, ou sa mémoire est pleine.";
const G = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
const GLYPHES = {
  tete: G('<path d="M4 34q20 9 40 0-3-5-9-6L30 9q-6 4-12 0l-5 19q-6 1-9 6z"/>'),
  marque: G('<path d="M24 5c11 0 16 8 16 18 0 11-7 20-16 20S8 34 8 23C8 13 13 5 24 5zM15 21a3 3 0 1 0 6 0 3 3 0 0 0-6 0zm12 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0zm2 7 1.5 3 3.5.5-2.500 2.500.5 3.500-3-1.500-3 1.500.5-3.500-2.500-2.500 3.500-.5zM15 31q3 3 7 3l-1 2q-5 0-8-3z" fill-rule="evenodd"/>'),
  accessoire: G('<path d="M3 17h18l3 3 3-3h18v5q-2 12-11 12-8 0-9-10h-2q-1 10-9 10Q5 34 3 22zm5 4q1 9 7 9 5 0 5-9zm20 0q0 9 5 9 6 0 7-9z" fill-rule="evenodd"/>'),
  cape: G('<path d="M16 5h16l3 6q-11 5-22 0zM13 14q11 5 22 0 2 16 9 25-6 4-10 1-5 5-10 1-5 4-10-1-4 3-10-1 7-9 9-25z"/>'),
  epaule: G('<path d="M5 31Q6 9 25 7q17 1 18 17-9-7-17-3Q16 24 14 35q-6 1-9-4zM18 36q2-10 10-12 8-2 15 4 0 6-3 10-8-5-13-3-4 1-5 6-4 0-4-5z"/>'),
  baton: G('<path d="M42 5 21 30l-4-4L38 6zM12 25l11 11-3 3-4-4-7 8-4-4 8-7-4-4z"/>'),
  bouclier: G('<path d="M24 4q8 6 17 6 1 24-17 34Q6 34 7 10q9 0 17-6zm0 7v25q11-8 11-21-6-1-11-4z" fill-rule="evenodd"/>'),
  haut: G('<path d="M16 6q8 6 16 0l12 8-5 10-5-2v21H14V22l-5 2-5-10z"/>'),
  ceintures: G('<path d="M3 17h12v14H3zm30 0h12v14H33zM16 13h16v22H16zm5 5v12h6V18z" fill-rule="evenodd"/>'),
  bas: G('<path d="M12 5h24l4 38H28l-4-22-4 22H8z"/>'),
  pieds: G('<path d="M14 5h15v22q11 2 14 9v6H13q-3-8 0-16zM13 38h30v5H13z"/>'),
  cadres: G('<path d="M24 3a21 21 0 1 0 .1 0zm0 8a13 13 0 1 1-.1 0z" fill-rule="evenodd"/><path d="m24 1 4 6-4 5-4-5z"/>'),
};

let place = 'tete', filtre = 'tous';
export function ouvrirInventaire(menu) {
  const zone = (nom) => menu.querySelector(`[data-inv-${nom}]`), scene = menu.querySelector('.scene-hero'), chapitres = JSON.parse(zone('chapitres').textContent);
  charger(lire().personnage);
  const possedes = objetsPossedes(lire()), cadres = cadresGagnes(lire()), niveau = etatNiveau(totalXp(lire().gains)).niveau;
  perso.equipement = nettoyerEquipement(perso.equipement, possedes);
  finirEssai();
  let tour = 0, angle = 0, essais = {}, vu = null, refus = false; // tour : seul le dernier dessin demandé s'affiche ; essais : objets essayés, rangés comme l'équipement ; vu : l'objet de la carte
  const TOUS = Object.fromEntries(PLACES.flat().map((p) => [p, ranger(p, { possedes, niveau, chapitres, cadres }).flatMap(([, l]) => l)])), FICHES = Object.fromEntries(Object.values(TOUS).flat().map((f) => [f.id, f]));
  const montre = () => Object.values(essais).reduce(mettre, perso.equipement); // ce que le personnage a sur lui, essais compris
  const portes = (p) => { if (p !== 'cadres') return Object.values(montre()).filter((id) => OBJETS[id].emplacement === p); const c = cadreVu(); return c ? [`cadre-${c.famille}-${c.palier}`] : []; };
  const porte = (id) => portes(FICHES[id].famille ? 'cadres' : OBJETS[id].emplacement).includes(id);

  const dessinerHero = () => {
    const n = ++tour, cadres = place === 'cadres';
    scene.classList.toggle('portrait', cadres);
    if (cadres) { montrerCadre(zone('perso')).catch(() => {}); return; }
    const toile = document.createElement('canvas');
    toile.setAttribute('role', 'img'); toile.setAttribute('aria-label', 'Ton personnage');
    peindre(toile, aspect(perso, montre()), { angle }).then(() => { if (n === tour) zone('perso').replaceChildren(toile); }, () => {});
  };
  const emplacement = (p) => {
    const l = portes(p), f = FICHES[l.at(-1)];
    return `<button type="button" class="slot${f ? ' occupe' : ''}${f && !f.gagne ? ' essai' : ''}" data-place="${p}" data-r="${f?.r ?? ''}" aria-pressed="${p === place}" aria-label="${NOMS[p]}${f ? ` : ${l.map((id) => FICHES[id].nom).join(', ')}` : ''}">${f ? `<img src="${BASE}${f.image}" alt="">` : GLYPHES[p]}${l.length > 1 ? `<i>${l.length}</i>` : ''}<span aria-hidden="true">${NOMS[p]}</span></button>`;
  };
  const dessinerCarte = () => {
    const f = FICHES[vu ?? portes(place).at(-1)], mis = f && porte(f.id);
    const aide = PLACES_VISAGE.includes(place) ? 'Tu peux en porter plusieurs à la fois. Au même endroit du visage, le nouveau remplace l’ancien.' : possedes.length ? 'Clique sur un objet pour le mettre. Tu peux aussi essayer ceux que tu n’as pas encore.' : 'Ton sac est encore vide. Clique sur un objet pour l’essayer, et réussis des exercices pour le gagner !';
    zone('carte').innerHTML = refus ? `<div class="carte-objet vide"><p class="feedback bad">${REFUS}</p></div>` : f ? `<div class="carte-objet" data-r="${f.r}"><img src="${BASE}${f.image}" alt=""><div><b>${f.nom}</b><span class="rarete">${f.etiquette}</span><small>${f.gagne ? (mis ? 'Tu le portes.' : 'Il est dans ton sac.') : `${mis ? 'Tu l’essaies. ' : ''}Pour le gagner : ${f.comment}.`}</small></div>${mis && f.famille && f.gagne ? '' : `<button type="button" class="btn petit" data-objet="${f.id}">${mis ? 'Enlever' : f.gagne ? 'Mettre' : 'Essayer'}</button>`}</div>` : `<div class="carte-objet vide"><p>${aide}</p></div>`;
  };
  const marquer = () => {
    const ici = document.activeElement?.closest('[data-inv-slots], [data-inv-carte]') && menu.contains(document.activeElement) ? document.activeElement : null, retour = ici && (ici.dataset.place ? `[data-place="${ici.dataset.place}"]` : '[data-inv-carte] button');
    menu.querySelectorAll('[data-inv-slots]').forEach((b) => { b.innerHTML = PLACES[b.dataset.invSlots].map(emplacement).join(''); });
    zone('liste').querySelectorAll('[data-objet]').forEach((b) => b.setAttribute('aria-pressed', String(porte(b.dataset.objet))));
    dessinerCarte();
    if (retour) menu.querySelector(retour)?.focus({ preventScroll: true }); // le bouton vient d'être redessiné
  };
  const lister = () => {
    const eus = TOUS[place].filter((f) => f.gagne).length, total = TOUS[place].length, groupes = ranger(place, { possedes, niveau, chapitres, cadres, filtre });
    zone('titre').innerHTML = `<div class="titre-slot">${GLYPHES[place]}<div><h3>${NOMS[place]}</h3><div class="avance" aria-hidden="true"><i style="width:${100 * eus / total}%"></i></div></div><b>${eus} / ${total}</b></div>`;
    menu.querySelectorAll('[data-filtre]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === filtre)));
    zone('liste').innerHTML = groupes.map(([nom, l]) => `<h4>${nom} <span>${l.length}</span></h4><div class="grille${place === 'cadres' ? ' par5' : ''}">${l.map((f) => `<button type="button" class="jeton${f.gagne ? '' : ' manque'}" data-objet="${f.id}" data-r="${f.r}" title="${f.nom}" aria-label="${f.nom}, ${f.etiquette}${f.gagne ? '' : `, à gagner : ${f.comment}`}"><img src="${BASE}${f.image}" alt="" width="288" height="288" loading="lazy"></button>`).join('')}</div>`).join('') || `<p class="rien">${filtre === 'gagnes' ? 'Tu n’as encore rien pour cet emplacement.' : 'Bravo, tu as tout gagné ici !'}</p>`;
    zone('liste').scrollTop = 0;
    marquer();
  };
  const cliquer = (id) => {
    const f = FICHES[id];
    vu = id;
    if (f.famille) refus = !choisirCadre(f.famille, f.palier);
    else if (!f.gagne) { refus = false; essais = estPorte(essais, id) ? enlever(essais, id) : mettre(essais, id); } else {
      const enTrop = genants(essais, id);
      essais = enTrop.reduce(enlever, essais);
      if (!enTrop.length || !estPorte(perso.equipement, id)) perso.equipement = estPorte(perso.equipement, id) ? enlever(perso.equipement, id) : mettre(perso.equipement, id); // sinon on revient à l'objet gagné, déjà porté
      refus = !enregistrerPersonnage(perso);
    }
    marquer();
    dessinerHero();
  };
  menu.querySelector('.inventaire').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.objet) return cliquer(d.objet);
    if (d.pivoter) { angle = (angle + Number(d.pivoter) + 8) % 8; return dessinerHero(); }
    if (d.filtre) { filtre = d.filtre; return lister(); }
    if (d.place) { const change = (place === 'cadres') !== (d.place === 'cadres'); place = d.place; vu = null; lister(); if (change) dessinerHero(); }
  };
  zone('nombre').textContent = `Mon sac : ${possedes.length} / ${Object.keys(OBJETS).length}`;
  lister();
  dessinerHero();
}
