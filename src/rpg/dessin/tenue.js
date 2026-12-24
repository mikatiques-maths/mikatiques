// Garde-robe : noms des pièces (sculptées dans tenues.mjs), rubriques de l'onglet Tenue et ensembles tout prêts.
// Un nom double [garçon, fille] : même identifiant, mais deux coupes différentes. L'habit s'adapte quand on change de personnage.
export const TENUE = {
  haut: { croise: ['Tunique croisée', 'Tunique lacée'], boutons: ['Gilet d’officier', 'Tunique à boutons'], chemise: ['Chemise', 'Chemisier'], gilet: ['Gilet', 'Corselet'], pull: ['Sweat pi', 'Pull cœur'], manteau: ['Manteau long', 'Redingote'], armure: ['Armure lourde', 'Armure légère'], kimono: ['Keikogi', 'Yukata fleuri'] },
  bas: { bouffant: ['Pantalon bouffant', 'Bloomer et bas'], short: ['Bermuda', 'Short et bas'], droit: ['Jean rapiécé', 'Pantalon fleur'], large: ['Pantalon large', 'Jupe-culotte'], jupe: ['Jogging', 'Jupe plissée'], pantacourt: ['Pantacourt rayé', 'Corsaire'], genoux: ['Genouillères', 'Jupe d’armure'] },
  pieds: { bottes: 'Bottes dorées', bottines: ['Rangers', 'Bottines'], hautes: ['Bottes à sangles', 'Bottes lacées'], baskets: ['Baskets', 'Baskets montantes'], lutin: 'Chaussons de lutin', solerets: 'Bottes d’armure' },
  gants: { aucun: 'Mains nues', asymetrique: 'Brassard', bandages: 'Bandages', gants: ['Gants', 'Gants longs'], bracelets: ['Poignets de cuir', 'Bracelets'], manchettes: ['Brassards à sangles', 'Grandes manchettes'], gantelets: 'Gantelets' },
  ceinture: { aucune: 'Rien', double: 'Baudrier', boulier: 'Ceinture-boulier', corde: 'Corde', echarpe: ['Écharpe de taille', 'Grand nœud'], champion: 'Ceinture n° 1', outils: 'Ceinture à outils' },
  cou: { aucun: 'Rien', foulard: ['Foulard', 'Bandana'], ruban: ['Cravate', 'Ruban'], echarpe: 'Écharpe rayée', collier: ['Collier pi', 'Perles et pi'], papillon: 'Nœud papillon', fourrure: 'Col de fourrure' },
};
export const RUBRIQUES_TENUE = { ensemble: ['Tout prêts', [], []], haut: ['Haut', ['haut'], ['tissu1', 'tissu2']], bas: ['Bas', ['bas'], ['bas', 'tissu2']], pieds: ['Chaussures', ['pieds'], ['cuir', 'tissu2']], gants: ['Gants', ['gants'], ['cuir', 'tissu2']], ceinture: ['Ceinture', ['ceinture'], ['cuir', 'tissu2']], cou: ['Cou', ['cou'], ['tissu2']] };
/** Ces gants habillent toute la main : la peau n'est alors ni chargée ni dessinée. */
export const MAINS_COUVERTES = new Set(['asymetrique', 'gants', 'gantelets']);
const E = (haut, bas, pieds, gants, ceinture, cou, tissu1, tissu2, cBas, cuir) => ({ pieces: { haut, bas, pieds, gants, ceinture, cou }, couleurs: { tissu1, tissu2, bas: cBas, cuir } });
/** Mêmes thèmes pour tous, mais une composition et des couleurs propres au garçon et à la fille. */
export const ENSEMBLES = {
  arpenteur: { nom: 'Arpentage', garcon: E('croise', 'bouffant', 'bottes', 'asymetrique', 'double', 'foulard', '#d8a23e', '#e2622b', '#c9b184', '#7a5236'), fille: E('croise', 'pantacourt', 'bottes', 'gants', 'double', 'foulard', '#d8a23e', '#c8402f', '#6a4a3a', '#7a5236') },
  boulier: { nom: 'Boulier', garcon: E('boutons', 'short', 'bottines', 'bracelets', 'boulier', 'aucun', '#2f7f8a', '#d8a23e', '#c9b184', '#6a4a3a'), fille: E('boutons', 'short', 'bottines', 'manchettes', 'boulier', 'ruban', '#2fa7a0', '#d9572b', '#d9a441', '#8a5a38') },
  rentree: { nom: 'Rentrée', garcon: E('chemise', 'droit', 'baskets', 'aucun', 'aucune', 'ruban', '#8fb4d8', '#c8402f', '#4a5a7a', '#5a4a4a'), fille: E('chemise', 'jupe', 'bottines', 'aucun', 'aucune', 'papillon', '#f0e6d2', '#c8402f', '#3f5a86', '#7a4a3a') },
  chevalier: { nom: 'Chevalerie', garcon: E('armure', 'genoux', 'solerets', 'gantelets', 'champion', 'aucun', '#5a6fae', '#8a2f2a', '#4a4450', '#6a4a3a'), fille: E('armure', 'genoux', 'solerets', 'gantelets', 'aucune', 'aucun', '#a83a4a', '#e8b84a', '#4a4450', '#7a4a3a') },
  dojo: { nom: 'Dojo', garcon: E('kimono', 'large', 'bottines', 'bandages', 'echarpe', 'aucun', '#e8dcc0', '#8a2f2a', '#3f4a5a', '#5a4034'), fille: E('kimono', 'droit', 'bottines', 'aucun', 'echarpe', 'aucun', '#6a7fc0', '#f0c8d0', '#4a4450', '#8a4a4a') },
  hiver: { nom: 'Grand froid', garcon: E('manteau', 'droit', 'hautes', 'gants', 'outils', 'fourrure', '#3f6a6a', '#d8a23e', '#6a4a3a', '#7a4a30'), fille: E('manteau', 'droit', 'hautes', 'gants', 'aucune', 'fourrure', '#a83f4a', '#5f3038', '#5a4a4a', '#7a4a3a') },
  lutin: { nom: 'Forêt', garcon: E('gilet', 'pantacourt', 'lutin', 'bracelets', 'double', 'collier', '#6f8f4a', '#c8502a', '#8a6a3a', '#8a5a38'), fille: E('gilet', 'large', 'lutin', 'bracelets', 'double', 'collier', '#5f8a4a', '#e0884a', '#b98a4a', '#8a5a38') },
  weekend: { nom: 'Week-end', garcon: E('pull', 'jupe', 'baskets', 'aucun', 'aucune', 'aucun', '#4f6fae', '#f0c65a', '#4a4a56', '#c8502a'), fille: E('pull', 'jupe', 'baskets', 'aucun', 'aucune', 'echarpe', '#8a5a8a', '#e8b84a', '#4a5a7a', '#c8502a') },
};
