// Le cadre du portrait de l'accueil et sa plaque de niveau. Règles et noms : src/cadres/regles.js ; dessins : un fichier par famille, chargé seulement s'il sert.
import { cadrePorte } from '../cadres/regles.js';
import { etatNiveau, totalXp } from '../rpg/experience.js';
import { cadresGagnes } from '../rpg/exploits.js';
import { lire } from './progression';

type Dessin = { derriere?: string; devant: string; plaque: (niveau: number, xp: string) => string };
const DESSINS: Record<string, () => Promise<{ default: { paliers: Record<string, Dessin> } }>> = {
  maths: () => import('../cadres/maths.js'), armurerie: () => import('../cadres/armurerie.js'), foret: () => import('../cadres/foret.js'), cosmos: () => import('../cadres/cosmos.js'), trophees: () => import('../cadres/trophees.js'),
};
const svg = (cadre: string, contenu = '') => `<svg class="dessin-cadre" viewBox="${cadre}" aria-hidden="true">${contenu}</svg>`;
/** Dessine un cadre et sa plaque dans un bloc .centre. essai : aperçu de l'inventaire (ses dégradés portent d'autres noms que ceux de l'accueil). */
export async function poserCadre(centre: HTMLElement, { famille, palier }: { famille: string; palier: number | string }, niveau: number, essai = false) {
  const cle = `${famille}-${palier}`, avant = centre.dataset.cadre, e = etatNiveau(totalXp(lire().gains)), xp = e.max ? 'MAX' : `${e.dansNiveau} / ${e.pourMonter} XP`;
  centre.dataset.cadre = cle;
  centre.dataset.palier = String(palier); // la place est gardée avant l'arrivée du dessin
  const d = (await DESSINS[famille]()).default.paliers[palier];
  if (centre.dataset.cadre !== cle) return; // un autre cadre a été demandé entre-temps
  const mettre = (nom: string, contenu: string) => { centre.querySelector(`[data-${nom}]`)!.innerHTML = essai ? contenu.replace(/(id="|url\(#)([a-z]+\d)/g, '$1essai-$2') : contenu; };
  if (avant !== cle || !centre.querySelector('.dessin-cadre')) {
    mettre('fond', svg('-200 -200 400 400', d.derriere));
    mettre('devant', svg('-200 -200 400 400', d.devant));
  }
  mettre('plaque', svg('-170 -20 340 130', d.plaque(niveau, xp)));
  if (avant && avant !== cle && !matchMedia('(prefers-reduced-motion: reduce)').matches) centre.animate([{ transform: 'scale(.85)', opacity: .3 }, { transform: 'scale(1)', opacity: 1 }], { duration: 450, easing: 'cubic-bezier(.2,1.5,.4,1)' });
}
/** Affiche le cadre de l'élève : seulement avec un personnage, à partir du premier palier. */
export function suivreCadre(centre: HTMLElement) {
  const enlever = () => { delete centre.dataset.cadre; delete centre.dataset.palier; centre.querySelectorAll('[data-fond], [data-devant], [data-plaque]').forEach((x) => { x.innerHTML = ''; }); };
  const afficher = () => {
    const p = lire(), { niveau } = etatNiveau(totalXp(p.gains)), porte = p.personnage ? cadrePorte(p.cadre, niveau, cadresGagnes(p)) : null;
    if (porte) poserCadre(centre, porte, niveau).catch(enlever); else enlever(); // dessin pas arrivé : on garde l'affichage simple
  };
  afficher();
  for (const quand of ['progression', 'storage']) addEventListener(quand, afficher);
}
