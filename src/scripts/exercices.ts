// Correction automatique des exercices (QCM, nombre, vrai/faux)
// et exercices générés au hasard (« Un autre ! »).
import katex from 'katex';
import { canonique, valeur } from '../lib/reponses';
import { GENERATEURS, type Question } from './generateurs';
import { AIDES, BAREME, xpAvecAides } from '../rpg/experience.js';
import { lire, marquerAide, marquerAleatoire, marquerDefi, marquerFait, marquerReussi } from './progression';

const BRAVO = ['Bravo !', 'Exact !', 'Parfait !', 'Bien joué !', 'Excellent !'];
const ENCORE = ['Pas tout à fait. Réessaie !', "Ce n'est pas ça. Regarde l'indice si tu bloques.", 'Non, mais tu vas y arriver. Réessaie !'];
const auHasard = <T>(t: T[]) => t[Math.floor(Math.random() * t.length)];

function afficher(fb: HTMLElement, juste: boolean, message?: string) {
  fb.className = 'feedback ' + (juste ? 'ok' : 'bad');
  fb.textContent = message ?? (juste ? auHasard(BRAVO) : auHasard(ENCORE));
}

function saisie(form: HTMLFormElement): string | null {
  const coche = form.querySelector<HTMLInputElement>('input[type=radio]:checked');
  if (form.querySelector('input[type=radio]')) return coche ? coche.value : null;
  const champ = form.querySelector<HTMLInputElement>('input.champ');
  return champ && champ.value.trim() !== '' ? champ.value : null;
}

function estJuste(proposee: string, attendue: string, tolerance?: number, choix?: string[]): boolean {
  if (choix?.includes(attendue)) return proposee === attendue; // QCM : « (AB) » et « [AB] » sont deux réponses différentes
  if (tolerance && !isNaN(valeur(attendue))) return Math.abs(valeur(proposee) - valeur(attendue)) <= tolerance + 1e-9;
  return canonique(proposee) === canonique(attendue);
}

/** Affiche ce que coûtent encore l'indice et la correction, et ce que rapporte un exercice à déclarer. */
function afficherCouts(exo: HTMLElement) {
  const id = exo.dataset.exo, libre = exo.dataset.type === 'libre', reussi = exo.classList.contains('reussi');
  if (exo.dataset.sansXp) return; // défi d'un autre jour : rien à gagner, rien à perdre
  const aides = id ? lire().aides['exo:' + id] ?? 0 : exo.dataset.corrige ? AIDES.correction : 0, base = libre ? BAREME.exerciceLibre : BAREME.exercice;
  const ecrire = (s: string, texte: string) => {
    const summary = exo.querySelector(`:scope > ${s} > summary`);
    if (!summary) return;
    const cout = summary.querySelector('.cout') ?? summary.appendChild(Object.assign(document.createElement('span'), { className: 'cout no-print' }));
    cout.textContent = texte && ` (${texte})`;
  };
  ecrire('details:not(.correction)', reussi || aides ? '' : `−${xpAvecAides(base) - xpAvecAides(base, 1)} XP`);
  ecrire('.correction', reussi || libre ? '' : aides >= AIDES.correction ? "pas d'XP pour cet exercice" : "plus d'XP ensuite");
  const fait = exo.querySelector<HTMLButtonElement>('[data-fait]');
  if (fait && !reussi) fait.textContent = `J'ai fait l'exercice et comparé avec le corrigé (+${xpAvecAides(base, aides)} XP)`;
}
/** Note l'indice et la correction ouverts avant de réussir. Pour la correction, le premier clic prévient, le second ouvre. */
function surveillerAides(exo: HTMLElement) {
  const id = exo.dataset.exo, detail = (s: string) => exo.querySelector<HTMLDetailsElement>(`:scope > ${s}`);
  // « click » et non « toggle » : l'impression ouvre les corrections toute seule, et ne doit rien coûter
  detail('details:not(.correction)')?.querySelector('summary')!.addEventListener('click', () => { if (id) marquerAide('exo:' + id, 1); afficherCouts(exo); });
  const correction = detail('.correction');
  if (!correction || exo.dataset.type === 'libre') return;
  const avis = Object.assign(document.createElement('p'), { className: 'avis-correction no-print' });
  avis.setAttribute('role', 'status');
  correction.before(avis);
  correction.querySelector('summary')!.addEventListener('click', (e) => {
    if (correction.open || exo.classList.contains('reussi') || exo.dataset.corrige) return;
    if (!avis.textContent && !exo.dataset.sansXp) {
      e.preventDefault();
      avis.textContent = "Si tu ouvres la correction maintenant, cet exercice ne te donnera pas d'XP. Clique encore une fois pour l'ouvrir quand même.";
      return;
    }
    avis.textContent = '';
    exo.dataset.corrige = '1';
    if (id) marquerAide('exo:' + id, AIDES.correction);
    else if (exo.dataset.defi) marquerAide(exo.dataset.defi, AIDES.correction);
    afficherCouts(exo);
  });
}

/** Branche la vérification sur un exercice (fixe ou généré). */
export function brancher(exo: HTMLElement) {
  const form = exo.querySelector<HTMLFormElement>('form.verif');
  if (!form || form.dataset.branche) return;
  form.dataset.branche = '1';
  surveillerAides(exo);
  afficherCouts(exo);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fb = form.querySelector<HTMLElement>('.feedback')!;
    const s = saisie(form);
    if (s === null) return afficher(fb, false, form.querySelector('input[type=radio]') ? 'Choisis une réponse.' : 'Écris ta réponse dans la case.');
    const attendue = exo.dataset.reponse ?? '';
    const tol = exo.dataset.tolerance ? Number(exo.dataset.tolerance) : undefined;
    const juste = estJuste(s, attendue, tol, [...form.querySelectorAll<HTMLInputElement>('input[type=radio]')].map((r) => r.value));
    afficher(fb, juste);
    if (!juste || exo.classList.contains('reussi')) return;
    exo.classList.add('reussi');
    if (exo.dataset.exo) marquerReussi(exo.dataset.exo);
    exo.querySelector('.avis-correction')!.textContent = '';
    afficherCouts(exo);
    if (exo.dataset.sansXp) { if (!exo.dataset.corrige) marquerDefi(exo.dataset.defi!, exo.dataset.chapitre); }
    else if (exo.dataset.corrige) fb.textContent += " Pas d'XP cette fois : tu avais ouvert la correction.";
    else if (exo.dataset.exo) return;
    else if (exo.dataset.defi) marquerDefi(exo.dataset.defi, exo.dataset.chapitre);
    else if (!marquerAleatoire(exo.closest<HTMLElement>('[data-chapitre]')?.dataset.chapitre)) fb.textContent += " Tu as déjà gagné toute l'XP d'entraînement du jour, mais tu peux continuer !";
  });
}

// Exercices fixes
const { reussis, aides } = lire();
document.querySelectorAll<HTMLElement>('.exo[data-exo]').forEach((exo) => {
  if (reussis[exo.dataset.exo!]) exo.classList.add('reussi');
  if (aides['exo:' + exo.dataset.exo] === AIDES.correction) exo.dataset.corrige = '1';
  brancher(exo);
  if (exo.dataset.type === 'libre') { surveillerAides(exo); afficherCouts(exo); }
  // Exercice sans correction automatique : l'élève déclare l'avoir fait
  const fait = exo.querySelector<HTMLButtonElement>('[data-fait]');
  const noter = () => { exo.classList.add('reussi'); fait!.disabled = true; fait!.textContent = 'Exercice fait ✔'; afficherCouts(exo); };
  if (fait && reussis[exo.dataset.exo!]) noter();
  fait?.addEventListener('click', () => { marquerFait(exo.dataset.exo!); noter(); });
});

// Écrit du texte contenant des formules $...$ dans un élément
function ecrireAvecFormules(el: HTMLElement, texte: string) {
  el.innerHTML = texte
    .split(/(\$[^$]+\$)/g)
    .map((morceau) =>
      morceau.startsWith('$')
        ? katex.renderToString(morceau.slice(1, -1), { throwOnError: false })
        : morceau.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>').replace(/ ([?!])/g, '\u00a0$1'),
    )
    .join('');
}

/** Place une question générée dans son bloc, prête à être corrigée. */
let compteur = 0;
export function remplir(bloc: HTMLElement, q: Question & { texte?: boolean; figure?: string }) {
  bloc.dataset.reponse = String(q.reponse);
  if (q.tolerance) bloc.dataset.tolerance = String(q.tolerance); else delete bloc.dataset.tolerance;
  bloc.classList.remove('reussi');
  delete bloc.dataset.corrige;
  ecrireAvecFormules(bloc.querySelector('.enonce')!, q.enonce);
  if (q.figure) bloc.querySelector('.enonce')!.insertAdjacentHTML('beforeend', `<div class="figure-exo">${q.figure}</div>`);
  ecrireAvecFormules(bloc.querySelector('.correction > div')!, q.correction);
  bloc.querySelector<HTMLDetailsElement>('.correction')!.open = false;
  const nom = `exo-genere-${compteur++}`;
  bloc.querySelector('.zone-reponse')!.innerHTML = q.choix
    ? `<fieldset class="qcm"><legend class="sr-only">Choisis ta réponse</legend>${q.choix
        .map((c) => `<label><input type="radio" name="${nom}" value="${c}"> ${c}</label>`)
        .join('')}</fieldset>`
    : `<div class="reponse-ligne"><label class="sr-only" for="${nom}">Ta réponse</label><input class="champ" id="${nom}" inputmode="${q.texte ? 'text' : 'decimal'}" autocomplete="off" placeholder="Ta réponse">${q.unite ? `<span>${q.unite}</span>` : ''}</div>`;
  const fb = bloc.querySelector<HTMLElement>('.feedback')!;
  fb.textContent = '';
  fb.className = 'feedback';
  const avis = bloc.querySelector('.avis-correction');
  if (avis) { avis.textContent = ''; afficherCouts(bloc); } // déjà branché : « Un autre ! »
}

// Exercices générés au hasard
document.querySelectorAll<HTMLElement>('.exo-aleatoire').forEach((bloc) => {
  const gen = GENERATEURS[bloc.dataset.modele ?? ''];
  if (!gen) {
    bloc.querySelector('.enonce')!.textContent = `Modèle d'exercice inconnu : « ${bloc.dataset.modele} ».`;
    return;
  }
  const nouveau = () => remplir(bloc, gen.generer());
  bloc.querySelector('.autre')!.addEventListener('click', nouveau);
  nouveau();
  brancher(bloc);
});
