// Habille un personnage : remplace ou complète ses couches avec les objets portés.
import { ENDROITS, OBJETS, PLACES_VISAGE, endroitsDe } from '../objets.js';
import { COUCHE_OBJET } from './base.js';
import { DESSINS, couchesDe } from './equipements.js';
import { DESSINS_COFFRES } from './equipements-coffres.js';
import { DESSINS_MANGAS } from './equipements-mangas.js';
import { reperesHumain } from './reperes.js';

const TOUS = { ...DESSINS, ...DESSINS_COFFRES, ...DESSINS_MANGAS };
/**
 * propre : couches du personnage ; visage : ses repères (reperes.js) ; ids : objets portés ; coupe : fille ou garcon (aussi portée par les autres espèces).
 * Renvoie ses nouvelles couches et celles d'équipement à montrer (visibles).
 */
export function habiller(propre, ids, coupe, visage) {
  const p = { ...propre }, visibles = new Set();
  const rang = (id) => (TOUS[id]?.sousChapeau ? -2 : ENDROITS.indexOf(endroitsDe(id)[0]));
  for (const id of ids.toSorted((a, b) => rang(a) - rang(b))) { // sur le visage, plusieurs objets se dessinent l'un sur l'autre dans l'ordre des endroits
    const place = OBJETS[id].emplacement, d = TOUS[id];
    if (!d) { // les quatre premiers objets font partie du dessin de base
      Object.keys(COUCHE_OBJET).filter((c) => COUCHE_OBJET[c] === place).forEach((c) => visibles.add(c));
      continue;
    }
    for (const [couche, dessin] of Object.entries(couchesDe(d.dessin(coupe, visage), place, coupe))) {
      if (d.sousChapeau) { const { cheveux } = p; p.cheveux = () => (cheveux?.() ?? '') + dessin; continue; }
      if (PLACES_VISAGE.includes(couche)) { const dessous = visibles.has(couche) ? p[couche]() : ''; p[couche] = () => dessous + dessin; visibles.add(couche); continue; }
      if (couche !== 'chapeau') { p[couche] = () => dessin; visibles.add(couche); continue; }
      const y = d.couvre; // sous un chapeau, le haut des cheveux est caché
      const couper = (f, n, h = y) => (h && f ? `<clipPath id="${n}"><rect y="${h}" width="600" height="900"/></clipPath><g clip-path="url(#${n})">${f()}</g>` : f?.() ?? '');
      const { cheveux, cheveuxDos, tete } = p;
      p.cheveux = () => couper(cheveux, 'coupe1') + (visage.carre ? `<g transform="translate(-36 -20) scale(1.12)">${dessin}</g>` : dessin);
      if (visage.carre) p.tete = () => couper(tete, 'coupe3', y && Math.min(y, 150)); // les coins de l'écran sortiraient du chapeau
      p.cheveuxDos = () => couper(cheveuxDos, 'coupe2');
    }
  }
  return { propre: p, visibles };
}
/** Le visage des vignettes. */
export const VISAGE_VITRINE = reperesHumain({ forme: 'douce' });
/** Un objet seul, sans personnage : { couche: dessin }. */
export const objetSeul = (id, coupe) => couchesDe(TOUS[id].dessin(coupe, VISAGE_VITRINE), OBJETS[id].emplacement, coupe);
/** L'accessoire porté remplace-t-il les lunettes choisies à la création ? */
export const cacheYeux = (id) => !!TOUS[id]?.yeux;
export const estDeBase = (id) => !TOUS[id];
