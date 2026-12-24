// Affiche le personnage en situation dans <div data-scene="…">, seulement quand le bloc devient visible.
// L'image finie est gardée par le navigateur (Cache Storage) : les dessins, plus lourds, ne sont chargés que si elle manque ou si le personnage a changé.
import { POSES } from '../rpg/dessin/poses.js';
import { lire } from './progression';

const MEMOIRE = 'mk-scenes', VERSION = 6; // augmenter ce numéro quand les dessins changent

async function image(personnage: unknown, scene: string, marque: string): Promise<Blob | null> {
  const cle = `/scene-${scene}`, memoire = await globalThis.caches?.open(MEMOIRE).catch(() => null), signe = encodeURIComponent(VERSION + marque); // pas de mémoire en navigation privée stricte
  const gardee = await memoire?.match(cle);
  if (gardee?.headers.get('x-personnage') === signe) return gardee.blob();
  const { fabriquerScene } = await import('../rpg/avatar.js');
  const nouvelle = await fabriquerScene(personnage, scene);
  if (nouvelle && personnage) await memoire?.put(cle, new Response(nouvelle, { headers: { 'x-personnage': signe } })).catch(() => {});
  return nouvelle;
}
/** Les images du personnage enregistré, pour une page qui les affiche elle-même (la fête foraine). */
export const imageScene = (scene: string) => { const { personnage } = lire(); return image(personnage, scene, JSON.stringify(personnage ?? null)); };
async function dessiner(bloc: HTMLElement) {
  const { personnage } = lire(), marque = JSON.stringify(personnage ?? null), scene = bloc.dataset.scene!;
  if (bloc.dataset.marque === marque) return;
  bloc.dataset.marque = marque;
  if (!personnage) globalThis.caches?.delete(MEMOIRE).catch(() => {});
  const blob = await image(personnage, scene, marque).catch(() => null);
  if (bloc.dataset.marque !== marque) return; // il a encore changé entre-temps
  if (!blob) { delete bloc.dataset.marque; return; } // dessins pas arrivés : on réessaiera
  const dessin = new Image();
  dessin.alt = scene in POSES ? `Ton personnage ${(POSES as Record<string, { texte?: string }>)[scene].texte}` : '';
  dessin.src = URL.createObjectURL(blob);
  dessin.onload = () => { URL.revokeObjectURL(dessin.src); if (bloc.dataset.marque === marque) bloc.replaceChildren(dessin); };
}
const blocs = [...document.querySelectorAll<HTMLElement>('[data-scene]')];
const vue = new IntersectionObserver((vus) => vus.forEach((v) => { if (v.isIntersecting) dessiner(v.target as HTMLElement); }), { rootMargin: '200px' });
blocs.forEach((b) => vue.observe(b));
const actualiser = () => blocs.filter((b) => b.dataset.marque).forEach(dessiner);
addEventListener('progression', actualiser);
addEventListener('storage', actualiser);
