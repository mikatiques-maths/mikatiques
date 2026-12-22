// Affiche le personnage en situation dans <div data-scene="…">, seulement quand le bloc devient visible.
import { lire } from './progression';

async function dessiner(bloc: HTMLElement) {
  const { personnage } = lire(), marque = JSON.stringify(personnage ?? null);
  if (bloc.dataset.marque === marque) return;
  bloc.dataset.marque = marque;
  const { afficherScene } = await import('../rpg/avatar.js');
  if (bloc.dataset.marque === marque) afficherScene(bloc, personnage, bloc.dataset.scene); // sinon, il a encore changé entre-temps
}
const blocs = [...document.querySelectorAll<HTMLElement>('[data-scene]')];
const vue = new IntersectionObserver((vus) => vus.forEach((v) => { if (v.isIntersecting) dessiner(v.target as HTMLElement); }), { rootMargin: '200px' });
blocs.forEach((b) => vue.observe(b));
const actualiser = () => blocs.filter((b) => b.dataset.marque).forEach(dessiner);
addEventListener('progression', actualiser);
addEventListener('storage', actualiser);
