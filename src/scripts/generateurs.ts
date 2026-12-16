// =====================================================================
// Modèles d'exercices générés au hasard (bouton « Un autre ! »).
// Pour en utiliser un dans un chapitre : ajoute son nom (par exemple
// « angle-supplementaire ») dans la liste « generateurs » du chapitre.
//
// Pour en créer un nouveau, copie un modèle existant et adapte-le :
//   enonce     : le texte, avec des formules entre $...$
//   reponse    : la bonne réponse (nombre ou mot)
//   correction : le corrigé
//   choix      : (facultatif) les propositions d'un QCM
//   unite      : (facultatif) affichée après la case réponse
//   tolerance  : (facultatif) écart accepté pour une réponse arrondie
// =====================================================================

export interface Question {
  enonce: string;
  reponse: string | number;
  correction: string;
  choix?: string[];
  unite?: string;
  tolerance?: number;
}
export interface Generateur { titre: string; niveau: string; generer: () => Question }

/** Nombre entier au hasard entre min et max (inclus). */
const hasard = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));
const parmi = <T>(t: T[]) => t[Math.floor(Math.random() * t.length)];
const LETTRES = ['ABC', 'DEF', 'MNP', 'RST', 'IJK', 'xOy', 'EFG', 'KLM'];
const angle = (t: string) => `$\\widehat{${t}}$`;

export const GENERATEURS: Record<string, Generateur> = {
  'nature-angle': {
    titre: "Nature d'un angle",
    niveau: '6e',
    generer() {
      const m = parmi([0, 90, 180, 360, hasard(5, 85), hasard(5, 85), hasard(95, 175), hasard(95, 175)]);
      const nature = m === 0 ? 'nul' : m < 90 ? 'aigu' : m === 90 ? 'droit' : m < 180 ? 'obtus' : m === 180 ? 'plat' : 'plein';
      const t = parmi(LETTRES);
      const pourquoi: Record<string, string> = {
        nul: 'il mesure 0°', aigu: 'sa mesure est comprise entre 0° et 90°', droit: 'il mesure 90°',
        obtus: 'sa mesure est comprise entre 90° et 180°', plat: 'il mesure 180°', plein: 'il mesure 360°',
      };
      return {
        enonce: `L'angle ${angle(t)} mesure ${m}°. Quelle est sa nature ?`,
        choix: ['nul', 'aigu', 'droit', 'obtus', 'plat', 'plein'],
        reponse: nature,
        correction: `${angle(t)} est un angle **${nature}** car ${pourquoi[nature]}.`,
      };
    },
  },

  'angles-adjacents': {
    titre: 'Angles adjacents',
    niveau: '6e',
    generer() {
      const a = hasard(15, 100), b = hasard(15, 170 - a);
      return {
        enonce: `Les angles $\\widehat{xOy}$ et $\\widehat{yOz}$ sont adjacents, avec $\\widehat{xOy} = ${a}°$ et $\\widehat{yOz} = ${b}°$. Combien mesure $\\widehat{xOz}$ ?`,
        reponse: a + b,
        unite: '°',
        correction: `$\\widehat{xOz} = \\widehat{xOy} + \\widehat{yOz} = ${a}° + ${b}° = ${a + b}°$.`,
      };
    },
  },

  'angle-supplementaire': {
    titre: 'Angle supplémentaire',
    niveau: '6e',
    generer() {
      const a = hasard(12, 168);
      const t = parmi(LETTRES);
      return {
        enonce: `L'angle ${angle(t)} mesure ${a}°. Combien mesure un angle supplémentaire à ${angle(t)} ?`,
        reponse: 180 - a,
        unite: '°',
        correction: `Deux angles supplémentaires ont une somme de 180°, donc l'angle cherché mesure $180° - ${a}° = ${180 - a}°$.`,
      };
    },
  },

  'somme-triangle': {
    titre: "Troisième angle d'un triangle",
    niveau: '6e',
    generer() {
      const a = hasard(20, 110), b = hasard(15, 160 - a);
      const [P, Q, R] = parmi(LETTRES.filter((l) => l !== 'xOy'));
      return {
        enonce: `Dans le triangle ${P}${Q}${R}, $\\widehat{${P}} = ${a}°$ et $\\widehat{${Q}} = ${b}°$. Combien mesure $\\widehat{${R}}$ ?`,
        reponse: 180 - a - b,
        unite: '°',
        correction: `La somme des angles d'un triangle vaut 180°, donc $\\widehat{${R}} = 180° - ${a}° - ${b}° = ${180 - a - b}°$.`,
      };
    },
  },

  'division-euclidienne': {
    titre: 'Reste de la division euclidienne',
    niveau: '6e',
    generer() {
      const d = hasard(3, 12), q = hasard(4, 60), r = hasard(0, d - 1), n = d * q + r;
      return {
        enonce: `Quel est le **reste** de la division euclidienne de ${n} par ${d} ?`,
        reponse: r,
        correction: `$${n} = ${d} \\times ${q} + ${r}$ avec $${r} < ${d}$ : le quotient est ${q} et le reste est **${r}**.`,
      };
    },
  },

  'addition-relatifs': {
    titre: 'Additionner des nombres relatifs',
    niveau: '4e',
    generer() {
      const a = hasard(-20, 20), b = hasard(-20, 20);
      const ecrire = (n: number) => (n < 0 ? `(${n})` : `(+${n})`);
      return {
        enonce: `Calcule $${ecrire(a)} + ${ecrire(b)}$.`,
        reponse: a + b,
        correction: `$${ecrire(a)} + ${ecrire(b)} = ${a + b}$.`,
      };
    },
  },

  'puissance-de-10': {
    titre: 'Puissances de 10',
    niveau: '4e',
    generer() {
      const n = hasard(-4, 6);
      const valeur = n >= 0 ? '1' + '0'.repeat(n) : '0,' + '0'.repeat(-n - 1) + '1';
      return {
        enonce: `Écris $10^{${n}}$ en écriture décimale.`,
        reponse: valeur,
        correction: n >= 0
          ? `$10^{${n}}$ s'écrit avec un 1 suivi de ${n} zéro${n > 1 ? 's' : ''} : $10^{${n}} = ${valeur}$.`
          : `$10^{${n}} = \\dfrac{1}{10^{${-n}}} = ${valeur.replace(',', '{,}')}$ : le 1 est au rang n°${-n} après la virgule.`,
      };
    },
  },
};
