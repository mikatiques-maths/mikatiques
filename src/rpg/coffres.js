// Les coffres : quand on en gagne, et ce qu'ils contiennent. Ils se gagnent seulement en travaillant.
import { OBJETS } from './objets.js';

export const COFFRES = { exercices: 5, parJour: 5, objets: 2 }; // un coffre tous les 5 exercices, 5 par jour au plus, 2 objets dans chacun ; celui de l'énigme est en plus
/** Chances de chaque rareté, sur 100. Une rareté dont on possède déjà tout laisse sa place aux autres. */
export const CHANCES = { commun: 60, rare: 28, épique: 10, légendaire: 2 };

/** Objets de coffre que l'élève n'a pas encore. */
export const restants = (objets) => Object.keys(OBJETS).filter((id) => OBJETS[id].rarete && !objets[id]);

/** Nombre de coffres qui suffit pour trouver tout ce qui reste : jamais plus de coffres fermés que cela. */
export const coffresUtiles = (objets) => Math.ceil(restants(objets).length / COFFRES.objets);

/** Relit l'état des coffres. fermes : à ouvrir ; avance : exercices faits vers le prochain ; jour et n : coffres gagnés ce jour-là. */
export function nettoyerCoffres(brut) {
  const n = (v, max) => (Number.isInteger(v) && v > 0 ? Math.min(v, max) : 0);
  return { fermes: n(brut?.fermes, 100), avance: n(brut?.avance, COFFRES.exercices - 1), jour: /^\d{4}-\d\d-\d\d$/.test(brut?.jour) ? brut.jour : '', n: n(brut?.n, COFFRES.parJour) };
}
/** Coffres d'exercices encore possibles aujourd'hui. */
export const coffresDuJour = (c, jour) => COFFRES.parJour - (c.jour === jour ? c.n : 0);

/** À appeler quand l'élève vient de réussir des exercices ou une énigme. */
export function avancerCoffres(p, jour, exercices, enigmes) {
  const c = p.coffres, place = () => c.fermes < coffresUtiles(p.objets);
  if (c.jour !== jour) Object.assign(c, { jour, n: 0 });
  for (let i = 0; i < exercices && c.n < COFFRES.parJour && place(); i++) {
    if (++c.avance < COFFRES.exercices) continue;
    c.avance = 0; c.n++; c.fermes++;
  }
  for (let i = 0; i < enigmes && place(); i++) c.fermes++;
}

/** Tire un objet que l'élève n'a pas : d'abord la rareté, puis l'objet. Renvoie undefined s'il les a tous. */
export function tirer(objets, hasard = Math.random) {
  const libres = restants(objets), raretes = Object.keys(CHANCES).filter((r) => libres.some((id) => OBJETS[id].rarete === r));
  let x = hasard() * raretes.reduce((t, r) => t + CHANCES[r], 0);
  const rarete = raretes.find((r) => (x -= CHANCES[r]) < 0) ?? raretes[0], choix = libres.filter((id) => OBJETS[id].rarete === rarete);
  return choix[Math.floor(hasard() * choix.length)];
}
