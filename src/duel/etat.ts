// Où en est l'élève face aux monstres : partagé par la page Défis et le bandeau de l'accueil. (Sans les exercices, plus lourds : duel.ts les charge.)
import { BAREME, jourLocal, xpAvecAides } from '../rpg/experience.js';
import { RARETES, bossDe, monstreDu } from '../rpg/duel.js';
import { lundi } from '../rpg/quetes.js';
import { lire } from '../scripts/progression';

export interface EnigmeDatee { id: string; titre: string; date: string }
export type Rarete = keyof typeof RARETES;
/** Un monstre à affronter : celui d'un jour, ou le boss d'une semaine (son énigme). */
export interface Cible { cle: string; jour: string; id: string; rarete: Rarete; palette: string | number; enigme?: EnigmeDatee }

export const plus = (jour: string, n: number) => new Date(Date.parse(jour + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
/** La classe de l'élève : la dernière choisie sur le site. */
export function lireClasse(classes: string[]) {
  try { const c = localStorage.getItem('mk-classe'); if (c && classes.includes(c)) return c; } catch { /* rien */ }
  return classes[0];
}
export const cibleDuJour = (jour: string, classe: string): Cible => ({ cle: `defi:${jour}:${classe}`, jour, ...(monstreDu(jour) as { id: string; rarete: Rarete; palette: string }) });
/** Le boss de la semaine qui commence ce lundi, s'il y a une énigme. */
export function boss(semaine: string, enigmes: EnigmeDatee[]): Cible | undefined {
  const enigme = enigmes.find((e) => lundi(e.date) === semaine);
  return enigme && { cle: 'enigme:' + enigme.id, jour: semaine, ...bossDe(semaine), rarete: 'boss', enigme };
}
export const vaincu = (c: Cible, p = lire()) => !!p.rattrapages[c.cle] || !!(c.enigme && p.enigmes[c.enigme.id]);
/** Vies qui restent au monstre. */
export const vies = (c: Cible, p = lire()) => (vaincu(c, p) ? 0 : RARETES[c.rarete].vie - (p.duels[c.cle]?.[0] ?? 0));
/** XP à gagner : seulement le jour même (ou la semaine même pour le boss), et une seule fois par jour quelle que soit la classe. */
export function xpDe(c: Cible, p = lire()) {
  const auj = jourLocal();
  if (vaincu(c, p) || c.jour !== (c.enigme ? lundi(auj) : auj)) return 0;
  if (c.enigme) return xpAvecAides(BAREME.enigme, p.aides[c.cle]);
  return p.gains['defi:' + c.jour] ? 0 : xpAvecAides(BAREME.defi[c.rarete as 'commun'], p.aides[c.cle]);
}
