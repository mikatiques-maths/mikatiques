// Correction automatique des exercices (QCM, nombre, vrai/faux)
// et exercices générés au hasard (« Un autre ! »).
import katex from 'katex';
import { canonique, valeur } from '../lib/reponses';
import { GENERATEURS } from './generateurs';
import { lire, marquerReussi } from './progression';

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

function estJuste(proposee: string, attendue: string, tolerance?: number): boolean {
  if (tolerance && !isNaN(valeur(attendue))) return Math.abs(valeur(proposee) - valeur(attendue)) <= tolerance + 1e-9;
  return canonique(proposee) === canonique(attendue);
}

/** Branche la vérification sur un exercice (fixe ou généré). */
function brancher(exo: HTMLElement) {
  const form = exo.querySelector<HTMLFormElement>('form.verif');
  if (!form || form.dataset.branche) return;
  form.dataset.branche = '1';
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fb = form.querySelector<HTMLElement>('.feedback')!;
    const s = saisie(form);
    if (s === null) return afficher(fb, false, form.querySelector('input[type=radio]') ? 'Choisis une réponse.' : 'Écris ta réponse dans la case.');
    const attendue = exo.dataset.reponse ?? '';
    const tol = exo.dataset.tolerance ? Number(exo.dataset.tolerance) : undefined;
    const juste = estJuste(s, attendue, tol);
    afficher(fb, juste);
    if (juste) {
      exo.classList.add('reussi');
      if (exo.dataset.exo) marquerReussi(exo.dataset.exo);
    }
  });
}

// Exercices fixes
const reussis = lire().reussis;
document.querySelectorAll<HTMLElement>('.exo[data-exo]').forEach((exo) => {
  if (reussis[exo.dataset.exo!]) exo.classList.add('reussi');
  brancher(exo);
});

// Écrit du texte contenant des formules $...$ dans un élément
function ecrireAvecFormules(el: HTMLElement, texte: string) {
  el.innerHTML = texte
    .split(/(\$[^$]+\$)/g)
    .map((morceau) =>
      morceau.startsWith('$')
        ? katex.renderToString(morceau.slice(1, -1), { throwOnError: false })
        : morceau.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>'),
    )
    .join('');
}

// Exercices générés au hasard
let compteur = 0;
document.querySelectorAll<HTMLElement>('.exo-aleatoire').forEach((bloc) => {
  const gen = GENERATEURS[bloc.dataset.modele ?? ''];
  if (!gen) {
    bloc.querySelector('.enonce')!.textContent = `Modèle d'exercice inconnu : « ${bloc.dataset.modele} ».`;
    return;
  }
  const nouveau = () => {
    const q = gen.generer();
    bloc.dataset.reponse = String(q.reponse);
    bloc.dataset.exo = `${bloc.dataset.modele}-${Date.now()}-${compteur++}`;
    if (q.tolerance) bloc.dataset.tolerance = String(q.tolerance); else delete bloc.dataset.tolerance;
    bloc.classList.remove('reussi');
    ecrireAvecFormules(bloc.querySelector('.enonce')!, q.enonce);
    ecrireAvecFormules(bloc.querySelector('.correction > div')!, q.correction);
    bloc.querySelector<HTMLDetailsElement>('.correction')!.open = false;
    const zone = bloc.querySelector<HTMLElement>('.zone-reponse')!;
    const nom = bloc.dataset.exo;
    zone.innerHTML = q.choix
      ? `<fieldset class="qcm"><legend class="sr-only">Choisis ta réponse</legend>${q.choix
          .map((c) => `<label><input type="radio" name="${nom}" value="${c}"> ${c}</label>`)
          .join('')}</fieldset>`
      : `<div class="reponse-ligne"><label class="sr-only" for="${nom}">Ta réponse</label><input class="champ" id="${nom}" inputmode="decimal" autocomplete="off" placeholder="Ta réponse">${q.unite ? `<span>${q.unite}</span>` : ''}</div>`;
    const fb = bloc.querySelector<HTMLElement>('.feedback')!;
    fb.textContent = '';
    fb.className = 'feedback';
  };
  bloc.querySelector('.autre')!.addEventListener('click', nouveau);
  nouveau();
  brancher(bloc);
});
