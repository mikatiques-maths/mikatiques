// La tour aux cent étages : on la monte par dehors, on se bat dedans, dans une salle à chaque étage. Chargée seulement quand l'élève l'ouvre (duel/duel.ts).
// Règles : rpg/tour.js ; questions : entrainement/defi.ts ; dehors : exterieur.js ; salles : salles.js et themes.js ; moteur 3D : moteur.js ; styles : styles/tour.css
import '../styles/tour.css';
import { icone } from '../data/icones';
import { animer } from '../duel/anime';
import { monstre, nomMonstre } from '../duel/monstres.js';
import { questionTour } from '../entrainement/defi';
import { chargerPlanche } from '../fete/perso.js';
import { u } from '../lib/url';
import { dessinerCoffre } from '../rpg/dessin/coffre.js';
import { BAREME } from '../rpg/experience.js';
import { PALIERS as TITRES, accorder } from '../rpg/exploits.js';
import { OBJETS } from '../rpg/objets.js';
import { COEURS, ETAGES, RECOMPENSES, coupsDe, gardien, mondeDe, monstreDeLetage } from '../rpg/tour.js';
import { remplir, verifier } from '../scripts/exercices';
import { gagnerEtage, lire, ouvrirCoffreTour, repondreTour } from '../scripts/progression';
import { suivre } from '../scripts/rythme';
import { imageScene } from '../scripts/scene';
import { eclair, volant } from './corbeaux.js';
import { CORRUPTIONS, DE_CLASSE, corrompre, petite } from './corrompre.js';
import { TOUR } from './exterieur.js';
import { Monde, T, Tas, V, boule, halo, image, melange, poussieres, rondOmbre, rvb } from './moteur.js';
import { dehors, salle } from './salles.js';
import { THEMES } from './themes.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], PI = Math.PI;
const calme = matchMedia('(prefers-reduced-motion: reduce)'), pause = (ms) => new Promise((f) => setTimeout(f, calme.matches ? 0 : ms)), duree = (ms) => (calme.matches ? 0 : ms), borne = (x, a, b) => Math.min(b, Math.max(a, x)), doux = (t) => t * t * (3 - 2 * t);
const zone = $('#duel'), SOMMET = ETAGES + 1;

// ---------- Où en est l'élève ----------
/** Étage à gagner : 101 au sommet, 102 quand le coffre légendaire est ouvert. */
const etageActuel = () => { const { n, coffre } = lire().tour; return n + 1 + (coffre ? 1 : 0); };
let courant = etageActuel(), vu = Math.min(SOMMET, courant), classe = '6e', classes = [], cours = [], rappel = () => {}, occupe = false, tel = false, ouvert = false;
const cleDe = () => DE_CLASSE[classe] ?? 'venin', malDe = () => CORRUPTIONS[cleDe()].veine, xpDe = (n) => BAREME.tour[gardien(n) ? 'gardien' : 'etage'];
/** Le titre qu'un étage donne, accordé au personnage. */
const titreDe = (n) => { const x = TITRES.find((t) => t.id === `tour-${n}`); return x && accorder(x.titre, lire().personnage); };
const nomRecompense = (n) => (RECOMPENSES[n].genre === 'titre' ? `Titre « ${titreDe(n)} »` : RECOMPENSES[n].nom);

// ---------- Petits dessins ----------
const E = '#2a1a12', encre = (d) => `<svg class="encre" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="${E}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${d}</g></svg>`;
const fleche = encre('<path d="M40 14L20 32L40 50" stroke="#ffe19a" stroke-width="8"/>'), coeur = (plein) => `<svg viewBox="0 0 64 60" aria-hidden="true"><path d="M32 55C6 38 4 26 6 17C10 4 27 3 32 16C37 3 54 4 58 17C60 26 58 38 32 55Z" fill="${plein ? '#e5533d' : '#6d5a48'}" stroke="${E}" stroke-width="5" stroke-linejoin="round"/>${plein ? '<path d="M15 20Q17 12 25 14" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>' : ''}</svg>`;
let nc = 0; const cf = () => dessinerCoffre(`tour${nc++}-`), cadre = (n) => `<img src="${u(`/cadres/trophees-${TITRES.find((t) => t.id === `tour-${n}`).cadre}.svg`)}" alt="">`;
/** L'image d'une récompense, selon l'étage. */
const DESSIN = {
  coffre: cf, legende: cf,
  titre: () => encre('<path d="M4 24L14 22V44L4 48L9 36Z" fill="#a8432c"/><path d="M60 24L50 22V44L60 48L55 36Z" fill="#a8432c"/><path d="M12 18Q32 12 52 18V42Q32 36 12 42Z" fill="#e2824a"/><path d="M22 28Q32 25 42 28" stroke="#fff3d6" stroke-width="4"/>'),
  cadre,
  objet: () => encre('<path d="M12 30Q12 10 32 10T52 30V34H12Z" fill="#a8b4c4"/><path d="M12 32H52V44H44L42 54H22L20 44H12Z" fill="#8a63b8"/><path d="M29 10H35V34H29Z" fill="#ffd25e"/><path d="M22 40H28M36 40H42" stroke="#fff3d6" stroke-width="4"/>'),
};

// ---------- La page ----------
const tour = Object.assign(document.createElement('section'), { className: 'tour', hidden: true }); tour.setAttribute('aria-label', 'La tour aux cent étages');
tour.innerHTML = `<canvas class="toile" tabindex="0" role="application" aria-label="La tour. Flèches haut et bas pour regarder les étages."></canvas><div class="annonce" aria-hidden="true"></div>
  <div class="scene ui"><button type="button" class="bouton-t" data-sortir>${fleche}<span>Défis</span></button><nav class="paliers" aria-label="Les récompenses"></nav>
    <header class="lieu"><h2></h2><p></p></header><div class="classes" role="group" aria-label="Ma classe"></div>
    <aside class="bulle" aria-live="polite"></aside><button type="button" class="bouton-t retour-moi" hidden>Mon étage</button></div>
  <div class="combat" hidden><div class="scene"><div class="outils"><button type="button" data-abandon>${fleche}<span>La tour</span></button></div><div class="coeurs" role="img"></div><div class="piste"><div class="heros"><img class="garde" alt="Ton personnage, en garde"><img class="frappe" alt=""></div><div class="rival"><div class="corps"></div></div><div class="plaque"></div></div><section class="hud" aria-label="Le combat"></section></div></div>
  <div class="voile-noir"></div>`;
zone.append(tour);
const toile = $('.toile', tour), ui = $('.ui', tour), bulle = $('.bulle', tour), combat = $('.combat', tour), scene = $('.scene', combat), hud = $('.hud', combat), heros = $('.heros', combat), rival = $('.rival', combat), corps = $('.corps', combat), plaque = $('.plaque', combat), noir = $('.voile-noir', tour), annonce = $('.annonce', tour);
for (const pose of ['garde', 'frappe']) imageScene(pose).then((b) => { if (b) $('.' + pose, heros).src = URL.createObjectURL(b); }).catch(() => {});

// ---------- Le monde en 3D ----------
const monde = new Monde(toile), poses = new Map(), etat = { coffre: 0, porte: 0, battants: 0, etage: 0 }, G = () => new T.Group(), DEHORS = [G(), G()], DEDANS = [G(), G()]; // pour chacun : les volumes, les images
monde.solides.add(DEHORS[0], DEDANS[0]); monde.images.add(DEHORS[1], DEDANS[1]);
let p = courant, but = courant, temps = 0, grains, vols = [], piece = null, vitre = null, prise = null, secousse = 0, foudre = null, prochaine = 5;
const lieu = () => (piece ? DEDANS : DEHORS);
/** Ce que reçoit un morceau du monde pour se construire : un tas de volumes, des lumières, des morceaux qui bougent. */
function chantier([sol, im]) {
  const d = { g: G(), feux: [], images: [], vie: [], aura: [], im }, o = { tas: new Tas(), mal: malDe(), etat, g: d.g, vie: d.vie, aura: d.aura }; sol.add(d.g);
  o.feu = (pt, c, r, h = 0) => { const f = { p: pt, c: rvb(c), r }; d.feux.push(f); if (h) o.halo(pt, h, c, .5); return f; };
  o.lame = (m) => { im.add(m); d.images.push(m); return m; }; o.halo = (...l) => o.lame(halo(...l));
  o.mobile = (t, m, fn) => { const g = G(), q = t.objet(); m.decompose(g.position, g.quaternion, g.scale); g.add(q); d.g.add(g); d.vie.push((x) => fn(q, x)); fn(q, temps); return q; };
  return [d, o];
}
const finir = (d, o) => { if (o.tas.p.length) d.g.add(o.tas.objet()); return d; };
function oter(d) { d.g.parent?.remove(d.g); d.g.traverse((x) => x.geometry?.dispose()); d.images.forEach((m) => { m.parent?.remove(m); m.material.dispose(); }); }
function poserEtage(n) { const [d, o] = chantier(DEHORS); TOUR.etage(n, o); poses.set(n, finir(d, o)); neuf = 2; }
/** Change de corruption : tout est rebâti. */
function rebatir() {
  poses.forEach(oter); poses.clear(); vols.forEach((v) => { DEHORS[0].remove(v); }); vols = []; if (grains) { monde.images.remove(grains); grains.material.dispose(); } grains = poussieres(170, malDe()); monde.images.add(grains);
  for (let i = 0; i < 12; i++) { const v = volant(malDe(), 1.05 + Math.random() * .55); Object.assign(v, { a: Math.random() * 6.3, r: 8.5 + Math.random() * 7, h: (Math.random() - .35) * 11, s: (i % 3 ? 1 : -1) * (.22 + Math.random() * .16), d: Math.random() * 9 }); DEHORS[0].add(v); vols.push(v); }
  tour.style.setProperty('--mal', malDe());
}
/** Entre dans la salle de l'étage (elle est bâtie à ce moment-là). */
function ouvrirSalle(n) { fermerSalle(); etat.battants = 0; const [d, o] = chantier(DEDANS), s = salle(n, o, tel); s.clair = o.feu(s.choc.clone().add(V(0, .3, 1.5)), '#000000', 3.4 * s.e); s.d = finir(d, o); neuf = 2; vitre = dehors(s, d.g, malDe(), () => { secousse = Math.max(secousse, .16); s.lueur = 3.2; if (s.boss) plaque.animate([{ opacity: 1 }, { opacity: .06, offset: .06 }, { opacity: .06, offset: .8 }, { opacity: 1 }], duree(3600)); /* le nom du boss s'efface pour laisser voir */ }); return s; }
function fermerSalle() { if (!piece) return; oter(piece.d); acteurs.forEach((m) => { m.visible = false; }); if (boss3d) { DEDANS[1].remove(boss3d.m, boss3d.o); boss3d = null; } piece = vitre = null; }

// Le personnage de l'élève, sur sa planche (8 colonnes, 3 lignes)
let perso, ombreP, boss3d = null; const acteurs = [], vuP = { p: V(0, 0, 0), l: 2, k: 0, sens: 1, h: 1.95, la: true };
chargerPlanche().then((img) => { const tex = Object.assign(new T.Texture(img), { flipY: false, premultiplyAlpha: true, needsUpdate: true, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }); perso = image(tex, { biais: .5 }); ombreP = rondOmbre(V(0, 0, 0), .5); monde.images.add(ombreP, perso); }).catch(() => {});
const poserPerso = () => { Object.assign(vuP, { l: 2, k: courant > SOMMET ? 1 : 0, sens: 1, h: 1.95, la: true }); vuP.p.copy(TOUR.heros(Math.min(SOMMET, courant))); etat.coffre = courant > SOMMET ? 1 : 0; etat.etage = courant; etat.porte = 0; };
/** Le monstre en 3D dans la salle, le temps de l'entrée : ensuite, celui du combat prend sa place au même endroit. */
async function poserBoss(n, ou, haut) {
  const s = await petite(monstreDeLetage(n), gardien(n), cleDe()); if (!s || !piece) return; const tex = s.tex ??= Object.assign(new T.CanvasTexture(s.p), { flipY: false, premultiplyAlpha: true, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: 4 }), m = image(tex, { biais: 1 }), u = m.material.uniforms, e = haut / s.L;
  u.pied.value.copy(ou); u.taille.value.set(s.w * e, s.h * e); u.deca.value.set((s.x + s.w / 2 - s.L / 2) * e, -(s.y + s.h - s.pied) * e); const o = rondOmbre(ou, haut * .32); DEDANS[1].add(o, m); boss3d = { m, o };
}
let avant = 0;
/** Appareil lent : l'image devient plus légère, un cran à la fois. */
let qualite = 0, mesures = []; try { qualite = borne(Number(sessionStorage.getItem('mk-tour-qualite')) || 0, 0, 3); } catch { /* rien */ }
function mesurer(ms) {
  if (ms > 250 || document.hidden) return; mesures.push(ms); if (mesures.length < 50) return;
  const milieu = mesures.sort((a, b) => a - b)[25]; mesures = []; if (milieu < 27 || qualite > 2) return;
  qualite++; try { sessionStorage.setItem('mk-tour-qualite', String(qualite)); } catch { /* rien */ } caler();
}
const tremble = (t, f) => Math.sin(t * 41 * f) * .6 + Math.sin(t * 67 * f + 2) * .4;
/** Pleine vitesse quand la caméra ou le combat bouge ; au repos, la 3D suit le rythme des monstres (scripts/rythme.ts). */
let demandee = 0, enCours = 0, etaitVif = false, neuf = 2, battements = 0;
const agite = () => enCours > 0 || !!prise || Math.abs(but - p) > .002 || secousse > .003 || !!vitre?.agite(), reveiller = () => { if (ouvert) demandee ||= requestAnimationFrame(image3d); };
function image3d(t) {
  demandee = 0; if (!ouvert) return; const vif = agite(); if (vif && t - avant < 13) { demandee = requestAnimationFrame(image3d); return; } // jamais plus de 60 images par seconde, même sur un écran rapide
  const dt = Math.min(.12, (t - avant) / 1000); if (vif && etaitVif) mesurer(t - avant); etaitVif = vif; avant = t; if (!calme.matches) temps += dt;
  if (!montee) { const f = but - p; p = calme.matches || Math.abs(f) < .002 ? but : p + f * (1 - Math.exp(-dt * 8)); }
  const dedans = !!piece, c = Math.round(p), mal = rvb(malDe()), ton = rvb(CORRUPTIONS[cleDe()].ciel ?? malDe()); DEHORS.forEach((g) => { g.visible = !dedans; }); DEDANS.forEach((g) => { g.visible = dedans; });
  // au plus un étage bâti par image, le plus proche d'abord
  if (!dedans) { const bas = tel ? 4 : TOUR.avant, haut = tel ? 5 : TOUR.portee; let mieux = null; for (let n = Math.max(0, c - bas); n <= Math.min(SOMMET, c + haut); n++) if (!poses.has(n) && (mieux === null || Math.abs(n - c) < Math.abs(mieux - c))) mieux = n; if (mieux !== null) poserEtage(mieux); poses.forEach((d, n) => { if (n < c - bas - 1 || n > c + haut + 1) { oter(d); poses.delete(n); } }); }
  const la = dedans ? [piece.d] : [...poses.values()], amb = dedans ? piece.ambiance(ton, mal) : TOUR.ambiance(p, ton, mal), feux = []; for (const d of la) { d.vie.forEach((f) => f(temps)); feux.push(...d.feux); }
  let flash = 0; const vue = prise ? prise() : dedans ? vueCombat() : TOUR.vue(p, tel);
  if (dedans) {
    if (!calme.matches) vitre.pas(dt, temps); flash = vitre.flash(); piece.lueur = Math.max(0, (piece.lueur ?? 0) - dt); piece.clair.c.set('#fff4e0').multiplyScalar(Math.min(1, piece.lueur * 1.4)); piece.d.aura.forEach((h, i) => { h.material.uniforms.force.value = (i ? .3 : .34) * (.8 + .3 * Math.sin(temps * 1.7 + i)) * (piece.fini ? .15 : 1); });
    piece.gravats?.forEach((g) => { g.v += dt * 11; g.m.position.y = Math.max(.08, g.m.position.y - g.v * dt); if (g.m.position.y > .1) g.m.rotation.x += dt * 5; });
    if (boss3d) { const k = Math.floor(temps * 9.5) % 24, u = boss3d.m.material.uniforms; u.cadre.value.set((k % 6) / 6, Math.floor(k / 6) / 4, 1 / 6, 1 / 4); u.jour.value.copy(amb.cLum).lerp(rvb('#ffffff'), .6); }
  } else {
    const k = p / 100, nb = p < 4 ? 1 : 2 + Math.round(k * 10); vols.forEach((v, i) => { v.visible = i < nb; if (!v.visible) return; const a = v.a + temps * v.s, pres = Math.max(0, Math.cos(a - TOUR.A(p) - .16)), r = v.r - pres * (v.r - 8.5) * .8; v.position.set(Math.cos(a) * r, vue.foyer.y + v.h + (v.h < 0 ? -2.2 : 2.6) * pres + Math.sin(temps * .7 + v.d) * .6, Math.sin(a) * r); // devant la tour, ils s'écartent du héros
      v.rotation.y = v.s > 0 ? -a : PI - a; v.maj(temps + v.d); });
    if (!calme.matches) { prochaine -= dt; if (prochaine < 0) { foudroyer(); prochaine = (15 - k * 10) * (.7 + Math.random() * .8); } } if (foudre) { foudre.t += dt; const x = foudre.t; flash = x < .12 ? .8 : x < .22 ? .2 : x < .34 ? .55 : Math.max(0, .55 - (x - .34) * 1.3); foudre.g.visible = x < .12 || (x > .22 && x < .42); if (x > 1) { DEHORS[0].remove(foudre.g); foudre.g.traverse((y) => y.geometry?.dispose()); foudre = null; } }
  }
  if (flash) { const f = mal.clone().lerp(rvb('#ffffff'), .6); for (const q of ['cielB', 'cielM', 'cielH', 'brume']) amb[q].lerp(f, flash * .4); amb.cLum.lerp(f, flash * .5).multiplyScalar(1 + flash * .5); amb.cOmb.lerp(f, flash * .16); }
  if (perso) { const u = perso.material.uniforms, h = vuP.h; perso.visible = ombreP.visible = vuP.la; u.taille.value.set(1.241 * h, 1.306 * h); u.deca.value.set(.0125 * h, -.253 * h); u.pied.value.copy(vuP.p); u.cadre.value.set(vuP.k / 8, vuP.l / 3, 1 / 8, 1 / 3); u.sens.value = vuP.sens; u.jour.value.copy(amb.cLum).lerp(rvb('#ffffff'), .6); ombreP.position.copy(vuP.p); ombreP.position.y += .03; ombreP.scale.set(h * .42, 1, h * .3); }
  if (secousse > .003 && !calme.matches) { const s = secousse * (dedans && piece.boss ? 1.6 : 1); vue.pos.x += tremble(temps, 1) * s * .5; vue.pos.y += tremble(temps + 9, 1.1) * s * .4; vue.cible.y += tremble(temps + 4, .9) * s * .3; combat.style.translate = `${tremble(temps, 1) * -secousse * 26}px ${tremble(temps + 9, 1.1) * secousse * 20}px`; secousse *= Math.exp(-dt * 1.9); } else if (combat.style.translate) combat.style.translate = '';
  grains.material.uniforms.centre.value.copy(vue.foyer); monde.rendre(vue, amb, feux, temps, vif || neuf > 0 || !(++battements % (dedans ? 12 : 6))); neuf--; peindrePortrait(); if (agite()) reveiller();
  const n = borne(Math.round(p), 1, SOMMET); if (!montee && !occupe && !dedans && n !== vu) { vu = n; montrer(); }
}
let montee = false, enCombat = false;
function foudroyer() { const a = TOUR.A(p) + .16 + PI, l = (Math.random() < .5 ? -1 : 1) * (15 + Math.random() * (tel ? 3 : 15)), g = eclair(malDe(), 46, 1); g.position.set(Math.cos(a) * 60 - Math.sin(a) * l, TOUR.haute(p) - 12, Math.sin(a) * 60 + Math.cos(a) * l); g.rotation.y = PI / 2 - a + PI; DEHORS[0].add(g); foudre = { g, t: 0 }; }
const fondu = (ferme, ms, couleur = '#07040c') => { noir.style.background = couleur; return noir.animate(ferme ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], { duration: duree(ms), fill: 'both', easing: 'ease-in-out' }).finished; };
/** Va regarder un étage. Très loin : un fondu, puis les derniers étages. */
async function aller(n) { n = borne(n, 1, SOMMET); if (Math.abs(n - p) > 12) { await fondu(true, 220); p = n > p ? n - 4 : n + 4; if (calme.matches) p = n; fondu(false, 480); } but = n; }
let presse = false; // un clic pendant l'entrée l'accélère
const glisser = (de, a, ms, f) => new Promise((fini) => { if (calme.matches) { f(a); return fini(); } let av = performance.now(), q = 0; enCours++; reveiller(); const pas = (t) => { q = Math.min(1, q + (t - av) / ms * (presse ? 6 : 1)); av = t; f(de + (a - de) * q); if (q < 1) requestAnimationFrame(pas); else { enCours--; fini(); } }; requestAnimationFrame(pas); });

// Molette, doigt, flèches : on monte et on descend le long de la tour
let arret; const poserBut = () => { clearTimeout(arret); arret = setTimeout(() => { but = Math.round(but); }, 170); }, bouger = (d) => { if (occupe || montee || enCombat) return; but = borne(but + d, 1, SOMMET); poserBut(); reveiller(); };
toile.addEventListener('wheel', (e) => { e.preventDefault(); bouger(-borne(e.deltaY, -120, 120) * .006); }, { passive: false });
let doigt = null; toile.addEventListener('pointerdown', (e) => { doigt = { y: e.clientY, b: 0 }; toile.setPointerCapture(e.pointerId); }); toile.addEventListener('pointermove', (e) => { if (!doigt) return; const d = e.clientY - doigt.y; doigt.y = e.clientY; doigt.b += Math.abs(d); bouger(d * 3.6 / toile.clientHeight); }); for (const e of ['pointerup', 'pointercancel']) toile.addEventListener(e, () => { doigt = null; });
toile.addEventListener('keydown', (e) => { const d = { ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key]; if (d) { e.preventDefault(); bouger(d); } });

// ---------- Ce qu'on lit ----------
let portrait = null, vuPortrait = -1;
/** Le monstre qui attend derrière la porte, dans la bulle. */
function peindrePortrait() { const c = $('.portrait', bulle); if (!c || !portrait?.s || piece) return; const { s } = portrait, k = Math.floor(temps * 9.5) % 24; if (k === vuPortrait) return; vuPortrait = k; const x = c.getContext('2d'), e = Math.min(c.width / s.w, (c.height - 6) / s.h); x.clearRect(0, 0, c.width, c.height); x.drawImage(s.p, (k % 6) * s.w, Math.floor(k / 6) * s.h, s.w, s.h, (c.width - s.w * e) / 2, c.height - s.h * e, s.w * e, s.h * e); }
function montrer() {
  const n = vu, z = mondeDe(Math.min(ETAGES, n)), t = $('.lieu h2', ui);
  if (t.dataset.z !== `${z}`) { t.dataset.z = z; t.textContent = THEMES[z].nom; $('.lieu p', ui).textContent = `Étages ${z * 10 + 1} à ${z * 10 + 10}`; if (!calme.matches) $('.lieu', ui).animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 260); }
  $('.paliers', ui).innerHTML = Object.keys(RECOMPENSES).map(Number).map((q) => { const { genre: g } = RECOMPENSES[q], nom = nomRecompense(q); return `<button type="button" data-palier="${q}" class="${g} ${courant > q ? 'fait' : ''}" aria-pressed="${vu === +q}" aria-label="Étage ${q} : ${nom}${courant > q ? ', gagné' : ''}"><span>${DESSIN[g](q)}</span><b>${q}</b></button>`; }).join('');
  $('.paliers', ui).style.setProperty('--monte', Math.min(1, (courant - 1) / ETAGES)); $$('.classes button', ui).forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === classe)); $('.retour-moi', ui).hidden = Math.abs(vu - Math.min(SOMMET, courant)) < 2;
  bulle.className = `bulle ${n > ETAGES ? 'or' : gardien(n) ? 'chef' : ''}`; portrait = null;
  if (n > ETAGES) { bulle.innerHTML = courant > SOMMET ? '<h3>Le sommet</h3><p>Tu as vaincu la tour !</p>' : `<h3>Le sommet</h3>${courant === SOMMET ? '<p>Il est à toi.</p><button type="button" class="q-ok" data-ouvrir>Ouvrir</button>' : '<p>Le coffre légendaire t’attend.</p>'}`; return; }
  const h = monstreDeLetage(n), c = coupsDe(n).length, pal = RECOMPENSES[n], fait = n < courant;
  bulle.innerHTML = `<canvas class="portrait ${fait ? 'vaincu' : ''}" width="420" height="${gardien(n) ? 300 : 230}" aria-hidden="true"></canvas><h3>Étage ${n}</h3><p>${nomMonstre(h)}${gardien(n) ? ' <em>gardien</em>' : ''}</p>${fait ? '<p class="ok">Vaincu</p>' : `<span class="vies-b" role="img" aria-label="${c} bonnes réponses pour le vaincre">${'<i></i>'.repeat(c)}</span>`}${pal ? `<div class="prix"><span>${DESSIN[pal.genre](n)}</span><b>${nomRecompense(n)}</b></div>` : ''}${n === courant ? '<button type="button" class="q-ok" data-combattre>Entrer</button>' : ''}`;
  const moi = portrait = {}; vuPortrait = -1; setTimeout(() => { if (portrait === moi) petite(h, gardien(n), cleDe()).then((s) => { moi.s = s; }); }, 180); // pas pour les étages qu'on ne fait que survoler
}
/** Le personnage monte à l'étage suivant, la caméra avec lui. */
async function monter() {
  const n = courant; montee = true; courant = n + 1; vu = courant; bulle.classList.add('loin-b'); let d = vuP.p.clone(), long = 0; presse = false;
  await glisser(0, 1, gardien(n) ? 1550 : 1150, (q) => { const ou = TOUR.marche(n, q); long += Math.hypot(ou.x - d.x, ou.z - d.z); d.copy(ou); vuP.p.copy(ou); p = but = n + doux(q); vuP.l = 0; vuP.k = Math.floor(long * 3.6) % 8; });
  montee = false; p = but = courant; poserPerso(); occupe = false; montrer(); bulle.classList.remove('loin-b');
}

// ---------- Entrer, sortir ----------
const iris = (el, ou, ferme) => { if (calme.matches) return Promise.resolve(); const f = [{ clipPath: `circle(0px at ${ou})` }, { clipPath: `circle(150% at ${ou})` }]; return el.animate(ferme ? f.reverse() : f, { duration: ferme ? 320 : 480, easing: ferme ? 'ease-in' : 'cubic-bezier(.5,0,.3,1)' }).finished; };
let bouton = null, dessous = null, endormis = [], arret3d = null;
const centre = () => { const b = bouton.getBoundingClientRect(), t = tour.getBoundingClientRect(); return `${b.x + b.width / 2 - t.x}px ${b.y + b.height / 2 - t.y}px`; };
/** Tout ce qui est sous la tour ne se touche plus et ne se lit plus, sauf l'en-tête du site et les annonces. */
function endormir() { for (let e = tour; e !== document.body; e = e.parentElement) for (const x of e.parentElement.children) if (x !== e && !x.inert && !x.matches('.site-head, #annonces-xp, script, style')) { x.inert = true; endormis.push(x); } }
/** options : { bouton, dessous (la scène des Défis, cachée tant que la tour est ouverte), cours, classe, fermer(classe) }. */
export async function ouvrirTour(options) {
  if (ouvert) return; ({ bouton, dessous, cours, classe } = options); rappel = options.fermer; classes = [...new Set(cours.map((c) => c.niveau))]; courant = etageActuel();
  scrollTo({ top: 0, behavior: 'instant' }); document.documentElement.classList.add('dans-tour'); tour.hidden = false; ouvert = true; endormir(); vu = but = Math.min(SOMMET, courant); p = calme.matches ? but : borne(but + 4, 1, SOMMET);
  $('.classes', ui).innerHTML = classes.map((c) => { const k = CORRUPTIONS[DE_CLASSE[c]]; return `<button type="button" data-c="${c}" style="--c:${k.veine}"><b>${c}</b><small>${k.nom}</small></button>`; }).join('');
  rebatir(); poserPerso(); caler(); montrer(); avant = performance.now(); arret3d = suivre(reveiller); reveiller(); await iris(tour, centre()); dessous.style.display = 'none'; toile.focus({ preventScroll: true });
}
async function sortir() {
  if (occupe) return; occupe = true; dessous.style.display = ''; await iris(tour, centre(), true); arret3d(); occupe = false; tour.hidden = true; ouvert = false; endormis.forEach((x) => { x.inert = false; }); endormis = []; document.documentElement.classList.remove('dans-tour');
  poses.forEach(oter); poses.clear(); rappel(classe); bouton.focus({ preventScroll: true });
}

// ---------- La porte, la salle ----------
/** La vue du combat, avec les pieds du héros là où le combat les dessine. */
let piedsY = -.4; const vueCombat = () => { const v = piece.vues.combat; return { pos: v.pos.clone(), cible: v.cible.clone(), fov: v.fov, foyer: v.foyer, dx: 0, dy: piedsY }; };
const entre = (a, b, k) => { const m = (x, y) => x + (y - x) * k; return { pos: a.pos.clone().lerp(b.pos, k), cible: a.cible.clone().lerp(b.cible, k), foyer: a.foyer.clone().lerp(b.foyer, k), fov: m(a.fov, b.fov), dx: m(a.dx ?? 0, b.dx ?? 0), dy: m(a.dy ?? 0, b.dy ?? 0) }; };
/** Marche en ligne droite (dedans ou dehors). */
const marcher = (de, a, ms) => { let long = 0, d = de.clone(); const h = vuP.h; return glisser(0, 1, ms, (q) => { vuP.p.copy(de).lerp(a, q); long += vuP.p.distanceTo(d); d.copy(vuP.p); vuP.l = 0; vuP.k = Math.floor(long * 6 / h) % 8; vuP.sens = 1; }).then(() => { vuP.l = 2; vuP.k = 0; }); };
let coups = 0, coeurs = COEURS, bete, chute;
const poserBete = () => { bete?.retirer(); const c = cleDe(); bete = animer(corps, monstreDeLetage(courant), gardien(courant), 1, { vite: true, repeindre: (d, m, x, y, l, h, k) => corrompre(d, x, y, l, h, m, x, y, d.canvas.width, d.canvas.height, c, .8 + .2 * Math.sin(k / 24 * 2 * PI)) }); bete.prevoir(1 / coupsDe(courant).length); };
/** Où sont le héros et le monstre du combat, dans la salle. */
function reperes() {
  const b = tour.getBoundingClientRect(), f = heros.getBoundingClientRect(), pied = f.top + f.height * .842 - b.top; piedsY = 1 - 2 * pied / b.height; const v = vueCombat(), x = (px) => (px - b.left) / b.width * 2 - 1, k = f.height, moi = monde.auSol(v, x(f.left + f.width * .43), piedsY, b.height);
  const q = corps.getBoundingClientRect(), g = gardien(courant), [gauche, larg] = !g ? [-.19, 1.38] : tel ? [.02, .96] : [-.1, 1.2], bas = q.top + q.height * (g ? .985 : .95) - b.top, lui = monde.auSol(v, x(q.left + q.width * (gauche + larg / 2)), 1 - 2 * bas / b.height, b.height); return { moi: moi.p, h: k * .8 * moi.px, lui: lui.p, haut: q.width * larg * lui.px };
}
async function combattre() {
  if (occupe || courant > ETAGES) return; occupe = true; presse = false; if (vu !== courant || Math.abs(p - courant) > .4) { vu = courant; await aller(courant); await pause(380); } but = p = courant; montrer(); const n = courant, g = gardien(n);
  // dehors : la caméra vient devant la porte, la porte s'ouvre vers l'intérieur, et seulement alors le personnage entre
  tour.classList.add('en-combat', 'en-route'); const a = TOUR.vue(p, tel), seuil = TOUR.seuil(n); let q1 = 0, q2 = 0; prise = () => entre(a, TOUR.devant(n, doux(q2), tel), doux(q1));
  await glisser(0, 1, g ? 560 : 360, (q) => { q1 = q; }); if (g) secousse = .11; await glisser(0, 1, g ? 620 : 300, (q) => { etat.porte = g ? (q < .16 ? q * .3 : .05 + .95 * doux((q - .16) / .84)) : doux(q); });
  const court = marcher(vuP.p.clone(), seuil, g ? 280 : 200).then(() => marcher(seuil, TOUR.dedans(n), g ? 420 : 320)); await pause(presse ? 0 : g ? 230 : 150); const plonge = glisser(0, 1, g ? 520 : 420, (q) => { q2 = q * q; }); await pause(presse ? 0 : g ? 250 : 190); await Promise.all([court, plonge, fondu(true, g ? 280 : 230, melange(malDe(), '#07040c', .8).getStyle())]);
  // dedans
  coups = 0; coeurs = COEURS; rival.className = `rival ${g ? 'boss' : ''}`; corps.innerHTML = monstre({ id: monstreDeLetage(n), palette: g ? 0 : 'origine' }); /* invisible : il donne sa taille à la case */ if (g) scene.dataset.boss = ''; else delete scene.dataset.boss; scene.style.setProperty('--eclat', malDe());
  piece = ouvrirSalle(n); combat.hidden = false; combat.style.opacity = 0; enCombat = true; montrerPlaque(); interroger(); calerCombat(); poserBete(); const r = reperes(); await poserBoss(n, r.lui, r.haut); Object.assign(vuP, { h: r.h, la: true }); vuP.p.copy(piece.porte);
  const cote = piece.vues.combat; let q3 = 0, q4 = 0; 
  if (g) { const w = piece.F[2], z = r.lui.z + (tel ? 7.2 : 6.6), k = (z - r.lui.z) / (r.lui.z - piece.ZF); Object.assign(piece.vues.approche, { pos: V(r.lui.x - (w.x - r.lui.x) * k, .7, z), cible: V(r.lui.x, r.haut * .5, r.lui.z - 1.5), fov: tel ? 74 : 56 }); } // la grande fenêtre pile derrière le boss
  if (g) { // on découvre le boss à contre-jour, puis la caméra tourne
    prise = () => entre(entre(piece.vues.seuil, piece.vues.approche, doux(q3)), vueCombat(), doux(q4)); vuP.la = false; annonce.innerHTML = `<b>${nomMonstre(monstreDeLetage(n))}</b><span>Gardien de l’étage ${n}</span>`; fondu(false, 320); etat.battants = 1;
    annonce.animate([{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: '0 0', offset: .2 }, { opacity: 1, translate: '0 0', offset: .8 }, { opacity: 0, translate: '0 -10px' }], { duration: duree(1550), delay: duree(180), fill: 'both' }); setTimeout(() => { secousse = Math.max(secousse, .14); }, duree(420));
    await glisser(0, 1, 1650, (q) => { q3 = Math.min(1, Math.max(0, (q - .12) / .68)); }); piece.facade.forEach((f) => { f.visible = false; }); vuP.la = true; const pas = marcher(V(Math.min(-4.4, r.moi.x - 2.4), 0, r.moi.z), r.moi, 620); glisser(1, 0, 600, (q) => { etat.battants = q; }); await Promise.all([pas, glisser(0, 1, 680, (q) => { q4 = q; })]);
  } else {
    const large = { ...cote, pos: cote.pos.clone().add(V(-1.5, .35, 1.6)), cible: V(-1.4, .2, 0), dy: piedsY }; prise = () => entre(large, vueCombat(), doux(q3)); fondu(false, 240); etat.battants = 1; glisser(1, 0, 560, (q) => { etat.battants = q; }); await Promise.all([marcher(V(r.moi.x - (tel ? 1.6 : 2.6), 0, r.moi.z), r.moi, 520), glisser(0, 1, 560, (q) => { q3 = q; })]);
  }
  prise = null; let i = 0; while (!corps.classList.contains('en-3d') && i++ < 30) await pause(60); tour.classList.remove('en-route'); hud.animate([{ translate: '0 115%' }, { translate: '0 0' }], { duration: duree(240), easing: 'ease-out' }); await combat.animate([{ opacity: 0 }, { opacity: 1 }], duree(150)).finished; combat.style.opacity = ''; vuP.la = false; if (boss3d) boss3d.m.visible = boss3d.o.visible = false; occupe = false; $('.champ, [type=radio]', hud)?.focus({ preventScroll: true });
}
/** Retour devant la porte. */
async function revenir(gagne) {
  occupe = true; presse = false; await fondu(true, 220); combat.hidden = true; combat.style.opacity = ''; bete?.retirer(); fermerSalle(); tour.classList.remove('en-combat', 'en-route'); enCombat = false; poserPerso(); etat.porte = 1; const n = courant; prise = () => entre(TOUR.devant(n, 0, tel), TOUR.vue(p, tel), doux(q)); let q = 0; vuP.p.copy(TOUR.seuil(n)); marcher(TOUR.seuil(n), TOUR.heros(n), 380); fondu(false, 240); await glisser(0, 1, 460, (x) => { q = x; }); prise = null; if (!gagne) glisser(1, 0, 320, (x) => { etat.porte = x; }); occupe = false;
}
/** La salle tremble : poussière et gravats. */
function trembler() { secousse = piece.boss ? .34 : 0; piece.fini = true; if (!piece.boss || calme.matches) return; piece.gravats = Array.from({ length: 22 }, () => { const s = .1 + Math.random() * .24, m = new Tas().add(boule(0), { s, c: '#5d5468' }).objet(); m.position.set((Math.random() - .5) * 17, 9 + Math.random() * 9, -8 + Math.random() * 8); piece.d.g.add(m); return { m, v: 0 }; }); }
function montrerPlaque() {
  const n = coupsDe(courant).length;
  plaque.style.setProperty('--r', '#7c8a64');
  plaque.innerHTML = `<div><b>${nomMonstre(monstreDeLetage(courant))}</b><em>${gardien(courant) ? 'Gardien' : `Étage ${courant}`}</em></div><span class="vies" role="img" aria-label="${n - coups} vie${n - coups > 1 ? 's' : ''} sur ${n}">${Array.from({ length: n }, (_, i) => `<i class="${i < n - coups ? '' : 'vide'}"></i>`).join('')}</span>`;
  const c = $('.coeurs', combat); c.innerHTML = Array.from({ length: COEURS }, (_, i) => coeur(i < coeurs)).join(''); c.setAttribute('aria-label', `${coeurs} cœur${coeurs > 1 ? 's' : ''} sur ${COEURS}`);
}
/** La question du coup à porter. Elle ne change pas tant qu'on n'y a pas répondu, même en sortant ou en rechargeant la page. */
const question = () => { const [genre, d] = coupsDe(courant)[coups]; return questionTour(classe, cours.filter((c) => c.niveau === classe).map((c) => c.id), courant, lire().tour.tirage, genre, d); };
/** L'habillage du cadre : des cristaux aux coins, des veines dans la pierre, un corbeau perché. Tout prend la couleur de la corruption (styles : spirale.css). */
const gerbe = (c) => `<svg class="gerbe ${c}" viewBox="0 0 150 120" aria-hidden="true"><g stroke="#120a1c" stroke-width="4" stroke-linejoin="round"><path class="k2" d="M58 118L30 62L42 34L66 58L78 118Z"/><path class="k3" d="M42 34L66 58L78 118L56 112Z"/><path class="k1" d="M70 118L58 40L82 4L102 44L98 118Z"/><path class="k2" d="M82 4L102 44L98 118L80 112L84 46Z"/><path class="k1" d="M96 118L104 66L128 46L132 78L116 118Z"/><path class="k3" d="M128 46L132 78L116 118L112 76Z"/><path class="k2" d="M36 118L10 92L14 78L40 94L54 118Z"/></g></svg>`;
const CADRE = `<div class="cadre-c" aria-hidden="true"><svg class="veines-c" viewBox="0 0 1130 220" preserveAspectRatio="none"><path d="M0 150L70 138L118 168L190 156L236 196L300 220M118 168L140 220M1130 60L1064 74L1010 48L948 66L902 30L840 0M1010 48L996 0M1130 170L1080 158L1040 188L968 178L930 220M1040 188L1052 220M0 40L46 52L92 24L150 36L176 0"/></svg>${gerbe('hg')}${gerbe('hd')}${gerbe('bg')}${gerbe('bd')}<svg class="corbeau-c" viewBox="0 0 120 100"><g stroke="#0c0713" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path fill="#2b2140" d="M96 62L118 82L92 78Z"/><path fill="#1f1830" d="M30 34Q34 14 52 16Q66 18 68 34Q92 40 100 66Q84 82 56 80Q34 76 32 52Z"/><path fill="#372b52" d="M58 42Q84 44 98 68Q78 72 62 64Q54 54 58 42Z"/><path fill="none" d="M66 54Q78 60 88 68M64 60Q72 66 80 70"/><path fill="#5a4c68" d="M32 32L6 38L30 44Z"/><path fill="none" d="M56 80V96M66 80V96M50 97H60M61 97H72"/></g><circle class="oeil-c" cx="44" cy="31" r="5"/></svg></div>`, EPEE = '<svg class="epee-c" viewBox="0 0 40 40" aria-hidden="true"><g stroke="#120a1c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path fill="#fff" d="M36 4L34 14L17 30L11 24L27 7Z"/><path fill="none" stroke-width="5" d="M7 22L19 34M12 29L5 36"/></g></svg>';
function interroger(suite) {
  const n = coupsDe(courant).length, { question: q, modele } = question();
  hud.innerHTML = `${CADRE}<header><h2>Étage ${courant}</h2><span class="gemmes" role="img" aria-label="Question ${coups + 1} sur ${n}">${Array.from({ length: n }, (_, i) => `<i class="${i < coups ? 'brisee' : i === coups ? 'ici' : ''}"></i>`).join('')}</span><p>${xpDe(courant)} XP${RECOMPENSES[courant] ? `<span class="plus-r"> et ${nomRecompense(courant).replace(/^./, (x) => x.toLowerCase())}</span>` : ''}</p></header><form class="q" novalidate><div class="q-haut"><div class="q-texte"><div class="enonce"></div></div></div><div class="q-ligne"><div class="zone-reponse"></div><button class="q-ok">${EPEE}Attaquer</button></div><p class="q-dit feedback" aria-live="polite"></p><div class="correction" hidden><b>Correction</b><div></div></div></form>`;
  const f = $('form', hud), dit = $('.q-dit', f), dire = (t, c = '') => { if (!dit.isConnected) return; dit.className = `q-dit ${c}`; dit.textContent = t; }; remplir(f, q); let fini = false;
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); if (occupe || fini) return; const juste = verifier(f, f); if (juste === null) return dire(q.choix ? 'Choisis une réponse, puis attaque.' : 'Écris ta réponse, puis attaque.');
    fini = true; $$('input', f).forEach((i) => { i.disabled = true; }); $('.q-ok', f).disabled = true; if (juste) return toucher(dire, modele.chapitre);
    occupe = true; coeurs--; repondreTour(false); await lancer(false); montrerPlaque(); $$('.coeurs svg', combat)[coeurs]?.animate([{ transform: 'scale(1.6)' }, { transform: 'none' }], duree(320)); occupe = false;
    dire(''); f.classList.add('corrige'); $('.correction', f).hidden = false; $('.q-ok', f).remove();
    if (coeurs) $('.q-ligne', f).insertAdjacentHTML('beforeend', '<button type="button" class="q-ok" data-suite>Autre question</button>'); else { $('header p', hud).textContent = 'Plus de cœurs, mais tu gardes tout !'; $('.q-ligne', f).insertAdjacentHTML('beforeend', '<button type="button" class="q-ok" data-reprendre>Réessayer</button>'); heros.classList.add('fatigue'); }
    $('.q-ligne button', f).focus({ preventScroll: true }); calerCombat();
  });
  calerCombat(); if (suite) { $('.champ', hud)?.focus({ preventScroll: true }); $('.q-haut', hud).animate([{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }], duree(260)); }
}
async function toucher(dire, chapitre) {
  occupe = true; document.body.classList.add('assaut'); coups++; const n = courant, reste = coupsDe(n).length - coups; repondreTour(true, chapitre); const gagnes = reste ? [] : gagnerEtage(n); // enregistré tout de suite : fermer la page ne fait rien perdre
  dire(reste ? `Touché ! Encore ${reste}.` : 'Bravo, il est vaincu !', 'bon'); await lancer(true, reste); montrerPlaque();
  if (reste) { document.body.classList.remove('assaut'); bete?.prevoir(1 / coupsDe(n).length); await pause(170); surprise(); occupe = false; return interroger(true); }
  rival.classList.add('ko'); await Promise.all([chute, pause(500)]); trembler(); await pause(piece.boss ? 1350 : 300); await revenir(true); document.body.classList.remove('assaut'); occupe = true;
  if (!gagnes) { courant = etageActuel(); vu = but = Math.min(SOMMET, courant); poserPerso(); occupe = false; return montrer(); } // déjà gagné dans un autre onglet, ou enregistrement refusé
  vuP.k = 1; bulle.classList.add('loin-b'); const xp = Object.assign(document.createElement('b'), { className: 'envol-t', textContent: `+${xpDe(n)} XP` }); tour.append(xp); xp.animate([{ opacity: 0, translate: '0 20px' }, { opacity: 1, translate: '0 0', offset: .2 }, { opacity: 1, translate: '0 -16px', offset: .7 }, { opacity: 0, translate: '0 -36px' }], duree(1500)).onfinish = () => xp.remove();
  if (RECOMPENSES[n] && n < ETAGES) { await pause(900); xp.remove(); await montrerGain(n, gagnes[0]); } else await pause(350); await monter();
}
/** Rare, et seulement entre deux questions : un corbeau ne voit pas la vitre. */
const surprise = () => { if (Math.random() < .16) setTimeout(() => vitre?.ecraser(), 500); };
const CHOC = '<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 4L120 62L176 30L144 86L198 100L144 118L172 172L118 142L100 198L82 142L26 172L56 118L2 100L56 84L26 30L82 62Z" fill="#ffd873" stroke="#2a1a12" stroke-width="7" stroke-linejoin="round"/></svg>';
/** Même attaque que sur la page Défis, en plus court. */
async function lancer(touche, reste = 1) {
  chute = undefined; const recevoir = () => { if (reste) return bete?.toucher(reste / coupsDe(courant).length); chute = bete?.tomber(); return corps.classList.contains('en-3d'); }; if (calme.matches) { if (touche) recevoir(); return; }
  const s = scene.getBoundingClientRect(), k = s.width / scene.offsetWidth, cadre = (el) => { const a = el.getBoundingClientRect(); return { x: (a.x - s.x) / k, y: (a.y - s.y) / k, l: a.width / k, h: a.height / k }; }, h = cadre(heros), m = cadre(corps), a = m.x + m.l / 2, b = m.y + m.h / 2, t = tel ? 52 : 92, dx = m.x + m.l * .3 - h.x - h.l * .55;
  const va = heros.animate([{ transform: 'none' }, { transform: 'translateX(-22px)', offset: .35 }, { transform: `translate(${dx}px, ${tel ? 0 : -10}px)` }], { duration: 270, easing: 'ease-in', fill: 'forwards' }); await pause(225); heros.classList.add('tape');
  const retour = () => { heros.classList.remove('tape'); heros.animate([{ transform: `translateX(${dx}px)` }, { transform: `translate(${dx * .5}px, -34px)` }, { transform: 'none' }], { duration: 260, easing: 'ease-in-out' }); va.cancel(); };
  if (!touche) { if (!bete?.esquiver()) corps.animate([{ transform: 'none' }, { transform: 'translate(26px, -34px) rotate(8deg)', offset: .4 }, { transform: 'none' }], 480); await pause(230); retour(); return pause(230); }
  await pause(40); const l = t * 1.8, choc = Object.assign(document.createElement('div'), { className: 'choc-place', innerHTML: CHOC }); choc.style.cssText = `left:${a - l / 2}px;top:${b - l / 2}px;width:${l}px`; scene.append(choc); choc.animate([{ transform: 'scale(.2)' }, { transform: 'scale(1.1) rotate(14deg)' }], 170); if (!recevoir()) corps.animate([{ transform: 'none' }, { transform: 'translateX(16px) rotate(7deg)' }, { transform: 'none' }], 260); secousse = Math.max(secousse, .07); await pause(180); choc.remove(); retour(); await pause(200);
}

// ---------- Les récompenses ----------
/** La récompense d'un étage, ou celle du coffre légendaire. objet : son identifiant, ou « vide ». */
function montrerGain(n, objet) {
  const legende = n === ETAGES, { genre } = RECOMPENSES[n], vide = objet === 'vide', titre = titreDe(n), vrai = objet && !vide, suiteTitre = titre && genre !== 'titre' ? `Et le titre « ${titre} »` : '';
  const [grand, petit] = legende ? [vide ? 'Ta collection est complète !' : OBJETS[objet].nom, vide ? 'Tu avais déjà tous les objets.' : 'Dans ton sac'] : [`Étage ${n} !`, vrai ? OBJETS[objet].nom : nomRecompense(n)];
  return new Promise((fini) => {
    const d = Object.assign(document.createElement('div'), { className: 'feuille nuit prix-f', innerHTML: `<div class="gain ${legende ? 'legendaire' : ''}"><span class="rayons"></span><h2>${grand}</h2><div class="lot ${genre} ${vrai ? 'objet' : ''}">${vrai ? `<img src="${u(`/objets/${objet}.webp`)}" alt="">` : DESSIN[genre](n)}</div><p>${petit}</p>${suiteTitre ? `<p class="aussi">${suiteTitre}</p>` : ''}<div><button type="button" class="q-ok clair">Continuer</button></div></div>` }); d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', grand); ui.append(d);
    const b = $('button', d), lot = $('.lot', d), fermer = () => { d.remove(); fini(); }; lot.animate([{ transform: 'scale(.2) rotate(-12deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: duree(420), easing: 'cubic-bezier(.2,1.4,.4,1)' }); b.focus({ preventScroll: true }); b.addEventListener('click', fermer);
    d.addEventListener('keydown', (e) => { if (e.key === 'Tab') e.preventDefault(); if (e.key === 'Escape') { e.stopPropagation(); fermer(); } }); if (genre === 'coffre') pause(400).then(() => lot.classList.add('sort'));
  });
}
async function ouvrirCoffre() {
  if (occupe || courant !== SOMMET) return; occupe = true; const objet = ouvrirCoffreTour(); if (!objet) { occupe = false; return; } // enregistrement refusé par le navigateur
  bulle.classList.add('loin-b'); vuP.k = 1; await glisser(0, 1, 900, (q) => { etat.coffre = doux(q); }); await pause(300); await montrerGain(ETAGES, objet); courant = etageActuel(); occupe = false; montrer(); bulle.classList.remove('loin-b');
}

// ---------- Les gestes ----------
tour.addEventListener('click', (e) => {
  const q = (s) => e.target.closest(s); e.stopPropagation(); if (tour.classList.contains('en-route')) { presse = true; return; }
  if (q('[data-suite]')) { surprise(); return interroger(true); } if (q('[data-reprendre]')) { coups = 0; coeurs = COEURS; heros.classList.remove('fatigue'); poserBete(); montrerPlaque(); return interroger(true); }
  if (occupe) return;
  if (q('[data-sortir]')) return sortir(); if (q('[data-abandon]')) { heros.classList.remove('fatigue'); return revenir().then(montrer); }
  if (q('[data-combattre]')) return combattre(); if (q('[data-ouvrir]')) return ouvrirCoffre(); if (q('.retour-moi')) return aller(Math.min(SOMMET, courant));
  const pl = q('[data-palier]'), c = q('[data-c]'); if (pl) return aller(+pl.dataset.palier);
  if (c && c.dataset.c !== classe) { classe = c.dataset.c; try { localStorage.setItem('mk-classe', classe); } catch { /* rien */ } fondu(true, 160).then(() => { rebatir(); montrer(); fondu(false, 380); }); }
});
addEventListener('keydown', (e) => { if (!ouvert) return; if (tour.classList.contains('en-route')) { presse = true; return; } if (e.key !== 'Escape' || occupe) return; if (enCombat) { heros.classList.remove('fatigue'); revenir().then(montrer); } else sortir(); });

// ---------- La taille ----------
function caler() {
  if (!ouvert) return; const haut = Math.max(0, zone.getBoundingClientRect().top), H = innerHeight - haut, larg = document.documentElement.clientWidth; tel = innerWidth < 900; tour.style.top = `${haut}px`; tour.dataset.forme = ui.dataset.forme = tel ? 'tel' : 'large';
  const L = tel ? 400 : 1240, k = tel ? Math.min(larg / 400, 1.5) : Math.min(larg / 1240, H / 650, 1.35); ui.style.cssText = `width:${L}px;height:${H / k}px;transform:translate(${(larg - L * k) / 2}px,0) scale(${k})`; monde.taille(larg, H, qualite, tel); neuf = 2; reveiller(); if (enCombat) calerCombat();
}
function calerCombat() {
  if (combat.hidden) return; const H = combat.clientHeight, larg = combat.clientWidth, L = tel ? 400 : 1240; scene.dataset.forme = tel ? 'tel' : 'large'; scene.style.width = `${L}px`;
  const base = Math.max(650, 478 + hud.offsetHeight + 30), k = tel ? Math.min(larg / L, 1.5) : Math.min(larg / L, (H - 14) / base, 1.35), libre = tel ? 0 : Math.min(260, Math.max(0, H / k - base));
  scene.style.setProperty('--d', `${libre}px`); scene.style.setProperty('--n', libre); scene.style.setProperty('--h', `${Math.max(H / k, base)}px`); scene.style.transform = `translate(${(larg - L * k) / 2}px,0) scale(${k})`;
  if (!prise && !heros.getAnimations().length) { const f = heros.getBoundingClientRect(), b = tour.getBoundingClientRect(); piedsY = 1 - 2 * (f.top + f.height * .842 - b.top) / b.height; }
}
new ResizeObserver(() => calerCombat()).observe(hud); addEventListener('resize', caler);
if (import.meta.env.DEV) globalThis.__tour = { gagner: () => { coups = coupsDe(courant).length - 1; return toucher(() => {}, ''); }, vitre: () => vitre, etat: () => ({ courant, vu, p, occupe, qualite, dedans: !!piece }) }; // pour les essais sur ordinateur, jamais en ligne
