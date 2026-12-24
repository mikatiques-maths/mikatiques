// « Teste-moi » : change un encadré de la leçon en petit défi. L'encadré d'origine n'est jamais touché, l'élève joue sur une copie.
//   mots    : les mots en gras deviennent des étiquettes à replacer, avec un ou deux intrus
//   ordre   : les étapes d'une méthode, mélangées, à toucher dans l'ordre
//   refaire : l'exemple sans sa solution ; l'élève compare, puis dit s'il avait juste
import { choisirIntrus, erreurs, racine, reponsesJustes, sEchangent } from '../lib/etiquettes.mjs';

export type Mot = { texte: string; noeud: Node; partie: Element | null };
type Trou = HTMLButtonElement & { mot: string; contenu: Node[]; etiquette?: Etiquette };
type Etiquette = HTMLButtonElement & { mot: string };
type Fini = (reussi: boolean) => void;

const tous = <T extends HTMLElement>(s: string, r: ParentNode) => [...r.querySelectorAll<T>(s)];
const faire = (html: string) => { const t = document.createElement('template'); t.innerHTML = html; return t.content.firstElementChild as HTMLElement; };
const net = (n: Node) => (n.textContent ?? '').toLowerCase().replace(/\s+/g, ' ').trim();
const melanger = <T>(l: T[]) => { const r = [...l]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

const gras = (bloc: Element) => tous('strong', bloc).filter((s) => !s.closest('.bloc-titre, details') && net(s).length > 1 && s.textContent!.length <= 70);
const solution = (bloc: Element) => bloc.querySelector<HTMLElement>('.depliable-reponse, .depliable-correction');
const etapes = (bloc: Element) => [...(bloc.querySelector('ol')?.children ?? [])] as HTMLElement[];

/** Le défi possible avec cet encadré, ou rien. */
export function sorte(bloc: Element) {
  if (bloc.matches('.bloc-exemple')) return solution(bloc) ? 'refaire' : null;
  if (bloc.matches('.bloc-methode') && etapes(bloc).length > 1) return 'ordre';
  return gras(bloc).length ? 'mots' : null;
}
export const motsDe = (bloc: Element): Mot[] => gras(bloc).map((s) => ({ texte: net(s), noeud: s, partie: bloc.closest('.partie-lecon') }));

/** La copie jouable. autres : tous les mots de la leçon, pour les intrus. fini : appelé quand l'élève a terminé. */
export function defi(bloc: HTMLElement, autres: Mot[], fini: Fini) {
  const copie = bloc.cloneNode(true) as HTMLElement, quoi = sorte(bloc)!, avis = faire('<p class="avis" role="status"></p>');
  const reussir = (texte: string) => { avis.textContent = texte; copie.classList.add('gagne'); fini(true); };
  copie.classList.add('defi', `defi-${quoi}`);
  if (quoi === 'mots') replacer(copie, melanger(autres).sort((a, b) => Number(a.partie === bloc.closest('.partie-lecon')) - Number(b.partie === bloc.closest('.partie-lecon'))), avis, reussir); // intrus d'une autre partie d'abord : moins de presque synonymes
  else if (quoi === 'ordre') ordonner(copie, avis, reussir);
  else refaire(copie, avis, reussir, fini);
  copie.append(avis);
  return copie;
}

function replacer(copie: HTMLElement, autres: Mot[], avis: HTMLElement, reussir: (t: string) => void) {
  const trous = gras(copie).map((s, i) => {
    const t = faire(`<button type="button" class="trou" aria-label="Mot manquant ${i + 1}"></button>`) as Trou;
    t.mot = net(s); t.contenu = [...s.childNodes]; s.replaceWith(t);
    return t;
  });
  const mots = trous.map((t) => t.mot), justes = reponsesJustes(mots, echanges(trous, copie));

  // Le titre ne doit pas donner la réponse
  const titre = copie.querySelector<HTMLElement>('.bloc-titre')!, entier = titre.textContent!, [debut, nom] = entier.split(/\s:\s/);
  if (nom && mots.some((m) => racine(nom.toLowerCase()).includes(racine(m)))) titre.textContent = `${debut}\u00a0: ?`;

  const banque = document.createElement('div');
  banque.className = 'etiquettes';
  banque.append(...melanger([...trous.map((t) => ({ texte: t.mot, noeuds: t.contenu })), ...(choisirIntrus(mots, autres) as Mot[]).map((m) => ({ texte: m.texte, noeuds: [...m.noeud.cloneNode(true).childNodes] }))])
    .map((m) => { const b = faire('<button type="button" class="etiquette"></button>') as Etiquette; b.mot = m.texte; b.append(...m.noeuds); return b; }));
  copie.append(banque);

  const vide = () => trous.find((t) => !t.etiquette);
  const viser = (t?: Trou) => trous.forEach((x) => x.classList.toggle('vise', x === t));
  const retirer = (t: Trou) => { if (t.etiquette) t.etiquette.disabled = false; t.etiquette = undefined; t.replaceChildren(); t.classList.remove('faux'); };
  copie.addEventListener('click', (e) => {
    const trou = (e.target as Element).closest<Trou>('.trou'), etiquette = (e.target as Element).closest<Etiquette>('.etiquette');
    if (trou && !trou.disabled) { retirer(trou); viser(trou); avis.textContent = ''; }
    if (!etiquette) return;
    trous.filter((t) => t.matches('.faux')).forEach(retirer);
    const cible = trous.find((t) => t.matches('.vise') && !t.etiquette) ?? vide();
    if (!cible) return;
    cible.replaceChildren(...[...etiquette.childNodes].map((n) => n.cloneNode(true)));
    cible.etiquette = etiquette; etiquette.disabled = true; avis.textContent = '';
    viser(vide());
    if (vide()) return;
    const rates = erreurs(trous.map((t) => t.etiquette!.mot), justes).map((i) => trous[i]);
    trous.forEach((t) => { const faux = rates.includes(t); t.classList.toggle('juste', !faux); t.classList.toggle('faux', faux); t.disabled = !faux; });
    if (!rates.length) { titre.textContent = entier; banque.remove(); return reussir('Tout est à sa place !'); }
    avis.textContent = `${rates.length === 1 ? 'Un mot n\'est pas à sa place' : `${rates.length} mots ne sont pas à leur place`}. Réessaie !`;
    viser(rates[0]);
    setTimeout(() => rates.forEach((t) => { if (t.matches('.faux')) retirer(t); }), 1300); // les étiquettes fausses redescendent
  });
  viser(trous[0]);
}

/** Les places échangeables : deux mots reliés par « ou », « et », et deux lignes de même forme. */
function echanges(trous: Trou[], copie: HTMLElement) {
  const paires: number[][][] = [], formes = new Map<string, number[]>();
  trous.slice(1).forEach((t, i) => {
    const entre = document.createRange(); entre.setStartAfter(trous[i]); entre.setEndBefore(t);
    if (sEchangent(entre.toString())) paires.push([[i], [i + 1]]);
  });
  tous('li', copie).forEach((li) => {
    const places = tous<Trou>('.trou', li).map((t) => trous.indexOf(t)), modele = li.cloneNode(true) as HTMLElement;
    if (!places.length) return;
    tous('.trou', modele).forEach((t) => { t.textContent = '_'; });
    const forme = net(modele).replace(/[\s.;,]+$/, ''), pareille = formes.get(forme);
    if (pareille) paires.push([pareille, places]); else formes.set(forme, places);
  });
  return paires;
}

function ordonner(copie: HTMLElement, avis: HTMLElement, reussir: (t: string) => void) {
  const liste = copie.querySelector('ol')!, ordre = etapes(copie);
  let n = 0, melange: HTMLElement[];
  do melange = melanger(ordre); while (melange.every((x, i) => x === ordre[i]));
  liste.replaceChildren(...melange);
  liste.before(faire('<p class="aide">Touche les étapes dans le bon ordre.</p>'));
  ordre.forEach((x) => { x.tabIndex = 0; x.setAttribute('role', 'button'); });
  const toucher = (x?: HTMLElement) => {
    if (!x || x.matches('.placee')) return;
    x.classList.remove('non');
    if (x !== ordre[n]) { void x.offsetWidth; x.classList.add('non'); avis.textContent = n ? 'Pas encore. Que fait-on juste après ?' : 'Non, il y a quelque chose à faire avant.'; return; }
    const avant = new Map(ordre.map((y) => [y, y.getBoundingClientRect().top]));
    x.classList.add('placee'); x.dataset.rang = String(n + 1); x.removeAttribute('tabindex'); x.removeAttribute('role');
    liste.insertBefore(x, liste.children[n++]);
    avis.textContent = '';
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) ordre.forEach((y) => { const d = avant.get(y)! - y.getBoundingClientRect().top; if (d) y.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.2,.8,.3,1)' }); });
    if (n === ordre.length) reussir('C\'est le bon ordre !'); else liste.querySelector<HTMLElement>('li:not(.placee)')!.focus({ preventScroll: true });
  };
  liste.addEventListener('click', (e) => toucher(ordre.find((x) => x.contains(e.target as Node))));
  liste.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toucher(ordre.find((x) => x === e.target)); } });
}

function refaire(copie: HTMLElement, avis: HTMLElement, reussir: (t: string) => void, fini: Fini) {
  const cachee = solution(copie)!, corps = document.createElement('div'), voir = faire('<button type="button" class="btn petit">Comparer avec la solution</button>');
  const choix = faire('<div class="verdict"><b>Alors ?</b><button type="button" class="btn petit" data-juste>J\'avais juste</button><button type="button" class="btn ghost petit">Je me suis trompé</button></div>');
  corps.className = 'solution'; corps.hidden = true;
  corps.append(...[...cachee.childNodes].filter((x) => x.nodeName !== 'SUMMARY'));
  cachee.replaceWith(voir, corps);
  voir.onclick = () => { corps.hidden = false; voir.remove(); corps.after(choix); choix.querySelector('button')!.focus({ preventScroll: true }); };
  choix.onclick = (e) => {
    const b = (e.target as Element).closest('button');
    if (!b) return;
    choix.remove();
    if ('juste' in b.dataset) return reussir('Bravo !');
    avis.textContent = 'Cherche où ton calcul change, puis refais-le sans regarder.';
    fini(false);
  };
}
