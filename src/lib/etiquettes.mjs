// « Teste-moi » : quelles réponses accepter, et quels intrus proposer. Affichage : scripts/defis.ts
/** Un mot sans ses pluriels ni sa ponctuation, pour reconnaître deux étiquettes presque pareilles. */
export const racine = (mot) => mot.replace(/[.,;:!?]/g, '').replace(/(e?s|x)(?=\s|$)/g, '');
/** « multiplie [ou quand on] divise », « supplémentaires [et] adjacents » : les deux mots peuvent s'échanger. */
export const sEchangent = (entre) => /^,?\s*(ou|et)\s+((quand on|de|des|du|par|la|le|les|un|une)\s+)*$/i.test(entre.replace(/\s+/g, ' '));

/** Toutes les réponses justes. echanges : paires de groupes de places échangeables, comme [[0], [1]] ou [[0, 1], [2, 3]]. */
export function reponsesJustes(mots, echanges) {
  const vues = new Map([[mots.join('|'), mots]]), file = [mots];
  while (file.length && vues.size < 400) {
    const s = file.pop();
    for (const [a, b] of echanges) {
      const n = [...s];
      a.forEach((x, k) => { [n[x], n[b[k]]] = [n[b[k]], n[x]]; });
      if (!vues.has(n.join('|'))) { vues.set(n.join('|'), n); file.push(n); }
    }
  }
  return [...vues.values()];
}
/** Les places fausses, comparées à la réponse juste la plus proche. */
export const erreurs = (donnes, justes) => justes.map((s) => donnes.flatMap((m, i) => (m === s[i] ? [] : [i]))).sort((a, b) => a.length - b.length)[0];

/** Un ou deux intrus, déjà mélangés dans « autres », les plus éloignés d'abord. Jamais un mot voisin d'une bonne réponse, ni un nombre parmi des mots. */
export function choisirIntrus(mots, autres) {
  const nombre = mots.length === 1 ? 2 : mots.length < 5 ? 1 : 0, chiffre = (m) => /\d/.test(m), pris = mots.map(racine), intrus = [];
  for (const m of autres) {
    if (intrus.length >= nombre) break;
    const r = racine(m.texte);
    if (!mots.some((x) => chiffre(x) === chiffre(m.texte)) || pris.some((x) => x.includes(r) || r.includes(x))) continue;
    intrus.push(m); pris.push(r);
  }
  return intrus;
}
