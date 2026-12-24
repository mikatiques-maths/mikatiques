// Ballons de fractions : le personnage saute pour éclater les ballons égaux à la fraction affichée. Trois erreurs, expliquées, et la partie est finie.
import { ballonSvg } from '../dessins-jeux.js';
import { Perso, calme, pause } from '../perso.js';
import { expliquer, mancheDeFractions } from '../questions.js';

const COULEURS = ['#c8502a', '#2f8f88', '#8a5a94', '#a96a10'], VIES = 3;

export default function lancer({ scene, dire, feter, grandeur: g, record }) {
  scene.innerHTML = '<div class="carton cible"></div><p class="annonce-jeu" aria-live="polite"></p>';
  const cible = scene.querySelector('.cible'), annonce = scene.querySelector('.annonce-jeu'), perso = new Perso(scene, 165 * g), sol = () => scene.clientHeight * .88;
  let ballons = [], reste = 0, points = 0, vies = VIES, numero = 0, fraction = '', encours = true, occupe = false;
  const s = (n) => `${n} ballon${n > 1 ? 's' : ''}`, score = () => dire(`${s(points)} · ${'♥'.repeat(vies)}${'♡'.repeat(VIES - vies)}`);
  perso.poser(scene.clientWidth / 2, sol());

  function placer() {
    const l = scene.clientWidth, h = scene.clientHeight, colonnes = l < 700 ? 4 : 8, large = Math.min(l, 1500 * g / 1.2), marge = (l - large) / 2;
    ballons.forEach((b, i) => { b.x = marge + (i % colonnes + .5) * large / colonnes - 45 * g; b.y = h * (colonnes === 4 ? (i < 4 ? .2 : .42) : .24 + (i % 2) * .15); });
  }
  function manche() {
    const m = mancheDeFractions(numero++, fraction), [a, b] = m.cible.split('/');
    fraction = m.cible; reste = 4;
    cible.innerHTML = `Éclate tout ce qui vaut <span class="fraction"><span>${a}</span><span>${b}</span></span>`;
    ballons.forEach((x) => x.el.remove());
    ballons = m.ballons.map((x, i) => {
      const el = Object.assign(document.createElement('button'), { type: 'button', className: 'ballon', innerHTML: ballonSvg(x.texte, COULEURS[i % 4]) }), o = { ...x, el, phase: Math.random() * 6 };
      el.setAttribute('aria-label', x.texte);
      el.onclick = () => viser(o);
      scene.append(el);
      return o;
    });
    placer();
  }
  function flotter(t) {
    if (!encours) return;
    for (const b of ballons) b.el.style.translate = `${b.x}px ${b.y + (calme.matches ? 0 : Math.sin(t / 700 + b.phase) * 12)}px`;
    requestAnimationFrame(flotter);
  }
  async function viser(b) {
    if (occupe || b.fini || !vies) return;
    occupe = true;
    const saut = perso.sauter(b.x + 45 * g, sol(), { haut: Math.max(60, sol() - b.y - 255 * g), duree: 520 });
    await pause(calme.matches ? 0 : 300);
    if (!encours) return;
    b.fini = true;
    annonce.textContent = expliquer(b.texte, fraction, b.bon);
    if (b.bon) { b.el.classList.add('eclate'); b.el.disabled = true; points++; reste--; } else { b.el.classList.add('rate'); b.el.disabled = true; vies--; }
    score();
    await saut;
    if (!encours) return;
    if (!vies) return finir();
    if (!reste) { feter(); perso.montrer('salut'); await pause(1300); if (!encours) return; annonce.textContent = ''; perso.montrer('face'); manche(); }
    occupe = false;
  }
  function finir() {
    const nouveau = record(points) && points > 0;
    if (nouveau) feter();
    cible.innerHTML = `<div class="bilan-jeu"><h2>${s(points)} éclaté${points > 1 ? 's' : ''} !</h2>${nouveau ? '<p>Nouveau record !</p>' : ''}<button type="button" class="btn">Rejouer</button></div>`;
    const b = cible.querySelector('button');
    b.onclick = () => { points = numero = 0; vies = VIES; occupe = false; annonce.textContent = ''; score(); manche(); };
    b.focus({ preventScroll: true });
  }
  const taille = new ResizeObserver(() => { placer(); if (!occupe) perso.poser(perso.x, sol()); }); taille.observe(scene);
  score(); manche(); requestAnimationFrame(flotter);
  return () => { encours = false; taille.disconnect(); if (vies && points) record(points); }; // il part avant la fin : son score compte
}
