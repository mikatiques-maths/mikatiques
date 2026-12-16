// Outils pour comparer la réponse d'un élève à la bonne réponse,
// en acceptant les écritures équivalentes :
//   « 63 », « 63,0 », « 63.0 », « 126/2 »  → même nombre
//   « 1/2 », « 0,5 », « 2/4 »              → même nombre
//   « Hexagone », « hexagone », « héxagone » → même mot
// Ce fichier sert à la fois pendant la fabrication du site et dans le navigateur.

function pgcd(a: bigint, b: bigint): bigint {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
}

/** Lit un nombre décimal exact (« 12,5 » → 125/10). */
function decimalVersFraction(s: string): [bigint, bigint] | null {
  const m = s.match(/^([+-]?)(\d*)(?:[.,](\d*))?$/);
  if (!m || (m[2] === '' && !m[3])) return null;
  const decimales = m[3] || '';
  let num = BigInt((m[2] || '0') + decimales);
  if (m[1] === '-') num = -num;
  return [num, 10n ** BigInt(decimales.length)];
}

/** Écriture canonique d'un nombre (fraction irréductible), ou null si ce n'est pas un nombre. */
export function nombreCanonique(saisie: string | number): string | null {
  let s = String(saisie)
    .trim()
    .replace(/[\s  ]/g, '')
    .replace(/[−–]/g, '-')
    .replace(/°$/, '');
  if (s === '') return null;
  let num: bigint, den: bigint;
  const parts = s.split('/');
  if (parts.length > 2) return null;
  const a = decimalVersFraction(parts[0]);
  if (!a) return null;
  if (parts.length === 2) {
    const b = decimalVersFraction(parts[1]);
    if (!b || b[0] === 0n) return null;
    num = a[0] * b[1];
    den = a[1] * b[0];
  } else {
    [num, den] = a;
  }
  if (den < 0n) { num = -num; den = -den; }
  const g = pgcd(num, den) || 1n;
  num /= g;
  den /= g;
  return den === 1n ? `${num}` : `${num}/${den}`;
}

/** Écriture canonique d'un mot : minuscules, sans accents ni espaces superflus. */
export function texteCanonique(saisie: string | number): string {
  return String(saisie)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’'`]/g, ' ')
    .replace(/[^a-z0-9 ]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^(le|la|les|l|un|une|des) /, '');
}

/** Si la saisie est un nombre, on compare des nombres ; sinon, des mots. */
export function canonique(saisie: string | number, _format?: 'nombre' | 'texte'): string {
  return nombreCanonique(saisie) ?? texteCanonique(saisie);
}

/** Valeur numérique (pour les réponses avec tolérance). */
export function valeur(saisie: string | number): number {
  const c = nombreCanonique(saisie);
  if (c === null) return NaN;
  const [n, d] = c.split('/');
  return Number(n) / Number(d ?? 1);
}
