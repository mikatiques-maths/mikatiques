// Quêtes du jour et de la semaine. Elles se déduisent de la date : tous les élèves ont les mêmes.
// Rien ne se perd si on manque un jour : pas de série à tenir, pas de pénalité.
import { coffresUtiles } from './coffres.js';
import { pieceDeQuete } from './objets.js';

export const RECOMPENSES = { jour: 10, semaine: 40 }; // XP par quête ; finir les trois quêtes de la semaine donne aussi un coffre et une pièce réservée aux quêtes
const POINTS_PARTIE = 5; // une partie de calcul mental compte à partir de ce score

// Mesures : exercices (tous), volonte (à volonté), calcul (meilleur score), parties, chapitres (différents), jours (différents)
const q = (mesure, but, texte) => ({ id: `${mesure}-${but}`, mesure, but, texte });
/** Trois groupes par période : une quête est choisie dans chacun, à tour de rôle. */
const JOUR = [
  [q('exercices', 3, 'Réussis 3 exercices'), q('exercices', 5, 'Réussis 5 exercices')],
  [q('volonte', 3, 'Réussis 3 exercices à volonté'), q('volonte', 5, 'Réussis 5 exercices à volonté')],
  [q('calcul', 10, 'Fais 10 points en une partie de calcul mental'), q('chapitres', 2, 'Réussis des exercices dans 2 chapitres différents'), q('parties', 2, `Termine 2 parties de calcul mental avec au moins ${POINTS_PARTIE} points`)],
];
const SEMAINE = [
  [q('exercices', 15, 'Réussis 15 exercices'), q('exercices', 20, 'Réussis 20 exercices')],
  [q('jours', 3, 'Travaille 3 jours différents'), q('chapitres', 3, 'Réussis des exercices dans 3 chapitres différents')],
  [q('volonte', 15, 'Réussis 15 exercices à volonté'), q('calcul', 15, 'Fais 15 points en une partie de calcul mental'), q('parties', 5, `Termine 5 parties de calcul mental avec au moins ${POINTS_PARTIE} points`)],
];

const numero = (jour) => Math.round(Date.parse(jour + 'T00:00:00Z') / 864e5);
/** Lundi de la semaine d'un jour AAAA-MM-JJ. */
export const lundi = (jour) => { const n = numero(jour); return new Date((n - ((n + 3) % 7)) * 864e5).toISOString().slice(0, 10); };
const choisir = (groupes, n) => groupes.map((g, i) => g[Math.floor(n / (i === 1 ? 2 : 1)) % g.length]);
export const quetesDuJour = (jour) => choisir(JOUR, numero(jour));
export const quetesSemaine = (jour) => choisir(SEMAINE, Math.floor((numero(lundi(jour)) + 3) / 7));

const compteur = (debut = '') => ({ debut, exercices: 0, volonte: 0, calcul: 0, parties: 0, chapitres: [], jours: [], payees: [] });
export const quetesVides = () => ({ jour: compteur(), semaine: compteur() });
export const avancee = (c, quete) => Math.min(quete.but, Array.isArray(c[quete.mesure]) ? c[quete.mesure].length : c[quete.mesure]);

/** Relit les compteurs enregistrés ou importés. */
export function nettoyerQuetes(brut) {
  const relire = (b) => Object.fromEntries(Object.entries(compteur()).map(([k, v]) => [k,
    k === 'debut' ? (/^\d{4}-\d\d-\d\d$/.test(b?.debut) ? b.debut : '')
    : Array.isArray(v) ? (Array.isArray(b?.[k]) ? b[k].filter((x) => typeof x === 'string' && x.length < 100).slice(0, 40) : [])
    : Number.isInteger(b?.[k]) && b[k] > 0 ? Math.min(b[k], 9999) : 0]));
  return { jour: relire(brut?.jour), semaine: relire(brut?.semaine) };
}
/** Remet les compteurs à zéro quand le jour ou la semaine a changé. */
export function actualiser(quetes, jour) {
  if (quetes.jour.debut !== jour) quetes.jour = compteur(jour);
  if (quetes.semaine.debut !== lundi(jour)) quetes.semaine = compteur(lundi(jour));
  return quetes;
}
/** Partie de calcul mental terminée. */
export function noterPartie(p, jour, score) {
  for (const c of Object.values(actualiser(p.quetes, jour))) { c.calcul = Math.max(c.calcul, score); if (score >= POINTS_PARTIE) c.parties++; }
}
/** Exercice à volonté réussi : retient son chapitre. */
export const noterChapitre = (p, jour, chapitre) => { for (const c of Object.values(actualiser(p.quetes, jour))) if (chapitre && !c.chapitres.includes(chapitre)) c.chapitres.push(chapitre); };

/**
 * À appeler après chaque changement : compte ce qui vient d'être fait, puis paie les quêtes finies, une seule fois.
 * Renvoie les quêtes qui viennent d'être réussies.
 */
export function avancerQuetes(p, jour, { exercices, volonte, chapitres }) {
  const { jour: j, semaine: s } = actualiser(p.quetes, jour), finies = [];
  for (const c of [j, s]) { c.exercices += exercices; c.volonte += volonte; }
  for (const c of chapitres) noterChapitre(p, jour, c);
  if (exercices && !s.jours.includes(jour)) s.jours.push(jour);
  for (const [c, quetes, xp] of [[j, quetesDuJour(jour), RECOMPENSES.jour], [s, quetesSemaine(jour), RECOMPENSES.semaine]]) {
    for (const quete of quetes) {
      if (c.payees.includes(quete.id) || avancee(c, quete) < quete.but) continue;
      c.payees.push(quete.id);
      p.gains['quete:' + jour] = { xp: (p.gains['quete:' + jour]?.xp ?? 0) + xp, le: jour }; // une seule ligne par jour
      if (c === s && s.payees.length === quetes.length) {
        const piece = pieceDeQuete(p.objets);
        if (piece) p.objets[piece] = jour;
        if (p.coffres.fermes < coffresUtiles(p.objets)) p.coffres.fermes++;
      }
      finies.push(quete);
    }
  }
  return finies;
}
