// Une énigme : son énoncé, la réponse, les indices. Sert à l'accueil et à la page Défis.
import { canonique } from '../lib/reponses';
import { BAREME, xpAvecAides } from '../rpg/experience.js';
import { lire, marquerAide, marquerEnigme, marquerEnigmePassee } from './progression';

export type Enigme = { id: string; titre: string; date: string; format: string; enonce: string; indices: string[]; empreintes: string[]; solution?: string };

async function sha256(texte: string) {
  const octets = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texte));
  return [...new Uint8Array(octets)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
export const dateFr = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
/** L'énigme en cours un jour donné : la dernière déjà parue. */
export const enigmeDu = (liste: Enigme[], jour: string) => liste.filter((x) => x.date <= jour).pop();

/**
 * Remplit un bloc avec une énigme (appelable plusieurs fois). Le bloc contient : data-titre, data-enonce, data-form, data-fb, data-indices,
 * et s'il le veut data-gain (XP à gagner) et data-solution. passee : sa semaine est finie, elle ne rapporte plus d'XP.
 */
export function poserEnigme(bloc: HTMLElement, e: Enigme, passee = false) {
  const $ = <T extends HTMLElement>(nom: string) => bloc.querySelector<T>(`[data-${nom}]`)!;
  const form = $<HTMLFormElement>('form'), fb = $('fb'), gain = $('gain'), zoneIndices = $('indices'), zoneSolution = $('solution'), champ = form.querySelector('input')!;
  const trouvee = () => { const p = lire(); return !!p.enigmes[e.id] || !!p.rattrapages['enigme:' + e.id]; };
  bloc.classList.remove('validee');
  $('titre').textContent = e.titre;
  $('enonce').innerHTML = e.enonce;
  champ.value = '';
  champ.inputMode = e.format === 'nombre' && !e.enonce.includes('fraction') ? 'decimal' : 'text'; // le clavier à chiffres du téléphone n'a pas de « / »
  fb.className = 'feedback';
  fb.textContent = '';

  // Indices à débloquer un par un
  let montres = 0;
  const btnIndice = document.createElement('button');
  btnIndice.type = 'button';
  btnIndice.className = 'btn ghost petit';
  const maj = () => {
    const fini = trouvee(), cout = fini || passee ? 0 : xpAvecAides(BAREME.enigme, montres) - xpAvecAides(BAREME.enigme, montres + 1);
    btnIndice.textContent = (montres === 0 ? 'Voir un indice' : 'Voir un autre indice') + (cout ? ` (−${cout} XP)` : '');
    btnIndice.hidden = montres >= e.indices.length;
    if (gain) gain.textContent = fini || passee ? '' : ` · ${xpAvecAides(BAREME.enigme, montres)} XP à gagner`;
    if (zoneSolution) {
      zoneSolution.hidden = !passee || !e.solution;
      const d = document.createElement('details');
      d.className = 'depliable';
      d.open = fini;
      d.innerHTML = `<summary>Voir la solution</summary><div>${e.solution}</div>`;
      zoneSolution.replaceChildren(d);
    }
  };
  const montrer = () => {
    const d = document.createElement('div');
    d.className = 'depliable';
    d.innerHTML = `<p style="margin:.6rem 0 .2rem"><b>Indice ${montres + 1}</b></p>${e.indices[montres]}`;
    zoneIndices.insertBefore(d, btnIndice);
    montres++;
  };
  btnIndice.addEventListener('click', () => { montrer(); marquerAide('enigme:' + e.id, montres); maj(); });
  zoneIndices.replaceChildren(btnIndice);
  while (montres < Math.min(lire().aides['enigme:' + e.id] ?? 0, e.indices.length)) montrer(); // indices déjà ouverts : on les garde sous les yeux
  maj();

  const bravo = (texte: string) => {
    bloc.classList.add('validee'); // l'accueil laisse alors la place au message
    fb.className = 'feedback ok';
    fb.textContent = texte;
  };
  if (trouvee()) bravo(passee ? 'Tu as trouvé cette énigme.' : 'Tu as déjà résolu cette énigme. Rendez-vous lundi pour la suivante !');

  form.onsubmit = async (ev) => {
    ev.preventDefault();
    if (!champ.value.trim()) {
      fb.className = 'feedback bad';
      fb.textContent = 'Écris ta réponse dans la case.';
      return;
    }
    const h = await sha256(`mikatiques:${e.id}:${canonique(champ.value)}`);
    if (e.empreintes.includes(h)) {
      bravo(passee ? 'Bravo, tu as trouvé !' : 'Bravo, tu as trouvé ! La solution détaillée sera publiée lundi prochain avec les énigmes passées.');
      if (passee) { if (!trouvee()) marquerEnigmePassee(e.id); } else marquerEnigme(e.id);
      maj();
      if (!form.offsetParent) { fb.tabIndex = -1; fb.focus(); } // le champ vient de disparaître
    } else {
      fb.className = 'feedback bad';
      fb.textContent = montres < e.indices.length ? "Ce n'est pas ça. Réessaie, ou regarde un indice !" : "Ce n'est pas ça. Relis bien l'énoncé et réessaie !";
    }
  };
}
