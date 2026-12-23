// Habille un personnage : remplace ou complète ses couches avec les objets portés.
import { OBJETS } from '../objets.js';
import { COUCHE_OBJET } from './base.js';
import { DESSINS, couchesDe } from './equipements.js';
import { DESSINS_COFFRES } from './equipements-coffres.js';
import { DESSINS_MANGAS } from './equipements-mangas.js';

const TOUS = { ...DESSINS, ...DESSINS_COFFRES, ...DESSINS_MANGAS };
/**
 * propre : couches du personnage ; ids : objets portés ; coupe : fille ou garcon (aussi portée par les autres espèces).
 * Renvoie ses nouvelles couches et celles d'équipement à montrer (visibles).
 */
export function habiller(propre, ids, coupe) {
  const p = { ...propre }, visibles = new Set();
  for (const id of ids) {
    const place = OBJETS[id].emplacement, d = TOUS[id];
    if (!d) { // les quatre premiers objets font partie du dessin de base
      Object.keys(COUCHE_OBJET).filter((c) => COUCHE_OBJET[c] === place).forEach((c) => visibles.add(c));
      continue;
    }
    for (const [couche, dessin] of Object.entries(couchesDe(d.dessin(coupe), place, coupe))) {
      if (couche !== 'chapeau') { p[couche] = () => dessin; visibles.add(couche); continue; }
      const y = d.couvre; // sous un chapeau, le haut des cheveux est caché
      const couper = (f, n) => (y && f ? `<clipPath id="${n}"><rect y="${y}" width="600" height="900"/></clipPath><g clip-path="url(#${n})">${f()}</g>` : f?.() ?? '');
      const { cheveux, cheveuxDos } = p;
      p.cheveux = () => couper(cheveux, 'coupe1') + dessin;
      p.cheveuxDos = () => couper(cheveuxDos, 'coupe2');
    }
  }
  return { propre: p, visibles };
}
/** Un objet seul, sans personnage : { couche: dessin }. */
export const objetSeul = (id, coupe) => couchesDe(TOUS[id].dessin(coupe), OBJETS[id].emplacement, coupe);
/** L'accessoire porté remplace-t-il les lunettes choisies à la création ? */
export const cacheYeux = (id) => !!TOUS[id]?.yeux;
export const estDeBase = (id) => !TOUS[id];
