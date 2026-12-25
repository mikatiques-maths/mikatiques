// Suivi de progression de l'élève.
// Tout est enregistré dans le navigateur (localStorage) : rien n'est envoyé
// sur Internet. Effacer les données du navigateur efface la progression.
import { BAREME, corrigeVu, crediter, crediterAleatoire, declarerFait, etatNiveau, jourLocal, nettoyerAides, nettoyerGains, nettoyerRattrapages, noterAide, reussirDefi, totalXp } from '../rpg/experience.js';
import { changerQuestion, nettoyerDuels, porterCoup } from '../rpg/duel.js';
import { avancerCoffres, COFFRES, coffresUtiles, nettoyerCoffres, tirer } from '../rpg/coffres.js';
import { gardien, nettoyerTour, ouvrirSommet, vaincreEtage } from '../rpg/tour.js';
import { avancerQuetes, nettoyerQuetes, noterChapitre, noterPartie, quetesVides } from '../rpg/quetes.js';
import { compterAleatoire, exercicesFaits, exploitsReussis, nettoyerAleatoires } from '../rpg/exploits.js';
import { nettoyerCadre } from '../cadres/regles.js';
import { OBJETS, exercicesManquants, nettoyerObjets, objetDuChapitre } from '../rpg/objets.js';

const CLE = 'mikatiques-progression';

export interface Progression {
  vus: Record<string, string>;        // chapitres ouverts : id → date
  travailles: Record<string, string>; // chapitres marqués « travaillé »
  reussis: Record<string, string>;    // exercices réussis : id → date
  favoris: string[];                  // chapitres favoris
  enigmes: Record<string, string>;    // énigmes trouvées
  rattrapages: Record<string, string>; // défis du jour réussis, et énigmes trouvées après leur semaine (sans XP) : « defi:date:classe » ou « enigme:id » → date
  duels: Record<string, number[]>;    // monstres du jour entamés : « defi:date:classe » → [coups portés, corrections vues] (règles : src/rpg/duel.js)
  records: Record<string, number>;    // meilleurs scores des jeux
  gains: Record<string, { xp: number; le: string }>; // XP gagnée, par activité (règles : src/rpg/experience.js)
  aides: Record<string, number>;      // indices et corrections ouverts avant de réussir : ils réduisent l'XP
  objets: Record<string, string>;     // objets gagnés autrement que par le niveau : id → date (liste : src/rpg/objets.js)
  aleatoires: { total: number; jour: string; n: number }; // exercices à volonté réussis (exploits)
  coffres: { fermes: number; avance: number; jour: string; n: number }; // coffres à ouvrir (règles : src/rpg/coffres.js)
  tour: { n: number; tirage: number; coffre: string }; // étages vaincus dans la tour (règles : src/rpg/tour.js)
  quetes: ReturnType<typeof quetesVides>; // compteurs du jour et de la semaine (règles : src/rpg/quetes.js)
  cadre?: string;                     // cadre du portrait choisi par l'élève ; absent : celui d'office (règles : src/cadres/regles.js)
  personnage?: unknown;               // personnage de l'élève (relu et vérifié par src/rpg/personnage.js)
}

const vide = (): Progression => ({ vus: {}, travailles: {}, reussis: {}, favoris: [], enigmes: {}, rattrapages: {}, duels: {}, records: {}, gains: {}, aides: {}, objets: {}, aleatoires: { total: 0, jour: '', n: 0 }, coffres: { fermes: 0, avance: 0, jour: '', n: 0 }, tour: { n: 0, tirage: 0, coffre: '' }, quetes: quetesVides() });

/** Complète une progression enregistrée ou importée, et donne l'XP des réussites qui ne l'ont pas encore reçue. */
function completer(brut: object): Progression {
  const p: any = { ...vide(), ...brut };
  for (const [cle, defaut] of Object.entries(vide())) {
    if (!p[cle] || typeof p[cle] !== 'object' || Array.isArray(p[cle]) !== Array.isArray(defaut)) p[cle] = defaut;
  }
  p.gains = nettoyerGains(p.gains);
  p.aides = nettoyerAides(p.aides);
  p.rattrapages = nettoyerRattrapages(p.rattrapages);
  p.duels = nettoyerDuels(p.duels);
  p.objets = nettoyerObjets(p.objets);
  p.aleatoires = nettoyerAleatoires(p.aleatoires);
  p.coffres = nettoyerCoffres(p.coffres);
  p.quetes = nettoyerQuetes(p.quetes);
  p.tour = nettoyerTour(p.tour);
  if (!nettoyerCadre(p.cadre)) delete p.cadre;
  crediter(p, jourLocal());
  return p;
}

export function lire(): Progression {
  try {
    return completer(JSON.parse(localStorage.getItem(CLE) || '{}'));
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

export function modifier(f: (p: Progression) => void) {
  const p = lire();
  const avant = totalXp(p.gains), exploits = exploitsReussis(p).map((x) => x.id);
  const exercices = exercicesFaits(p), enigmes = Object.keys(p.enigmes).length, coffres = p.coffres.fermes;
  const volonte = p.aleatoires.total, dejaReussis = new Set(Object.keys(p.reussis)), dejaObjets = { ...p.objets };
  f(p);
  crediter(p, jourLocal());
  avancerCoffres(p, jourLocal(), exercicesFaits(p) - exercices, Object.keys(p.enigmes).length - enigmes);
  const quetes = avancerQuetes(p, jourLocal(), {
    exercices: exercicesFaits(p) - exercices, volonte: p.aleatoires.total - volonte,
    chapitres: Object.keys(p.reussis).filter((id) => !dejaReussis.has(id) && !corrigeVu(p, id)).map((id) => id.split('-exo-')[0]),
  });
  ecrire(p);
  const relu = lire(), apres = totalXp(relu.gains); // relu : on n'annonce que ce qui est vraiment enregistré
  if (apres > avant) window.dispatchEvent(new CustomEvent('gain-xp', { detail: { xp: apres - avant, avant: etatNiveau(avant), apres: etatNiveau(apres) } }));
  if (apres > avant) for (const quete of quetes) window.dispatchEvent(new CustomEvent('quete-reussie', { detail: quete }));
  for (const id of Object.keys(relu.objets)) if ((OBJETS as any)[id].quete && !dejaObjets[id]) window.dispatchEvent(new CustomEvent('objet-gagne', { detail: { id } }));
  if (relu.coffres.fermes > coffres) window.dispatchEvent(new CustomEvent('coffre-gagne'));
  for (const exploit of exploitsReussis(relu)) if (!exploits.includes(exploit.id)) window.dispatchEvent(new CustomEvent('exploit-reussi', { detail: exploit }));
}

export const marquerVu = (id: string) => modifier((p) => { p.vus[id] ??= jourLocal(); });
export const basculerTravaille = (id: string) =>
  modifier((p) => { if (p.travailles[id]) delete p.travailles[id]; else p.travailles[id] = jourLocal(); });
/**
 * Donne la pièce d'un chapitre marqué « travaillé » dont la moitié des exercices est faite. Une pièce gagnée reste acquise.
 * Renvoie l'état, pour l'afficher : la pièce (ou undefined), si elle est gagnée, et le nombre d'exercices qui manquent.
 */
export function recompenserChapitre(chapitre: string, exercices: string[]) {
  const piece = objetDuChapitre(chapitre), p = lire();
  const manquants = exercicesManquants(exercices, p.reussis);
  if (piece && !p.objets[piece] && p.travailles[chapitre] && !manquants) {
    modifier((q) => { q.objets[piece] ??= jourLocal(); });
    if (lire().objets[piece]) window.dispatchEvent(new CustomEvent('objet-gagne', { detail: { id: piece } }));
  }
  return { piece, gagnee: !!piece && !!lire().objets[piece], manquants };
}
export const basculerFavori = (id: string) =>
  modifier((p) => { p.favoris = p.favoris.includes(id) ? p.favoris.filter((f) => f !== id) : [...p.favoris, id]; });
export const marquerReussi = (id: string) => modifier((p) => { p.reussis[id] ??= jourLocal(); });
/** Aide ouverte : « exo:… », « enigme:… » ou « defi:… », et nombre d'indices (ou AIDES.correction). */
export const marquerAide = (cle: string, aides: number) => modifier((p) => noterAide(p, cle, aides));
export const marquerFait = (id: string) => modifier((p) => declarerFait(p, id, jourLocal()));
/** Exercice au hasard réussi. Renvoie false si l'XP du jour est déjà au maximum. */
export function marquerAleatoire(chapitre = ''): boolean {
  let gagne = false;
  modifier((p) => { gagne = crediterAleatoire(p, jourLocal()); compterAleatoire(p, jourLocal()); noterChapitre(p, jourLocal(), chapitre); });
  return gagne;
}
export const marquerEnigme = (id: string) => modifier((p) => { p.enigmes[id] ??= jourLocal(); });
/** Énigme d'une semaine passée : sa solution est publiée, elle ne rapporte donc ni XP, ni coffre, ni exploit. */
export const marquerEnigmePassee = (id: string) => modifier((p) => { p.rattrapages['enigme:' + id] ??= jourLocal(); });
/** Bonne réponse contre le monstre d'un jour (cle : « defi:date:classe »). Elle compte comme un exercice à volonté pour les quêtes et les coffres. */
export const frapper = (cle: string, chapitre = '') => modifier((p) => {
  if (p.rattrapages[cle]) return;
  if (porterCoup(p, cle)) reussirDefi(p, cle, jourLocal());
  compterAleatoire(p, jourLocal());
  noterChapitre(p, jourLocal(), chapitre);
});
/** Une réponse dans la tour : elle amène toujours une autre question. Juste, elle compte comme un exercice à volonté pour les quêtes et les coffres. */
export const repondreTour = (juste: boolean, chapitre = '') => modifier((p) => { p.tour.tirage++; if (juste) { compterAleatoire(p, jourLocal()); noterChapitre(p, jourLocal(), chapitre); } });
/** Un étage de la tour est vaincu. Renvoie les objets gagnés, ou null si ce n'était pas le bon étage. */
export function gagnerEtage(n: number): string[] | null {
  const avant = lire().objets;
  let gagne = false;
  modifier((p) => { gagne = vaincreEtage(p, n, jourLocal()); if (gagne) p.gains['tour:' + n] ??= { xp: BAREME.tour[gardien(n) ? 'gardien' : 'etage'], le: jourLocal() }; });
  return gagne && lire().tour.n === n ? Object.keys(lire().objets).filter((id) => !avant[id]) : null;
}
/** Ouvre le coffre du sommet. Renvoie son objet, ou « vide » si l'élève avait déjà tout. */
export function ouvrirCoffreTour(): string { modifier((p) => ouvrirSommet(p, jourLocal())); return lire().tour.coffre; }
export const passerQuestion = (cle: string) => modifier((p) => changerQuestion(p, cle));
export function enregistrerRecord(jeu: string, score: number): boolean {
  let nouveau = false;
  modifier((p) => { if (jeu.startsWith('calcul-mental')) noterPartie(p, jourLocal(), score); if (score > (p.records[jeu] ?? 0)) { p.records[jeu] = score; nouveau = true; } });
  return nouveau;
}

/** Enregistre le personnage avec le reste de la progression. Renvoie false si le navigateur refuse d'enregistrer. */
export function enregistrerPersonnage(personnage: unknown): boolean {
  modifier((p) => { p.personnage = personnage; });
  return JSON.stringify(lire().personnage) === JSON.stringify(personnage);
}

/** Porte un cadre (« foret » ou « foret-20 »). Renvoie false si le navigateur refuse d'enregistrer. */
export function porterCadre(cadre: string): boolean {
  modifier((p) => { p.cadre = cadre; });
  return lire().cadre === cadre;
}

/** Ouvre un coffre et range ses objets dans le sac. Renvoie ces objets : aucun s'il n'y a rien à ouvrir ou si le navigateur refuse d'enregistrer. */
export function ouvrirCoffre(): string[] {
  const ids: string[] = [];
  modifier((p) => {
    if (!p.coffres.fermes) return;
    for (let id; ids.length < COFFRES.objets && (id = tirer(p.objets)); ids.push(id)) p.objets[id] = jourLocal();
    p.coffres.fermes = Math.min(p.coffres.fermes - 1, coffresUtiles(p.objets)); // pas de coffre vide à la fin de la collection
  });
  const { objets } = lire();
  return ids.filter((id) => objets[id]);
}

/** Fait porter un titre gagné au personnage, ou l'enlève s'il le portait déjà. */
export const porterTitre = (id: string) => modifier((p) => { const q = p.personnage as { titre?: string } | undefined; if (q) q.titre = q.titre === id ? '' : id; });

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
    if (typeof p !== 'object' || !p || Array.isArray(p)) return false;
    // Un code fait avant l'arrivée des personnages, de l'XP ou des objets n'en contient pas : on garde ceux de cet appareil.
    const { personnage, gains, aides, objets, aleatoires, coffres, quetes, rattrapages, duels, cadre, tour } = lire();
    const importee = completer({ ...(personnage ? { personnage } : {}), gains, aides, objets, coffres, quetes, rattrapages, duels, cadre, tour, ...p });
    if (!p.aleatoires && aleatoires.total > importee.aleatoires.total) importee.aleatoires = aleatoires;
    ecrire(importee);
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
  { id: 'calcul-eclair', nom: 'Éclair', texte: 'Faire 20 points au calcul mental', test: (p: Progression) => Object.entries(p.records).some(([jeu, r]) => jeu.startsWith('calcul-mental') && r >= 20) },
];
