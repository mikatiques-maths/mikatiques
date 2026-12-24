// Saute-multiples : le personnage court sur les livres et saute pour attraper les multiples. Trois erreurs, et la partie est finie.
import { peindrePerso } from '../perso.js';
import { hasard, nombreAAttraper } from '../questions.js';

const LIVRES = ['#4f6b45', '#9c5f24', '#2f6672', '#6f4a78', '#9a3f2a'], TAILLE = 140, FINESSE = 2.5;

export default function lancer({ scene, planche, dire, feter, record }) {
  const etroit = scene.clientWidth < 700, [L, H, X] = etroit ? [420, 460, 96] : [640, 360, 150], SOL = H - 66, NOMBRES = SOL - 180, ALLURE = etroit ? .72 : 1; // téléphone : image plus haute, et moins vite, car les nombres arrivent de moins loin
  scene.innerHTML = `<canvas class="toile-jeu" style="--ratio:${L / H}" width="${L * FINESSE}" height="${H * FINESSE}" role="img" aria-label="Le personnage court. Appuie sur Espace pour sauter."></canvas>`;
  const toile = scene.firstElementChild, c = toile.getContext('2d');
  let encours = true, p;
  const partie = () => { p = { k: [3, 4, 6, 7, 8, 9][hasard(0, 5)], points: 0, vies: 3, haut: 0, elan: 0, nombres: [], prochain: 0, avant: 0, chemin: 0, fini: 0, message: '', bon: true, jusqua: 0 }; score(); };
  const score = () => dire(`${p.points} attrapé${p.points > 1 ? 's' : ''} · ${'♥'.repeat(p.vies)}${'♡'.repeat(3 - p.vies)}`);
  const ecrire = (texte, x, y, taille, couleur) => { c.font = `700 ${taille}px Kalam, cursive`; c.textAlign = 'center'; c.fillStyle = couleur; c.fillText(texte, x, y); };
  const disque = (x, y, r, couleur) => { c.fillStyle = couleur; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

  function avancer(t, dt) {
    const vitesse = (190 + p.points * 9) * ALLURE;
    p.chemin += dt * vitesse;
    p.elan += 1500 * dt; p.haut = Math.min(0, p.haut + p.elan * dt); if (!p.haut) p.elan = 0;
    p.prochain -= dt;
    if (p.prochain <= 0) { p.nombres.push({ ...nombreAAttraper(p.k), x: L + 50 }); p.prochain = 1.25 - Math.min(.45, p.points * .03); }
    for (const n of p.nombres) {
      n.x -= vitesse * dt;
      if (n.pris || Math.abs(n.x - X) >= 42 || p.haut >= -62) continue;
      n.pris = true; p.bon = n.bon; p.jusqua = t + 1.6;
      if (n.bon) { p.points++; p.message = `${n.v} = ${p.k} × ${n.v / p.k}`; } else { p.vies--; p.message = `${n.v} n'est pas un multiple de ${p.k}`; }
      score();
      if (!p.vies) { p.fini = t; p.nouveau = record(p.points) && p.points > 0; if (p.nouveau) feter(); }
    }
    p.nombres = p.nombres.filter((n) => n.x > -50);
  }
  function image(ms) {
    if (!encours) return;
    const t = ms / 1000, dt = Math.min(.04, p.avant ? t - p.avant : 0);
    p.avant = t;
    if (!p.fini) avancer(t, dt);
    c.setTransform(FINESSE, 0, 0, FINESSE, 0, 0);
    const ciel = c.createLinearGradient(0, 0, 0, H); ciel.addColorStop(0, '#6fb7b5'); ciel.addColorStop(1, '#f6dfb2');
    c.fillStyle = ciel; c.fillRect(0, 0, L, H);
    c.fillStyle = '#8fc0a2'; for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(780 - (p.chemin * .25 + i * 190) % 950, SOL + 6, 130, 80, 0, 0, 7); c.fill(); }
    for (let i = 0; i < 8; i++) { const x = 700 - (p.chemin + i * 104) % 832; c.fillStyle = LIVRES[i % 5]; c.fillRect(x, SOL - 4, 100, 70); c.fillStyle = '#fff5ee'; c.fillRect(x + 3, H - 5, 97, 3); }
    for (const n of p.nombres) if (!n.pris) { disque(n.x, NOMBRES, 34, '#36312b'); disque(n.x, NOMBRES, 31, '#fff5ee'); ecrire(n.v, n.x, NOMBRES + 12, 34, '#9a3f2a'); }
    if (p.fini) peindrePerso(c, planche, 'face', 0, X, SOL, TAILLE);
    else if (p.haut < 0) peindrePerso(c, planche, 'sautD', 0, X, SOL + p.haut, TAILLE);
    else peindrePerso(c, planche, 1, Math.floor(p.chemin / 9) % 8, X, SOL, TAILLE); // un pas de course tous les 72 pixels
    ecrire(`Multiples de ${p.k}`, L / 2, 42, 32, '#24505a');
    if (t < p.jusqua) ecrire(p.message, etroit ? L / 2 : 405, 74, 24, p.bon ? '#2a5a1a' : '#9a2a14');
    if (p.chemin < 700 && !p.fini) ecrire(etroit ? "Touche l'image pour sauter" : "Touche l'image, ou appuie sur Espace, pour sauter", L / 2, H - 25, 20, '#fff');
    if (p.fini) { c.fillStyle = 'rgba(31,26,32,.72)'; c.fillRect(0, 0, L, H); ecrire(`${p.points} multiple${p.points > 1 ? 's' : ''} attrapé${p.points > 1 ? 's' : ''}`, L / 2, 150, etroit ? 34 : 46, '#ffe3b0'); if (p.nouveau) ecrire('Nouveau record !', L / 2, 192, 28, '#fff'); ecrire(etroit ? "Touche l'image pour rejouer" : "Touche l'image, ou appuie sur Espace, pour rejouer", L / 2, 235, 22, '#fff'); }
    requestAnimationFrame(image);
  }
  const sauter = () => { if (p.fini) { if (p.avant > p.fini + 1) partie(); } else if (!p.haut) { p.elan = -690; p.haut = -1; } };
  const touche = (e) => { if (e.code !== 'Space' && e.key !== 'ArrowUp') return; if (e.target.closest?.('.quitter') && e.code === 'Space') return; e.preventDefault(); if (!e.repeat) sauter(); };
  toile.addEventListener('pointerdown', sauter); addEventListener('keydown', touche);
  toile.tabIndex = -1; toile.focus({ preventScroll: true }); // Espace fait sauter, et n'appuie pas sur « Quitter »
  partie(); requestAnimationFrame(image);
  return () => { encours = false; removeEventListener('keydown', touche); if (!p.fini && p.points) record(p.points); }; // il part avant la fin : son score compte
}
