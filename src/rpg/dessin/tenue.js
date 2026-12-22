// Habille un personnage : remplace ou complète ses couches avec les objets portés.
import { OBJETS } from '../objets.js';
import { COUCHE_OBJET } from './base.js';
import { DESSINS, couchesDe } from './equipements.js';
import { DESSINS_COFFRES } from './equipements-coffres.js';

const TOUS = { ...DESSINS, ...DESSINS_COFFRES };
/**
 * propre : couches du personnage ; ids : objets portés ; coupe : fille, garcon ou neutre (animaux).
 * Renvoie ses nouvelles couches, celles d'équipement à montrer (visibles) et si son dos est couvert (les ailes du dragon se cachent).
 */
export function habiller(propre, ids, coupe) {
  const p = { ...propre }, visibles = new Set();
  let dos = false;
  for (const id of ids) {
    const place = OBJETS[id].emplacement, d = TOUS[id];
    if (!d) { // les quatre premiers objets font partie du dessin de base
      Object.keys(COUCHE_OBJET).filter((c) => COUCHE_OBJET[c] === place).forEach((c) => visibles.add(c));
      dos ||= place === 'cape';
      continue;
    }
    for (const [couche, dessin] of Object.entries(couchesDe(d.dessin(coupe), place, coupe))) {
      if (couche !== 'chapeau') { p[couche] = () => dessin; visibles.add(couche); dos ||= couche === 'capeDos' && dessin !== ''; continue; }
      const y = d.couvre && d.couvre - (coupe === 'neutre' ? 18 : 0); // sous un chapeau, le haut des cheveux est caché
      const couper = (f, n) => (y && f ? `<clipPath id="${n}"><rect y="${y}" width="600" height="900"/></clipPath><g clip-path="url(#${n})">${f()}</g>` : f?.() ?? '');
      const { cheveux, cheveuxDos } = p;
      p.cheveux = () => couper(cheveux, 'coupe1') + dessin;
      p.cheveuxDos = () => couper(cheveuxDos, 'coupe2');
    }
  }
  return { propre: p, visibles, dos };
}
/** Un objet seul, sans personnage : { couche: dessin }. */
export const objetSeul = (id, coupe) => couchesDe(TOUS[id].dessin(coupe), OBJETS[id].emplacement, coupe);
export const estDeBase = (id) => !TOUS[id];
