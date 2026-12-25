// Le défi du jour : un problème choisi par la date et la classe. Tous les élèves d'une classe ont donc le même, avec les mêmes nombres.
import { suite } from '../rpg/duel.js';
import { MODELES, tirer, type Exercice } from './modeles.ts';
import { melanger, reglerHasard } from './outils.ts';

/**
 * jour : AAAA-MM-JJ ; chapitres : ceux de la classe. Chaque problème passe une fois avant qu'un autre revienne.
 * Ajouter ou retirer un modèle change aussi les défis des jours passés.
 */
export function defiDuJour(classe: string, jour: string, chapitres: string[]): Exercice {
  const liste = MODELES.filter((m) => m.type === 'probleme' && chapitres.includes(m.chapitre)), n = Math.round(Date.parse(jour + 'T00:00:00Z') / 864e5);
  try {
    reglerHasard(suite(`${classe} ${Math.floor(n / liste.length)}`));
    const modele = melanger(liste)[n % liste.length];
    reglerHasard(suite(`${classe} ${jour}`));
    return tirer(modele, 2);
  } finally { reglerHasard(Math.random); }
}

/**
 * La question d'un étage de la tour. tirage : questions déjà posées à cet étage. La même tant qu'on n'a pas répondu : recharger la page n'en change pas.
 * genre et difficulte : ceux du coup à porter (rpg/tour.js).
 */
export function questionTour(classe: string, chapitres: string[], etage: number, tirage: number, genre: string, difficulte: 1 | 2 | 3): Exercice {
  try {
    reglerHasard(suite(`tour ${classe} ${etage} ${genre}`));
    const liste = melanger(MODELES.filter((m) => m.type === genre && chapitres.includes(m.chapitre))), modele = liste[tirage % liste.length];
    reglerHasard(suite(`tour ${classe} ${etage} ${genre} ${tirage}`));
    return tirer(modele, difficulte);
  } finally { reglerHasard(Math.random); }
}

/**
 * La question d'un duel : des automatismes du chapitre du jour, puis le problème du jour pour le dernier coup.
 * vie : coups nécessaires ; coups : déjà portés ; vues : corrections lues depuis le dernier coup (chacune amène une autre question).
 */
export function questionDuel(classe: string, jour: string, chapitres: string[], vie: number, coups: number, vues: number): Exercice {
  const duJour = defiDuJour(classe, jour, chapitres), dernier = coups === vie - 1;
  if (dernier && !vues) return duJour;
  try {
    reglerHasard(suite(`duel ${classe} ${jour}`));
    const liste = melanger(MODELES.filter((m) => m.chapitre === duJour.modele.chapitre && m.type === (dernier ? 'probleme' : 'automatisme') && m !== duJour.modele));
    const modele = liste[(dernier ? vues - 1 : coups + vues * (vie - 1)) % liste.length];
    reglerHasard(suite(`duel ${classe} ${jour} ${coups} ${vues}`));
    return tirer(modele, dernier || coups > 1 ? 2 : 1);
  } finally { reglerHasard(Math.random); }
}
