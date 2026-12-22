// Les objets du sac : nom, emplacement sur le personnage et façon de les gagner.
// Aucun dessin ici : ce fichier est chargé sur toutes les pages. Les dessins sont dans dessin/equipements.js et dessin/equipements-coffres.js.
// Ne renomme jamais l'identifiant d'un objet déjà en ligne : les élèves qui le possèdent le perdraient.
// « niveau », « chapitre », « rarete » (coffres) ou « exploit » : façon de gagner l'objet. « couleurs » : couleurs que l'élève peut changer.
export const OBJETS = {
  // Paliers de niveau
  harnais: { nom: "Harnais d'explorateur", emplacement: 'ceintures', niveau: 2, couleurs: ['cape', 'magie'] },
  cape: { nom: 'Cape du voyageur', emplacement: 'cape', niveau: 5, couleurs: ['cape', 'magie'] },
  epauliere: { nom: "Épaulière d'acier", emplacement: 'epaule', niveau: 10, couleurs: ['magie'] },
  baton: { nom: 'Bâton de lune', emplacement: 'baton', niveau: 15, couleurs: ['magie'] },
  'chapeau-aventurier': { nom: "Chapeau d'aventurier", emplacement: 'tete', niveau: 20 },
  'bouclier-acier': { nom: "Bouclier d'acier", emplacement: 'bouclier', niveau: 25 },
  'cape-etoilee': { nom: 'Cape étoilée', emplacement: 'cape', niveau: 30 },
  'epee-heros': { nom: 'Épée du héros', emplacement: 'baton', niveau: 35, couleurs: ['magie'] },
  'ceinturon-champion': { nom: 'Ceinturon de champion', emplacement: 'ceintures', niveau: 40 },
  'epaulieres-ailees': { nom: 'Épaulières ailées', emplacement: 'epaule', niveau: 45 },
  'casque-aile': { nom: 'Casque ailé du maître', emplacement: 'tete', niveau: 50 },
  // Récompenses de chapitre : une pièce unique par chapitre
  'couronne-chiffres': { nom: 'Couronne des chiffres', emplacement: 'tete', chapitre: '6e-les-nombres-entiers' },
  'compas-lance': { nom: 'Compas-lance', emplacement: 'baton', chapitre: '6e-rappels-de-geometrie' },
  'epee-partage': { nom: 'Épée du partage', emplacement: 'baton', chapitre: '6e-la-division-euclidienne' },
  'cape-virgule': { nom: 'Cape de la virgule', emplacement: 'cape', chapitre: '6e-les-nombres-decimaux' },
  'bouclier-rapporteur': { nom: 'Bouclier-rapporteur', emplacement: 'bouclier', chapitre: '6e-les-angles' },
  'epaulieres-relatifs': { nom: 'Épaulières du plus et du moins', emplacement: 'epaule', chapitre: '4e-les-nombres-relatifs' },
  'chapeau-puissances': { nom: 'Chapeau des puissances', emplacement: 'tete', chapitre: '4e-les-puissances' },
  'cape-quadrillee': { nom: 'Cape quadrillée', emplacement: 'cape', chapitre: '4e-aires-et-perimetres' },
  'ceinture-premiers': { nom: 'Ceinture des nombres premiers', emplacement: 'ceintures', chapitre: '4e-arithmetique' },
  'bouclier-fractions': { nom: 'Bouclier des trois quarts', emplacement: 'bouclier', chapitre: '4e-les-fractions' },
  // Coffres (voir coffres.js)
  beret: { nom: 'Béret pi', emplacement: 'tete', rarete: 'commun' },
  'baton-marche': { nom: 'Bâton de marche', emplacement: 'baton', rarete: 'commun' },
  'bouclier-bois': { nom: 'Bouclier de bois', emplacement: 'bouclier', rarete: 'commun' },
  'echarpe-rayee': { nom: 'Écharpe rayée', emplacement: 'cape', rarete: 'commun' },
  'lunettes-explorateur': { nom: "Lunettes d'explorateur", emplacement: 'tete', rarete: 'rare' },
  'equerre-tranchante': { nom: 'Équerre tranchante', emplacement: 'baton', rarete: 'rare' },
  'cape-feuilles': { nom: 'Cape de feuilles', emplacement: 'cape', rarete: 'rare' },
  'casque-chevalier': { nom: 'Casque de chevalier', emplacement: 'tete', rarete: 'épique' },
  'sceptre-cristal': { nom: 'Sceptre de cristal', emplacement: 'baton', rarete: 'épique', couleurs: ['magie'] },
  'bouclier-soleil': { nom: 'Bouclier du soleil', emplacement: 'bouclier', rarete: 'épique' },
  'couronne-flammes': { nom: 'Couronne de flammes', emplacement: 'tete', rarete: 'légendaire' },
  'cape-infini': { nom: "Cape de l'infini", emplacement: 'cape', rarete: 'légendaire' },
  'baton-nombre-or': { nom: "Bâton du nombre d'or", emplacement: 'baton', rarete: 'légendaire' },
  bonnet: { nom: 'Bonnet à pompon', emplacement: 'tete', rarete: 'commun' },
  paille: { nom: 'Chapeau de paille', emplacement: 'tete', rarete: 'commun' },
  bandana: { nom: 'Bandana à pois', emplacement: 'tete', rarete: 'commun' },
  crayon: { nom: 'Crayon géant', emplacement: 'baton', rarete: 'commun' },
  regle: { nom: 'Règle-épée', emplacement: 'baton', rarete: 'commun' },
  sucette: { nom: 'Sucette géante', emplacement: 'baton', rarete: 'commun' },
  torche: { nom: 'Torche', emplacement: 'baton', rarete: 'commun' },
  pizza: { nom: 'Bouclier-pizza', emplacement: 'bouclier', rarete: 'commun' },
  rayures: { nom: 'Cape à rayures', emplacement: 'cape', rarete: 'commun' },
  coeurs: { nom: 'Cape à cœurs', emplacement: 'cape', rarete: 'commun' },
  damier: { nom: 'Cape à damier', emplacement: 'cape', rarete: 'commun' },
  'epaule-cuir': { nom: 'Épaulières de cuir', emplacement: 'epaule', rarete: 'commun' },
  corde: { nom: 'Ceinture de corde', emplacement: 'ceintures', rarete: 'commun' },
  foulard: { nom: 'Foulard de taille', emplacement: 'ceintures', rarete: 'commun' },
  tricorne: { nom: 'Tricorne du pirate', emplacement: 'tete', rarete: 'rare' },
  fleurs: { nom: 'Couronne de fleurs', emplacement: 'tete', rarete: 'rare' },
  audio: { nom: 'Casque audio', emplacement: 'tete', rarete: 'rare' },
  champignon: { nom: 'Chapeau champignon', emplacement: 'tete', rarete: 'rare' },
  lanterne: { nom: 'Bâton-lanterne', emplacement: 'baton', rarete: 'rare' },
  pinceau: { nom: 'Pinceau géant', emplacement: 'baton', rarete: 'rare' },
  lance: { nom: 'Lance à plumet', emplacement: 'baton', rarete: 'rare' },
  fleuret: { nom: 'Fleuret', emplacement: 'baton', rarete: 'rare' },
  'marteau-pierre': { nom: 'Marteau de pierre', emplacement: 'baton', rarete: 'rare' },
  echiquier: { nom: 'Bouclier-échiquier', emplacement: 'bouclier', rarete: 'rare' },
  tortue: { nom: 'Carapace de tortue', emplacement: 'bouclier', rarete: 'rare' },
  de: { nom: 'Bouclier-dé', emplacement: 'bouclier', rarete: 'rare' },
  pendule: { nom: 'Bouclier-pendule', emplacement: 'bouclier', rarete: 'rare' },
  ocean: { nom: "Cape de l'océan", emplacement: 'cape', rarete: 'rare' },
  neige: { nom: 'Cape des neiges', emplacement: 'cape', rarete: 'rare' },
  pixels: { nom: 'Cape binaire', emplacement: 'cape', rarete: 'rare' },
  'epaule-fourrure': { nom: 'Épaulières de fourrure', emplacement: 'epaule', rarete: 'rare' },
  'epaule-roses': { nom: 'Épaulières de roses', emplacement: 'epaule', rarete: 'rare' },
  potions: { nom: 'Ceinture à potions', emplacement: 'ceintures', rarete: 'rare' },
  cles: { nom: 'Ceinture aux clés', emplacement: 'ceintures', rarete: 'rare' },
  'haut-de-forme': { nom: 'Haut-de-forme', emplacement: 'tete', rarete: 'épique' },
  cornes: { nom: 'Casque à cornes', emplacement: 'tete', rarete: 'épique' },
  turban: { nom: 'Turban du savant', emplacement: 'tete', rarete: 'épique' },
  hache: { nom: 'Double hache', emplacement: 'baton', rarete: 'épique' },
  trident: { nom: 'Trident', emplacement: 'baton', rarete: 'épique' },
  serpent: { nom: 'Bâton-serpent', emplacement: 'baton', rarete: 'épique' },
  baguette: { nom: 'Baguette étoilée', emplacement: 'baton', rarete: 'épique', couleurs: ['magie'] },
  ruche: { nom: 'Bouclier-ruche', emplacement: 'bouclier', rarete: 'épique' },
  glace: { nom: 'Bouclier de glace', emplacement: 'bouclier', rarete: 'épique' },
  grimoire: { nom: 'Grimoire sigma', emplacement: 'bouclier', rarete: 'épique' },
  plumes: { nom: 'Cape de plumes', emplacement: 'cape', rarete: 'épique' },
  flammes: { nom: 'Cape de flammes', emplacement: 'cape', rarete: 'épique' },
  'epaule-pierre': { nom: 'Épaulières runiques', emplacement: 'epaule', rarete: 'épique' },
  boussole: { nom: 'Ceinture-boussole', emplacement: 'ceintures', rarete: 'épique' },
  diademe: { nom: 'Diadème de lumière', emplacement: 'tete', rarete: 'légendaire' },
  lune: { nom: 'Bouclier de lune', emplacement: 'bouclier', rarete: 'légendaire' },
  etoile: { nom: "Bouclier de l'étoile", emplacement: 'bouclier', rarete: 'légendaire' },
  'arc-en-ciel': { nom: 'Cape arc-en-ciel', emplacement: 'cape', rarete: 'légendaire' },
  aurore: { nom: 'Cape aurore boréale', emplacement: 'cape', rarete: 'légendaire' },
  'epaule-cristal': { nom: 'Épaulières de cristal', emplacement: 'epaule', rarete: 'légendaire' },
  // Exploits (voir exploits.js)
  'marteau-or': { nom: "Marteau de l'infatigable", emplacement: 'baton', exploit: '500 exercices' },
  'cape-millenaire': { nom: 'Cape du millénaire', emplacement: 'cape', exploit: '1 000 exercices' },
  ailes: { nom: 'Ailes de lumière', emplacement: 'cape', exploit: '2 500 exercices' },
  detective: { nom: 'Casquette de détective', emplacement: 'tete', exploit: '10 énigmes' },
  loupe: { nom: 'Loupe géante', emplacement: 'baton', exploit: '30 énigmes' },
  'epaule-foudre': { nom: 'Épaulières de la foudre', emplacement: 'epaule', exploit: 'Calcul mental' },
  temps: { nom: 'Bouclier du temps', emplacement: 'bouclier', exploit: '100 jours' },
  toque: { nom: 'Toque du savant', emplacement: 'tete', exploit: '10 chapitres' },
  laurier: { nom: 'Couronne de laurier', emplacement: 'tete', exploit: '30 jours' },
};
export const EMPLACEMENTS = { tete: 'Tête', cape: 'Dos', epaule: 'Épaules', baton: 'Main', bouclier: 'Bouclier', ceintures: 'Taille' };

/** Objets débloqués après le niveau « depuis » et jusqu'au niveau « jusqua ». Comme les niveaux, ils se déduisent de l'XP. */
export const objetsGagnes = (jusqua, depuis = 0) => Object.keys(OBJETS).filter((id) => OBJETS[id].niveau > depuis && OBJETS[id].niveau <= jusqua);
export const prochainObjet = (niveau) => Object.values(OBJETS).filter((o) => o.niveau > niveau).sort((a, b) => a.niveau - b.niveau)[0];
export const objetDuChapitre = (chapitre) => Object.keys(OBJETS).find((id) => OBJETS[id].chapitre === chapitre);

/** Relit les objets enregistrés { objet: date }. Ceux des niveaux et des exploits n'y sont pas : ils se déduisent. */
export const nettoyerObjets = (brut) =>
  Object.fromEntries(Object.entries(brut && typeof brut === 'object' ? brut : {}).filter(([id, le]) => Object.hasOwn(OBJETS, id) && !OBJETS[id].niveau && !OBJETS[id].exploit && typeof le === 'string' && /^\d{4}-\d\d-\d\d$/.test(le)));
/** Relit l'équipement porté { emplacement: objet } : on ne garde que les objets connus, au bon emplacement et, si « ids » est donné, possédés. */
export const nettoyerEquipement = (brut, ids = null) =>
  Object.fromEntries(Object.entries(brut && typeof brut === 'object' ? brut : {}).filter(([place, id]) => typeof id === 'string' && Object.hasOwn(OBJETS, id) && OBJETS[id].emplacement === place && (!ids || ids.includes(id))));

/** Il faut avoir fait la moitié des exercices d'un chapitre pour gagner sa pièce. Renvoie le nombre d'exercices qui manquent. */
export const exercicesManquants = (exercices, reussis) => Math.max(0, Math.ceil(exercices.length / 2) - exercices.filter((id) => reussis[id]).length);
