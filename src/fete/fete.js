// La fête foraine (page Jeux) : le personnage de l'élève se promène de stand en stand, parmi des visiteurs. Dessins : dessins.js ; places : plan.js ; jeux : jeux/<id>.js ; styles : styles/fete.css.
import { enregistrerRecord, lire } from '../scripts/progression';
import { suivre as battre } from '../scripts/rythme';
import { LARGEUR, MUR, NB_STANDS, PAS, SOL, milieu, place, vue } from './plan.js';
import { Perso, calme, chargerPlanche, pause } from './perso.js';
import { hasard, melanger } from './questions.js';

const JEUX = import.meta.glob('./jeux/*.js'); // un jeu n'est chargé que si on y joue
const fete = document.querySelector('.fete'), $ = (s, dans = fete) => dans.querySelector(s), $$ = (s) => [...fete.querySelectorAll(s)];
const foire = $('.foire'), monde = $('.monde'), pancarte = $('.pancarte'), ecran = $('.jeu-fete'), boutons = $$('.barre-fete button'), stands = $$('.stand'), affiches = $$('.affiche');
const DERNIER = NB_STANDS, FIN = MUR - 130; // DERNIER : la palissade ; FIN : les visiteurs ne vont pas plus loin, ils cacheraient les affiches
let K = 1, H = 850;

// ---------- La taille : tout est dessiné sur 850 de haut (470 de large au moins), puis ajusté à l'écran, sans jamais devenir géant ----------
const entete = document.querySelector('.site-head');
function mesurer() {
  fete.style.setProperty('--entete', `${entete.offsetHeight}px`);
  K = Math.max(.72, foire.clientWidth / LARGEUR, Math.min(1.15, foire.clientHeight / 850, foire.clientWidth / 470)); H = foire.clientHeight / K;
  fete.style.setProperty('--k', K);
  $('.piste').style.width = `${LARGEUR * K}px`;
  monde.style.height = `${H}px`;
}

// ---------- Le personnage et la caméra ----------
const ySol = () => H - SOL + 78, perso = new Perso(monde, 172);
perso.el.insertAdjacentHTML('beforeend', '<b class="toi">Toi</b>');
let cam = 0, suivi = false, cible = 0, enRoute = false;
const cadrer = () => { foire.scrollLeft = cam * K - foire.clientWidth / 2; };
/** La caméra rejoint doucement le personnage, puis le stand. L'élève peut aussi faire défiler lui-même : elle le laisse faire. */
function filmer() {
  if (!suivi) return;
  const but = enRoute ? perso.x : vue(cible);
  cam += (but - cam) * (calme.matches ? 1 : .09);
  cadrer();
  if (!enRoute && Math.abs(but - cam) < .5) suivi = false; else requestAnimationFrame(filmer);
}
const suivre = () => { if (!suivi) { suivi = true; requestAnimationFrame(filmer); } };
for (const geste of ['wheel', 'pointerdown']) foire.addEventListener(geste, () => { if (!enRoute) suivi = false; }, { passive: true });
foire.addEventListener('scroll', () => { if (!suivi) cam = (foire.scrollLeft + foire.clientWidth / 2) / K; for (const plan of $$('.plan')) plan.style.transform = `translateX(${-foire.scrollLeft * plan.dataset.f}px)`; }, { passive: true });

function marcher(x, court) {
  const but = cible, x0 = perso.x, duree = Math.abs(x - x0) / (court ? 640 : 290) * 1000, debut = performance.now();
  if (calme.matches) { perso.poser(x, ySol()); return; }
  perso.avancer(court, x < x0);
  return new Promise((fini) => { const image = (t) => { const k = Math.min(1, Math.max(0, t - debut) / duree); perso.poser(x0 + (x - x0) * k, ySol()); if (k < 1 && cible === but) requestAnimationFrame(image); else fini(); }; requestAnimationFrame(image); });
}
function annoncer(id) {
  for (const a of $$('[data-annonce]')) a.hidden = a.dataset.annonce !== id;
  const records = Object.entries(lire().records).filter(([jeu]) => jeu === id || jeu.startsWith(`${id}-`)).map(([, r]) => r), record = Math.max(0, ...records), case_ = $(`[data-annonce="${id}"] [data-record]`);
  if (case_) { case_.hidden = !record; case_.textContent = `Ton record : ${record} point${record > 1 ? 's' : ''}`; }
  for (const a of affiches) a.setAttribute('aria-pressed', a.dataset.projet === id);
  pancarte.classList.add('vu');
}
/** Va au stand i : en marchant s'il est juste à côté, en courant sinon. Changer d'avis en route est possible. */
async function aller(i) {
  cible = Math.max(0, Math.min(DERNIER, i));
  pancarte.classList.remove('vu');
  stands.forEach((s, k) => s.classList.toggle('ici', k === cible));
  boutons.forEach((b, k) => (k === cible ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  affiches.forEach((a) => { a.tabIndex = cible === DERNIER ? 0 : -1; });
  suivre();
  if (enRoute) return;
  enRoute = true;
  while (Math.abs(perso.x - place(cible)) > 2) await marcher(place(cible), Math.abs(place(cible) - perso.x) > PAS * 1.3);
  enRoute = false;
  perso.montrer('face');
  suivre();
  annoncer(boutons[cible].dataset.id);
  visiteurs.forEach((v) => v.ceder());
}
monde.addEventListener('click', async (e) => {
  const stand = e.target.closest('.stand'), affiche = e.target.closest('.affiche');
  if (stand) { const i = stands.indexOf(stand); if (i === cible && !enRoute && stand.dataset.jouable) jouer(stand.dataset.id); else aller(i); }
  if (affiche) { if (cible !== DERNIER || enRoute) await aller(DERNIER); if (cible === DERNIER) annoncer(affiche.dataset.projet); }
});
$('.barre-fete').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) aller(boutons.indexOf(b)); });
addEventListener('keydown', (e) => {
  if (!ecran.hidden) { if (e.key === 'Escape') quitter(); return; }
  if (!['ArrowRight', 'ArrowLeft'].includes(e.key) || !(document.activeElement === document.body || fete.contains(document.activeElement))) return;
  e.preventDefault();
  aller(cible + (e.key === 'ArrowRight' ? 1 : -1));
});

// ---------- Les visiteurs : entre les stands et le personnage, jamais devant lui ----------
const VUES = { face: 0, dos: 1, salut: 2 }, MOTS = ['Salut !', 'Bonne chance !', 'On fait la course ?', "J'adore cette fête !", 'Tu as fait sonner la cloche ?', "J'ai battu mon record !", 'Trop belle, ta tenue !', 'On fait un memory ?'];
let visiteurs = [];
/** Un visiteur peut passer devant un stand, mais il s'arrête à côté : on doit toujours voir le jeu. */
const aCote = (x) => { for (let i = 0; i < NB_STANDS; i++) { const d = x - milieu(i); if (Math.abs(d) < 112) return milieu(i) + (d < 0 ? -1 : 1) * hasard(112, 146); } return x; };
class Visiteur {
  constructor(numero, x) {
    this.prof = Math.random();
    this.el = Object.assign(document.createElement('div'), { className: 'visiteur' });
    this.el.style.cssText = `--h:${124 + this.prof * 12}px;--bande:url(${fete.dataset.images}${numero}.webp);z-index:${3 + (this.prof > .5)}`;
    this.el.innerHTML = '<i></i><button type="button" tabindex="-1" aria-label="Saluer un visiteur"></button>';
    this.el.lastElementChild.onclick = (e) => { e.stopPropagation(); this.saluer(); };
    monde.append(this.el);
    this.poser(x);
  }
  montrer(vue) { this.el.style.setProperty('--vue', VUES[vue]); }
  y() { return H - SOL + 22 + this.prof * 26; }
  poser(x) { this.x = x; this.el.style.transform = `translate(${x}px,${this.y()}px)`; }
  async aller(x) {
    this.occupe = true;
    this.el.classList.add('marche'); this.el.classList.toggle('gauche', x < this.x);
    const sens = Math.sign(x - this.x);
    await new Promise((fini) => {
      let avant = performance.now(), arret = false; this.trajet = { pause() { arret = true; }, play() { arret = false; } };
      const finir = battre((t) => { const pas = arret ? 0 : Math.min(200, t - avant) * .046; avant = t; if (Math.abs(x - this.x) <= pas) { finir(); fini(); } else if (pas) this.poser(this.x + sens * pas); }); // au rythme calme du site : 46 px par seconde
    });
    this.trajet = null; this.poser(x); this.el.classList.remove('marche', 'gauche'); this.occupe = false;
  }
  /** Le personnage de l'élève arrive : le visiteur lui laisse la place, puis le salue. */
  ceder() { if (this.occupe || calme.matches || Math.abs(this.x - perso.x) > 66) return; this.aller(cible < DERNIER && hasard(0, 1) ? milieu(cible) - hasard(112, 160) : Math.min(FIN, perso.x + hasard(68, 104))).then(() => this.saluer()); }
  async saluer() {
    if (this.salue || (this.occupe && !this.trajet)) return;
    const marchait = this.trajet;
    this.salue = this.occupe = true;
    if (marchait) { marchait.pause(); this.el.classList.remove('marche'); }
    this.montrer('salut');
    const ecart = this.x - perso.x, cote = Math.abs(ecart) > 130 ? 50 : ecart > 0 ? 14 : 86; // près du personnage, la bulle part de l'autre côté
    this.el.insertAdjacentHTML('beforeend', `<span class="bulle" style="--cote:${cote}%">${MOTS[hasard(0, MOTS.length - 1)]}</span>`);
    await pause(2000);
    this.el.lastElementChild.remove(); this.montrer('face'); this.salue = false;
    if (!marchait) this.occupe = false; else if (this.trajet === marchait) { this.el.classList.add('marche'); marchait.play(); }
  }
  async vivre() {
    this.montrer(Math.random() < .4 ? 'dos' : 'face');
    for (;;) {
      await pause(hasard(1500, 7000));
      if (this.occupe || !ecran.hidden || document.hidden || calme.matches) continue;
      if (Math.random() < .3) { this.montrer(Math.random() < .6 ? 'dos' : 'face'); continue; }
      const x = aCote(Math.max(80, Math.min(FIN, this.x + (hasard(0, 1) ? 1 : -1) * hasard(120, 450))));
      if (Math.abs(x - perso.x) < 67) continue;
      await this.aller(x);
      this.montrer(Math.random() < .5 ? 'dos' : 'face');
    }
  }
}

// Le train du grand huit : son mouvement est écrit dans le dessin (animateMotion) et ferait repeindre tout le ciel sans arrêt. Il suit donc le rythme calme du site.
const grandHuit = $('svg:has(animateMotion)');
grandHuit.pauseAnimations();
if (!calme.matches) battre((t) => { if (ecran.hidden) grandHuit.setCurrentTime(t / 1000); });

// ---------- Feux d'artifice : la nuit, et pour fêter une réussite ----------
function feu(dans) {
  const couleur = ['#ffe08a', '#ff9d7a', '#9fe0d4', '#e6a8dc'][hasard(0, 3)], r = 90 * Math.max(.8, K), s = document.createElement('div');
  s.className = 'feu'; s.style.cssText = `left:${hasard(12, 88)}%;top:${hasard(8, 30)}%`;
  s.innerHTML = `<svg>${Array.from({ length: 14 }, (_, i) => `<path stroke="${couleur}" d="M0 0 ${Math.cos(i * Math.PI / 7) * r} ${Math.sin(i * Math.PI / 7) * r}"/>`).join('')}</svg>`;
  dans.append(s);
  setTimeout(() => s.remove(), 1400);
}
const feter = () => { if (!calme.matches) for (let i = 0; i < 6; i++) setTimeout(() => feu($('.scene-jeu')), i * 180); };
(async () => { for (;;) { await pause(hasard(3500, 7500)); if (!calme.matches && !document.hidden && ecran.hidden && document.documentElement.dataset.theme === 'dark') { feu($('.ciel')); await pause(350); feu($('.ciel')); } } })();

// ---------- Jouer ----------
let arreter = null, partie = 0;
async function jouer(id) {
  const numero = ++partie, scene = $('.scene-jeu'), info = $('.info-jeu');
  scene.innerHTML = ''; info.textContent = '';
  $('h2', ecran).textContent = $(`[data-annonce="${id}"] h2`).textContent;
  ecran.hidden = false; $('.promenade').inert = true;
  $('.quitter').focus({ preventScroll: true });
  if (!calme.matches) ecran.animate([{ clipPath: 'circle(0 at 50% 60%)' }, { clipPath: 'circle(120% at 50% 60%)' }], { duration: 450, easing: 'ease-out' });
  const [{ default: lancer }, planche] = await Promise.all([JEUX[`./jeux/${id}.js`](), chargerPlanche()]).catch(() => { scene.innerHTML = '<p class="carton echec">Le jeu n’a pas pu se charger. Vérifie ta connexion, puis réessaie.</p>'; return [{}]; });
  if (numero !== partie || !lancer) return; // il a déjà quitté
  arreter = lancer({ scene, planche, feter, grandeur: Math.min(1.7, Math.max(1, K)), dire: (texte) => { info.textContent = texte; }, record: (points, cle = id) => enregistrerRecord(cle, points), recordActuel: (cle = id) => lire().records[cle] ?? 0 }) ?? null;
}
function quitter() {
  partie++; arreter?.(); arreter = null;
  ecran.hidden = true; $('.promenade').inert = false; $('.scene-jeu').innerHTML = '';
  annoncer(boutons[cible].dataset.id); // le record a pu changer
  $('[data-jouer]:not([hidden] *)', pancarte)?.focus({ preventScroll: true });
}
pancarte.addEventListener('click', (e) => { const b = e.target.closest('[data-jouer]'); if (b) jouer(b.dataset.jouer); });
$('.quitter').addEventListener('click', quitter);

// ---------- Départ ----------
const parAdresse = () => boutons.findIndex((b) => b.dataset.id === location.hash.slice(1));
mesurer();
perso.poser(parAdresse() > 0 ? place(parAdresse()) - 260 : 156, ySol());
cam = Math.max(perso.x, foire.clientWidth / K / 2); cadrer();
visiteurs = melanger(Array.from({ length: 40 }, (_, i) => i)).slice(0, 12).map((numero, i, t) => new Visiteur(numero, aCote(260 + (i + .15 + Math.random() * .7) * (FIN - 280) / t.length)));
visiteurs.forEach((v) => v.vivre());
new ResizeObserver(() => { mesurer(); perso.poser(perso.x, ySol()); suivre(); visiteurs.forEach((v) => v.poser(v.x)); // la hauteur du sol a changé
}).observe(foire);
new ResizeObserver(mesurer).observe(entete);
addEventListener('hashchange', () => { if (parAdresse() >= 0) { if (!ecran.hidden) quitter(); aller(parAdresse()); } });
addEventListener('progression', () => { if (ecran.hidden && !enRoute && cible !== DERNIER) annoncer(boutons[cible].dataset.id); });
chargerPlanche().catch(() => {}).then(() => { perso.el.classList.add('pret'); aller(Math.max(0, parAdresse())); }); // sans ses images, la fête reste utilisable
