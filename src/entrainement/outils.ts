// Outils communs aux modèles d'exercices de la page « S'entraîner ».
export type Type = 'automatisme' | 'probleme' | 'ouvert';
export type Difficulte = 1 | 2 | 3;
export interface Question {
  enonce: string; reponse: string | number; correction: string;
  choix?: string[]; unite?: string; tolerance?: number;
  figure?: string; // dessin SVG (voir figures.ts)
  texte?: boolean; // clavier complet sur téléphone : il faut pouvoir taper « - » ou « / »
}
export interface Modele { id: string; chapitre: string; type: Type; titre: string; generer: (d: Difficulte) => Question }

let alea: () => number = Math.random;
/** Pour les tests : remplace le hasard par une suite connue. */
export const reglerHasard = (f: () => number) => { alea = f; };
/** Entier entre min et max, inclus. */
export const h = (min: number, max: number) => min + Math.floor(alea() * (max - min + 1));
export const parmi = <T>(t: readonly T[]): T => t[Math.floor(alea() * t.length)];
export const melanger = <T>(t: readonly T[]): T[] => { const r = [...t]; for (let i = r.length - 1; i > 0; i--) { const j = h(0, i); [r[i], r[j]] = [r[j], r[i]]; } return r; };
export const prenom = () => parmi(['Léa', 'Adam', 'Inès', 'Noah', 'Jade', 'Rayan', 'Lina', 'Hugo', 'Sarah', 'Malik', 'Zoé', 'Tom']);
/** Efface les erreurs d'arrondi de l'ordinateur (0,1 + 0,2). */
export const r = (x: number) => Math.round(x * 1e6) / 1e6;
export const pgcd = (a: number, b: number): number => (b ? pgcd(b, a % b) : a);
export const ppcm = (a: number, b: number) => (a / pgcd(a, b)) * b;

const morceaux = (x: number) => { const [e, d = ''] = r(Math.abs(x)).toFixed(6).replace(/\.?0+$/, '').split('.'); return [e, d]; };
const grouper = (e: string, espace: string) => (e.length > 3 ? e.replace(/\B(?=(\d{3})+$)/g, espace) : e);
/** Nombre dans une phrase : « 1 234,5 ». */
export const t = (x: number) => { const [e, d] = morceaux(x); return (x < 0 ? '−' : '') + grouper(e, '\u202f') + (d && ',' + d); };
/** Nombre dans une formule $…$. */
export const m = (x: number) => { const [e, d] = morceaux(x); return (x < 0 ? '-' : '') + grouper(e, '\\,') + (d && '{,}' + d); };
/** Relatif entre parenthèses dans une formule : (-3) ou (+5). */
export const rel = (x: number) => `(${x < 0 ? '' : '+'}${m(x)})`;
/** Puissance de 10 hors formule : « 10⁻³ ». */
export const dix = (n: number) => '10' + String(n).replace(/./g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)] ?? '⁻');
export const frac = (a: number | string, b: number | string) => `\\dfrac{${typeof a === 'number' ? m(a) : a}}{${typeof b === 'number' ? m(b) : b}}`;

/** Prix : deux chiffres après la virgule, « 9,3 € » devient « 9,30 € ». */
const prix = (s: string) => s.replace(/(,\d)(?=[ \u00a0]€)/g, '$10').replace(/(\{,\}\d)(?=\$ €)/g, '$10');

/** Assemble une question ; la réponse est ajoutée en gras à la fin du corrigé. */
export function q(enonce: string, reponse: number | string, correction: string, plus: Partial<Question> = {}): Question {
  const rep = typeof reponse === 'number' ? r(reponse) : reponse;
  const unite = plus.unite ? (plus.unite === '°' ? '°' : '\u00a0' + (typeof rep === 'number' && Math.abs(rep) < 2 && plus.unite.length > 2 ? plus.unite.replace(/s$/, '') : plus.unite)) : '';
  return { enonce: prix(enonce), reponse: rep, correction: prix(`${correction}\nRéponse : **${typeof rep === 'number' ? t(rep) : rep}${unite}**`), ...plus };
}
/** Ajoute une figure à une question. */
export const fig = (figure: string, question: Question): Question => ({ ...question, figure });
/** Question à choix : les propositions sont mélangées et sans doublon. */
export const qcm = (enonce: string, bonne: string, autres: string[], correction: string, ordre = false) =>
  q(enonce, bonne, correction, { choix: ordre ? [...new Set([bonne, ...autres])].sort() : melanger([...new Set([bonne, ...autres])]) });
