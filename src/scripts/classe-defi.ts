// La classe choisie pour le défi du jour, partagée avec les autres pages. (À part de defi.ts, qui charge tous les exercices.)
const champs = () => [...document.querySelectorAll<HTMLInputElement>('input[name=classe-defi]')];
export const classeDefi = () => champs().find((c) => c.checked)!.value;
/** Coche la dernière classe choisie sur le site. Renvoie true si elle a changé. */
export function relireClasse() {
  const avant = classeDefi();
  try { const c = champs().find((x) => x.value === localStorage.getItem('mk-classe')); if (c) c.checked = true; } catch { /* rien */ }
  return classeDefi() !== avant;
}
export function suivreClasse(change: () => void) {
  relireClasse();
  champs().forEach((c) => c.addEventListener('change', () => { try { localStorage.setItem('mk-classe', c.value); } catch { /* rien */ } change(); }));
}
