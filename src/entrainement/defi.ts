// Le défi du jour : un problème choisi par la date et la classe. Tous les élèves d'une classe ont donc le même, avec les mêmes nombres.
import { MODELES, tirer, type Exercice } from './modeles.ts';
import { melanger, reglerHasard } from './outils.ts';

/** Hasard qui donne toujours la même suite pour un même texte. */
function suite(texte: string) {
  let g = [...texte].reduce((t, c) => Math.imul(t ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  return () => { g = (g + 0x6d2b79f5) >>> 0; let t = Math.imul(g ^ (g >>> 15), g | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32; };
}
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
