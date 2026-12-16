// Suivi de progression de l'élève.
// Tout est enregistré dans le navigateur (localStorage) : rien n'est envoyé
// sur Internet. Effacer les données du navigateur efface la progression.

const CLE = 'mikatiques-progression';

export interface Progression {
  vus: Record<string, string>;        // chapitres ouverts : id → date
  travailles: Record<string, string>; // chapitres marqués « travaillé »
  reussis: Record<string, string>;    // exercices réussis : id → date
  favoris: string[];                  // chapitres favoris
  enigmes: Record<string, string>;    // énigmes trouvées
  records: Record<string, number>;    // meilleurs scores des jeux
}

const vide = (): Progression => ({ vus: {}, travailles: {}, reussis: {}, favoris: [], enigmes: {}, records: {} });

export function lire(): Progression {
  try {
    const p = JSON.parse(localStorage.getItem(CLE) || '{}');
    return { ...vide(), ...p };
  } catch {
    return vide();
  }
}

function ecrire(p: Progression) {
  try {
    localStorage.setItem(CLE, JSON.stringify(p));
  } catch {
    /* stockage indisponible (navigation privée stricte) : on ignore */
  }
  window.dispatchEvent(new CustomEvent('progression'));
}

const aujourdhui = () => new Date().toISOString().slice(0, 10);

export function modifier(f: (p: Progression) => void) {
  const p = lire();
  f(p);
  ecrire(p);
}

export const marquerVu = (id: string) => modifier((p) => { p.vus[id] ??= aujourdhui(); });
export const basculerTravaille = (id: string) =>
  modifier((p) => { if (p.travailles[id]) delete p.travailles[id]; else p.travailles[id] = aujourdhui(); });
export const basculerFavori = (id: string) =>
  modifier((p) => { p.favoris = p.favoris.includes(id) ? p.favoris.filter((f) => f !== id) : [...p.favoris, id]; });
export const marquerReussi = (id: string) => modifier((p) => { p.reussis[id] ??= aujourdhui(); });
export const marquerEnigme = (id: string) => modifier((p) => { p.enigmes[id] ??= aujourdhui(); });
export function enregistrerRecord(jeu: string, score: number): boolean {
  let nouveau = false;
  modifier((p) => { if (score > (p.records[jeu] ?? 0)) { p.records[jeu] = score; nouveau = true; } });
  return nouveau;
}

export function toutEffacer() {
  try { localStorage.removeItem(CLE); } catch { /* rien */ }
  window.dispatchEvent(new CustomEvent('progression'));
}

/** Code à copier pour retrouver sa progression sur un autre appareil. */
export function exporter(): string {
  return btoa(unescape(encodeURIComponent(JSON.stringify(lire()))));
}
export function importer(code: string): boolean {
  try {
    const p = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
    if (typeof p !== 'object' || !p) return false;
    ecrire({ ...vide(), ...p });
    return true;
  } catch {
    return false;
  }
}

/** Les badges (tampons) à débloquer. */
export const BADGES = [
  { id: 'premier-pas', nom: 'Premier pas', texte: 'Ouvrir un premier chapitre', test: (p: Progression) => Object.keys(p.vus).length >= 1 },
  { id: 'au-travail', nom: 'Au travail !', texte: 'Marquer un chapitre comme travaillé', test: (p: Progression) => Object.keys(p.travailles).length >= 1 },
  { id: 'cinq-exos', nom: '5 exercices', texte: 'Réussir 5 exercices', test: (p: Progression) => Object.keys(p.reussis).length >= 5 },
  { id: 'vingt-exos', nom: '20 exercices', texte: 'Réussir 20 exercices', test: (p: Progression) => Object.keys(p.reussis).length >= 20 },
  { id: 'detective', nom: 'Détective', texte: 'Résoudre une énigme de la semaine', test: (p: Progression) => Object.keys(p.enigmes).length >= 1 },
  { id: 'calcul-eclair', nom: 'Éclair', texte: 'Faire 20 points au calcul mental', test: (p: Progression) => Object.values(p.records).some((r) => r >= 20) },
];
