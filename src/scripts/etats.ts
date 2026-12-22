// Affiche « ✔ travaillé » ou « vu » à côté des chapitres déjà ouverts.
import { lire } from './progression';

export function afficherEtats() {
  const p = lire();
  document.querySelectorAll<HTMLElement>('[data-etat]').forEach((el) => {
    const id = el.dataset.etat!;
    if (p.travailles[id]) { el.textContent = '✔ travaillé'; el.className = 'etat vu'; }
    else if (p.vus[id]) { el.textContent = 'vu'; el.className = 'etat'; }
    if (p.favoris.includes(id)) el.textContent = '♥︎ ' + el.textContent;
  });
}
afficherEtats();
