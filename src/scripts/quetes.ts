// Remplit les listes de quêtes et l'état des coffres, partout où la page les demande.
import { icone } from '../data/icones';
import { COFFRES, coffresDuJour, restants } from '../rpg/coffres.js';
import { jourLocal } from '../rpg/experience.js';
import { actualiser, avancee, quetesDuJour, quetesSemaine } from '../rpg/quetes.js';
import { lire } from './progression';

function afficher() {
  const p = lire(), jour = jourLocal(), c = actualiser(p.quetes, jour), { fermes, avance } = p.coffres, manque = COFFRES.exercices - avance;
  document.querySelectorAll<HTMLElement>('[data-quetes]').forEach((liste) => {
    const semaine = liste.dataset.quetes === 'semaine', compteur = semaine ? c.semaine : c.jour;
    liste.innerHTML = (semaine ? quetesSemaine(jour) : quetesDuJour(jour)).map((q) => {
      const n = avancee(compteur, q), fait = (compteur.payees as string[]).includes(q.id);
      return `<li class="${fait ? 'gagnee' : ''}"><span class="exploit-medaille">${icone(fait ? 'fait' : 'etoile')}</span><div>${q.texte}
        <div class="barre" role="progressbar" aria-label="${q.texte}" aria-valuemin="0" aria-valuemax="${q.but}" aria-valuenow="${n}"><span style="width:${(100 * n) / q.but}%"></span></div></div>
        <b>${fait ? 'Réussie' : `${n} / ${q.but}`}</b></li>`;
    }).join('');
  });
  const duJour = quetesDuJour(jour), reussies = duJour.filter((q) => (c.jour.payees as string[]).includes(q.id)).length;
  document.querySelectorAll('[data-quetes-resume]').forEach((bloc) => {
    bloc.querySelector('p')!.textContent = fermes ? `${fermes} coffre${fermes > 1 ? 's' : ''} à ouvrir !` : reussies === duJour.length ? "Quêtes du jour réussies !" : `${reussies} quête${reussies > 1 ? 's' : ''} sur ${duJour.length} aujourd'hui`;
    bloc.querySelectorAll('.etoiles-jour > span').forEach((e, i) => e.classList.toggle('ok', i < reussies));
  });
  document.querySelectorAll('[data-compte-quetes]').forEach((b) => { b.textContent = `${reussies}/${duJour.length}`; });
  document.querySelectorAll('[data-compte-coffre]').forEach((b) => { b.textContent = fermes ? '!' : `${avance}/${COFFRES.exercices}`; });
  document.querySelectorAll('[data-coffre-etat]').forEach((bloc) => {
    bloc.classList.toggle('a-ouvrir', fermes > 0);
    bloc.querySelector('[data-coffre-texte]')!.textContent = fermes ? `${fermes} coffre${fermes > 1 ? 's' : ''} à ouvrir !`
      : !restants(p.objets).length ? 'Ta collection est complète !'
      : coffresDuJour(p.coffres, jour) ? `Encore ${manque} exercice${manque > 1 ? 's' : ''} pour gagner un coffre.`
      : "Tu as gagné tous les coffres d'aujourd'hui.";
    bloc.querySelector('a')!.textContent = fermes ? 'Ouvrir' : 'Voir mes coffres';
    const barre = bloc.querySelector('.barre')!;
    barre.setAttribute('aria-valuenow', String(avance));
    barre.querySelector('span')!.style.width = `${(100 * avance) / COFFRES.exercices}%`;
  });
}
afficher();
addEventListener('progression', afficher);
addEventListener('storage', afficher);
document.addEventListener('visibilitychange', afficher); // page laissée ouverte après minuit
