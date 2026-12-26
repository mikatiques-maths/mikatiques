// La page Défis : un duel contre le monstre du jour, le boss de la semaine (l'énigme), et une carte à gagner pour chacun.
// Dessins : monstres.js et fonds.js ; le grand monstre de l'arène en 3D : anime.ts ; règles : rpg/duel.js ; questions : entrainement/defi.ts ; styles : styles/duel.css
import { icone } from '../data/icones';
import { questionDuel } from '../entrainement/defi';
import { u } from '../lib/url';
import { jourLocal } from '../rpg/experience.js';
import { RARETES } from '../rpg/duel.js';
import { lundi } from '../rpg/quetes.js';
import { dateFr, poserEnigme, type Enigme } from '../scripts/enigme';
import { remplir, verifier } from '../scripts/exercices';
import { frapper, lire, passerQuestion } from '../scripts/progression';
import { imageScene } from '../scripts/scene';
import { boss, cibleDuJour, lireClasse, plus, vaincu, vies, xpDe, type Cible } from './etat';
import { animer } from './anime';
import { BOSS } from './boss.js';
import { fond } from './fonds.js';
import { lieu, monstre, nomMonstre, secret } from './monstres.js';

const $ = <T extends HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!, $$ = <T extends HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const donnees = JSON.parse($('#donnees').textContent!) as { enigmes: (Enigme & { dessin: string })[]; cours: { id: string; niveau: string; titre: string; url: string }[] };
const JOURS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
const CHOC = '<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 4L120 62L176 30L144 86L198 100L144 118L172 172L118 142L100 198L82 142L26 172L56 118L2 100L56 84L26 30L82 62Z" fill="#ffd873" stroke="#2a1a12" stroke-width="7" stroke-linejoin="round"/></svg>';
const COURONNE = '<svg class="couronne" viewBox="0 0 100 60" aria-hidden="true"><path d="M8 54L2 14L28 32L50 4L72 32L98 14L92 54Z" fill="#ffce4a" stroke="#2a1a12" stroke-width="6" stroke-linejoin="round"/><circle cx="50" cy="40" r="7" fill="#cf3f2a" stroke="#2a1a12" stroke-width="4"/></svg>';
const COULEURS: Record<string, string> = { commun: '#8d9a76', rare: '#3f86c4', legendaire: '#e3a02a', boss: '#c8472b' };
const mouvement = matchMedia('(prefers-reduced-motion: reduce)'), attendre = (ms: number) => new Promise((r) => setTimeout(r, mouvement.matches ? 0 : ms)), duree = (ms: number) => (mouvement.matches ? 0 : ms);

const zone = $('#duel'), auj = jourLocal(), cetteSemaine = lundi(auj), classes = [...new Set(donnees.cours.map((c) => c.niveau))];
const debut = [lundi(donnees.enigmes[0]?.date ?? auj), cetteSemaine].sort()[0];
const SEMAINES: string[] = []; for (let s = cetteSemaine; s >= debut; s = plus(s, -7)) SEMAINES.push(s);
const nomSemaine = (s: string) => (s === cetteSemaine ? 'Cette semaine' : `Semaine du ${dateFr(s)}`);
let classe = lireClasse(classes), tel = false, occupe = false, bete: ReturnType<typeof animer> | undefined;
const cibles = (s: string) => [...JOURS.map((_, i) => cibleDuJour(plus(s, i), classe)), ...[boss(s, donnees.enigmes)].filter((x) => !!x)] as Cible[];
let choisi: Cible = (location.hash === '#boss' && boss(cetteSemaine, donnees.enigmes)) || cibleDuJour(auj, classe);
const semaine = () => lundi(choisi.jour), futur = (c: Cible) => !c.enigme && c.jour > auj, jourDe = (c: Cible) => (c.enigme ? 'Boss' : JOURS[(new Date(c.jour + 'T12:00:00').getDay() + 6) % 7]);
const rare = (c: Cible) => RARETES[c.rarete];
/** Une carte ; de dos tant qu'elle n'est pas gagnée. */
const carte = (c: Cible, dos = false) => `<span class="ct ${c.rarete} ${dos ? 'dos' : ''}">${dos ? `<b>?</b><span class="gemmes">${'<i></i>'.repeat(rare(c).vie)}</span>` : `<b>${nomMonstre(c.id)}</b><span class="art">${monstre(c)}</span><em>${rare(c).nom}</em>`}</span>`;

zone.innerHTML = `<div class="scene"><div class="fond"></div><div class="outils"><div class="a-gauche"><button type="button" data-album>${icone('succes')}<span>Mes cartes <b class="nb"></b></span></button><button type="button" class="vers-tour" data-tour>${icone('tour')}<span>La tour <b class="nb-tour"></b></span></button></div><button type="button" data-culture>${icone('cours')}<span>Minute culture</span></button></div>
  <nav class="fil-s" aria-label="Les monstres de la semaine"></nav><div class="piste"><div class="heros"><img class="garde" alt="Ton personnage, en garde" /><img class="frappe" alt="" /></div><div class="rival"><div class="corps"></div></div><div class="plaque"></div></div><section class="hud" aria-label="Le duel"></section></div>`;
const scene = $('.scene', zone), heros = $('.heros', zone), rival = $('.rival', zone), corps = $('.corps', zone), hud = $('.hud', zone), fil = $('.fil-s', zone), plaque = $('.plaque', zone);
// Deux images dans le même cadre : en garde, puis il frappe (avec son arme, ou ses poings)
for (const pose of ['garde', 'frappe']) imageScene(pose).then((b) => { if (b) $<HTMLImageElement>('.' + pose, heros).src = URL.createObjectURL(b); }).catch(() => { /* dessins pas arrivés : on combat sans lui */ });

// ---------- Ce qu'on voit ----------
interface Boss { titre: string; nuit: string; pal: string[][] }
const chef = () => (choisi.enigme ? (BOSS as unknown as Record<string, Boss>)[choisi.id] : undefined);
function paysage() {
  const nom = lieu(choisi), b = chef(), z = $('.fond', scene), signe = nom + tel + (b ? choisi.id : '');
  scene.toggleAttribute('data-boss', !!b);
  if (z.dataset.f === signe) return;
  if (z.dataset.f) z.animate([{ opacity: .25 }, { opacity: 1 }], duree(350)); // pas au premier affichage
  z.dataset.f = signe;
  z.innerHTML = fond(nom, tel) + (b ? `<svg class="tenebres" viewBox="0 0 3040 1200" aria-hidden="true"><radialGradient id="tenebres" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="${tel ? 'translate(1190 150) scale(330 290)' : 'translate(1850 300) scale(860 580)'}"><stop offset=".08" stop-color="#fff"/><stop offset="1" stop-color="${b.nuit}"/></radialGradient><rect width="3040" height="1200" fill="url(#tenebres)"/></svg><div class="lueurs">${'<i></i>'.repeat(16)}</div>` : '');
  $$('.lueurs i', z).forEach((e, i) => { e.style.cssText = `left:${(i * 37 + 11) % 100}%;top:${40 + (i * 23) % 55}%;animation-delay:-${(i * 1.7) % 6}s;scale:${.5 + (i * 7 % 10) / 10}`; });
}
function montrerFil() {
  const p = lire(), toutes = SEMAINES.flatMap(cibles).filter((c) => !futur(c));
  $('.nb', scene).textContent = `${toutes.filter((c) => vaincu(c, p)).length}/${toutes.length}`;
  fil.innerHTML = cibles(semaine()).map((c) => {
    const etat = vaincu(c, p) ? 'fait' : c.enigme ? 'boss' : c.jour > auj ? 'futur' : c.jour === auj ? 'auj' : 'manque';
    return `<button type="button" class="${etat}" style="--r:${COULEURS[c.rarete]}" data-cible="${c.cle}" ${etat === 'futur' ? 'disabled' : ''} aria-pressed="${c.cle === choisi.cle}" aria-label="${jourDe(c)}, ${rare(c).nom} : ${{ fait: 'vaincu', auj: 'à combattre', boss: 'à combattre', manque: 'à rattraper', futur: 'pas encore arrivé' }[etat]}"><span>${etat === 'fait' ? icone('fait') : monstre(c, true)}</span><b>${c.enigme ? 'Boss' : jourDe(c).slice(0, 3)}</b></button>`;
  }).join('');
}
function montrerPlaque() {
  const n = vies(choisi), { nom, vie } = rare(choisi);
  const b = chef();
  plaque.style.setProperty('--r', COULEURS[choisi.rarete]);
  if (b) scene.style.setProperty('--eclat', b.pal[Number(choisi.palette)][2]);
  plaque.innerHTML = `<div><b>${nomMonstre(choisi.id)}</b><em>${b?.titre ?? nom}</em></div><span class="vies" role="img" aria-label="${n} vie${n > 1 ? 's' : ''} sur ${vie}">${Array.from({ length: vie }, (_, i) => `<i class="${i < n ? '' : 'vide'}"></i>`).join('')}</span>`;
}
function poser(entree = false) {
  paysage(); montrerFil(); montrerPlaque();
  bete?.retirer();
  corps.innerHTML = monstre(choisi) + (choisi.rarete === 'legendaire' ? COURONNE : '');
  rival.className = `rival ${choisi.rarete} m-${choisi.id} ${vaincu(choisi) ? 'ko' : ''}`;
  const { vie } = rare(choisi); bete = animer(corps, choisi.id, !!choisi.enigme, vies(choisi) / vie);
  if (!vaincu(choisi)) bete.prevoir(1 / vie);
  interroger();
  if (entree && chef() && !vaincu(choisi)) return surgir();
  if (entree) rival.animate([{ transform: 'translateX(240px)' }, { transform: 'none' }], { duration: duree(380), easing: 'cubic-bezier(.2,1.2,.4,1)' });
}
/** L'entrée d'un boss : il tombe du ciel, le sol tremble, son nom claque. */
function surgir() {
  if (mouvement.matches) return;
  rival.animate([{ transform: 'translateY(-90px) scale(1.35)', opacity: 0 }, { transform: 'translateY(-60px) scale(1.25)', opacity: 1, offset: .35 }, { transform: 'scale(1.05, .93)', offset: .8 }, { transform: 'none' }], { duration: 560, easing: 'ease-in' });
  $('.piste', scene).animate([0, -9, 8, -6, 4, 0].map((y) => ({ transform: `translateY(${y}px)` })), { duration: 340, delay: 430 });
  plaque.animate([{ transform: 'scale(1.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, delay: 520, fill: 'backwards', easing: 'cubic-bezier(.2,1.4,.4,1)' });
}
const aGagner = () => { const xp = xpDe(choisi); return vaincu(choisi) ? 'Carte gagnée' : xp ? `${xp} XP et sa carte` : 'Sa carte à gagner, sans XP'; };
const entete = (titre: string) => `<header><div><h2 data-titre>${titre}</h2><p><span class="quand">${semaine() === cetteSemaine ? '' : `${nomSemaine(semaine())}. `}</span><span data-gain>${aGagner()}</span></p></div>${semaine() === cetteSemaine ? '' : '<button type="button" class="revenir" data-auj>Revenir à aujourd\'hui</button>'}${choisi.enigme ? '' : `<div class="classes" role="group" aria-label="Ma classe">${classes.map((c) => `<button type="button" data-classe="${c}" aria-pressed="${c === classe}">${c}</button>`).join('')}</div>`}</header>`;

// ---------- La question ----------
function interroger(suite = false) {
  if (vaincu(choisi)) {
    hud.innerHTML = `${entete(choisi.enigme ? choisi.enigme.titre : nomMonstre(choisi.id))}<div class="vaincu-l">${carte(choisi)}<p><b>${nomMonstre(choisi.id)} est vaincu.</b><br />${secret(choisi.id)}</p><button type="button" class="q-ok" data-album>Voir mes cartes</button></div>`;
  } else if (choisi.enigme) questionBoss(); else questionMonstre();
  caler();
  if (suite) { hud.querySelector<HTMLElement>('input')?.focus({ preventScroll: true }); $('.q-haut', hud)?.animate([{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }], duree(260)); }
}
function questionMonstre() {
  const cours = donnees.cours.filter((c) => c.niveau === classe), { vie } = rare(choisi), [coups, vues] = lire().duels[choisi.cle] ?? [0, 0];
  const x = questionDuel(classe, choisi.jour, cours.map((c) => c.id), vie, coups, vues), chapitre = cours.find((c) => c.id === x.modele.chapitre)!;
  hud.innerHTML = `${entete(chapitre.titre)}<form class="q" novalidate><div class="q-haut"><div class="q-texte">${vie > 1 ? `<small>Question ${coups + 1} sur ${vie}</small>` : ''}<div class="enonce"></div></div></div><div class="q-ligne"><div class="zone-reponse"></div><button class="q-ok">Attaquer</button></div><p class="q-dit feedback" aria-live="polite"></p><div class="correction" hidden><b>Correction</b><div></div></div><div class="q-aides"><button type="button" data-corr>Correction</button><a href="${chapitre.url}">Revoir le cours</a></div></form>`;
  const f = $<HTMLFormElement>('form', hud), dit = $('.q-dit', f), bouton = $<HTMLButtonElement>('.q-ok', f), dire = (t: string, c = '') => { dit.className = `q-dit ${c}`; dit.textContent = t; };
  remplir(f, x.question);
  let fini = false;
  const figer = () => { fini = true; $$<HTMLInputElement>('input', f).forEach((i) => { i.disabled = true; }); $('[data-corr]', f)?.remove(); };
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (occupe || fini) return;
    const juste = verifier(f, f);
    if (juste === null) return dire(x.question.choix ? 'Choisis une réponse, puis attaque.' : 'Écris ta réponse, puis attaque.');
    if (!juste) { dire('Il esquive ! Essaie encore, tu ne perds rien.', 'non'); f.querySelector<HTMLInputElement>('.champ')?.select(); return lancer(false); }
    occupe = true; figer(); bouton.disabled = true;
    const xp = xpDe(choisi);
    frapper(choisi.cle, chapitre.id);
    const reste = vies(choisi);
    dire(reste ? `Touché ! Encore ${reste}.` : 'Bravo, il est vaincu !', 'bon');
    await apresCoup(reste, xp);
  });
  $('[data-corr]', f).addEventListener('click', () => {
    if (occupe) return;
    passerQuestion(choisi.cle); // même après avoir rechargé la page, il aura une autre question
    figer(); bouton.remove(); dire('');
    f.classList.add('corrige');
    $('.correction', f).hidden = false;
    $('.q-ligne', f).insertAdjacentHTML('beforeend', '<button type="button" class="q-ok">Autre question</button>');
    const autre = $('.q-ok', f);
    autre.addEventListener('click', () => interroger(true));
    autre.focus({ preventScroll: true });
  });
}
function questionBoss() {
  const e = donnees.enigmes.find((x) => x.id === choisi.enigme!.id)!, passee = semaine() !== cetteSemaine;
  hud.innerHTML = `${entete(e.titre)}<div class="q"><div class="q-haut"><div class="illu">${e.dessin}</div><div class="q-texte" data-enonce></div></div><form class="q-ligne" data-form novalidate><label class="sr-only" for="rep-boss">Ta réponse</label><input class="champ" id="rep-boss" autocomplete="off" placeholder="?" /><button class="q-ok">Attaquer</button></form><p class="q-dit feedback" aria-live="polite" data-fb></p><div class="q-aides"><div data-indices></div><div data-solution hidden></div></div></div>`;
  let xp = xpDe(choisi);
  poserEnigme(hud, e, passee, {
    aide: () => { xp = xpDe(choisi); $('[data-gain]', hud).textContent = aGagner(); },
    reponse: (juste) => { if (!juste) lancer(false); else { occupe = true; $$<HTMLButtonElement>('form :is(input, button)', hud).forEach((x) => { x.disabled = true; }); apresCoup(0, xp); } },
  });
}
/** Le coup part, puis la question suivante ou la carte. */
async function apresCoup(reste: number, xp: number) {
  document.body.classList.add('assaut'); // les annonces attendent la fin du coup
  await lancer(true, reste ? 0 : xp, reste);
  montrerPlaque(); montrerFil();
  if (reste) { bete?.prevoir(1 / rare(choisi).vie); document.body.classList.remove('assaut'); await attendre(450); occupe = false; return interroger(true); }
  rival.classList.add('ko');
  await Promise.all([chute, attendre(850)]);
  await attendre(corps.classList.contains('en-3d') ? 500 : 0); // le temps de le voir à terre
  document.body.classList.remove('assaut');
  occupe = false;
  interroger();
  reveler(xp);
}

// ---------- L'attaque ----------
const cadre = (el: Element) => { const a = el.getBoundingClientRect(), s = scene.getBoundingClientRect(), k = s.width / scene.offsetWidth; return { x: (a.x - s.x) / k, y: (a.y - s.y) / k, l: a.width / k, h: a.height / k }; };
let chute: Promise<void> | undefined;
/** Le personnage fonce et frappe : le monstre est touché, ou l'esquive. reste : ses vies après le coup. */
async function lancer(touche: boolean, xp = 0, reste = 1) {
  chute = undefined;
  const recevoir = () => { if (reste) return bete?.toucher(reste / rare(choisi).vie); chute = bete?.tomber(); return corps.classList.contains('en-3d'); };
  if (mouvement.matches) { if (touche) recevoir(); return; }
  const h = cadre(heros), m = cadre(corps), a = m.x + m.l / 2, b = m.y + m.h / 2, t = tel ? 52 : 92;
  const portee = lire().personnage?.equipement?.baton ? .67 : .53, dx = m.x + m.l * .3 - h.x - h.l * portee; // où arrive le coup dans l'image
  const aller = heros.animate([{ transform: 'none' }, { transform: 'translateX(-22px)', offset: .35 }, { transform: `translate(${dx}px, ${tel ? 0 : -10}px)` }], { duration: 430, easing: 'ease-in', fill: 'forwards' });
  await attendre(360);
  heros.classList.add('tape');
  const retour = () => { heros.classList.remove('tape'); heros.animate([{ transform: `translateX(${dx}px)` }, { transform: `translate(${dx * .5}px, -34px)` }, { transform: 'none' }], { duration: 380, easing: 'ease-in-out' }); aller.cancel(); };
  if (!touche) {
    if (!bete?.esquiver()) corps.animate([{ transform: 'none' }, { transform: 'translate(34px, -46px) rotate(10deg)', offset: .4 }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' });
    await attendre(330); retour();
    return attendre(330);
  }
  await attendre(70);
  const l = t * 2.3, choc = Object.assign(document.createElement('div'), { className: 'choc-place', innerHTML: CHOC });
  choc.style.cssText = `left:${a - l / 2}px;top:${b - l / 2}px;width:${l}px`;
  scene.append(choc);
  choc.animate([{ transform: 'scale(.2)' }, { transform: 'scale(1.1) rotate(14deg)' }], 170);
  if (!recevoir()) corps.animate([{ transform: 'none' }, { transform: 'translateX(22px) rotate(9deg)' }, { transform: 'translateX(-10px)' }, { transform: 'none' }], 320);
  await attendre(260);
  choc.remove();
  retour();
  await attendre(300);
  if (!xp) return;
  const envol = Object.assign(document.createElement('b'), { className: 'envol', textContent: `+${xp} XP` });
  envol.style.cssText = `left:${Math.min(a, scene.offsetWidth - 90)}px;top:${Math.max(40, b - t)}px`;
  scene.append(envol);
  envol.animate([{ opacity: 0, translate: '0 20px' }, { opacity: 1, translate: '0 0', offset: .2 }, { opacity: 1, translate: '0 -24px', offset: .8 }, { opacity: 0, translate: '0 -50px' }], 2100).onfinish = () => envol.remove();
}

// ---------- Les feuilles : carte gagnée, album, minute culture ----------
function feuille(html: string, nom: string, nuit = true) {
  const d = Object.assign(document.createElement('div'), { className: `feuille ${nuit ? 'nuit' : ''}`, innerHTML: html }), avant = document.activeElement as HTMLElement | null, dessous = [...scene.children] as HTMLElement[];
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', nom);
  const deja = dessous.filter((e) => e.inert);
  dessous.forEach((e) => { e.inert = true; });
  const fermer = () => { d.remove(); dessous.forEach((e) => { e.inert = deja.includes(e); }); caler(); (avant?.isConnected ? avant : fil.querySelector<HTMLElement>('[aria-pressed="true"]'))?.focus({ preventScroll: true }); };
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); fermer(); } });
  d.addEventListener('click', (e) => { e.stopPropagation(); if (e.target === d || (e.target as Element).closest('.x')) fermer(); });
  scene.append(d);
  caler();
  $('.x', d).focus({ preventScroll: true });
  if (tel) d.scrollIntoView({ block: 'start', behavior: mouvement.matches ? 'auto' : 'smooth' });
  return { d, fermer };
}
/** La carte s'incline sous la souris. */
function incliner(z: HTMLElement) {
  const c = $('.ct', z);
  z.onpointermove = (e) => { if (mouvement.matches) return; const b = z.getBoundingClientRect(), x = (e.clientX - b.x) / b.width - .5, y = (e.clientY - b.y) / b.height - .5; c.style.setProperty('--rx', `${-y * 22}deg`); c.style.setProperty('--ry', `${x * 26}deg`); c.style.setProperty('--px', `${50 + x * 90}%`); };
  z.onpointerleave = () => ['--rx', '--ry', '--px'].forEach((v) => c.style.removeProperty(v));
}
function reveler(xp: number) {
  const titre = { commun: 'Nouvelle carte !', rare: 'Une carte rare !', legendaire: 'Carte légendaire !', boss: 'Le boss est à toi !' }[choisi.rarete];
  const { d, fermer } = feuille(`<div class="gain ${choisi.rarete}"><span class="rayons"></span><h2>${titre}</h2><div class="tilt">${carte(choisi)}</div><p>${xp ? `+${xp} XP. ` : ''}${secret(choisi.id)}</p><div><button type="button" class="q-ok x">Continuer</button><button type="button" class="q-ok clair">Mes cartes</button></div></div>`, titre);
  incliner($('.tilt', d));
  $('.tilt', d).animate([{ transform: 'perspective(900px) rotateY(540deg) scale(.2)' }, { transform: 'none' }], { duration: duree(900), easing: 'cubic-bezier(.15,.9,.3,1)' });
  $('.clair', d).addEventListener('click', () => { fermer(); album(); });
}
function album() {
  const p = lire(), toutes = SEMAINES.flatMap(cibles).filter((c) => !futur(c));
  const { d, fermer } = feuille(`<div class="album"><button type="button" class="x ferme-a" aria-label="Fermer">✕</button><header><h2>Mes cartes</h2><p>${Object.entries(RARETES).map(([r, { nom }]) => { const l = toutes.filter((c) => c.rarete === r); return `<span style="--r:${COULEURS[r]}">${nom} <b>${l.filter((c) => vaincu(c, p)).length}/${l.length}</b></span>`; }).join('')}</p></header>
    ${SEMAINES.map((s) => `<section><h3>${nomSemaine(s)}</h3><div>${cibles(s).map((c) => { const ok = vaincu(c, p); return `<button type="button" data-carte="${c.cle}" data-semaine="${s}" ${futur(c) ? 'disabled' : ''} aria-label="${ok ? nomMonstre(c.id) : futur(c) ? 'Pas encore arrivé' : 'Carte à gagner'}, ${rare(c).nom}, ${jourDe(c)}">${carte(c, !ok)}</button>`; }).join('')}</div></section>`).join('')}</div>`, 'Mes cartes');
  d.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-carte]'), c = b && cibles(b.dataset.semaine!).find((x) => x.cle === b.dataset.carte);
    if (!c) return;
    if (!vaincu(c)) { fermer(); return choisir(c); }
    const vue = feuille(`<div class="gain ${c.rarete}"><div class="tilt">${carte(c)}</div><p>${secret(c.id)}</p><div><button type="button" class="q-ok x">Fermer</button></div></div>`, nomMonstre(c.id));
    incliner($('.tilt', vue.d));
  });
}
/** La tour aux cent étages et sa 3D : chargées au premier clic seulement. */
async function versLaTour() {
  const bouton = $<HTMLButtonElement>('[data-tour]', scene);
  if (bouton.getAttribute('aria-busy')) return;
  bouton.setAttribute('aria-busy', 'true');
  try {
    if (!document.createElement('canvas').getContext('webgl2')) throw new Error('pas de 3D');
    const { ouvrirTour } = await import('../tour/jeu.js');
    await ouvrirTour({ bouton, dessous: scene, cours: donnees.cours, classe, fermer(c: string) { if (c !== classe) { classe = c; choisi = choisi.enigme ? choisi : cibleDuJour(choisi.jour, classe); } poser(); montrerTour(); caler(); } });
  } catch {
    feuille('<div class="culture"><button type="button" class="x" aria-label="Fermer">✕</button><h2>La tour ne s’ouvre pas</h2><p>Elle est en 3D : il faut une connexion et un appareil assez récent. Essaie plus tard, ou sur un autre appareil.</p></div>', 'La tour ne s’ouvre pas', false);
  } finally { bouton.removeAttribute('aria-busy'); }
}
const montrerTour = () => { $('.nb-tour', scene).textContent = `${lire().tour.n}/100`; };
function culture() {
  const textes = $$('#cultures > article'), t = textes[(SEMAINES.length - 1 - SEMAINES.indexOf(semaine())) % textes.length];
  if (t) feuille(`<div class="culture"><button type="button" class="x" aria-label="Fermer">✕</button>${t.innerHTML}</div>`, 'Minute culture', false);
}

// ---------- Les gestes ----------
function choisir(c: Cible) { if (!occupe) { choisi = c; poser(true); } }
scene.addEventListener('click', (e) => {
  if (occupe) return;
  const cible = e.target as Element, b = cible.closest<HTMLElement>('[data-cible]'), c = cible.closest<HTMLElement>('[data-classe]');
  if (cible.closest('[data-album]')) album();
  else if (cible.closest('[data-culture]')) culture();
  else if (cible.closest('[data-tour]')) versLaTour();
  else if (cible.closest('[data-auj]')) choisir(cibleDuJour(auj, classe));
  else if (b) { choisir(cibles(semaine()).find((x) => x.cle === b.dataset.cible)!); fil.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus({ preventScroll: true }); }
  else if (c) {
    classe = c.dataset.classe!;
    try { localStorage.setItem('mk-classe', classe); } catch { /* rien */ }
    choisi = cibleDuJour(choisi.jour, classe);
    poser();
    hud.querySelector<HTMLElement>(`[data-classe="${classe}"]`)?.focus({ preventScroll: true });
  }
});

// ---------- La taille ----------
function caler() {
  const petit = innerWidth < 900, L = petit ? 400 : 1240, large = document.documentElement.clientWidth, haut = innerHeight - zone.getBoundingClientRect().top - scrollY;
  if (petit !== tel || !scene.dataset.forme) { tel = petit; scene.dataset.forme = tel ? 'tel' : 'large'; paysage(); }
  scene.style.width = `${L}px`;
  const k = tel ? Math.min(large / L, 1.5) : Math.min(large / L, (haut - 24) / 650, 1.35), feuilles = $$('.feuille > div', scene).map((f) => (tel ? f.offsetHeight + 40 : 0)), 
    base = Math.max(650, 436 + hud.offsetHeight + 14), libre = tel ? 0 : Math.min(260, Math.max(0, haut / k - base)), H = Math.max(tel ? scene.offsetHeight : base + libre, ...feuilles);
  scene.style.setProperty('--d', `${libre}px`); scene.style.setProperty('--n', `${libre}`);
  scene.style.setProperty('--h', `${H}px`);
  scene.style.transform = `translate(${(large - L * k) / 2}px, 0) scale(${k})`;
  zone.style.height = `${tel ? H * k + 24 : libre < 260 ? Math.max(haut, H * k) : H * k}px`;
}
poser(!!choisi.enigme);
montrerTour();
caler();
if (location.hash === '#tour') versLaTour();
addEventListener('resize', caler);
document.fonts.ready.then(() => { caler(); setTimeout(() => { scene.dataset.pret = ''; }, 300); }); // ensuite, tout glisse au lieu de sauter
new ResizeObserver(caler).observe(hud);
addEventListener('hashchange', () => { const b = location.hash === '#boss' && boss(cetteSemaine, donnees.enigmes); if (b) choisir(b); });
