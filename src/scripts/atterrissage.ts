// Page Thèmes : on a choisi « Leçon », « Exercices » ou « Fiche ». Le vaisseau plonge vers la planète, qui grandit jusqu'à remplir l'écran, puis la page s'ouvre.
// La page qui arrive finit le mouvement : elle apparaît sous la même couleur, qui s'ouvre (script du début de Base.astro, styles « Arrivée » de global.css).
const DUREE = 850;

export function plonger(fiche: HTMLDialogElement, adresse: string, vaisseau: HTMLElement) {
  if (fiche.classList.contains('plonge')) return;
  const planete = fiche.querySelector<HTMLElement>('.planete')!, p = planete.getBoundingClientRect(), v = vaisseau.getBoundingClientRect(), couleur = fiche.style.getPropertyValue('--c').trim();
  const cx = innerWidth / 2, cy = innerHeight / 2, vx = p.x + p.width / 2, vy = p.y + p.height / 2, remplir = Math.hypot(innerWidth, innerHeight) / p.width * 1.1;
  const pilote = vaisseau.cloneNode(true) as HTMLElement, voile = document.createElement('div'), sx = v.x + v.width / 2, sy = v.y + v.height / 2; // il part d'où il est vraiment
  pilote.classList.add('pilote', 'plein-gaz');
  pilote.removeAttribute('style');
  pilote.style.width = `${vaisseau.offsetWidth}px`;
  pilote.style.setProperty('--sens', sx > cx ? '-1' : '1');
  voile.className = 'atmosphere';
  fiche.append(voile, pilote);
  fiche.classList.add('plonge');
  vaisseau.style.visibility = 'hidden';

  const reglage: KeyframeAnimationOptions = { duration: DUREE, fill: 'forwards' }, penche = Math.max(-0.6, Math.min(0.6, Math.atan2(cy - sy, Math.abs(cx - sx) || 1))) * (sx > cx ? -1 : 1);
  const place = (x: number, y: number, k: number, r: number) => `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${r}rad) scale(${k})`;
  const anims = [
    fiche.querySelector('.carte-planete')!.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(60px)', offset: 0.22 }, { opacity: 0 }], reglage),
    planete.animate([{ transform: 'none', easing: 'ease-in-out' }, { transform: `translate(${cx - vx}px, ${cy - vy}px) scale(1.5)`, offset: 0.45, easing: 'cubic-bezier(.6,0,.9,.6)' }, { transform: `translate(${cx - vx}px, ${cy - vy}px) scale(${remplir})` }], reglage),
    ...[...planete.querySelectorAll('.signe, .anneau, .drapeau')].map((x) => x.animate([{ opacity: 1 }, { opacity: 1, offset: 0.4 }, { opacity: 0, offset: 0.62 }, { opacity: 0 }], reglage)),
    pilote.animate([{ transform: place(sx, sy, 1, 0), easing: 'cubic-bezier(.4,0,.6,1)' }, { transform: place(sx + (cx - sx) * 0.35, sy + (cy - sy) * 0.35 - 40, 1.35, penche), offset: 0.28, easing: 'cubic-bezier(.4,0,.7,.7)' }, { transform: place(cx, cy, 0.08, penche), opacity: 1, offset: 0.62 }, { transform: place(cx, cy, 0.02, penche), opacity: 0 }], reglage),
    voile.animate([{ opacity: 0 }, { opacity: 0, offset: 0.6 }, { opacity: 1, offset: 0.97 }, { opacity: 1 }], reglage),
  ];
  let annule = false;
  fiche.addEventListener('close', () => { // touche Échap, ou retour en arrière du navigateur
    annule = true;
    anims.forEach((a) => a.cancel());
    voile.remove(); pilote.remove();
    fiche.classList.remove('plonge');
    vaisseau.style.visibility = '';
  }, { once: true });
  let parti = false;
  const partir = () => {
    if (annule || parti) return;
    parti = true;
    try { sessionStorage.setItem('mk-arrivee', couleur); } catch { /* rien */ }
    location.href = adresse;
  };
  anims[0].onfinish = partir;
  setTimeout(partir, DUREE + 400); // onglet en arrière-plan
}
