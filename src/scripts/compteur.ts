// Compte la visite, sans cookie ni identifiant (src/lib/compteur.ts). L'élève peut refuser dans les mentions légales : seul ce refus est noté, dans son navigateur.
import { adresseCompteur } from '../lib/compteur';

const CLE = 'mk-sans-stats';
const refuse = () => { try { return localStorage.getItem(CLE) === '1'; } catch { return false; } };
// Pas en local (http), ni pour une page affichée dans le menu Paramètres, ni pour un robot
if (location.protocol === 'https:' && self === top && !navigator.webdriver && !refuse()) {
  navigator.sendBeacon?.(adresseCompteur({ chemin: location.pathname, base: import.meta.env.BASE_URL.replace(/\/$/, ''), titre: document.title, provenance: document.referrer, site: location.hostname, largeur: screen.width }));
}

document.querySelectorAll<HTMLButtonElement>('[data-sans-stats]').forEach((b) => {
  const dire = () => { b.textContent = refuse() ? 'Compter à nouveau mes visites' : 'Ne plus compter mes visites'; b.nextElementSibling!.textContent = refuse() ? 'Tes visites ne sont pas comptées sur cet appareil.' : ''; };
  b.addEventListener('click', () => { try { if (refuse()) localStorage.removeItem(CLE); else localStorage.setItem(CLE, '1'); } catch { /* rien */ } dire(); });
  dire();
});
