// Expérience (XP) et niveaux : le barème et les règles, sans affichage.
// Chaque gain porte un identifiant unique (« exo:… », « enigme:… », « defi:… ») : il ne peut être compté qu'une fois.
// Le total et le niveau ne sont jamais enregistrés, ils se déduisent des gains.
// Tout se passe dans le navigateur : un élève qui sait modifier sa sauvegarde peut tricher.

import { monstreDu } from './duel.js';

/** Le barème. Changer une valeur ne modifie pas les gains déjà enregistrés. */
export const BAREME = {
  exercice: 25,         // exercice corrigé par le site
  exerciceLibre: 12,    // exercice que l'élève déclare avoir fait et comparé au corrigé
  enigme: 60,           // énigme de la semaine
  defi: { commun: 15, rare: 25, legendaire: 40 }, // monstre du jour vaincu le jour même, selon sa rareté : une fois par jour, quelle que soit la classe choisie
  aleatoire: 3,         // exercice généré au hasard…
  aleatoireParJour: 24, // …jusqu'à ce total d'XP par jour
  calculMental: 12,     // chaque palier de points atteint, une fois par palier et par niveau du jeu
  paliersCalculMental: [5, 10, 15, 20, 25, 30],
  tour: { etage: 10, gardien: 30 }, // étage de la tour vaincu, une seule fois par étage
  jeu: 10,              // autres jeux de maths de la fête foraine : chaque palier de points, une fois par palier et par jeu
  paliersJeu: [5, 10, 15, 20],
  jeuxAvecXp: ['multiples', 'ballons'],
};
/** Aides ouvertes avant de réussir : chaque indice retire une part de l'XP, jusqu'à un minimum ; après la correction, l'exercice ne rapporte plus d'XP. */
export const AIDES = { indice: 0.2, minimum: 0.4, correction: 100 };
/** XP d'une activité selon l'aide ouverte : nombre d'indices, ou AIDES.correction. */
export const xpAvecAides = (xp, aides = 0) => (aides >= AIDES.correction ? 0 : Math.round(xp * Math.max(AIDES.minimum, 1 - AIDES.indice * aides)));
/** XP pour passer du niveau 1 au niveau 2, puis ce qui s'ajoute à chaque niveau suivant : 70, 84, 98, 112… jusqu'au niveau maximum (19 894 XP en tout). */
export const NIVEAUX_XP = { premier: 70, enPlus: 14, max: 50 };

/** XP totale nécessaire pour atteindre un niveau. */
export const seuil = (niveau) => (niveau - 1) * NIVEAUX_XP.premier + (NIVEAUX_XP.enPlus * (niveau - 1) * (niveau - 2)) / 2;
export const totalXp = (gains) => Object.values(gains).reduce((t, g) => t + g.xp, 0);
/** Niveau atteint avec ce total, et avancée vers le suivant. Au niveau maximum, la barre reste pleine et l'XP continue de compter. */
export function etatNiveau(total) {
  let niveau = 1;
  while (niveau < NIVEAUX_XP.max && total >= seuil(niveau + 1)) niveau++;
  const pourMonter = seuil(niveau + 1) - seuil(niveau), max = niveau === NIVEAUX_XP.max;
  return { niveau, total, max, dansNiveau: max ? pourMonter : total - seuil(niveau), pourMonter };
}

/** Date du jour AAAA-MM-JJ, à l'heure de l'élève. */
export const jourLocal = (d = new Date()) => d.toLocaleDateString('sv-SE');
const estJour = (v) => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v);

/** Relit des gains enregistrés ou importés : ce qui n'a pas la bonne forme est écarté. */
export function nettoyerGains(brut) {
  if (!brut || typeof brut !== 'object') return {};
  return Object.fromEntries(Object.entries(brut)
    .filter(([id, g]) => /^(exo|enigme|defi|calcul|jeu|alea|quete|tour):./.test(id) && id.length <= 200 && Number.isInteger(g?.xp) && g.xp > 0 && g.xp <= 1000 && estJour(g.le))
    .map(([id, { xp, le }]) => [id, { xp, le }]));
}

/** Relit les aides enregistrées : { 'exo:…', 'enigme:…' ou 'defi:…' : nombre d'indices, ou AIDES.correction }. */
export function nettoyerAides(brut) {
  if (!brut || typeof brut !== 'object') return {};
  return Object.fromEntries(Object.entries(brut).filter(([id, n]) => /^(exo|enigme|defi):./.test(id) && id.length <= 200 && Number.isInteger(n) && n > 0 && n <= AIDES.correction));
}
/** Retient l'aide ouverte. Une fois l'activité réussie, relire un indice ou la correction ne change plus rien. */
export function noterAide(p, cle, aides) {
  const id = cle.slice(cle.indexOf(':') + 1);
  if (!p.reussis[id] && !p.enigmes[id] && !p.rattrapages[cle]) p.aides[cle] = Math.max(p.aides[cle] ?? 0, aides);
}
export const corrigeVu = (p, id) => p.aides['exo:' + id] === AIDES.correction;

// Avant ce module, chaque exercice au hasard réussi laissait une ligne « modèle-date-numéro » dans « reussis »
const ANCIEN_ALEATOIRE = /-\d{13}-\d+$/;

/**
 * Donne l'XP de tout ce qui est réussi et pas encore payé : nouvelles réussites comme réussites d'avant ce module.
 * Modifie la progression ; la relancer ne change plus rien.
 */
export function crediter(p, jour) {
  const donner = (id, base, le) => { const xp = xpAvecAides(base, p.aides[id]); if (xp) p.gains[id] ??= { xp, le: estJour(le) ? le : jour }; };
  const anciens = {};
  for (const [id, le] of Object.entries(p.reussis)) {
    if (!ANCIEN_ALEATOIRE.test(id)) { donner('exo:' + id, BAREME.exercice, le); continue; }
    const j = estJour(le) ? le : jour;
    anciens[j] = Math.min((anciens[j] ?? 0) + BAREME.aleatoire, BAREME.aleatoireParJour);
    p.aleatoires.total++; // comptées à part, pour les exploits
    delete p.reussis[id]; // elles gonflaient le nombre d'exercices réussis
  }
  for (const [j, xp] of Object.entries(anciens)) if (!(p.gains['alea:' + j]?.xp >= xp)) p.gains['alea:' + j] = { xp, le: j };
  for (const [id, le] of Object.entries(p.enigmes)) donner('enigme:' + id, BAREME.enigme, le);
  for (const [jeu, record] of Object.entries(p.records)) {
    const niveau = jeu.match(/^calcul-mental-(\d)$/)?.[1];
    if (niveau) for (const points of BAREME.paliersCalculMental) if (record >= points) donner(`calcul:${niveau}:${points}`, BAREME.calculMental, jour);
    if (BAREME.jeuxAvecXp.includes(jeu)) for (const points of BAREME.paliersJeu) if (record >= points) donner(`jeu:${jeu}:${points}`, BAREME.jeu, jour);
  }
}

/** Exercice déclaré fait par l'élève. */
export function declarerFait(p, id, jour) {
  if (p.reussis[id]) return;
  p.reussis[id] = jour;
  p.gains['exo:' + id] ??= { xp: xpAvecAides(BAREME.exerciceLibre, p.aides['exo:' + id]), le: jour }; // ici, lire la correction est normal : elle n'est pas notée
}
/** Relit les défis réussis et les énigmes trouvées après leur semaine : { 'defi:AAAA-MM-JJ:6e' ou 'enigme:…' : date }. */
export const nettoyerRattrapages = (brut) => Object.fromEntries(Object.entries(brut ?? {}).filter(([id, le]) => /^(defi|enigme):./.test(id) && id.length <= 200 && estJour(le)));
/** Défi réussi (cle : « defi:AAAA-MM-JJ:6e »). L'XP n'est donnée que le jour même. Renvoie false si ce défi l'était déjà. */
export function reussirDefi(p, cle, jour) {
  if (p.rattrapages[cle]) return false;
  p.rattrapages[cle] = jour;
  const date = cle.split(':')[1], xp = xpAvecAides(BAREME.defi[monstreDu(date).rarete], p.aides[cle]);
  if (date === jour && xp) p.gains['defi:' + jour] ??= { xp, le: jour };
  return true;
}
/** Exercice au hasard réussi : une seule ligne par jour, plafonnée. Renvoie false si le plafond du jour est déjà atteint. */
export function crediterAleatoire(p, jour) {
  const id = 'alea:' + jour, deja = p.gains[id]?.xp ?? 0;
  if (deja >= BAREME.aleatoireParJour) return false;
  p.gains[id] = { xp: Math.min(deja + BAREME.aleatoire, BAREME.aleatoireParJour), le: jour };
  return true;
}
