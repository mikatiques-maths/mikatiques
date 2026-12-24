// La page du cahier qui tourne : une feuille à deux faces (copies des pages) pivote autour de la spirale.
export const DUREE = 950;
const calme = matchMedia('(prefers-reduced-motion: reduce)'), etroit = matchMedia('(max-width: 860px)'); // étroit : une seule page à la fois

function copier(page: HTMLElement) {
  const copie = page.cloneNode(true) as HTMLElement, champs = page.querySelectorAll('input');
  copie.querySelectorAll('input').forEach((c, i) => { c.value = champs[i].value; c.checked = champs[i].checked; });
  const visible = (x: Element) => { const s = getComputedStyle(x); return s.display !== 'none' && s.position !== 'absolute'; };
  [...copie.children].filter((_, i) => !visible(page.children[i])).forEach((x) => x.remove()); // la copie ne garde que ce qu'on voit
  copie.querySelectorAll('.exo:not(.ici)').forEach((x) => x.remove());
  copie.querySelectorAll('[id]:not(svg *)').forEach((x) => { if (!['serie', 'filtres'].includes(x.id)) x.removeAttribute('id'); }); // ces deux noms servent aux styles
  copie.querySelectorAll('[aria-live], [role]').forEach((x) => { x.removeAttribute('aria-live'); x.removeAttribute('role'); });
  copie.classList.add('copie');
  copie.inert = true;
  copie.setAttribute('aria-hidden', 'true');
  return copie;
}
const boite = (classe: string, ...dedans: HTMLElement[]) => { const d = document.createElement('div'); d.className = classe; d.append(...dedans); return d; };

/** Tourne une feuille pendant que faire() change les deux pages. sens : 1 en avant, -1 en arrière. */
export function tourner(cahier: HTMLElement, faire: () => void, sens: 1 | -1 = 1) {
  cahier.querySelectorAll(':scope > .volante, :scope > .copie, :scope > .balaye').forEach((x) => x.remove()); // un tour encore en cours
  if (calme.matches) return faire();
  const gauche = cahier.querySelector<HTMLElement>('.gauche')!, droite = cahier.querySelector<HTMLElement>('.droite')!;
  const avant = [copier(gauche), copier(droite)];
  faire();
  const apres = [copier(gauche), copier(droite)], enAvant = sens > 0;
  const feuille = boite('volante', boite('recto', enAvant ? avant[1] : apres[1], boite('voile')), boite('verso', enAvant ? apres[0] : avant[0], boite('voile')));
  feuille.inert = true;
  feuille.setAttribute('aria-hidden', 'true');
  const ombre = boite('balaye'), dessous = enAvant ? avant[0] : avant[1]; // l'ancienne page reste visible jusqu'à ce que la feuille la couvre
  if (etroit.matches) Object.assign(feuille.style, { left: 0, top: `${droite.offsetTop}px`, height: `${droite.offsetHeight}px`, bottom: 'auto' });
  else cahier.append(dessous, ombre);
  cahier.append(feuille);
  const reglage: KeyframeAnimationOptions = { duration: DUREE, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'both', direction: enAvant ? 'normal' : 'reverse' };
  feuille.querySelectorAll('.voile').forEach((v) => v.animate([{ opacity: 0 }, { opacity: 1, offset: .5 }, { opacity: 0 }], reglage));
  ombre.animate([{ opacity: .38 }, { opacity: .2, offset: .4 }, { opacity: 0, offset: .75 }, { opacity: 0 }], reglage);
  feuille.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(-50deg) skewY(-3deg)', offset: .3 }, { transform: 'rotateY(-125deg) skewY(3deg)', offset: .68 }, { transform: 'rotateY(-180deg)' }], reglage)
    .onfinish = () => [feuille, ombre, dessous].forEach((x) => x.remove());
}
