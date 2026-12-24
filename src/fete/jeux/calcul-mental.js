// Le mât de force : une minute de calcul mental, chaque bonne réponse fait grimper le palet. Mêmes calculs, mêmes records et même XP que la page /jeux/calcul-mental/.
import { valeur } from '../../lib/reponses';
import { BAREME } from '../../rpg/experience.js';
import { MAT } from '../dessins-jeux.js';
import { Perso } from '../perso.js';
import { CALCULS, fr } from '../questions.js';

const NIVEAUX = ['additions, soustractions', 'tables de multiplication', 'tout mélangé, décimaux'], DUREE = 60_000, SOMMET = 30;

export default function lancer({ scene, dire, feter, record, recordActuel }) {
  scene.innerHTML = `<div class="mat"><div class="carton"></div><div class="tour">${MAT}</div></div>`;
  const carton = scene.querySelector('.carton'), tour = scene.querySelector('.tour'), palet = scene.querySelector('.palet-jeu'), perso = new Perso(tour, 100);
  let points = 0, horloge = 0;
  const placer = () => { perso.taille(tour.clientHeight * .3); perso.poser(tour.clientWidth * .1, tour.clientHeight * .93); };
  const s = (n) => `${n} point${n > 1 ? 's' : ''}`, monter = () => { palet.style.translate = `0 ${-Math.min(SOMMET, points) * 7.4}px`; };
  const taille = new ResizeObserver(placer); taille.observe(tour);

  function accueil(titre, detail = '') {
    dire('');
    carton.innerHTML = `<h2>${titre}</h2>${detail && `<p>${detail}</p>`}<div class="niveaux">${NIVEAUX.map((nom, i) => { const r = recordActuel(`calcul-mental-${i + 1}`); return `<button type="button" data-niveau="${i + 1}"><b>Niveau ${i + 1}</b> ${nom}${r ? `<small>Ton record : ${r}</small>` : ''}</button>`; }).join('')}</div><p class="regle-jeu">Une erreur ne fait pas perdre de point, juste du temps. Tu gagnes ${BAREME.calculMental} XP la première fois que le palet atteint chaque marque.</p>`;
  }
  function partir(niveau) {
    const fin = Date.now() + DUREE;
    let attendu = 0;
    points = 0; monter(); scene.querySelector('.cloche').classList.remove('sonne');
    carton.innerHTML = '<p class="operation" aria-live="polite"></p><form novalidate><input inputmode="decimal" autocomplete="off" aria-label="Ton résultat"><button class="btn">OK</button></form><p class="retour" aria-live="polite">Écris le résultat, puis Entrée.</p>';
    const operation = carton.querySelector('.operation'), champ = carton.querySelector('input'), retour = carton.querySelector('.retour');
    const question = () => { const [texte, resultat] = CALCULS[niveau](); operation.textContent = texte; attendu = resultat; champ.value = ''; };
    question(); champ.focus({ preventScroll: true });
    carton.querySelector('form').onsubmit = (e) => {
      e.preventDefault();
      champ.focus({ preventScroll: true });
      if (!champ.value.trim()) return;
      if (Math.abs(valeur(champ.value) - attendu) < 1e-9) {
        points++; monter();
        retour.textContent = 'Juste !'; retour.className = 'retour juste';
        perso.sauter(perso.x, perso.y, { haut: 40, duree: 300 });
        if (points === SOMMET) { scene.querySelector('.cloche').classList.add('sonne'); feter(); }
      } else { retour.textContent = `Non : ${operation.textContent} = ${fr(attendu)}`; retour.className = 'retour faux'; }
      question();
    };
    clearInterval(horloge);
    horloge = setInterval(() => {
      const reste = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
      dire(`${s(points)} · ${reste} s`);
      if (reste) return;
      clearInterval(horloge);
      const nouveau = record(points, `calcul-mental-${niveau}`) && points > 0;
      if (nouveau) feter();
      accueil(`${s(points)} !`, nouveau ? 'Nouveau record !' : '');
      carton.querySelector('button').focus({ preventScroll: true });
    }, 200);
  }
  carton.onclick = (e) => { const b = e.target.closest('[data-niveau]'); if (b) partir(+b.dataset.niveau); };
  accueil('Choisis ton niveau');
  return () => { clearInterval(horloge); taille.disconnect(); };
}
