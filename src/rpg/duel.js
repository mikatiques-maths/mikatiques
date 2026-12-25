// Les monstres des défis. Tout se déduit de la date : le même monstre pour tous les élèves, rien à enregistrer.
// Une carte n'est pas enregistrée non plus : un défi réussi (« rattrapages ») ou une énigme trouvée donne la sienne.
import { lundi } from './quetes.js';

/** vie : nombre de bonnes réponses pour le vaincre. L'XP est dans le barème (experience.js). */
export const RARETES = { commun: { nom: 'Commun', vie: 1 }, rare: { nom: 'Rare', vie: 3 }, legendaire: { nom: 'Légendaire', vie: 5 }, boss: { nom: 'Boss', vie: 1 } };
/** Les quinze monstres (dessins : src/duel/monstres.js). Changer cet ordre change les cartes déjà gagnées. */
export const MONSTRES = { commun: ['virgulin', 'rapporthibou', 'kubor', 'gommator', 'troikar'], rare: ['signos', 'hexatortue', 'pyrax', 'calculox', 'dedoublob'], legendaire: ['octaedros', 'kompassor', 'zeros', 'retenard', 'pythonagore'] };
/** Une palette par semaine ; l'or est réservé aux légendaires. */
export const PALETTES = ['origine', 'foret', 'braise', 'abysses', 'givre', 'nuit', 'bonbon'];
/** Un boss par énigme (dessins : src/duel/boss.js), dans cet ordre depuis la première : les six reviennent ensuite avec d'autres couleurs. */
export const BOSS = ['glouton', 'minotaure', 'dragon', 'sphinx', 'divizero', 'kraken'];
const SEMAINE = ['legendaire', 'rare', 'rare', 'commun', 'commun', 'commun', 'commun'];

/** Hasard qui donne toujours la même suite pour un même texte. */
export function suite(texte) {
  let g = [...texte].reduce((t, c) => Math.imul(t ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  return () => { g = (g + 0x6d2b79f5) >>> 0; let t = Math.imul(g ^ (g >>> 15), g | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32; };
}
const melanger = (t, hasard) => { const r = [...t]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(hasard() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const numero = (jour) => Math.round(Date.parse(jour + 'T00:00:00Z') / 864e5);
const semaineDe = (jour) => (numero(lundi(jour)) + 3) / 7, dans = (n, taille) => ((n % taille) + taille) % taille, DEBUT = semaineDe('2026-11-30');
/** Le monstre d'un jour AAAA-MM-JJ. Dans une semaine, tous différents : un légendaire, deux rares, quatre communs. En cinq semaines, tous sont venus. */
export function monstreDu(jour) {
  const debut = lundi(jour), s = semaineDe(jour), k = s - DEBUT, i = numero(jour) - numero(debut), rangs = melanger(SEMAINE, suite('raretes ' + debut)), rarete = rangs[i], rang = rangs.slice(0, i).filter((r) => r === rarete).length;
  const n = { legendaire: k, rare: 2 * k + rang, commun: 4 * k + rang }[rarete], palette = PALETTES[dans(k - 3, PALETTES.length)];
  return { id: MONSTRES[rarete][dans(n, 5)], rarete, palette: rarete === 'legendaire' ? (dans(k, 10) < 5 ? 'origine' : 'or') : palette };
}
export const bossDe = (semaine) => { const k = semaineDe(semaine) - DEBUT; return { id: BOSS[dans(k, 6)], palette: dans(Math.floor(k / 6), 2) }; };

/** Relit les duels commencés : { 'defi:AAAA-MM-JJ:6e' : [coups portés, corrections vues depuis le dernier coup] }. */
export const nettoyerDuels = (brut) => Object.fromEntries(Object.entries(brut ?? {}).filter(([cle, d]) => /^defi:\d{4}-\d\d-\d\d:\w{1,20}$/.test(cle) && Array.isArray(d) && d.length === 2 && d.every((n) => Number.isInteger(n) && n >= 0 && n < 1000)));
/** Une bonne réponse. Renvoie true si le monstre est vaincu. */
export function porterCoup(p, cle) {
  const coups = (p.duels[cle]?.[0] ?? 0) + 1;
  if (coups >= RARETES[monstreDu(cle.split(':')[1]).rarete].vie) { delete p.duels[cle]; return true; }
  p.duels[cle] = [coups, 0];
  return false;
}
/** L'élève a lu la correction : il aura une autre question, sans perdre ses coups. */
export const changerQuestion = (p, cle) => { const [coups, vues] = p.duels[cle] ?? [0, 0]; p.duels[cle] = [coups, vues + 1]; };
