// La fenêtre « Quêtes et coffres » : le personnage au centre, ses quêtes, son coffre, et en grand ses exploits et ses chapitres.
// Des images et des chiffres, et une seule phrase à la fois : celle de l'élément touché. Ouverte par layouts/Base.astro ; styles : styles/aventure.css
import '../styles/aventure.css';
import { icone, type NomIcone } from '../data/icones';
import { u } from '../lib/url';
import { TROPHEES } from '../cadres/regles.js';
import { COFFRES, CHANCES, coffresDuJour, restants } from '../rpg/coffres.js';
import { dessinerCoffre } from '../rpg/dessin/coffre.js';
import { etatNiveau, jourLocal, totalXp } from '../rpg/experience.js';
import { EXPLOITS, accorder, titrePorte } from '../rpg/exploits.js';
import { OBJETS, pieceDeQuete } from '../rpg/objets.js';
import { RECOMPENSES, actualiser, avancee, quetesDuJour, quetesSemaine } from '../rpg/quetes.js';
import { BADGES, lire, ouvrirCoffre, porterTitre } from './progression';
import { imageScene } from './scene';

export type Partie = '' | 'quetes' | 'coffres' | 'exploits' | 'progression';
interface Chapitre { id: string; titre: string; url: string; signe: string; couleur: string; exos: string[] }
const $ = <T extends HTMLElement>(s: string, r: ParentNode) => r.querySelector<T>(s)!, $$ = <T extends HTMLElement>(s: string, r: ParentNode) => [...r.querySelectorAll<T>(s)];
const fr = (n: number) => n.toLocaleString('fr-FR'), s = (n: number) => (n > 1 ? 's' : ''), attr = (t: string) => t.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const calme = matchMedia('(prefers-reduced-motion: reduce)'), attendre = (ms: number) => new Promise((r) => setTimeout(r, calme.matches ? 0 : ms));
const COULEURS: Record<string, string> = { commun: '#a59c8c', rare: '#4f8fc0', épique: '#9a5ac8', légendaire: '#e0a02c' };
const LOGOS: Record<string, NomIcone> = { exercices: 'entrainer', volonte: 'de', calcul: 'eclair', parties: 'jeux', chapitres: 'cours', jours: 'dates', enigmes: 'bouclier', monstres: 'defi', legendaires: 'etoile', bestiaire: 'loupe', semaines: 'fiche', fete: 'jeux', niveau: 'progression', collection: 'sac', quetes: 'quetes' };
const OU: Record<string, string> = { exercices: '/niveaux/', volonte: '/entrainement/', calcul: '/jeux/#calcul-mental', parties: '/jeux/#calcul-mental', chapitres: '/niveaux/', jours: '/entrainement/' };
const objets = OBJETS as Record<string, { nom: string; rarete?: string }>, image = (id: string) => `<img src="${u(`/objets/${id}.webp`)}" alt="" loading="lazy" draggable="false" />`;
const signe = (x: string) => (x.startsWith('M') ? `<svg class="signe-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="${x}" /></svg>` : x);
/** Un dessin entouré d'un anneau qui se remplit (part : de 0 à 1). */
const anneau = (part: number, dedans: string, taille: number, couleur = '#f2c14e') => `<span class="an" style="--t:${taille}px;--c:${couleur}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" />${part > 0 ? `<circle class="p" cx="50" cy="50" r="45" pathLength="100" stroke-dasharray="${Math.min(1, part) * 100} 200" />` : ''}</svg><span>${dedans}</span></span>`;
/** La phrase d'un élément : montrée au survol ; « lien » ajoute un bouton quand on le touche. */
const dit = (texte: string, lien?: [string, string]) => `data-dit="${attr(texte)}" ${lien ? `data-lien="${attr(lien[0])}" data-lien-texte="${attr(lien[1])}"` : ''}`;

let chapitres: Chapitre[] | undefined, fenetre: HTMLDialogElement | null = null;

export async function ouvrirAventure(partie: Partie, depart?: Element | null) {
  if (fenetre) return;
  chapitres ??= await fetch(u('/aventure.json')).then((r) => (r.ok ? r.json() : [])).catch(() => []);
  const d = fenetre = Object.assign(document.createElement('dialog'), { className: 'av', innerHTML: '<div class="av-scene"><button type="button" class="fermer-l" aria-label="Fermer">✕</button><button type="button" class="retour-l" aria-label="Retour" hidden>←</button><div class="l-corps"></div><footer></footer></div>' });
  d.setAttribute('aria-label', 'Quêtes et coffres');
  document.body.append(d);
  const scene = $('.av-scene', d), corps = $('.l-corps', d), pied = $('footer', d), retour = $('.retour-l', d);
  let ici: Partie = partie, semaine = false, repos = '', occupe = false, choisie = '', heros = '', tel = false;

  // ---------- Ce qu'on montre ----------
  function rendu(): { phrase: string; corps: string } {
    const p = lire(), jour = jourLocal(), c = p.coffres, compteurs = actualiser(p.quetes, jour), xp = etatNiveau(totalXp(p.gains)), perso = p.personnage as { titre?: string } | undefined, manque = COFFRES.exercices - c.avance;
    const liste = (semaine ? quetesSemaine(jour) : quetesDuJour(jour)) as { id: string; mesure: string; but: number; texte: string }[], compteur = semaine ? compteurs.semaine : compteurs.jour, gain = semaine ? RECOMPENSES.semaine : RECOMPENSES.jour;
    const fait = (q: { id: string }) => (compteur.payees as string[]).includes(q.id), phraseQuete = (q: { id: string; texte: string }) => `<b>${q.texte}.</b> ${fait(q) ? "C'est fait !" : `Tu gagnes ${gain} XP.`}`;
    const quete = (q: (typeof liste)[number], taille: number) => { const n = avancee(compteur, q); return `<button type="button" class="q-l ${fait(q) ? 'fait' : ''}" ${dit(phraseQuete(q), fait(q) ? undefined : [OU[q.mesure], "J'y vais"])} aria-label="${attr(`${q.texte} : ${n} sur ${q.but}`)}">${anneau(n / q.but, icone(fait(q) ? 'fait' : LOGOS[q.mesure]), taille, fait(q) ? '#8fbf5f' : undefined)}<b class="n-l">${n}<small>/${q.but}</small></b></button>`; };
    const prochaine = liste.find((q) => !fait(q)), phraseDuJour = prochaine ? phraseQuete(prochaine) : 'Toutes ces quêtes sont réussies. Bravo !';
    const bascule = `<div class="bascule-l" role="group" aria-label="Quêtes"><button type="button" data-semaine="" aria-pressed="${!semaine}">Aujourd'hui</button><button type="button" data-semaine="1" aria-pressed="${semaine}">Semaine</button></div>`;
    const phraseCoffre = c.fermes ? `<b>${c.fermes} coffre${s(c.fermes)}</b> à ouvrir !` : !restants(p.objets).length ? 'Ta collection est complète !' : coffresDuJour(c, jour) ? `<b>Encore ${manque} exercice${s(manque)}</b> pour gagner un coffre.` : "Tu as gagné tous les coffres d'aujourd'hui.";
    const pas = `<div class="pas-l" role="img" aria-label="${c.avance} exercice${s(c.avance)} sur ${COFFRES.exercices} vers le prochain coffre" ${dit(phraseCoffre)}>${Array.from({ length: COFFRES.exercices }, (_, i) => `<i class="${i < c.avance ? 'x' : ''}"></i>`).join('')}</div>`;
    const coffre = `<div class="coffre-l"><b class="pastille-l" ${c.fermes ? '' : 'hidden'}>${c.fermes}</b><div class="tresor" style="--magie:#ffd36b">${dessinerCoffre('av-')}<div class="sortis"></div></div></div><button type="button" class="or-l" data-ouvrir ${c.fermes ? '' : 'disabled'}>${c.fermes ? 'Ouvrir' : 'Aucun coffre'}</button>${pas}`;
    const familles = EXPLOITS.map((f: any) => { const v = f.valeur(p) as number, paliers = (f.paliers as [number, string, string?, string?][]).map(([n, titre, objet, cadre]) => ({ id: `${f.id}-${n}`, n, titre: accorder(titre, perso), objet, cadre, secret: !!f.secret, fait: v >= n })); return { ...f, v, paliers, suivant: paliers.find((x) => !x.fait) ?? paliers.at(-1)! }; });
    const niveau = `<b>Niveau ${xp.niveau}.</b> ${xp.max ? 'Tu es au sommet !' : `Encore ${fr(xp.pourMonter - xp.dansNiveau)} XP pour le suivant.`}`;

    if (ici === 'quetes') { const piece = pieceDeQuete(p.objets); return { phrase: phraseDuJour, corps: `<div class="g-quetes-l ${semaine ? 'semaine' : ''}">${bascule}<div>${liste.map((q) => quete(q, semaine ? 178 : 226)).join('')}</div>${semaine ? `<p class="prix-l" tabindex="0" ${dit(`<b>Les trois réussies ?</b> Tu gagnes un coffre${piece ? ` et ${objets[piece].nom}` : ''}.`)}>${icone('quetes')}${piece ? `<i>+</i>${image(piece)}` : ''}</p>` : ''}</div>` }; }
    if (ici === 'coffres') {
      const collection = Object.entries(objets).filter(([, o]) => o.rarete), a = (id: string) => !!p.objets[id];
      return { phrase: phraseCoffre, corps: `<div class="g-coffres-l"><div>${coffre}</div><div class="coll-l"><div>${Object.keys(CHANCES).map((r) => { const l = collection.filter(([, o]) => o.rarete === r), n = l.filter(([id]) => a(id)).length; return `<span tabindex="0" ${dit(`<b>Objets ${r}s :</b> ${n} trouvé${s(n)} sur ${l.length}.`)}>${anneau(n / l.length, `<b>${n}</b>`, 84, COULEURS[r])}</span>`; }).join('')}</div>
        <ul tabindex="0" aria-label="Ma collection">${collection.sort(([x], [y]) => Number(a(y)) - Number(a(x))).map(([id, o]) => `<li class="${a(id) ? '' : 'manque'}" style="--r:${COULEURS[o.rarete!]}" ${dit(a(id) ? `<b>${o.nom}</b>` : 'Pas encore trouvé.')}>${image(id)}</li>`).join('')}</ul></div></div>` };
    }
    if (ici === 'exploits') {
      const secrets = familles.filter((f) => f.secret), v = secrets.filter((f) => f.v).length, porte = titrePorte(p);
      const groupes = [...familles.filter((f) => !f.secret), { id: 'secrets', court: 'Secrets', nom: 'Secrets', aide: 'Six exploits cachés. Touche un point d’interrogation pour avoir un indice.', v, paliers: secrets.flatMap((f) => f.paliers), suivant: { n: secrets.length } }];
      const fini = (f: any) => f.paliers.every((y: any) => y.fait), f = groupes.find((x) => x.id === choisie) ?? [...groupes].filter((x) => !fini(x)).sort((a, b) => b.v / b.suivant.n - a.v / a.suivant.n)[0] ?? groupes[0];
      const medaille = (y: any) => `<button type="button" class="med-l ${y.fait ? 'fait' : ''} ${y.fait && perso?.titre === y.id ? 'porte' : ''}" data-exploit="${y.id}" aria-label="${attr(y.secret && !y.fait ? 'Exploit secret' : `${y.titre}, ${y.fait ? 'gagné' : 'à gagner'}`)}"><span>${y.secret && !y.fait ? '?' : y.objet ? image(y.objet) : y.cadre ? `<img src="${u(`/cadres/trophees-${y.cadre}.svg`)}" alt="" draggable="false" />` : icone('succes')}</span>${y.secret ? '' : `<small>${fr(y.n)}</small>`}</button>`;
      return { phrase: choisie ? `<b>${f.nom}.</b> ${f.aide}` : porte ? `Tu portes le titre <b>« ${porte} »</b>` : `<b>${f.nom}.</b> ${f.aide}`, corps: `<div class="g-exploits-l"><div>${groupes.map((x) => `<button type="button" class="q-l ${fini(x) ? 'fait' : ''}" data-famille="${x.id}" aria-pressed="${x === f}" aria-label="${attr(`${x.nom} : ${fr(x.v)} sur ${fr(x.suivant.n)}`)}">${anneau(x.v / x.suivant.n, x.id === 'secrets' ? '<b>?</b>' : icone(LOGOS[x.id]), 104, fini(x) ? '#8fbf5f' : undefined)}<b class="n-l">${fr(x.v)}<small>/${fr(x.suivant.n)}</small></b><span class="nom-l">${x.court}</span></button>`).join('')}</div><section aria-label="${attr(f.nom)}">${f.paliers.map(medaille).join('')}</section></div>` };
    }
    if (ici === 'progression') return { phrase: niveau, corps: `<div class="g-prog-l"><div><span tabindex="0" ${dit(niveau)}>${anneau(xp.max ? 1 : xp.dansNiveau / xp.pourMonter, `<b>${xp.niveau}</b>`, 236)}</span><ul class="tamp-l">${BADGES.map((b) => { const ok = b.test(p); return `<li tabindex="0" class="${ok ? 'a' : ''}" ${dit(`<b>${b.nom}</b> ${b.texte}.`)}>${icone('succes')}<span class="sr-only">${b.nom}, ${ok ? 'gagné' : 'à gagner'}</span></li>`; }).join('')}</ul></div>
      <ul class="chaps-l">${chapitres!.map((x) => { const n = x.exos.filter((e) => p.reussis[e]).length, fini = !!p.travailles[x.id]; return `<li><button type="button" class="couv-l" style="--c:${x.couleur};--p:${x.exos.length ? (100 * n) / x.exos.length : 0}%" ${dit(`<b>${x.titre}.</b> ${n} exercice${s(n)} sur ${x.exos.length}${fini ? ', chapitre travaillé' : ''}.`, [x.url, 'Ouvrir'])} aria-label="${attr(x.titre)}"><span>${signe(x.signe)}</span>${fini ? `<i>${icone('fait')}</i>` : p.favoris.includes(x.id) ? `<i>${icone('coeur')}</i>` : ''}</button></li>`; }).join('')}</ul>
      <nav><button type="button" data-reglage="historique">${icone('dates')}Historique</button><button type="button" data-reglage="gagner">${icone('etoile')}Gagner de l'XP</button><button type="button" data-reglage="sauvegarde">${icone('controle')}Sauvegarde</button></nav></div>` };
    const gagnes = familles.flatMap((f) => f.paliers), finis = chapitres!.filter((x) => p.travailles[x.id]).length;
    pied.dataset.gauche = `${gagnes.filter((x: any) => x.fait).length}/${gagnes.length}`; pied.dataset.droite = `${finis}/${chapitres!.length}`;
    return { phrase: phraseDuJour, corps: `<div class="a-l"><div class="gauche-l">${bascule}<div>${liste.map((q) => quete(q, 124)).join('')}</div></div>
      <div class="milieu-l"><span class="halo-l"></span><img class="heros-l" ${heros ? `src="${heros}"` : ''} alt="${p.personnage ? 'Ton personnage' : ''}" /><button type="button" class="rang-l" data-voir="progression" ${dit(niveau)} aria-label="Niveau ${xp.niveau}">${anneau(xp.max ? 1 : xp.dansNiveau / xp.pourMonter, `<b>${xp.niveau}</b>`, 116)}</button></div>
      <div class="droite-l">${coffre}</div></div>` };
  }
  const dire = (t: string) => { const z = $('.phrase-l', pied); if (z.innerHTML !== t) z.innerHTML = t; };
  function montrer(partie = ici, anime = false, depuis?: Element) {
    ici = partie;
    const v = rendu(), accueil = !ici, deux = (t: string) => t.replace(/\/(.*)/, '<small>/$1</small>');
    repos = v.phrase;
    corps.innerHTML = v.corps; corps.dataset.p = ici || 'accueil'; retour.hidden = accueil; pied.className = accueil ? 'trois' : '';
    const phrase = `<p class="phrase-l" aria-live="polite">${repos}</p>`;
    pied.innerHTML = accueil ? `<button type="button" class="vers-l" data-voir="exploits" ${dit('Mes exploits et mes titres')} aria-label="Mes exploits">${icone('succes')}<b>${deux(pied.dataset.gauche!)}</b></button>${phrase}<button type="button" class="vers-l" data-voir="progression" ${dit('Mes chapitres et mon niveau')} aria-label="Mes chapitres">${icone('cours')}<b>${deux(pied.dataset.droite!)}</b></button>` : phrase;
    if (anime) {
      scene.scrollTop = d.scrollTop = 0;
      const g = corps.getBoundingClientRect(), k = g.width / corps.offsetWidth, a = depuis?.getBoundingClientRect(), bord = (n: number) => `${Math.max(0, n / k)}px`;
      corps.animate(a && !tel ? [{ clipPath: `inset(${bord(a.top - g.top)} ${bord(g.right - a.right)} ${bord(g.bottom - a.bottom)} ${bord(a.left - g.left)} round 20px)`, opacity: .2 }, { clipPath: 'inset(0 0 0 0 round 20px)', opacity: 1 }] : [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: calme.matches ? 0 : 320, easing: 'ease-out' });
      (accueil ? $('.phrase-l', pied) : retour).focus?.({ preventScroll: true });
    }
  }
  async function deverrouiller() {
    const t = $('.tresor', corps), b = $<HTMLButtonElement>('[data-ouvrir]', corps);
    occupe = true; b.disabled = true;
    $('.sortis', t).innerHTML = ''; t.className = 'tresor secoue';
    await attendre(850);
    const ids = ouvrirCoffre(), reste = lire().coffres.fermes;
    occupe = false;
    if (!ids.length) { t.className = 'tresor'; repos = "Ton navigateur refuse d'enregistrer : le coffre reste fermé."; return dire(repos); }
    t.className = 'tresor deverrouille';
    $('.sortis', t).innerHTML = ids.map((id) => `<figure style="--r:${COULEURS[objets[id].rarete!]}">${image(id)}<figcaption>${objets[id].nom}<small>${objets[id].rarete}</small></figcaption></figure>`).join('');
    repos = `${ids.map((id) => `<b>${objets[id].nom}</b>`).join(' et ')} !`; dire(repos);
    const n = $('.pastille-l', corps); n.textContent = String(reste); n.hidden = !reste;
    b.disabled = !reste; b.textContent = reste ? 'Ouvrir' : 'Aucun coffre';
    for (const id of ids) corps.querySelector(`.manque img[src$="/${id}.webp"]`)?.closest('li')!.classList.remove('manque');
    if (reste) b.focus({ preventScroll: true });
  }
  function exploit(id: string) {
    const p = lire(), f = (EXPLOITS as any[]).find((x) => id.startsWith(x.id + '-')), [n, titre, objet, cadre] = f.paliers.find(([x]: [number]) => id === `${f.id}-${x}`), v = f.valeur(p), porte = (p.personnage as any)?.titre === id;
    repos = f.secret && v < n ? `<b>Indice :</b> ${f.aide}` : `<b>« ${accorder(titre, p.personnage)} »</b> ${f.secret ? 'Exploit secret trouvé' : `${f.nom} : ${fr(Math.min(v, n))} sur ${fr(n)}`}${objet ? `, avec ${objets[objet].nom}` : cadre ? `, avec le cadre « ${(TROPHEES as Record<string, string>)[cadre]} »` : ''}.${v < n ? '' : p.personnage ? ` <button type="button" class="action-l" data-porter="${id}">${porte ? 'Enlever ce titre' : 'Porter ce titre'}</button>` : ' Crée ton personnage pour porter ce titre.'}`;
    dire(repos);
    $$('[data-exploit]', corps).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.exploit === id)));
  }

  // ---------- Les gestes ----------
  function fermer() { fenetre = null; d.close(); d.remove(); removeEventListener('resize', caler); if (heros) URL.revokeObjectURL(heros); if (depart?.isConnected) (depart as HTMLElement).focus({ preventScroll: true }); }
  d.addEventListener('click', (e) => {
    const cible = e.target as Element, sur = <T extends HTMLElement>(x: string) => cible.closest<T>(x);
    if (cible === d || sur('.fermer-l')) return fermer();
    if (occupe) return;
    const voir = sur('[data-voir]'), exo = sur('[data-exploit]'), famille = sur('[data-famille]'), porter = sur('[data-porter]'), element = sur('[data-dit]'), sem = sur('[data-semaine]'), reglage = sur('[data-reglage]');
    if (sur('.retour-l')) montrer('', true);
    else if (sem) { semaine = !!sem.dataset.semaine; montrer(); $(`[data-semaine="${semaine ? 1 : ''}"]`, corps).focus({ preventScroll: true }); }
    else if (sur('[data-ouvrir]')) deverrouiller();
    else if (voir) montrer(voir.dataset.voir as Partie, true, voir);
    else if (porter) { const id = porter.dataset.porter!; porterTitre(id); montrer(); exploit(id); $('.action-l', pied)?.focus({ preventScroll: true }); }
    else if (exo) exploit(exo.dataset.exploit!);
    else if (famille) { choisie = famille.dataset.famille!; montrer(); $(`[data-famille="${choisie}"]`, corps).focus({ preventScroll: true }); }
    else if (reglage) dispatchEvent(new CustomEvent('ouvrir-parametres', { detail: { categorie: 'progression', endroit: reglage.dataset.reglage } })); // historique, sauvegarde… : la page « Ma progression », dans les paramètres
    else if (element) { repos = element.dataset.dit! + (element.dataset.lien ? ` <a class="action-l" href="${attr(element.dataset.lien.startsWith('/') && !element.classList.contains('couv-l') ? u(element.dataset.lien) : element.dataset.lien)}">${element.dataset.lienTexte}</a>` : ''); dire(repos); }
  });
  d.addEventListener('pointerover', (e) => { if ((e as PointerEvent).pointerType !== 'mouse') return; const x = (e.target as Element).closest<HTMLElement>('[data-dit]'); if (x) dire(x.dataset.dit!); else if (!(e.target as Element).closest('footer')) dire(repos); });
  d.addEventListener('focusin', (e) => { const x = (e.target as Element).closest<HTMLElement>('[data-dit]'); if (x?.matches(':focus-visible')) dire(x.dataset.dit!); });
  d.addEventListener('cancel', (e) => { e.preventDefault(); if (ici && ici !== partie) montrer('', true); else fermer(); });

  // ---------- La taille : dessinée pour 1240 × 740 (400 de large sur téléphone), puis mise à celle de l'écran ----------
  function caler() {
    tel = innerWidth < 900;
    const k = tel ? Math.min(innerWidth / 400, 1.5) : Math.min(1.12, (innerWidth - 28) / 1240, (innerHeight - 28) / 740);
    scene.dataset.forme = tel ? 'tel' : 'large';
    d.style.setProperty('--k', String(k));
    d.classList.toggle('tel', tel);
  }
  caler();
  addEventListener('resize', caler);
  montrer();
  d.showModal();
  if (depart) {
    const a = (depart.closest('.case') ?? depart).getBoundingClientRect(), g = d.getBoundingClientRect();
    d.animate([{ transform: `translate(${a.x + a.width / 2 - g.x - g.width / 2}px, ${a.y + a.height / 2 - g.y - g.height / 2}px) scale(${a.width / g.width}, ${a.height / g.height})`, opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: calme.matches ? 0 : 400, easing: 'cubic-bezier(.3,.9,.3,1)' });
  }
  const b = await imageScene('heros').catch(() => null), h = d.querySelector<HTMLImageElement>('.heros-l');
  heros = b ? URL.createObjectURL(b) : u('/bustes/1.webp');
  if (h) h.src = heros;
}
