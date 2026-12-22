// Nom permanent de chaque exercice dans son chapitre (« 6e-les-angles-exo-3 » : ici, « 3 »).
// La réussite et l'XP des élèves y sont attachées.

/**
 * Avec un identifiant fixe, c'est lui. Sinon, c'est le rang parmi les exercices SANS identifiant :
 * insérer un exercice qui en a un ne décale donc pas les autres, et les anciennes réussites restent valables.
 */
export function identifiantsExercices(exercices: { identifiant?: string }[], chapitre = ''): string[] {
  let rang = 0;
  const ids = exercices.map((e) => e.identifiant || String(++rang));
  const double = ids.find((id, i) => ids.indexOf(id) !== i);
  if (double) throw new Error(`Chapitre « ${chapitre} » : deux exercices ont l'identifiant « ${double} ». Change l'un des deux.`);
  return ids;
}

/** « Cercle n° 1 » → « cercle-n-1 » */
export const enIdentifiant = (v: unknown) =>
  String(v ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
