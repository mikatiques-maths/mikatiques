// Écran « Mon personnage » : affiche les choix, dessine le personnage et l'enregistre.
import { VUES, peindre, precharger } from '../dessin/assembler.js';
import { ENSEMBLES, RUBRIQUES_TENUE, TENUE } from '../dessin/tenue.js';
import { MODELES, REGLAGES, TRAITS, modele } from '../dessin/visage.js';
import { possedes as objetsPossedes, titrePorte } from '../exploits.js';
import { EMPLACEMENTS, PLACES_VISAGE, endroitsDe, enlever, nettoyerEquipement } from '../objets.js';
import { ANCIENNES_ESPECES, COULEURS, LISTES, VISAGES, aspect, changerSexe, charger, nettoyer, nomDe, perso, zones } from '../personnage.js';
import { enregistrerPersonnage, lire } from '../../scripts/progression';
import { afficherSac, aideDuTri, basculerObjet, marquerSac } from './sac.js';
import { auHasard, creerSelecteur } from './selecteur.js';
import { CADRES, fileDeVignettes, vignette } from './vignettes.js';

const $ = (id) => document.getElementById(id), el = (balise, p = {}) => Object.assign(document.createElement(balise), p);
const adresse = (chemin) => import.meta.env.BASE_URL.replace(/\/$/, '') + chemin;
const avant = lire().personnage, ancienneEspece = ANCIENNES_ESPECES.includes(avant?.espece); // espèce retirée du site : il faut créer un nouveau personnage
let existe = !ancienneEspece && !!nettoyer(avant); // l'élève a-t-il déjà un personnage ?
let modifie = false;
charger(avant);
const possedes = objetsPossedes(lire());
perso.equipement = nettoyerEquipement(perso.equipement, possedes);
const CHAPITRES = JSON.parse($('chapitres').textContent); // titres, pour dire où gagner une pièce

// ---------- Rubriques ----------
const SVG = (d) => `<svg viewBox="0 0 32 32" aria-hidden="true">${d}</svg>`;
/** Chaque rubrique a des parties : { clé: [nom, listes, couleurs] }. */
const RUBRIQUES = {
  visage: { nom: 'Visage', icone: SVG('<circle cx="16" cy="17" r="11"/><path d="M11.5 15v2M20.5 15v2M11.5 21.5q4.5 3.5 9 0"/>'), pres: true, parties: {
    modele: ['Tout prêts', [], []], forme: ['Forme', ['forme'], ['peau']], yeux: ['Yeux', ['yeux', 'cils', 'pupille'], ['iris']], sourcils: ['Sourcils', ['sourcils'], ['sourcils']], nez: ['Nez', ['nez'], []],
    bouche: ['Bouche', ['bouche'], []], oreilles: ['Oreilles', ['oreilles'], []], marque: ['Marques', ['marque'], []], accessoire: ['Lunettes', ['accessoire'], []] } },
  cheveux: { nom: 'Coiffure', icone: SVG('<path d="M7 26V15C7 8 11 5 16 5S25 8 25 15V26M7 17C13 16 15 12 16 9C17 13 20 16 25 17"/>'), pres: true, parties: { cheveux: ['Coiffure', ['cheveux'], ['cheveux']] } },
  coiffe: { nom: 'Coiffe', icone: SVG('<path d="M4 23C9 26 23 26 28 23M8 23.5C8 13 10 8 16 8S24 13 24 23.5M8.5 18.5C13 20.5 19 20.5 23.5 18.5"/>'), parties: { coiffe: ['Coiffe', ['coiffe'], []] } },
  tenue: { nom: 'Tenue', icone: SVG('<path d="M12 6L5 10L8 16L10.5 14.5V26H21.5V14.5L24 16L27 10L20 6C19 9 13 9 12 6Z"/>'), parties: RUBRIQUES_TENUE },
  couleurs: { nom: 'Couleurs', icone: SVG('<path d="M16 4C9 4 4 9 4 16s5 12 11 12c3 0 3-2 2-4s0-4 3-4h4c3 0 4-2 4-5C28 8.5 22.5 4 16 4Z"/><circle cx="11" cy="12" r="1.8"/><circle cx="17" cy="9.5" r="1.8"/><circle cx="22.5" cy="13" r="1.8"/><circle cx="9.5" cy="18" r="1.8"/>') },
  sac: { nom: 'Sac', icone: SVG('<path d="M8 13C8 8 11 6 16 6s8 2 8 7l2 11c0 2-1 3-3 3H9c-2 0-3-1-3-3ZM12 6c0-4 8-4 8 0M7 17h18M14 15v5h4v-5"/>') },
};
const NOMS = { ...Object.fromEntries(Object.entries(TRAITS).map(([k, [nom]]) => [k, nom])), ...Object.fromEntries(Object.keys(TENUE).map((k) => [k, RUBRIQUES_TENUE[k][0]])), cheveux: 'Coiffure', coiffe: 'Coiffe' };
let rubrique = location.hash === '#sac' ? 'sac' : 'visage', emplacement = ''; // tri du sac ; vide : tout
const partie = { visage: 'modele', cheveux: 'cheveux', coiffe: 'coiffe', tenue: 'ensemble' }; // dernière partie ouverte dans chaque rubrique
let zone = 'cheveux', angle = 0, pres = rubrique === 'visage', apercu = false;
/** Tenue d'exemple, pour donner envie : les quatre premiers objets de niveau. */
const EXEMPLE = { ceintures: 'harnais', cape: 'cape', epaule: 'epauliere', baton: 'baton' };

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
/** Où un objet du sac cache ce qu'on choisit ici. */
const RECOUVRE = { coiffe: 'tete', ceinture: 'ceintures', haut: 'haut', bas: 'bas', pieds: 'pieds' };
/** Change l'apparence. Une coiffe, un habit, une ceinture ou des lunettes choisis ici remplacent l'objet du sac qui les cacherait. */
function changer(x) {
  retenir();
  Object.assign(perso.apparence, x);
  const caches = Object.entries(perso.equipement).filter(([cle, id]) => Object.entries(RECOUVRE).some(([k, place]) => k in x && cle === place) || ('accessoire' in x && x.accessoire !== 'aucun' && endroitsDe(id).includes('yeux')));
  for (const [, id] of caches) perso.equipement = enlever(perso.equipement, id);
  apercu = false;
  rafraichir();
}
const colorer = (z, couleur, groupe) => { retenir(groupe); if (couleur) perso.apparence.couleurs[z] = couleur; else delete perso.apparence.couleurs[z]; rafraichir(); };

// ---------- Dessin ----------
let enCours = false, encore = false;
/** Dessine le personnage. Si on règle plus vite qu'il ne se dessine, seules les dernières valeurs comptent. */
async function dessiner() {
  if (enCours) { encore = true; return; }
  enCours = true;
  do {
    encore = false;
    try {
      await peindre($('perso'), aspect(perso, apercu ? EXEMPLE : undefined), { angle, plan: pres ? 'p' : 'c' });
      $('perso').classList.toggle('pres', pres);
    } catch { dire('Les images du personnage n’arrivent pas. Vérifie ta connexion, puis recharge la page.'); }
  } while (encore);
  enCours = false;
}
function tourner(pas) {
  angle = (angle + pas + 8) % 8;
  marquer();
  dessiner();
  precharger(aspect(), (angle + pas + 8) % 8, pres ? 'p' : 'c');
}
function zoomer(oui) { pres = oui; marquer(); dessiner(); }
function sauter() { const g = $('grand'); g.className = ''; void g.offsetWidth; g.className = 'saut'; }
$('grand').addEventListener('animationend', () => { $('grand').className = 'vivant'; });

// ---------- La feuille : les choix de la rubrique ouverte ----------
const file = fileDeVignettes();
let choix = []; // les vignettes affichées : { bouton, toile, aspect(), mis(), cadre }
/** L'aspect des vignettes : sans les objets qui cacheraient ce qu'on choisit. */
function nu(liste) {
  const { apparence: a } = perso, [plan] = CADRES[liste], e = aspect(perso, {});
  if (plan === 'p') return { ...e, coiffe: 'aucune', accessoire: liste === 'accessoire' ? a.accessoire : 'aucun' };
  return liste === 'cheveux' ? { ...e, coiffe: 'aucune' } : liste === 'haut' ? { ...e, ceinture: 'aucune', cou: 'aucun', gants: 'aucun' } : e;
}
function grille(liste, options) {
  const g = el('div', { className: 'grille' });
  for (const { id, nom, x, mis } of options) {
    const b = el('button', { type: 'button', className: 'vignette', onclick: () => { changer(structuredClone(x())); sauter(); } }), [, , [, , l, h]] = CADRES[liste], toile = el('canvas', { width: 210, height: Math.round(210 * h / l) });
    toile.setAttribute('aria-hidden', 'true');
    b.dataset.option = id;
    b.append(toile, el('span', { textContent: nom }));
    g.append(b);
    choix.push({ b, toile, mis, dessiner: () => vignette(toile, { ...nu(liste), ...x() }, CADRES[liste]) });
  }
  return g;
}
const egal = (x) => Object.entries(x).every(([k, v]) => perso.apparence[k] === v);
const grilleListe = (liste) => grille(liste, Object.entries(LISTES[liste]).map(([id, nom]) => ({ id, nom: nomDe(nom, perso.sexe), x: () => ({ [liste]: id }), mis: () => egal({ [liste]: id }) && !perso.equipement[RECOUVRE[liste]] })));
/** Couleurs proposées pour une zone, directement dans la partie concernée. La rubrique Couleurs permet d'aller plus loin. */
function pastilles(z) {
  const d = el('div', { className: 'pastilles', role: 'group' }), { nom, choix: C } = COULEURS[z];
  d.setAttribute('aria-label', `Couleur : ${nom.toLowerCase()}`);
  if (z === 'sourcils') { const b = el('button', { type: 'button', className: 'comme', textContent: 'Comme les cheveux', onclick: () => colorer(z) }); b.dataset.c = ''; d.append(b); }
  for (const c of C) { const b = el('button', { type: 'button', onclick: () => colorer(z, c) }); b.dataset.c = c; b.style.background = c; b.setAttribute('aria-label', `Couleur ${c}`); d.append(b); }
  const l = el('label', { title: 'Une autre couleur' }), i = el('input', { type: 'color', value: perso.apparence.couleurs[z] ?? perso.apparence.couleurs.cheveux, oninput: () => colorer(z, i.value, 'couleur') });
  i.setAttribute('aria-label', `${nom} : une autre couleur`);
  l.append(i); d.append(l); d.dataset.zone = z;
  return [el('h2', { textContent: `Couleur : ${nom.toLowerCase()}` }), d];
}
/** Curseurs du visage : il change pendant qu'on règle. */
function curseurs(reglages) {
  const d = el('div', { className: 'reglages' });
  for (const [k, nom] of reglages) {
    const l = el('label'), i = el('input', { type: 'range', min: -3, max: 3, step: 1, value: perso.apparence[k], oninput: () => { retenir('curseur'); perso.apparence[k] = +i.value; dessiner(); }, onchange: () => rafraichir() });
    i.dataset.reglage = k;
    l.append(el('span', { textContent: nom }), i);
    d.append(l);
  }
  return [el('h2', { textContent: 'Régler' }), d];
}
/** Construit la rubrique ouverte. */
function feuille() {
  const R = RUBRIQUES[rubrique], ici = partie[rubrique];
  $('rubriques').innerHTML = Object.entries(RUBRIQUES).map(([id, x]) => `<button type="button" role="tab" id="t-${id}" aria-controls="feuille" aria-selected="${id === rubrique}" tabindex="${id === rubrique ? 0 : -1}" style="--t:var(--t-${id})">${x.icone}${x.nom}</button>`).join('');
  $('feuille').setAttribute('aria-labelledby', 't-' + rubrique);
  const puces = rubrique === 'sac' ? Object.entries({ '': 'Tout', ...EMPLACEMENTS }) : Object.entries(R.parties ?? {}).map(([k, [nom]]) => [k, nom]), ouverte = rubrique === 'sac' ? emplacement : ici;
  $('puces').hidden = puces.length < 2;
  $('puces').innerHTML = puces.map(([k, nom]) => `<button type="button" data-puce="${k}" aria-pressed="${k === ouverte}">${nom}</button>`).join('');
  $('p-couleurs').hidden = rubrique !== 'couleurs'; $('choix').hidden = rubrique === 'couleurs';
  $('choix').className = rubrique === 'sac' ? 'grille' : '';
  file.vider(); choix = [];
  $('choix').replaceChildren();
  if (rubrique === 'sac') {
    afficherSac($('choix'), emplacement, possedes, CHAPITRES);
    if (aideDuTri(emplacement)) $('choix').insertAdjacentHTML('afterbegin', `<p class="aide-sac">${aideDuTri(emplacement)}</p>`);
  } else if (rubrique !== 'couleurs') {
    const [, listes, couleurs] = R.parties[ici], C = $('choix');
    if (ici === 'modele') C.append(el('p', { textContent: 'Pars d’un visage, puis change ce que tu veux.' }), grille('modele', VISAGES(perso.sexe).map((id) => ({ id, nom: MODELES[id][0], x: () => modele(id), mis: () => egal(modele(id)) }))));
    if (ici === 'ensemble') C.append(el('p', { textContent: 'Pars d’un ensemble, puis mélange les pièces comme tu veux.' }), grille('ensemble', Object.entries(ENSEMBLES).map(([id, E]) => { const { pieces, couleurs: c } = E[perso.sexe]; return { id, nom: E.nom, x: () => ({ ...pieces, couleurs: { ...perso.apparence.couleurs, ...c } }), mis: () => egal(pieces) }; })));
    const suite = [...(REGLAGES[ici] ? curseurs(REGLAGES[ici]) : []), ...couleurs.flatMap(pastilles)];
    listes.filter((l) => l !== 'cils' || perso.sexe === 'fille').forEach((l, i) => { C.append(el('h2', { textContent: NOMS[l] }), grilleListe(l)); if (!i) C.append(...suite); });
  }
  rafraichir();
}
/** Remet à jour ce qui est affiché après un changement, sans reconstruire la feuille. */
function rafraichir() {
  dessiner();
  for (const c of choix) file.ajouter(c.toile, c.dessiner);
  for (const i of document.querySelectorAll('[data-reglage]')) i.value = perso.apparence[i.dataset.reglage];
  if (rubrique === 'couleurs') {
    const zs = zones(perso, apercu ? EXEMPLE : undefined);
    if (!zs.some((z) => z.id === zone)) zone = zs[0].id;
    $('zones').innerHTML = zs.map((z) => `<button type="button" class="zone" data-zone="${z.id}" aria-pressed="${z.id === zone}"><i style="background:${z.couleur}"></i>${z.nom}</button>`).join('');
  }
  marquer();
}
function marquer() {
  const presse = (b, v) => b.setAttribute('aria-pressed', !!v), { couleurs } = perso.apparence;
  $('sexes').querySelectorAll('button').forEach((b) => presse(b, b.dataset.sexe === perso.sexe));
  for (const c of choix) presse(c.b, c.mis());
  document.querySelectorAll('.pastilles').forEach((d) => d.querySelectorAll('button').forEach((b) => presse(b, b.dataset.c === (couleurs[d.dataset.zone] ?? ''))));
  if (rubrique === 'sac') marquerSac($('choix'));
  const id = VISAGES(perso.sexe).find((k) => egal(modele(k)));
  $('devise').textContent = id ? `${MODELES[id][0]}.` : 'Un visage rien qu’à toi.';
  const titre = titrePorte(lire(), perso);
  $('titre-porte').textContent = titre; $('titre-porte').hidden = !titre;
  $('vue').textContent = VUES[angle];
  $('perso').setAttribute('aria-label', `Ton personnage, vue : ${VUES[angle].toLowerCase()}. Flèches gauche et droite pour le faire tourner.`);
  presse($('equipement'), apercu); presse($('loupe'), pres);
  $('scene').dataset.zoom = pres ? 'tete' : 'corps';
}
const selecteur = creerSelecteur($('selecteur'), (c) => colorer(zone, c, 'couleur'));
const ouvrirZone = () => selecteur.ouvrir(zones(perso, apercu ? EXEMPLE : undefined).find((z) => z.id === zone));
const toutAfficher = () => { feuille(); if (rubrique === 'couleurs') ouvrirZone(); };
function ouvrir() {
  pres = !!RUBRIQUES[rubrique].pres || (rubrique === 'sac' && PLACES_VISAGE.includes(emplacement));
  toutAfficher();
  $('tiroir').scrollTop = 0;
}

// ---------- Commandes ----------
$('sexes').addEventListener('click', (e) => { const s = e.target.closest('button')?.dataset.sexe; if (s && s !== perso.sexe) { retenir(); Object.assign(perso, changerSexe(perso, s)); toutAfficher(); sauter(); } });
$('rubriques').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { rubrique = b.id.slice(2); ouvrir(); $('t-' + rubrique).focus({ preventScroll: true }); } });
$('rubriques').addEventListener('keydown', (e) => {
  const pas = { ArrowRight: 1, ArrowLeft: -1 }[e.key], ids = Object.keys(RUBRIQUES);
  if (pas) { rubrique = ids[(ids.indexOf(rubrique) + pas + ids.length) % ids.length]; ouvrir(); $('t-' + rubrique).focus({ preventScroll: true }); }
});
$('puces').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (rubrique === 'sac') emplacement = b.dataset.puce; else partie[rubrique] = b.dataset.puce;
  ouvrir();
  const n = $('puces').querySelector(`[data-puce="${b.dataset.puce}"]`);
  n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', inline: 'center' });
});
$('choix').addEventListener('click', (e) => { const id = e.target.closest('[data-equiper]')?.dataset.equiper; if (id) { retenir(); basculerObjet(id); apercu = false; rafraichir(); sauter(); } });
$('zones').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; zone = b.dataset.zone; ouvrirZone(); rafraichir(); $('zones').querySelector(`[data-zone=${zone}]`).focus({ preventScroll: true }); $('selecteur').scrollIntoView({ block: matchMedia('(max-width:860px)').matches ? 'start' : 'nearest' }); });
$('hasard').addEventListener('click', () => {
  retenir();
  const a = perso.apparence;
  for (const [k, options] of Object.entries(LISTES)) a[k] = auHasard(Object.keys(options));
  for (const [k] of Object.values(REGLAGES).flat()) a[k] = auHasard([-2, -1, 0, 0, 0, 1, 2]);
  if (Math.random() < 0.6) a.accessoire = 'aucun';
  if (Math.random() < 0.5) a.marque = 'aucune';
  for (const [z, { choix: C }] of Object.entries(COULEURS)) a.couleurs[z] = auHasard(C);
  delete a.couleurs.sourcils;
  if (a.couleurs.tissu1 === a.couleurs.tissu2) a.couleurs.tissu2 = auHasard(COULEURS.tissu2.choix.filter((c) => c !== a.couleurs.tissu1));
  toutAfficher(); sauter();
});
$('annuler').addEventListener('click', () => { Object.assign(perso, JSON.parse(passe.pop())); dernier = 0; $('annuler').disabled = !passe.length; aEnregistrer(); toutAfficher(); });
$('equipement').addEventListener('click', () => { apercu = !apercu; if (apercu) pres = false; toutAfficher(); sauter(); });
$('loupe').addEventListener('click', () => zoomer(!pres));
$('tourner').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) tourner(+b.dataset.pas); });
$('perso').addEventListener('keydown', (e) => { const pas = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (pas) { e.preventDefault(); tourner(pas); } });
let depart = null; // on fait aussi tourner le personnage en le faisant glisser
$('perso').addEventListener('pointerdown', (e) => { depart = e.clientX; $('perso').setPointerCapture(e.pointerId); });
$('perso').addEventListener('pointermove', (e) => { if (depart !== null && Math.abs(e.clientX - depart) > 46) { tourner(e.clientX > depart ? 1 : -1); depart = e.clientX; } });
for (const fin of ['pointerup', 'pointercancel']) $('perso').addEventListener(fin, () => { depart = null; });

// ---------- Enregistrement ----------
const dire = (texte) => { $('message').textContent = texte; $('message').hidden = false; };
function aEnregistrer() { modifie = true; boutonEnregistrer(); $('message').hidden = true; }
function boutonEnregistrer() {
  $('titre').textContent = existe ? 'Mon personnage' : 'Crée ton personnage';
  $('commencer').textContent = !existe ? "Commencer l'aventure" : modifie ? 'Enregistrer' : 'Enregistré ✓';
  $('commencer').disabled = existe && !modifie;
}
$('commencer').addEventListener('click', () => {
  const nouveau = !existe;
  if (!enregistrerPersonnage(perso)) return dire("Ton navigateur refuse d'enregistrer. Tu es peut-être en navigation privée, ou sa mémoire est pleine.");
  existe = true; modifie = false;
  boutonEnregistrer(); sauter();
  if (nouveau) return setTimeout(() => { location.href = adresse('/'); }, 450); // le temps du saut de joie, puis l'accueil
  dire('');
  $('message').innerHTML = `C’est enregistré ! <a href="${adresse('/#personnage')}">Voir mon personnage</a>`;
});
// Quitter la page avec des changements non enregistrés : le navigateur demande confirmation
addEventListener('beforeunload', (e) => { if (existe && modifie) e.preventDefault(); });

// L'écran occupe la hauteur restante sous le menu, qui passe sur deux lignes sur petit écran
const entete = document.querySelector('.site-head');
new ResizeObserver(() => $('ecran').style.setProperty('--entete', entete.offsetHeight + 'px')).observe(entete);

ouvrir();
boutonEnregistrer();
/** Un accueil ne reste pas : sur téléphone, il cache une partie des choix. */
const accueillir = (texte) => { dire(texte); setTimeout(() => { if ($('message').textContent === texte) $('message').hidden = true; }, 9000); };
if (ancienneEspece) accueillir('Les personnages ont un nouveau style ! Crée le tien : ton XP, tes objets et ton titre sont gardés.');
else if (existe && avant.version !== 2) accueillir('Ton personnage a un nouveau style ! Son visage et ses couleurs ont été repris. Tu peux changer ce que tu veux.');
