// Affiche le niveau et l'XP partout où la page les demande, et annonce les gains.
import { FAMILLES, TROPHEES, cadrePorte, palierFranchi } from '../cadres/regles.js';
import { etatNiveau, totalXp } from '../rpg/experience.js';
import { accorder, titrePorte } from '../rpg/exploits.js';
import { OBJETS, objetsGagnes } from '../rpg/objets.js';
import { lire } from './progression';

function afficherXp() {
  const p = lire(), e = etatNiveau(totalXp(p.gains));
  document.querySelectorAll('[data-xp-niveau]').forEach((x) => { x.textContent = String(e.niveau); });
  document.querySelectorAll('[data-xp-texte]').forEach((x) => { x.textContent = e.max ? 'Niveau maximum !' : `${e.dansNiveau} / ${e.pourMonter} XP`; });
  document.querySelectorAll<SVGElement>('[data-xp-anneau]').forEach((x) => { x.style.strokeDashoffset = String(100 - (100 * e.dansNiveau) / e.pourMonter); x.style.opacity = e.dansNiveau ? '1' : '0'; });
  document.querySelectorAll('[data-xp]').forEach((bloc) => {
    const barre = bloc.querySelector('.barre')!;
    barre.setAttribute('aria-valuemax', String(e.pourMonter));
    barre.setAttribute('aria-valuenow', String(e.dansNiveau));
    barre.querySelector('span')!.style.width = `${(100 * e.dansNiveau) / e.pourMonter}%`;
  });
  document.querySelectorAll('[data-titre-porte]').forEach((x) => { const t = titrePorte(p as any); x.textContent = t; x.toggleAttribute('hidden', !t); });
  document.querySelectorAll('[data-coffres]').forEach((x) => { x.toggleAttribute('hidden', !p.coffres.fermes); x.querySelector('[data-coffres-nb]')!.textContent = String(p.coffres.fermes); });
  document.querySelectorAll('[data-avec-xp]').forEach((x) => x.toggleAttribute('hidden', !e.total));
}
afficherXp();
addEventListener('progression', afficherXp);
addEventListener('storage', afficherXp); // changement fait dans un autre onglet

// Petite annonce en bas de l'écran. Elle disparaît à la fin de son animation CSS, en pause sous la souris ou le clavier.
const zone = document.getElementById('annonces-xp')!;
/** grand : annonce plus longue, avec l'avatar ; liens : [texte, adresse]. */
function annoncer(titre: string, detail = '', liens: [string, string][] = [], grand = false) {
  const boite = document.createElement('div');
  boite.className = 'annonce-xp' + (grand ? ' monte' : '') + (liens.length ? ' invite' : '');
  const avatar = document.querySelector<HTMLImageElement>('img[data-avatar]');
  if (grand && avatar?.src) {
    const image = new Image(72, 72);
    image.src = avatar.src; image.alt = '';
    boite.append(image);
  }
  const texte = document.createElement('div');
  texte.append(Object.assign(document.createElement('b'), { className: 'hand', textContent: titre.replace(' !', '\u00a0!') }));
  if (detail) texte.append(Object.assign(document.createElement('div'), { textContent: detail }));
  for (const [textContent, href] of liens) texte.append(Object.assign(document.createElement('a'), { textContent, href }));
  boite.append(texte);
  boite.addEventListener('animationend', (e) => { if (e.target === boite) boite.remove(); });
  boite.addEventListener('click', () => boite.remove());
  if (!grand) zone.querySelectorAll('.annonce-xp:not(.monte)').forEach((a) => a.remove()); // pas d'empilement si les gains se suivent
  zone.append(boite);
}
const page = zone.dataset.personnage!;
addEventListener('gain-xp', (ev) => {
  const { xp, avant, apres } = (ev as CustomEvent).detail;
  const monte = apres.niveau > avant.niveau, liens: [string, string][] = [];
  const objets = objetsGagnes(apres.niveau, avant.niveau) as (keyof typeof OBJETS)[];
  if (objets.length) liens.push([`Dans ton sac : ${objets.map((id) => OBJETS[id].nom).join(', ')}`, page + '#sac']);
  const palier = palierFranchi(avant.niveau, apres.niveau) as 10 | 20 | 25 | 40 | 50;
  if (palier && lire().personnage) liens.push([`Nouveau cadre pour ton portrait : ${FAMILLES[cadrePorte(lire().cadre, palier)!.famille as keyof typeof FAMILLES].paliers[palier]}`, page]);
  // Sans personnage, l'XP compte quand même : simple invitation au premier gain et à chaque niveau
  if (!lire().personnage && (monte || !avant.total)) liens.push(['Crée ton personnage', page]);
  annoncer(monte ? `Niveau ${apres.niveau} !` : `+${xp} XP`, monte ? `+${xp} XP. Bravo, tu progresses !` : '', liens, monte);
});
addEventListener('quete-reussie', (ev) => annoncer('Quête réussie !', (ev as CustomEvent<{ texte: string }>).detail.texte, [['Voir mes quêtes', zone.dataset.pageQuetes!]], true));
addEventListener('coffre-gagne', () => annoncer('Coffre gagné !', '', [["L'ouvrir", zone.dataset.pageCoffres!]], true));
addEventListener('exploit-reussi', (ev) => {
  const { titre, objet, cadre } = (ev as CustomEvent<{ titre: string; objet?: keyof typeof OBJETS; cadre?: keyof typeof TROPHEES }>).detail;
  annoncer('Exploit réussi !', `Nouveau titre : « ${accorder(titre, lire().personnage as any)} »${objet ? ` et ${OBJETS[objet].nom}` : cadre ? ` et le cadre « ${TROPHEES[cadre]} »` : ''}`, [['Voir mes exploits', zone.dataset.exploits!]], true);
});
addEventListener('objet-gagne', (ev) => {
  const { id } = (ev as CustomEvent<{ id: keyof typeof OBJETS }>).detail;
  annoncer('Pièce unique gagnée !', OBJETS[id].nom, [lire().personnage ? ['Voir dans mon sac', page + '#sac'] : ['Crée ton personnage pour la porter', page]], true);
});
