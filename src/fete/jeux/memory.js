// Memory : 8 paires d'objets, d'abord ceux du sac de l'élève, puis d'autres qui lui restent à gagner.
import { lire } from '../../scripts/progression';
import { possedes } from '../../rpg/exploits.js';
import { OBJETS } from '../../rpg/objets.js';
import { Perso, pause } from '../perso.js';
import { melanger, pointsMemory } from '../questions.js';

const PAIRES = 8, adresse = (id) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/objets/${id}.webp`;

export default function lancer({ scene, dire, feter, record }) {
  let encours = true, perso = null;
  const placer = () => { if (scene.clientWidth <= 1000) { perso?.el.remove(); perso = null; return; } perso ??= new Perso(scene, 100); perso.taille(scene.clientHeight * .3); perso.poser(scene.clientWidth * .12, scene.clientHeight * .9); };
  const taille = new ResizeObserver(placer); taille.observe(scene);

  function partie() {
    const sac = melanger([...new Set(possedes(lire()))]), autres = melanger(Object.keys(OBJETS).filter((id) => !sac.includes(id)));
    const cartes = melanger([...sac, ...autres].slice(0, PAIRES).flatMap((id) => [id, id]));
    let vues = [], essais = 0, paires = 0, attend = false;
    scene.querySelector('.grille-memory')?.remove(); scene.querySelector('.annonce-jeu')?.remove(); scene.querySelector('.fin-memory')?.remove();
    scene.insertAdjacentHTML('beforeend', `<div class="grille-memory">${cartes.map((id, i) => `<button type="button" class="mem" data-i="${i}" aria-label="Carte ${i + 1}, cachée"><span><i>?</i><em><img src="${adresse(id)}" alt=""></em></span></button>`).join('')}</div><p class="annonce-jeu" aria-live="polite"></p>`);
    const annonce = scene.querySelector('.annonce-jeu'), score = () => dire(`${paires} paire${paires > 1 ? 's' : ''} sur ${PAIRES} · ${essais} essai${essais > 1 ? 's' : ''}`);
    score();
    scene.querySelector('.grille-memory').onclick = async (e) => {
      const b = e.target.closest('.mem');
      if (!b || attend || b.classList.contains('retournee')) return;
      const id = cartes[b.dataset.i];
      b.classList.add('retournee'); b.setAttribute('aria-label', OBJETS[id].nom); vues.push(b);
      if (vues.length < 2) return;
      const [x, y] = vues, pareilles = cartes[x.dataset.i] === cartes[y.dataset.i];
      vues = []; attend = true; essais++;
      if (pareilles) paires++;
      score();
      await pause(pareilles ? 350 : 900);
      if (!encours) return;
      if (pareilles) { x.classList.add('paire'); y.classList.add('paire'); annonce.textContent = OBJETS[id].nom; perso?.sauter(perso.x, perso.y, { haut: 60 }); } else for (const c of [x, y]) { c.classList.remove('retournee'); c.setAttribute('aria-label', `Carte ${+c.dataset.i + 1}, cachée`); }
      attend = false;
      if (paires < PAIRES) return;
      const points = pointsMemory(essais, PAIRES), nouveau = record(points);
      feter(); annonce.remove();
      scene.insertAdjacentHTML('beforeend', `<div class="carton fin-memory"><h2>${points} points !</h2><p>${nouveau ? 'Nouveau record ! ' : ''}Tu as trouvé les ${PAIRES} paires en ${essais} essais.</p><button type="button" class="btn">Rejouer</button></div>`);
      const rejouer = scene.querySelector('.fin-memory button'); rejouer.onclick = partie; rejouer.focus({ preventScroll: true });
    };
  }
  partie();
  return () => { encours = false; taille.disconnect(); };
}
