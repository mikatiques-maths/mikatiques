// Affiche l'avatar de l'élève partout où la page contient <img data-avatar>.
// L'image est gardée en mémoire : les dessins (plus lourds) ne sont chargés que si elle manque.
import { lire } from './progression';

const CLE = 'mk-avatar';

async function image(personnage: unknown): Promise<string | null> {
  const marque = `7${JSON.stringify(personnage)}`; // augmenter ce numéro quand les dessins changent
  try {
    const garde = JSON.parse(localStorage.getItem(CLE) || 'null');
    if (garde?.marque === marque && String(garde.image).startsWith('data:image/')) return garde.image;
  } catch { /* image illisible : on la refait */ }
  const { fabriquerAvatar } = await import('../rpg/avatar.js');
  const nouvelle = await fabriquerAvatar(personnage);
  try { localStorage.setItem(CLE, JSON.stringify({ marque, image: nouvelle })); } catch { /* sans mémoire, on la refera */ }
  return nouvelle;
}

/** Personnage d'une espèce retirée du site : l'élève doit en créer un nouveau. */
const ancien = (personnage: unknown) => !!personnage && (personnage as { espece?: string }).espece !== 'humain';
/** L'élève a-t-il un personnage du nouveau style, ou qui sait y passer ? */
export const aUnPersonnage = () => { const { personnage } = lire(); return !!personnage && !ancien(personnage); };

/** Met à jour les avatars ; data-sans et data-avec montrent un bloc selon qu'un personnage existe ou non. */
export async function afficherAvatar() {
  const { personnage } = lire();
  // toggleAttribute et non « hidden = » : la silhouette est un dessin SVG, qui n'a pas cette propriété
  document.querySelectorAll('[data-sans-personnage]').forEach((e) => e.toggleAttribute('hidden', !!personnage));
  document.querySelectorAll('[data-avec-personnage]').forEach((e) => e.toggleAttribute('hidden', !personnage));
  document.querySelectorAll('[data-ancienne-espece]').forEach((e) => e.toggleAttribute('hidden', !ancien(personnage)));
  const src = personnage ? await image(personnage) : null;
  document.querySelectorAll<HTMLImageElement>('img[data-avatar]').forEach((i) => { i.hidden = !src; if (src) i.src = src; });
  if (!personnage) try { localStorage.removeItem(CLE); } catch { /* rien */ }
}
afficherAvatar();
addEventListener('progression', afficherAvatar);
addEventListener('storage', afficherAvatar); // changement fait dans un autre onglet
// Une fois le personnage créé, les liens vers lui ouvrent son inventaire, sur l'accueil. Seuls les liens « data-modifier » mènent à la création.
document.addEventListener('click', (e) => {
  const lien = (e.target as Element).closest<HTMLAnchorElement>('a[href*="/personnage/"]:not([data-modifier])');
  if (lien && aUnPersonnage()) lien.href = document.querySelector<HTMLAnchorElement>('.brand')!.href + '#personnage';
}, true);
