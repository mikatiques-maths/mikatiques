// Une énigme (le boss de la semaine) : son énoncé, la réponse, les indices. Affichée par duel/duel.ts
import { canonique } from '../lib/reponses';
import { BAREME, xpAvecAides } from '../rpg/experience.js';
import { lire, marquerAide, marquerEnigme, marquerEnigmePassee } from './progression';

export type Enigme = { id: string; titre: string; date: string; format: string; enonce: string; indices: string[]; empreintes: string[]; solution?: string };

async function sha256(texte: string) {
  const octets = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texte));
  return [...new Uint8Array(octets)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
export const dateFr = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });

/**
 * Remplit un bloc avec une énigme pas encore trouvée. Le bloc contient : data-enonce, data-form, data-fb, data-indices et data-solution.
 * passee : sa semaine est finie, elle ne rapporte plus d'XP. suite : ce que fait la page quand un indice est ouvert, et après chaque réponse.
 */
export function poserEnigme(bloc: HTMLElement, e: Enigme, passee: boolean, suite: { aide: () => void; reponse: (juste: boolean) => void }) {
  const $ = <T extends HTMLElement>(nom: string) => bloc.querySelector<T>(`[data-${nom}]`)!;
  const form = $<HTMLFormElement>('form'), fb = $('fb'), zoneIndices = $('indices'), zoneSolution = $('solution'), champ = form.querySelector('input')!;
  $('enonce').innerHTML = e.enonce;
  champ.inputMode = e.format === 'nombre' && !e.enonce.includes('fraction') ? 'decimal' : 'text'; // le clavier à chiffres du téléphone n'a pas de « / »

  // Indices à débloquer un par un
  let montres = 0;
  const btnIndice = document.createElement('button');
  btnIndice.type = 'button';
  const maj = () => {
    const cout = passee ? 0 : xpAvecAides(BAREME.enigme, montres) - xpAvecAides(BAREME.enigme, montres + 1);
    btnIndice.textContent = (montres === 0 ? 'Voir un indice' : 'Voir un autre indice') + (cout ? ` (−${cout} XP)` : '');
    btnIndice.hidden = montres >= e.indices.length;
  };
  const montrer = () => {
    const d = document.createElement('div');
    d.className = 'depliable';
    d.innerHTML = `<b>Indice ${montres + 1}</b> ${e.indices[montres]}`;
    zoneIndices.insertBefore(d, btnIndice);
    montres++;
  };
  btnIndice.addEventListener('click', () => { montrer(); marquerAide('enigme:' + e.id, montres); maj(); suite.aide(); });
  zoneIndices.replaceChildren(btnIndice);
  while (montres < Math.min(lire().aides['enigme:' + e.id] ?? 0, e.indices.length)) montrer(); // indices déjà ouverts : on les garde sous les yeux
  maj();

  if (passee && e.solution) {
    zoneSolution.hidden = false;
    zoneSolution.innerHTML = `<details class="depliable"><summary>Voir la solution</summary><div>${e.solution}</div></details>`;
  }

  form.onsubmit = async (ev) => {
    ev.preventDefault();
    if (!champ.value.trim()) {
      fb.className = 'q-dit';
      fb.textContent = 'Écris ta réponse, puis attaque.';
      return;
    }
    const h = await sha256(`mikatiques:${e.id}:${canonique(champ.value)}`);
    const juste = e.empreintes.includes(h);
    fb.className = `q-dit ${juste ? 'bon' : 'non'}`;
    if (juste) {
      fb.textContent = passee ? 'Bravo, tu as trouvé !' : 'Bravo, tu as trouvé ! La solution détaillée sera publiée lundi prochain.';
      if (passee) marquerEnigmePassee(e.id); else marquerEnigme(e.id);
    } else {
      fb.textContent = montres < e.indices.length ? "Il esquive ! Réessaie, ou regarde un indice : une erreur ne coûte rien." : "Il esquive ! Relis bien l'énoncé et réessaie.";
      champ.select();
    }
    suite.reponse(juste);
  };
}
