// De l'accueil à la fête foraine : un rideau de chapiteau se ferme, et s'ouvre sur la page Jeux (styles « Arrivée » de global.css).
import { partirApres } from './depart';

/** La fête foraine est réservée aux ordinateurs : trop lourde pour un téléphone ou une tablette. Même règle dans fete.css et accueil.css. */
export const sansFete = matchMedia('(pointer: coarse), (max-width: 600px)');

export function fermerRideau(adresse: string) {
  if (document.querySelector('.rideau')) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { location.href = adresse; return; }
  fetch(adresse).catch(() => { /* la page se chargera normalement */ }); // le navigateur la prépare pendant l'animation
  const rideau = document.createElement('div');
  rideau.className = 'rideau';
  rideau.innerHTML = '<i></i><i></i>';
  document.body.append(rideau);
  const anims = [...rideau.children].map((pan, i) => pan.animate([{ translate: `${i ? 102 : -102}% 0` }, { translate: '0 0' }], { duration: 750, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both' }));
  partirApres(rideau, anims, 'fete', adresse, () => rideau.remove());
  addEventListener('pageshow', (e) => { if (e.persisted) rideau.dispatchEvent(new Event('close')); }, { once: true }); // retour en arrière
}
