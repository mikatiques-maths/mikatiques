// Cadres du portrait de l'accueil : ils se débloquent avec le niveau, ou par un exploit (TROPHEES). Les dessins sont à côté, un fichier par famille.
// Comme les niveaux, les cadres gagnés ne sont jamais enregistrés : seul le choix de l'élève l'est (« cadre » dans la progression).
export const PALIERS = [10, 20, 25, 40, 50];
/** La première famille est celle portée d'office. */
export const FAMILLES = {
  maths: { nom: "L'atelier du mathématicien", paliers: { 10: 'Rapporteur en bois', 20: 'Règle, compas, équerres', 25: 'Horlogerie', 40: 'Géométrie de cristal', 50: "Grand maître de l'infini" } },
  armurerie: { nom: "L'armurerie du héros", paliers: { 10: 'Fer forgé', 20: 'Bronze et lauriers', 25: 'Argent ailé', 40: 'Or royal', 50: 'Phénix légendaire' } },
  foret: { nom: 'La forêt enchantée', paliers: { 10: 'Brindilles', 20: 'Lierre et baies', 25: 'Cerisier en fleurs', 40: 'Grand cerf', 50: "Gardien de l'arbre-monde" } },
  cosmos: { nom: 'Le voyage cosmique', paliers: { 10: 'Première orbite', 20: 'Lune et étoiles', 25: "Ceinture d'astéroïdes", 40: 'Comète de feu', 50: 'Cœur de galaxie' } },
};
/** Les cadres des exploits, à tout niveau (quel exploit donne quoi : rpg/exploits.js). Choix enregistré : « trophees-griffes ». */
export const TROPHEES = { griffes: 'Griffes du chasseur', bestiaire: 'Médaillons du bestiaire', sphinx: 'Trésor du Sphinx', legende: 'Couronne des légendes', fete: 'Fête foraine', tresor: 'Coffre au trésor', tour: 'La tour', constellation: 'Constellation' };
export const nomCadre = ({ famille, palier }) => (famille === 'trophees' ? TROPHEES[palier] : FAMILLES[famille].paliers[palier]);
const DOFFICE = Object.keys(FAMILLES)[0];
/** Le dernier palier atteint, 0 avant le premier. */
export const palierDe = (niveau) => PALIERS.filter((n) => n <= niveau).pop() ?? 0;
/** Le choix enregistré : « foret » (toujours le plus haut cadre gagné de la famille) ou « foret-20 » (celui-là). Sinon rien : la famille d'office. */
export const nettoyerCadre = (c) => { const [f, n, ...reste] = typeof c === 'string' ? c.split('-') : ['']; return f === 'trophees' && Object.hasOwn(TROPHEES, n ?? '') && !reste.length ? c : Object.hasOwn(FAMILLES, f) && !reste.length && (n === undefined || PALIERS.includes(+n)) ? c : undefined; };
/** Le cadre à afficher, ou null avant le niveau 10. trophees : ceux que l'élève a gagnés. */
export function cadrePorte(cadre, niveau, trophees = []) {
  let [famille, n] = (nettoyerCadre(cadre) ?? DOFFICE).split('-');
  const haut = palierDe(niveau);
  if (famille === 'trophees') { if (trophees.includes(n)) return { famille, palier: n }; [famille, n] = [DOFFICE]; }
  return haut ? { famille, palier: Math.min(+n || haut, haut) } : null;
}
/** Ce qu'on enregistre quand l'élève choisit un cadre : le plus haut continue d'évoluer avec le niveau. */
export const choix = (famille, palier, niveau) => (famille !== 'trophees' && palier === palierDe(niveau) ? famille : `${famille}-${palier}`);
/** Le palier franchi en passant d'un niveau à l'autre, s'il y en a un. */
export const palierFranchi = (avant, apres) => (palierDe(apres) > palierDe(avant) ? palierDe(apres) : 0);
