// Les objets du sac : nom, emplacement sur le personnage et façon de les gagner.
// Aucun dessin ici : ce fichier est chargé sur toutes les pages. Les dessins sont dans dessin/equipements.js et dessin/equipements-coffres.js.
// Ne renomme jamais l'identifiant d'un objet déjà en ligne : les élèves qui le possèdent le perdraient.
// « niveau », « chapitre », « rarete » (coffres), « quete » ou « exploit » : façon de gagner l'objet. « couleurs » : couleurs que l'élève peut changer.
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
  // Clins d'œil aux mangas (dessin/equipements-mangas.js). « quete » : pièces des quêtes de la semaine, gagnées dans cet ordre
  'm-paille': { nom: 'Chapeau du futur roi', emplacement: 'tete', rarete: 'légendaire' },
  'm-renne': { nom: 'Chapeau du docteur renne', emplacement: 'tete', rarete: 'épique' },
  'm-ninja': { nom: 'Bandeau du village Pi', emplacement: 'tete', rarete: 'rare' },
  'm-guerrier': { nom: 'Chevelure du super guerrier', emplacement: 'tete', rarete: 'légendaire' },
  'm-bob': { nom: 'Bob du marchand', emplacement: 'tete', rarete: 'commun' },
  'm-tiare': { nom: 'Diadème de la lune', emplacement: 'tete', rarete: 'rare' },
  'm-ombre': { nom: 'Chapeau du chef ninja', emplacement: 'tete', quete: 6 },
  'm-oreilles': { nom: 'Oreilles de loup blanc', emplacement: 'tete', rarete: 'commun' },
  'm-samourai': { nom: 'Casque de samouraï', emplacement: 'tete', quete: 9 },
  'm-aureole': { nom: 'Auréole', emplacement: 'tete', rarete: 'épique' },
  'm-tachete': { nom: 'Bonnet tacheté du chirurgien', emplacement: 'tete', rarete: 'rare' },
  'm-capitaine': { nom: 'Haori du capitaine', emplacement: 'cape', rarete: 'légendaire' },
  'm-damier': { nom: 'Haori à damier', emplacement: 'cape', rarete: 'rare' },
  'm-eclair': { nom: 'Haori aux triangles', emplacement: 'cape', rarete: 'rare' },
  'm-flammes': { nom: 'Haori des flammes', emplacement: 'cape', rarete: 'épique' },
  'm-nuages': { nom: 'Manteau aux nuages rouges', emplacement: 'cape', rarete: 'épique' },
  'm-alchimiste': { nom: "Manteau de l'alchimiste", emplacement: 'cape', rarete: 'épique' },
  'm-amiral': { nom: "Manteau de l'amiral", emplacement: 'cape', rarete: 'rare' },
  'm-eclaireur': { nom: "Cape de l'éclaireur", emplacement: 'cape', rarete: 'rare' },
  'm-heros': { nom: 'Cape du héros', emplacement: 'cape', rarete: 'commun' },
  'm-moitie': { nom: 'Haori moitié-moitié', emplacement: 'cape', rarete: 'épique' },
  'm-chanvre': { nom: 'Haori aux étoiles roses', emplacement: 'cape', rarete: 'rare' },
  'm-lune-noire': { nom: 'Manteau de la lune noire', emplacement: 'cape', quete: 2 },
  'm-sabre': { nom: 'Sabre géant', emplacement: 'baton', rarete: 'légendaire' },
  'm-katana': { nom: "Katana du souffle de l'eau", emplacement: 'baton', rarete: 'épique' },
  'm-baton': { nom: 'Bâton extensible', emplacement: 'baton', rarete: 'rare' },
  'm-sceptre': { nom: 'Sceptre de la lune', emplacement: 'baton', rarete: 'épique' },
  'm-faux': { nom: 'Faux du faucheur', emplacement: 'baton', rarete: 'épique' },
  'm-canne': { nom: 'Canne à pêche du chasseur', emplacement: 'baton', rarete: 'commun' },
  'm-eventail': { nom: 'Éventail géant', emplacement: 'baton', rarete: 'rare' },
  'm-maillet': { nom: 'Maillet de 100 tonnes', emplacement: 'baton', rarete: 'épique' },
  'm-bokken': { nom: 'Sabre de bois', emplacement: 'baton', rarete: 'commun' },
  'm-epee-roi': { nom: 'Épée du roi des légendes', emplacement: 'baton', quete: 3 },
  'm-boule': { nom: 'Boule aux quatre étoiles', emplacement: 'bouclier', rarete: 'légendaire' },
  'm-grimoire': { nom: 'Grimoire du trèfle', emplacement: 'bouclier', rarete: 'épique' },
  'm-cahier': { nom: 'Math Note', emplacement: 'bouclier', rarete: 'rare' },
  'm-sphere': { nom: 'Sphère tourbillon', emplacement: 'bouclier', rarete: 'épique' },
  'm-shuriken': { nom: 'Shuriken géant', emplacement: 'bouclier', rarete: 'rare' },
  'm-nuage': { nom: 'Nuage doré', emplacement: 'bouclier', rarete: 'rare' },
  'm-ramen': { nom: 'Bol de ramen', emplacement: 'bouclier', rarete: 'commun' },
  'm-onigiri': { nom: 'Onigiri', emplacement: 'bouclier', rarete: 'commun' },
  'm-foudre': { nom: 'Éclair en main', emplacement: 'bouclier', quete: 8 },
  'm-armure': { nom: "Épaulières de l'espace", emplacement: 'epaule', rarete: 'rare' },
  'm-kitsune': { nom: 'Petit renard à neuf queues', emplacement: 'epaule', rarete: 'légendaire' },
  'm-chat': { nom: 'Petit chat de la lune', emplacement: 'epaule', rarete: 'épique' },
  'm-dragon': { nom: 'Petit dragon', emplacement: 'epaule', quete: 4 },
  'm-flamant': { nom: 'Plumes de flamant', emplacement: 'epaule', rarete: 'rare' },
  'm-sabres': { nom: 'Ceinture aux trois sabres', emplacement: 'ceintures', rarete: 'épique' },
  'm-parchemins': { nom: 'Ceinture du ninja', emplacement: 'ceintures', rarete: 'commun' },
  'm-harnais': { nom: "Harnais de l'éclaireur", emplacement: 'ceintures', rarete: 'rare' },
  'm-tournoi': { nom: 'Ceinture du tournoi', emplacement: 'ceintures', rarete: 'commun' },
  'm-corde': { nom: 'Cordage violet', emplacement: 'ceintures', quete: 11 },
  'm-turbine': { nom: 'Ceinture à turbine', emplacement: 'ceintures', rarete: 'rare' },
  // Marques et accessoires du visage
  'marque-moustaches': { nom: 'Moustaches de renard', emplacement: 'marque', rarete: 'commun' },
  'marque-balafre': { nom: "Cicatrice sous l'œil", emplacement: 'marque', rarete: 'commun' },
  'marque-croix': { nom: 'Cicatrice en croix', emplacement: 'marque', rarete: 'commun' },
  'marque-crocs': { nom: 'Crocs rouges', emplacement: 'marque', rarete: 'rare' },
  'marque-clown': { nom: 'Étoile et goutte', emplacement: 'marque', rarete: 'rare' },
  'marque-coeur': { nom: 'Cœur', emplacement: 'marque', rarete: 'commun' },
  'marque-chat': { nom: 'Museau de chat', emplacement: 'marque', rarete: 'commun' },
  'marque-joues': { nom: 'Joues rouges', emplacement: 'marque', rarete: 'commun' },
  'marque-flamme': { nom: 'Marque de la flamme', emplacement: 'marque', rarete: 'rare' },
  'marque-virgules': { nom: 'Trois virgules', emplacement: 'marque', rarete: 'épique' },
  'marque-roi': { nom: 'Marques du roi', emplacement: 'marque', rarete: 'épique' },
  'marque-larmes': { nom: 'Larmes vertes', emplacement: 'marque', rarete: 'rare' },
  'marque-signes': { nom: 'Plus et moins', emplacement: 'marque', rarete: 'rare' },
  'marque-racine': { nom: 'Racine carrée', emplacement: 'marque', rarete: 'rare' },
  'marque-constellation': { nom: 'Constellation', emplacement: 'marque', quete: 10 },
  'marque-or': { nom: "Fissures d'or", emplacement: 'marque', quete: 5 },
  'acc-scouter': { nom: 'Détecteur de puissance', emplacement: 'accessoire', rarete: 'rare' },
  'acc-os': { nom: "Masque de l'esprit", emplacement: 'accessoire', rarete: 'épique' },
  'acc-renard': { nom: 'Masque de renard', emplacement: 'accessoire', rarete: 'rare' },
  'acc-infini': { nom: "Bandeau de l'infini", emplacement: 'accessoire', rarete: 'épique' },
  'acc-lunettes': { nom: 'Lunettes du petit détective', emplacement: 'accessoire', rarete: 'commun' },
  'acc-triangles': { nom: 'Lunettes triangles', emplacement: 'accessoire', quete: 12 },
  'acc-noires': { nom: 'Lunettes noires du maître', emplacement: 'accessoire', rarete: 'commun' },
  'acc-masque-ninja': { nom: 'Masque de ninja', emplacement: 'accessoire', rarete: 'commun' },
  'acc-bambou': { nom: 'Bambou à mâchonner', emplacement: 'accessoire', rarete: 'rare' },
  'acc-cartes': { nom: "Boucles d'oreilles cartes", emplacement: 'accessoire', rarete: 'épique' },
  'acc-perles': { nom: "Boucles d'oreilles de fusion", emplacement: 'accessoire', rarete: 'rare' },
  'acc-tartine': { nom: 'Tartine du retard', emplacement: 'accessoire', rarete: 'commun' },
  'acc-loup': { nom: 'Masque de super-héros', emplacement: 'accessoire', rarete: 'rare' },
  'acc-virgules': { nom: 'Yeux aux trois virgules', emplacement: 'accessoire', quete: 1 },
  'acc-oni': { nom: 'Masque de démon', emplacement: 'accessoire', quete: 7 },
  'acc-nez-rouge': { nom: 'Nez de clown', emplacement: 'accessoire', rarete: 'commun' },
  'acc-moustache': { nom: 'Barbe du vieux maître', emplacement: 'accessoire', rarete: 'rare' },
  'acc-goutte': { nom: 'Goutte de gêne', emplacement: 'accessoire', rarete: 'commun' },
  'acc-colere': { nom: 'Veine de colère', emplacement: 'accessoire', rarete: 'commun' },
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
export const EMPLACEMENTS = { tete: 'Tête', marque: 'Marque', accessoire: 'Accessoire', cape: 'Dos', epaule: 'Épaules', baton: 'Main', bouclier: 'Bouclier', ceintures: 'Taille' };

/** Objets débloqués après le niveau « depuis » et jusqu'au niveau « jusqua ». Comme les niveaux, ils se déduisent de l'XP. */
export const objetsGagnes = (jusqua, depuis = 0) => Object.keys(OBJETS).filter((id) => OBJETS[id].niveau > depuis && OBJETS[id].niveau <= jusqua);
export const prochainObjet = (niveau) => Object.values(OBJETS).filter((o) => o.niveau > niveau).sort((a, b) => a.niveau - b.niveau)[0];
/** La prochaine pièce des quêtes de la semaine que l'élève n'a pas encore. */
export const pieceDeQuete = (objets) => Object.keys(OBJETS).filter((id) => OBJETS[id].quete && !objets[id]).sort((a, b) => OBJETS[a].quete - OBJETS[b].quete)[0];
export const objetDuChapitre = (chapitre) => Object.keys(OBJETS).find((id) => OBJETS[id].chapitre === chapitre);

/** Relit les objets enregistrés { objet: date }. Ceux des niveaux et des exploits n'y sont pas : ils se déduisent. */
export const nettoyerObjets = (brut) =>
  Object.fromEntries(Object.entries(brut && typeof brut === 'object' ? brut : {}).filter(([id, le]) => Object.hasOwn(OBJETS, id) && !OBJETS[id].niveau && !OBJETS[id].exploit && typeof le === 'string' && /^\d{4}-\d\d-\d\d$/.test(le)));
/** Marques et accessoires : on peut en porter plusieurs, un par endroit du visage. Le premier endroit décide de l'ordre du dessin (ENDROITS, de dessous à dessus). */
export const PLACES_VISAGE = ['marque', 'accessoire'];
export const ENDROITS = ['joueG', 'joueD', 'yeux', 'bouche', 'nez', 'oreilles', 'crane', 'tempe'];
const JOUES = ['joueG', 'joueD'], MASQUE = ['bouche', 'nez', ...JOUES];
/** Endroits occupés par chaque objet du visage. Des lunettes par-dessus une marque, ou un nez rouge sur une barbe, vont bien ensemble. */
const OCCUPE = {
  'marque-croix': ['joueG'], 'marque-flamme': ['joueG'], 'marque-virgules': ['joueG'], 'marque-racine': ['joueG'], 'marque-balafre': ['joueD'], 'marque-coeur': ['joueD'], 'marque-chat': [...JOUES, 'nez'],
  'acc-scouter': ['yeux'], 'acc-infini': ['yeux'], 'acc-lunettes': ['yeux'], 'acc-triangles': ['yeux'], 'acc-noires': ['yeux'], 'acc-loup': ['yeux'], 'acc-virgules': ['yeux'],
  'acc-masque-ninja': MASQUE, 'acc-oni': MASQUE, 'acc-os': ['yeux', 'bouche', 'nez', 'joueD'], 'acc-bambou': ['bouche'], 'acc-tartine': ['bouche'], 'acc-moustache': ['bouche'], 'acc-nez-rouge': ['nez'],
  'acc-cartes': ['oreilles'], 'acc-perles': ['oreilles'], 'acc-renard': ['crane'], 'acc-goutte': ['tempe'], 'acc-colere': ['tempe', 'crane'],
};
/** Où va un objet : des endroits du visage, ou sa seule catégorie. */
export const endroitsDe = (id) => { const place = OBJETS[id].emplacement; return PLACES_VISAGE.includes(place) ? OCCUPE[id] ?? JOUES : [place]; };
/** Objets portés qui occupent le même endroit que celui-ci. */
export const genants = (equipement, id) => Object.values(equipement).filter((x) => x !== id && endroitsDe(x).some((e) => endroitsDe(id).includes(e)));
export const estPorte = (equipement, id) => Object.values(equipement).includes(id);
/** Le même équipement avec cet objet en plus ; il remplace ceux qui sont au même endroit. Clé : la catégorie, ou l'objet lui-même sur le visage. */
export function mettre(equipement, id) {
  const place = OBJETS[id].emplacement, enleves = genants(equipement, id);
  return { ...Object.fromEntries(Object.entries(equipement).filter(([, x]) => x !== id && !enleves.includes(x))), [PLACES_VISAGE.includes(place) ? id : place]: id };
}
export const enlever = (equipement, id) => Object.fromEntries(Object.entries(equipement).filter(([, x]) => x !== id));
/**
 * Relit l'équipement porté { catégorie ou objet: objet } : on ne garde que les objets connus, à la bonne place et, si « ids » est donné, possédés.
 * Avant décembre 2026, une seule marque et un seul accessoire, sous les clés « marque » et « accessoire » : ils sont repris.
 */
export const nettoyerEquipement = (brut, ids = null) =>
  Object.entries(brut && typeof brut === 'object' ? brut : {}).filter(([cle, id]) => typeof id === 'string' && Object.hasOwn(OBJETS, id) && (OBJETS[id].emplacement === cle || (cle === id && PLACES_VISAGE.includes(OBJETS[id].emplacement))) && (!ids || ids.includes(id)))
    .reduce((e, [, id]) => mettre(e, id), {});

/** Il faut avoir fait la moitié des exercices d'un chapitre pour gagner sa pièce. Renvoie le nombre d'exercices qui manquent. */
export const exercicesManquants = (exercices, reussis) => Math.max(0, Math.ceil(exercices.length / 2) - exercices.filter((id) => reussis[id]).length);
