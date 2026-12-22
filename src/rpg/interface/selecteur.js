// Sélecteur de couleur : nuancier (teinte et intensité), clarté, code, couleurs proposées.
// ouvrir({ nom, couleur, choix }) affiche une zone ; surChange(couleur) est appelé à chaque modification.
import { clarte, hexVersHsl, hslVersHex, lireHex } from '../couleurs.js';

export function creerSelecteur(racine, surChange) {
  racine.innerHTML = `<div class="sel-tete"><b></b><button class="outil" type="button" data-r="origine">Couleur d'origine</button><button class="outil" type="button" data-r="hasard">Au hasard</button></div>
    <div class="nuancier" tabindex="0" role="slider" aria-label="Teinte et intensité, avec les flèches du clavier" aria-valuemin="0" aria-valuemax="359"></div>
    <input type="range" class="clarte" min="0" max="100" step="any" aria-label="Du plus foncé au plus clair">
    <div class="sel-bas"><i></i><input class="hex" maxlength="7" autocomplete="off" spellcheck="false" aria-label="Code de la couleur"><div class="rapides" role="group" aria-label="Couleurs proposées"></div></div>`;
  const q = (s) => racine.querySelector(s);
  const nuancier = q('.nuancier'), clarte = q('.clarte'), hex = q('.hex'), rapides = q('.rapides');
  // Teinte, intensité et clarté sont gardées à part : passer par le gris ou le noir ne fait pas oublier la teinte.
  let hsl = [0, 0, 0], couleur = '#000000', zone = null;
  const borner = (v, max) => Math.min(max, Math.max(0, v));
  function afficher() {
    const [h, s, l] = hsl;
    nuancier.style.setProperty('--x', h / 3.6 + '%'); nuancier.style.setProperty('--y', 100 - s + '%');
    nuancier.setAttribute('aria-valuenow', Math.round(h));
    nuancier.setAttribute('aria-valuetext', `Teinte ${Math.round(h)} degrés, intensité ${Math.round(s)} %`);
    clarte.value = l; clarte.style.setProperty('--teinte', hslVersHex(h, s, 50));
    q('.sel-bas i').style.background = couleur;
    if (document.activeElement !== hex) hex.value = couleur.toUpperCase();
    rapides.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === couleur));
  }
  const choisir = (c, nouveau = hexVersHsl(c)) => { hsl = nouveau; couleur = c; afficher(); surChange(c); };
  const choisirHsl = (h, s, l) => choisir(hslVersHex(h, s, l), [h, s, l]);
  const viser = (e) => {
    const r = nuancier.getBoundingClientRect();
    const l = hsl[2] < 8 || hsl[2] > 94 ? 50 : hsl[2]; // depuis le noir ou le blanc, rien ne changerait à l'écran
    choisirHsl(borner(((e.clientX - r.left) / r.width) * 360, 359), 100 - borner(((e.clientY - r.top) / r.height) * 100, 100), l);
  };
  nuancier.addEventListener('pointerdown', (e) => { nuancier.setPointerCapture(e.pointerId); viser(e); });
  nuancier.addEventListener('pointermove', (e) => { if (nuancier.hasPointerCapture(e.pointerId)) viser(e); });
  nuancier.addEventListener('keydown', (e) => {
    const pas = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] }[e.key];
    if (!pas) return;
    e.preventDefault();
    choisirHsl((hsl[0] + pas[0] + 360) % 360, borner(hsl[1] + pas[1], 100), hsl[2]);
  });
  clarte.addEventListener('input', () => choisirHsl(hsl[0], hsl[1], Number(clarte.value)));
  hex.addEventListener('input', () => { const c = lireHex(hex.value); hex.setAttribute('aria-invalid', !c); if (c) choisir(c); });
  hex.addEventListener('blur', () => { hex.removeAttribute('aria-invalid'); afficher(); });
  rapides.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) choisir(b.dataset.c); });
  q('[data-r=origine]').addEventListener('click', () => choisir(zone.origine));
  q('[data-r=hasard]').addEventListener('click', () => choisir(couleurAuHasard(zone)));
  return {
    ouvrir(z) {
      zone = z; couleur = z.couleur; hsl = hexVersHsl(couleur);
      q('.sel-tete b').textContent = z.nom;
      rapides.innerHTML = z.choix.map((c) => `<button type="button" data-c="${c}" style="--c:${c}" aria-label="Couleur ${c.toUpperCase()}"></button>`).join('');
      afficher();
    },
  };
}
export const auHasard = (t) => t[Math.floor(Math.random() * t.length)];
/** Les zones « sages » (peau, ventre) restent dans les couleurs proposées ; les autres sont libres une fois sur deux. */
export const couleurAuHasard = (z) => (z.sage || Math.random() < 0.5 ? auHasard(z.choix) : hslVersHex(Math.random() * 360, 30 + Math.random() * 45, 32 + Math.random() * 36));
