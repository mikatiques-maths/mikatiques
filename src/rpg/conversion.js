// Les personnages créés avant le nouveau style (version 1, décembre 2026) : ce qu'ils deviennent.
// Rien n'est perdu côté jeu : l'équipement et le titre sont repris tels quels par nettoyer(), dans personnage.js. Ici, seulement l'apparence.

/** Les neuf visages d'avant : forme, nez, bouche, marque, coiffure, puis couleurs de peau, de cheveux et d'yeux. */
const VISAGES = {
  franche: ['fille', 'douce', 'petit', 'doux', 'rousseurs', 'carre', '#f3c6a2', '#8a5230', '#2f9a78'],
  farouche: ['fille', 'fine', 'petit', 'farouche', 'guerre', 'longue', '#ecbf9c', '#8e2440', '#9a4fd0'],
  baroudeuse: ['fille', 'ovale', 'retrousse', 'coin', 'rousseurs', 'chignon', '#e9a578', '#9a4526', '#3f8f8a'],
  lumineuse: ['fille', 'coeur', 'petit', 'joie', 'aucune', 'carre', '#fbdcc4', '#e6c678', '#4fae62'],
  malicieuse: ['fille', 'coeur', 'petit', 'malice', 'aucune', 'ebouriffee', '#f8d3b8', '#9068c0', '#8a55b8'],
  reserve: ['garcon', 'ovale', 'fin', 'serieux', 'aucune', 'boucle', '#c98552', '#4a4048', '#6a4a38'],
  determine: ['garcon', 'anguleuse', 'droit', 'serieux', 'cicatrice', 'herisse', '#d9935f', '#3fa3a0', '#8a5a34'],
  bonvivant: ['garcon', 'carree', 'rond', 'franc', 'pansement', 'rebelle', '#eeb088', '#5d3d2c', '#2f8f7c'],
  tenebreux: ['garcon', 'anguleuse', 'droit', 'coin', 'aucune', 'herisse', '#b36f47', '#37476b', '#7a5a8a'],
};
/** Les 24 coiffures d'avant, celles des garçons puis celles des filles : la plus proche parmi celles d'aujourd'hui (noms doubles dans LISTES, personnage.js). */
const COIFFURES = {
  rebelle: 'pics', herisse: 'pics', flamme: 'pics', meche: 'carre', rasee: 'couettes', degrade: 'couettes', boucle: 'boucles', crete: 'crete', locks: 'nattes', criniere: 'cascade', samourai: 'queue', catogan: 'queue',
  carre: 'carre', ruban: 'carre', longue: 'cascade', ebouriffee: 'pics', chignon: 'queue', queue: 'queue', cote: 'nattes', tresses: 'nattes', nattes: 'nattes', couettes: 'couettes', puffs: 'crete', macarons: 'crete',
};
const COULEURS = { peau: 'peau', cheveux: 'cheveux', yeux: 'iris', haut: 'tissu1', bandeau: 'tissu2', bas: 'bas', cuir: 'cuir', cape: 'cape', magie: 'magie' };
const texte = (t) => (typeof t === 'string' ? t : '');

/** L'apparence, au nouveau format, d'un humain d'avant. Elle est ensuite vérifiée comme les autres. Un robot, un nain, un golem ou un zombie n'a rien à reprendre. */
export function convertir({ espece, sexe, humain }) {
  if (espece !== 'humain') return {};
  const s = sexe === 'garcon' ? 'garcon' : 'fille', b = humain?.[s] ?? {}, t = b.traits ?? {}, depart = s === 'garcon' ? 'determine' : 'franche';
  const id = Object.hasOwn(VISAGES, texte(b.visage)) && VISAGES[b.visage][0] === s ? b.visage : depart;
  const [, forme, nez, bouche, marque, coiffure, peau, cheveux, iris] = VISAGES[id];
  return {
    forme, nez, bouche, marque, yeux: id, sourcils: id, ...t,
    ...(t.yeux === 'joyeux' ? { yeux: 'rieurs' } : {}),
    coiffe: 'aucune', cheveux: COIFFURES[b.coiffure] ?? COIFFURES[coiffure],
    couleurs: { peau, cheveux, iris, ...Object.fromEntries(Object.entries(COULEURS).filter(([avant]) => b.couleurs?.[avant]).map(([avant, zone]) => [zone, b.couleurs[avant]])) },
  };
}
