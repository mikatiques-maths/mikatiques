// Écran « Mon personnage » : affiche les choix, dessine le personnage et l'enregistre.
import { CREATURES, choixDuModele, modeleExact } from '../dessin/creatures.js';
import { VISAGES } from '../dessin/visages.js';
import { TRAITS, traitsDe, traitsDuModele } from '../dessin/traits.js';
import { ANCIENNES_ESPECES, BASE, BASE_HUMAIN, ORDRE_ESPECES, actuel, cadrerObjet, charger, choixDe, coiffureDe, coiffuresDe, couleursDe, couleursDuModele, dessinerObjet, dessinerPerso, nettoyer, nomListe, optionsDe, peindre, perso, rubriquesDe, traitsActuels, visagesDe, zones, zoomDe } from '../personnage.js';
import { auHasard, couleurAuHasard, creerSelecteur } from './selecteur.js';
import { possedes as objetsPossedes, titrePorte } from '../exploits.js';
import { EMPLACEMENTS, OBJETS, nettoyerEquipement } from '../objets.js';
import { enregistrerPersonnage, lire } from '../../scripts/progression';

const $ = (id) => document.getElementById(id);
const adresse = (chemin) => import.meta.env.BASE_URL.replace(/\/$/, '') + chemin;
const ancienneEspece = ANCIENNES_ESPECES.includes(lire().personnage?.espece); // espèce retirée du site : il faut en choisir une autre
let existe = !ancienneEspece && !!nettoyer(lire().personnage); // l'élève a-t-il déjà un personnage ?
let modifie = false;
charger(lire().personnage);
const possedes = objetsPossedes(lire());
const CHAPITRES = JSON.parse($('chapitres').textContent); // titres, pour dire où gagner une pièce
let emplacement = ''; // tri du sac ; vide : tout
perso.equipement = nettoyerEquipement(perso.equipement, possedes);
const ICONES = {"sac": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M8 13C8 8 11 6 16 6s8 2 8 7l2 11c0 2-1 3-3 3H9c-2 0-3-1-3-3ZM12 6c0-4 8-4 8 0M7 17h18M14 15v5h4v-5\"/></svg>", "visage": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"17\" r=\"11\"/><path d=\"M11.5 15v2M20.5 15v2M11.5 21.500q4.5 3.5 9 0\"/></svg>", "cheveux": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M7 26V15C7 8 11 5 16 5S25 8 25 15V26M7 17C13 16 15 12 16 9C17 13 20 16 25 17\"/></svg>", "style": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M16 4l3.6 7.6 8.4 1-6.2 5.7 1.7 8.200L16 22.400l-7.5 4.1 1.7-8.200L4 12.600l8.4-1Z\"/></svg>", "couleurs": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M16 4C9 4 4 9 4 16s5 12 11 12c3 0 3-2 2-4s0-4 3-4h4c3 0 4-2 4-5C28 8.5 22.5 4 16 4Z\"/><circle cx=\"11\" cy=\"12\" r=\"1.8\"/><circle cx=\"17\" cy=\"9.5\" r=\"1.8\"/><circle cx=\"22.5\" cy=\"13\" r=\"1.8\"/><circle cx=\"9.5\" cy=\"18\" r=\"1.8\"/></svg>"};
let rubrique = location.hash === '#sac' ? 'sac' : 'visage', liste = 'visage', zone = 'cheveux', equipement = false, entier = false;
const memoire = {}; // dernière liste ouverte dans chaque rubrique
const sansListe = () => rubrique === 'couleurs' || rubrique === 'sac';
const humain = () => perso.espece === 'humain';

// ---------- Annuler ----------
const passe = [];
let dernier = 0;
/** À appeler AVANT un changement ; les gestes rapprochés (glisser dans le nuancier) comptent pour un seul. */
function retenir(groupe) {
  const t = Date.now();
  if (!groupe || t - dernier > 700) { passe.push(JSON.stringify(perso)); if (passe.length > 40) passe.shift(); }
  dernier = groupe ? t : 0;
  $('annuler').disabled = false;
  aEnregistrer();
}

// ---------- Dessin ----------
$('especes').innerHTML = ORDRE_ESPECES.map((e) => `<button type="button" class="espece" data-espece="${e}" aria-label="${e === 'humain' ? 'Humain' : CREATURES[e].nom}"></button>`).join('');
/** Le portrait d'une espèce garde ses propres couleurs, même quand une autre est choisie. */
function portraitEspece(e) {
  const b = document.querySelector(`[data-espece=${e}]`);
  b.innerHTML = dessinerPerso(actuel(e), `e-${e}-`, { portrait: true }) + `<span>${b.getAttribute('aria-label')}</span>`;
  peindre(b, couleursDe(e));
}
function dessiner() {
  $('grand').innerHTML = dessinerPerso(actuel(), 'grand-', { equipement: equipement || perso.equipement }).replace(/viewBox="[^"]*"/, 'viewBox="0 -90 600 1040"').replace(/<ellipse cx="312"[^>]*>/, '');
  portraitEspece(perso.espece);
}
/** Le personnage tel qu'il serait avec une option de la liste ouverte. */
function essai(id) {
  const a = actuel();
  if (!humain()) return { ...a, choix: liste === 'modele' ? choixDuModele(a.espece, id) : { ...a.choix, [liste]: id } };
  if (TRAITS[liste]) return { ...a, traits: { ...a.traits, [liste]: id } };
  return liste === 'visage' ? { ...a, visage: id, traits: traitsDuModele(id), coiffure: VISAGES[id].coiffure } : { ...a, coiffure: id };
}
const optionActuelle = () => (!humain() ? (liste === 'modele' ? modeleExact(perso.espece, choixDe()) : choixDe()[liste]) : liste === 'coiffure' ? coiffureDe() : liste === 'visage' ? (Object.keys(choixDe().traits).length ? null : choixDe().visage) : traitsActuels()[liste]);
function colorier() {
  const c = couleursDe();
  peindre($('ecran'), c);
  peindre(document.querySelector(`[data-espece=${perso.espece}]`), c);
  // Une vignette de modèle montre les couleurs qu'on obtiendra en la choisissant
  if (humain() && liste === 'visage' && !sansListe()) $('choix').querySelectorAll('button').forEach((b) => peindre(b, { ...BASE, ...BASE_HUMAIN[perso.sexe], ...VISAGES[b.dataset.option].couleurs, ...choixDe().couleurs }));
  if (liste === 'modele' && !sansListe()) $('choix').querySelectorAll('button').forEach((b) => peindre(b, { ...couleursDuModele(perso.espece, b.dataset.option), ...choixDe().couleurs }));
  $('zones').querySelectorAll('.zone').forEach((b) => { b.firstChild.style.background = c[b.dataset.zone]; b.setAttribute('aria-pressed', b.dataset.zone === zone); });
}
/** Affiche la rubrique ouverte : puces, vignettes ou couleurs. */
function feuille() {
  const rubriques = rubriquesDe(perso.espece), r = rubriques.find((x) => x.id === rubrique), couleurs = rubrique === 'couleurs';
  if (!sansListe() && !r.listes.includes(liste)) liste = r.listes.includes(memoire[rubrique]) ? memoire[rubrique] : r.listes[0];
  memoire[rubrique] = liste;
  $('rubriques').innerHTML = rubriques.map((x) => `<button type="button" role="tab" id="t-${x.id}" aria-controls="feuille" aria-selected="${x.id === rubrique}" tabindex="${x.id === rubrique ? 0 : -1}" style="--t:var(--t-${x.id})">${ICONES[x.id]}${x.nom}</button>`).join('');
  $('feuille').setAttribute('aria-labelledby', 't-' + rubrique);
  $('puces').hidden = r.listes.length < 2 && rubrique !== 'sac';
  $('puces').innerHTML = rubrique === 'sac' ? Object.entries({ '': 'Tout', ...EMPLACEMENTS }).map(([k, nom]) => `<button type="button" data-place="${k}" aria-pressed="${k === emplacement}">${nom}</button>`).join('') : r.listes.map((l) => `<button type="button" data-liste="${l}" aria-pressed="${l === liste}">${nomListe(l)}</button>`).join('');
  $('p-couleurs').hidden = !couleurs; $('choix').hidden = couleurs; $('defileur').hidden = sansListe();
  const cadre = liste === 'modele' || CREATURES[perso.espece]?.listes[liste]?.corps ? 'corps' : humain() && TRAITS[liste]?.gros ? 'gros' : true;
  $('choix').innerHTML = couleurs ? '' : rubrique === 'sac' ? sac() : optionsDe(liste).map(([id, nom]) => `<button type="button" class="vignette" data-option="${id}">${dessinerPerso(essai(id), `o-${id}-`, { portrait: cadre })}<span>${nom}</span></button>`).join('');
  if (rubrique === 'sac') $('choix').querySelectorAll('svg').forEach((s) => cadrerObjet(s, s.closest('button').dataset.equiper));
  const zs = zones(equipement);
  if (!zs.some((z) => z.id === zone)) zone = zs[0].id;
  $('zones').innerHTML = couleurs ? zs.map((z) => `<button type="button" class="zone" data-zone="${z.id}"><i></i>${z.nom}</button>`).join('') : '';
  selecteur.ouvrir(zs.find((z) => z.id === zone));
}
/** Le sac : les objets gagnés, qu'on met ou qu'on enlève, et ceux qui restent à gagner. */
function sac() {
  const aGagner = (o) => (o.niveau ? `Niveau ${o.niveau}` : CHAPITRES[o.chapitre] ?? o.exploit); // vide pour les coffres : leur contenu reste une surprise
  const liste = Object.entries(OBJETS).filter(([id, o]) => (!emplacement || o.emplacement === emplacement) && (possedes.includes(id) || aGagner(o)));
  return liste.sort(([a], [b]) => possedes.includes(b) - possedes.includes(a)).map(([id, o]) => {
    const dessin = dessinerObjet(id, `s-${id}-`);
    return `<button type="button" class="vignette objet" data-equiper="${id}"${possedes.includes(id) ? '' : ' disabled'}>${dessin}<span>${o.nom}${possedes.includes(id) ? '' : `<b>${aGagner(o)}</b>`}</span></button>`;
  }).join('');
}
function equiper(id) {
  retenir();
  const place = OBJETS[id].emplacement;
  if (perso.equipement[place] === id) delete perso.equipement[place]; else perso.equipement[place] = id;
  equipement = false; // on quitte l'aperçu « équipement à gagner » pour voir ce qu'on porte vraiment
  dessiner(); colorier(); marquer(); sauter();
}
function devise() {
  if (!humain()) return CREATURES[perso.espece].caractere;
  const v = VISAGES[choixDe().visage];
  return Object.keys(choixDe().traits).length ? 'Un visage rien qu’à toi.' : `${v.nom} : ${v.trait.toLowerCase()}.`;
}
function marquer() {
  const etat = (s, attribut, v) => document.querySelectorAll(s).forEach((b) => b.setAttribute('aria-pressed', b.dataset[attribut] === v));
  const o = optionActuelle();
  etat('[data-espece]', 'espece', perso.espece); etat('[data-sexe]', 'sexe', perso.sexe); etat('[data-option]', 'option', o);
  document.querySelectorAll('[data-equiper]').forEach((b) => b.setAttribute('aria-pressed', perso.equipement[OBJETS[b.dataset.equiper].emplacement] === b.dataset.equiper));
  $('sexes').hidden = !humain();
  $('devise').textContent = devise();
  const titre = titrePorte(lire(), perso);
  $('titre-porte').textContent = titre; $('titre-porte').hidden = !titre;
  if (!sansListe()) { $('d-liste').textContent = nomListe(liste); $('d-option').textContent = optionsDe(liste).find(([k]) => k === o)?.[1] ?? 'Rien qu’à toi'; }
  $('equipement').setAttribute('aria-pressed', equipement); $('loupe').setAttribute('aria-pressed', entier);
  $('scene').dataset.zoom = entier || sansListe() ? 'corps' : zoomDe(liste);
}
const toutAfficher = () => { dessiner(); feuille(); colorier(); marquer(); };
const ouvrir = () => { feuille(); colorier(); marquer(); $('tiroir').scrollTop = 0; };
const selecteur = creerSelecteur($('selecteur'), (c) => { retenir('couleur'); choixDe().couleurs[zone] = c; colorier(); });
function sauter() { const g = $('grand'); g.className = ''; void g.offsetWidth; g.className = 'saut'; }
$('grand').addEventListener('animationend', () => { $('grand').className = 'vivant'; });

function choisir(id) {
  retenir();
  const c = choixDe();
  if (humain() && TRAITS[liste]) c.traits[liste] = id; else c[liste] = id;
  if (liste === 'modele') Object.assign(c, choixDuModele(perso.espece, id));
  if (liste === 'visage') Object.assign(c, { traits: {}, coiffure: null }); // un modèle remplit tout d'un coup
  dessiner(); colorier(); marquer();
}

// ---------- Commandes ----------
$('especes').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.dataset.espece === perso.espece) return; retenir(); perso.espece = b.dataset.espece; rubrique = 'visage'; toutAfficher(); $('tiroir').scrollTop = 0; sauter(); });
$('sexes').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && b.dataset.sexe !== perso.sexe) { retenir(); perso.sexe = b.dataset.sexe; toutAfficher(); sauter(); } });
$('rubriques').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { rubrique = b.id.slice(2); ouvrir(); $('t-' + rubrique).focus({ preventScroll: true }); } });
$('rubriques').addEventListener('keydown', (e) => {
  const pas = { ArrowRight: 1, ArrowLeft: -1 }[e.key], ids = rubriquesDe(perso.espece).map((r) => r.id);
  if (pas) { rubrique = ids[(ids.indexOf(rubrique) + pas + ids.length) % ids.length]; ouvrir(); $('t-' + rubrique).focus({ preventScroll: true }); }
});
$('puces').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (rubrique === 'sac') { emplacement = b.dataset.place; ouvrir(); $('puces').querySelector(`[data-place="${emplacement}"]`).focus({ preventScroll: true }); return; } liste = b.dataset.liste; ouvrir(); const n = $('puces').querySelector(`[data-liste=${liste}]`); n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', inline: 'center' }); });
$('choix').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b?.dataset.equiper) equiper(b.dataset.equiper); else if (b) choisir(b.dataset.option); });
$('defileur').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const ids = optionsDe(liste).map(([k]) => k), i = ids.indexOf(optionActuelle()), pas = Number(b.dataset.pas);
  choisir(ids[i < 0 ? 0 : (i + pas + ids.length) % ids.length]);
  if (!matchMedia('(max-width:860px)').matches) $('choix').querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest' });
});
$('zones').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; zone = b.dataset.zone; selecteur.ouvrir(zones(true).find((z) => z.id === zone)); colorier(); $('selecteur').scrollIntoView({ block: matchMedia('(max-width:860px)').matches ? 'start' : 'nearest' }); });
$('hasard').addEventListener('click', () => {
  retenir();
  const c = choixDe();
  if (humain()) { c.visage = auHasard(visagesDe(perso.sexe)); c.coiffure = auHasard(coiffuresDe(perso.sexe)); c.traits = Object.fromEntries(Object.keys(TRAITS).map((k) => [k, auHasard(traitsDe(k, perso.sexe))])); }
  else Object.entries(CREATURES[perso.espece].listes).forEach(([k, l]) => { c[k] = auHasard(Object.keys(l.options)); });
  c.couleurs = Object.fromEntries(zones(true).map((z) => [z.id, couleurAuHasard(z)]));
  toutAfficher(); sauter();
});
$('annuler').addEventListener('click', () => { Object.assign(perso, JSON.parse(passe.pop())); dernier = 0; $('annuler').disabled = !passe.length; aEnregistrer(); ORDRE_ESPECES.forEach(portraitEspece); toutAfficher(); });
$('equipement').addEventListener('click', () => { equipement = !equipement; toutAfficher(); sauter(); });
$('loupe').addEventListener('click', () => { entier = !entier; marquer(); });

// ---------- Enregistrement ----------
function aEnregistrer() { modifie = true; boutonEnregistrer(); $('message').hidden = true; }
function boutonEnregistrer() {
  $('titre').textContent = existe ? 'Mon personnage' : 'Crée ton personnage';
  $('commencer').textContent = !existe ? "Commencer l'aventure" : modifie ? 'Enregistrer' : 'Enregistré ✓';
  $('commencer').disabled = existe && !modifie;
}
$('commencer').addEventListener('click', () => {
  const nouveau = !existe, m = $('message');
  m.hidden = false;
  if (!enregistrerPersonnage(perso)) {
    m.textContent = "Ton navigateur refuse d'enregistrer. Tu es peut-être en navigation privée, ou sa mémoire est pleine.";
    return;
  }
  existe = true; modifie = false;
  boutonEnregistrer(); sauter();
  m.innerHTML = nouveau ? `Ton personnage est prêt ! <a href="${adresse('/niveaux/')}">Choisir un chapitre</a>` : 'C’est enregistré !';
});
// Quitter la page avec des changements non enregistrés : le navigateur demande confirmation
addEventListener('beforeunload', (e) => { if (existe && modifie) e.preventDefault(); });

// L'écran occupe la hauteur restante sous le menu, qui passe sur deux lignes en lecture facilitée ou sur petit écran
const entete = document.querySelector('.site-head');
new ResizeObserver(() => $('ecran').style.setProperty('--entete', entete.offsetHeight + 'px')).observe(entete);

ORDRE_ESPECES.forEach(portraitEspece);
toutAfficher();
boutonEnregistrer();
if (ancienneEspece) {
  $('message').textContent = 'Les animaux ont quitté le site. Choisis ta nouvelle espèce : ton XP, tes objets et ton titre sont gardés.';
  $('message').hidden = false;
}
