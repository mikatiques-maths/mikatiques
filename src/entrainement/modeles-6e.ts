// Modèles d'exercices de sixième. d : difficulté choisie (1, 2 ou 3).
import { fig, h, m, parmi, prenom, q, qcm, r, t, type Modele } from './outils.ts';
import * as F from './figures.ts';

const RANGS = ['unités', 'dizaines', 'centaines', 'milliers', 'dizaines de milliers', 'centaines de milliers', 'millions'];
const ENTIERS = '6e-les-nombres-entiers', GEO = '6e-rappels-de-geometrie', DIV = '6e-la-division-euclidienne', DEC = '6e-les-nombres-decimaux', ANG = '6e-les-angles';
const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];

export const MODELES_6E: Modele[] = [
  // ---------- Les nombres entiers ----------
  { id: 'chiffre-des', chapitre: ENTIERS, type: 'automatisme', titre: 'Le chiffre des…', generer(d) {
    const n = h(10 ** (d + 2), 10 ** (d + 3) - 1), k = h(1, d + 2), c = Math.floor(n / 10 ** k) % 10;
    return q(`Dans le nombre ${t(n)}, quel est le **chiffre** des ${RANGS[k]} ?`, c, `On cherche un seul chiffre : dans ${t(n)}, celui des ${RANGS[k]} est ${c}.`);
  } },
  { id: 'nombre-de', chapitre: ENTIERS, type: 'automatisme', titre: 'Le nombre de…', generer(d) {
    const n = h(10 ** (d + 2), 10 ** (d + 3) - 1), k = h(1, d === 1 ? 2 : 3), e = Math.floor(n / 10 ** k);
    return q(`Combien y a-t-il de ${RANGS[k]} **en tout** dans ${t(n)} ?`, e, `On garde tous les chiffres jusqu'au rang des ${RANGS[k]} : $${m(n)} = ${m(e)} \\times ${m(10 ** k)} + ${m(n % 10 ** k)}$, donc ${t(e)}.`);
  } },
  { id: 'calculer-entiers', chapitre: ENTIERS, type: 'automatisme', titre: 'Calculer', generer(d) {
    if (d === 1) { const a = h(120, 899), b = h(35, a - 20); return h(0, 1) ? q(`Calcule $${m(a)} + ${m(b)}$.`, a + b, `$${m(a)} + ${m(b)} = ${m(a + b)}$.`) : q(`Calcule $${m(a)} - ${m(b)}$.`, a - b, `$${m(a)} - ${m(b)} = ${m(a - b)}$.`); }
    const a = h(112, 689), b = d === 2 ? h(3, 9) : h(12, 49);
    return q(`Calcule $${m(a)} \\times ${m(b)}$.`, a * b, d === 2 ? `$${m(a)} \\times ${b} = ${m(a * b)}$.` : `$${m(a)} \\times ${b} = ${m(a)} \\times ${b - (b % 10)} + ${m(a)} \\times ${b % 10} = ${m(a * (b - (b % 10)))} + ${m(a * (b % 10))} = ${m(a * b)}$.`);
  } },
  { id: 'achats-entiers', chapitre: ENTIERS, type: 'probleme', titre: 'À la papeterie', generer(d) {
    const p = prenom(), n = h(3, 8), a = h(2, 6), k = h(2, 5), b = h(7, 14), total = n * a + k * b;
    if (d === 1) return q(`${p} achète ${n} cahiers à ${a} € et une trousse à ${b} €. Combien paie ${p} ?`, n * a + b, `Les cahiers coûtent $${n} \\times ${a} = ${n * a}$ €. Avec la trousse : $${n * a} + ${b} = ${n * a + b}$ €.`, { unite: '€' });
    const billet = Math.ceil((total + 1) / 50) * 50;
    if (d === 2) return q(`${p} achète ${n} cahiers à ${a} € et ${k} livres à ${b} €, puis paie avec ${billet} €. Combien lui rend-on ?`, billet - total, `Dépense : $${n} \\times ${a} + ${k} \\times ${b} = ${total}$ €. On rend $${billet} - ${total} = ${billet - total}$ €.`, { unite: '€' });
    return q(`${p} dépense ${total} € pour ${n} cahiers à ${a} € et ${k} livres identiques. Quel est le prix d'un livre ?`, b, `Les cahiers coûtent $${n} \\times ${a} = ${n * a}$ €. Il reste $${total} - ${n * a} = ${k * b}$ € pour ${k} livres, donc $${k * b} \\div ${k} = ${b}$ € par livre.`, { unite: '€' });
  } },
  { id: 'musee', chapitre: ENTIERS, type: 'probleme', titre: 'Les entrées du musée', generer(d) {
    const a = h(210, 890), b = h(35, 180), prix = h(4, 9);
    if (d === 1) return q(`Un musée reçoit ${a} visiteurs samedi, et ${b} de plus dimanche. Combien de visiteurs vient-il dimanche ?`, a + b, `$${a} + ${b} = ${m(a + b)}$ visiteurs dimanche.`, { unite: 'visiteurs' });
    if (d === 2) return q(`Un musée reçoit ${a} visiteurs samedi, et ${b} de plus dimanche. Combien de visiteurs reçoit-il pendant le week-end ?`, 2 * a + b, `Dimanche : $${a} + ${b} = ${m(a + b)}$. Pour les deux jours : $${a} + ${m(a + b)} = ${m(2 * a + b)}$ visiteurs.`, { unite: 'visiteurs' });
    return q(`Un musée reçoit ${a} visiteurs samedi, et ${b} de moins dimanche. L'entrée coûte ${prix} €. Quelle est la recette du week-end ?`, (2 * a - b) * prix, `Dimanche : $${a} - ${b} = ${a - b}$ visiteurs. En tout : $${a} + ${a - b} = ${m(2 * a - b)}$. Recette : $${m(2 * a - b)} \\times ${prix} = ${m((2 * a - b) * prix)}$ €.`, { unite: '€' });
  } },
  { id: 'nombre-pense', chapitre: ENTIERS, type: 'ouvert', titre: 'Le nombre caché', generer(d) {
    if (d === 3) { const n = h(12, 240); return q(`La somme de trois nombres entiers qui se suivent est ${t(3 * n)}. Quel est le plus grand des trois ?`, n + 1, `Le nombre du milieu est la moyenne des trois : $${m(3 * n)} \\div 3 = ${n}$. Les nombres sont ${n - 1}, ${n} et ${n + 1}. On vérifie : $${n - 1} + ${n} + ${n + 1} = ${m(3 * n)}$.`); }
    const x = h(6, 40), a = h(3, 9), b = h(5, 60);
    if (d === 1) return q(`Je pense à un nombre. Je lui ajoute ${b}, puis je multiplie le résultat par 2. J'obtiens ${2 * (x + b)}. À quel nombre ai-je pensé ?`, x, `On remonte les étapes à l'envers : $${2 * (x + b)} \\div 2 = ${x + b}$, puis $${x + b} - ${b} = ${x}$.`);
    return q(`Je pense à un nombre. Je le multiplie par ${a}, j'ajoute ${b}, puis je double le résultat. J'obtiens ${t(2 * (a * x + b))}. À quel nombre ai-je pensé ?`, x, `On remonte à l'envers : $${m(2 * (a * x + b))} \\div 2 = ${a * x + b}$, puis $${a * x + b} - ${b} = ${a * x}$, puis $${a * x} \\div ${a} = ${x}$.`);
  } },

  // ---------- Rappels de géométrie ----------
  { id: 'notations', chapitre: GEO, type: 'automatisme', titre: 'La bonne notation', generer(d) {
    const [A, B] = parmi(['AB', 'CD', 'MN', 'RS', 'EF']).split(''), tous = [`(${A}${B})`, `[${A}${B}]`, `[${A}${B})`, `[${B}${A})`];
    const [texte, bonne, pourquoi] = parmi(d === 1 ? [[`la droite qui passe par ${A} et ${B}`, tous[0], 'une droite est illimitée des deux côtés : on met deux parenthèses'], [`le segment d'extrémités ${A} et ${B}`, tous[1], 'un segment est limité des deux côtés : on met deux crochets']]
      : d === 2 ? [[`la demi-droite d'origine ${A} qui passe par ${B}`, tous[2], `le crochet est du côté de l'origine ${A}`], [`la demi-droite d'origine ${B} qui passe par ${A}`, tous[3], `le crochet est du côté de l'origine ${B}`]]
      : [[`la demi-droite qui passe par ${A} et qui s'arrête en ${B}`, tous[3], `elle s'arrête en ${B}, qui est donc son origine`], [`l'ensemble des points alignés avec ${A} et ${B}`, tous[0], 'ces points forment toute la droite']]);
    return qcm(`Comment note-t-on ${texte} ?`, bonne, tous, `On écrit ${bonne} : ${pourquoi}.`);
  } },
  { id: 'rayon-diametre', chapitre: GEO, type: 'automatisme', titre: 'Rayon et diamètre', generer(d) {
    const ray = d === 1 ? h(2, 15) : h(21, 95) / 10;
    if (d === 3) { const x = r(ray + parmi([-0.4, 0, 0.3])), rep = x < ray ? "à l'intérieur du cercle" : x > ray ? "à l'extérieur du cercle" : 'sur le cercle';
      return qcm(`Un cercle de centre O a pour diamètre ${t(2 * ray)} cm. Le point M vérifie OM = ${t(x)} cm. Où est le point M ?`, rep, ["à l'intérieur du cercle", "à l'extérieur du cercle", 'sur le cercle'], `Le rayon mesure $${m(2 * ray)} \\div 2 = ${m(ray)}$ cm. On compare OM = ${t(x)} cm au rayon : M est ${rep}.`); }
    return h(0, 1) ? fig(F.disque(`${t(ray)} cm`, 'rayon'), q(`Un cercle a pour rayon ${t(ray)} cm. Quel est son diamètre ?`, 2 * ray, `Le diamètre est le double du rayon : $2 \\times ${m(ray)} = ${m(2 * ray)}$ cm.`, { unite: 'cm' })) : fig(F.disque(`${t(2 * ray)} cm`, 'diametre'), q(`Un cercle a pour diamètre ${t(2 * ray)} cm. Quel est son rayon ?`, ray, `Le rayon est la moitié du diamètre : $${m(2 * ray)} \\div 2 = ${m(ray)}$ cm.`, { unite: 'cm' }));
  } },
  { id: 'milieu', chapitre: GEO, type: 'automatisme', titre: "Milieu d'un segment", generer(d) {
    const x = d === 1 ? h(2, 14) : h(15, 78) / 10;
    if (d === 1) return fig(F.alignes([[0, 'A'], [1, 'I'], [2, 'B']], [[0, 2, `${2 * x} cm`], [0, 1, '?', 1]], { codes: [[0, 1], [1, 2]] }), q(`I est le milieu de [AB] et AB = ${2 * x} cm. Combien mesure AI ?`, x, `Le milieu partage le segment en deux longueurs égales : $${2 * x} \\div 2 = ${x}$ cm.`, { unite: 'cm' }));
    if (d === 2) return fig(F.alignes([[0, 'A'], [1, 'I'], [2, 'B']], [[0, 2, '?'], [1, 2, `${t(x)} cm`, 1]], { codes: [[0, 1], [1, 2]] }), q(`I est le milieu de [AB] et IB = ${t(x)} cm. Combien mesure AB ?`, 2 * x, `AI = IB, donc AB vaut $2 \\times ${m(x)} = ${m(2 * x)}$ cm.`, { unite: 'cm' }));
    return fig(F.alignes([[0, 'A'], [1, 'J'], [2, 'I'], [4, 'B']], [[0, 4, '?'], [0, 1, `${t(x)} cm`, 1]], { codes: [[0, 1], [1, 2]] }), q(`I est le milieu de [AB] et J est le milieu de [AI]. On sait que AJ = ${t(x)} cm. Combien mesure AB ?`, 4 * x, `AI vaut $2 \\times ${m(x)} = ${m(2 * x)}$ cm, et AB vaut $2 \\times ${m(2 * x)} = ${m(4 * x)}$ cm.`, { unite: 'cm' }));
  } },
  { id: 'points-alignes', chapitre: GEO, type: 'probleme', titre: 'Sur la même droite', generer(d) {
    const a = h(21, 69) / 10, b = h(12, 58) / 10, c = h(11, 40) / 10;
    if (d === 1) return fig(F.alignes([[0, 'A'], [a, 'B'], [a + b, 'C']], [[0, a, `${t(a)} cm`, 1], [a, a + b, `${t(b)} cm`, 1], [0, a + b, '?']]), q(`Les points A, B et C sont alignés dans cet ordre. AB = ${t(a)} cm et BC = ${t(b)} cm. Combien mesure AC ?`, a + b, `B est entre A et C, donc AC = AB + BC : $${m(a)} + ${m(b)} = ${m(a + b)}$ cm.`, { unite: 'cm' }));
    if (d === 2) return fig(F.alignes([[0, 'A'], [a, 'B'], [a + b, 'C'], [a + b + c, 'D']], [[0, a, `${t(a)} cm`, 1], [a + b, a + b + c, `${t(c)} cm`, 1], [a, a + b, '?', 1], [0, a + b + c, `${t(a + b + c)} cm`]]), q(`Les points A, B, C et D sont alignés dans cet ordre. AD = ${t(a + b + c)} cm, AB = ${t(a)} cm et CD = ${t(c)} cm. Combien mesure BC ?`, b, `On retire AB et CD de AD : $${m(a + b + c)} - ${m(a)} - ${m(c)} = ${m(b)}$ cm.`, { unite: 'cm' }));
    return fig(F.alignes([[0, 'A'], [a, 'I'], [2 * a, 'B'], [2 * a + b, 'J'], [2 * a + 2 * b, 'C']], [[0, 2 * a, `${t(2 * a)} cm`], [2 * a, 2 * a + 2 * b, `${t(2 * b)} cm`], [a, 2 * a + b, '?', 1]], { codes: [[0, a], [a, 2 * a], [2 * a, 2 * a + b, 2], [2 * a + b, 2 * a + 2 * b, 2]] }), q(`Les points A, B et C sont alignés dans cet ordre. AB = ${t(2 * a)} cm et BC = ${t(2 * b)} cm. I est le milieu de [AB] et J celui de [BC]. Combien mesure IJ ?`, a + b, `IB vaut $${m(2 * a)} \\div 2 = ${m(a)}$ cm et BJ vaut $${m(2 * b)} \\div 2 = ${m(b)}$ cm. Donc IJ : $${m(a)} + ${m(b)} = ${m(a + b)}$ cm.`, { unite: 'cm' }));
  } },
  { id: 'pieces', chapitre: GEO, type: 'probleme', titre: 'Des pièces en ligne', generer(d) {
    const n = h(4, 12), ray = h(9, 16);
    if (d === 1) return fig(F.rangee(`${2 * ray} mm`, false), q(`On aligne ${n} pièces rondes identiques qui se touchent. Chaque pièce a un diamètre de ${2 * ray} mm. Quelle est la longueur de la rangée ?`, 2 * ray * n, `Il y a ${n} diamètres bout à bout : $${n} \\times ${2 * ray} = ${m(2 * ray * n)}$ mm.`, { unite: 'mm' }));
    if (d === 2) return fig(F.rangee(`${ray}`, true), q(`On aligne ${n} pièces rondes identiques qui se touchent. Chaque pièce a un **rayon** de ${ray} mm. Quelle est la longueur de la rangée ?`, 2 * ray * n, `Le diamètre est $2 \\times ${ray} = ${2 * ray}$ mm. La rangée mesure $${n} \\times ${2 * ray} = ${m(2 * ray * n)}$ mm.`, { unite: 'mm' }));
    return q(`Des pièces rondes de rayon ${ray} mm sont alignées et se touchent. La rangée mesure ${t(2 * ray * n)} mm. Combien y a-t-il de pièces ?`, n, `Une pièce occupe son diamètre : $2 \\times ${ray} = ${2 * ray}$ mm. Il y a $${m(2 * ray * n)} \\div ${2 * ray} = ${n}$ pièces.`, { unite: 'pièces' });
  } },
  { id: 'segments', chapitre: GEO, type: 'ouvert', titre: 'Relier tous les points', generer(d) {
    const n = d === 1 ? h(4, 5) : d === 2 ? h(6, 8) : h(9, 15);
    return fig(n < 10 ? F.pointsCercle(n) : '', q(`On place ${n} points sur un cercle. On trace **tous** les segments qui relient deux de ces points. Combien de segments trace-t-on ?`, (n * (n - 1)) / 2, `De chacun des ${n} points partent ${n - 1} segments : $${n} \\times ${n - 1} = ${n * (n - 1)}$. Mais chaque segment est compté deux fois, une fois par extrémité : $${n * (n - 1)} \\div 2 = ${(n * (n - 1)) / 2}$.`, { unite: 'segments' }));
  } },

  // ---------- La division euclidienne ----------
  { id: 'quotient', chapitre: DIV, type: 'automatisme', titre: 'Trouver le quotient', generer(d) {
    const b = d === 1 ? h(3, 9) : d === 2 ? h(6, 12) : h(13, 35), e = d === 1 ? h(4, 12) : h(12, 60), s = h(0, b - 1), n = b * e + s;
    return q(`Quel est le **quotient** de la division euclidienne de ${t(n)} par ${b} ?`, e, `$${m(n)} = ${b} \\times ${e} + ${s}$, et le reste ${s} est plus petit que ${b}. Le quotient est ${e}.`);
  } },
  { id: 'reste', chapitre: DIV, type: 'automatisme', titre: 'Trouver le reste', generer(d) {
    const b = d === 1 ? h(3, 9) : d === 2 ? h(6, 12) : h(13, 35), e = d === 1 ? h(4, 12) : h(12, 60), s = h(0, b - 1), n = b * e + s;
    return q(`Quel est le **reste** de la division euclidienne de ${t(n)} par ${b} ?`, s, `$${m(n)} = ${b} \\times ${e} + ${s}$, avec ${s} plus petit que ${b}. Le reste est ${s}.`);
  } },
  { id: 'dividende', chapitre: DIV, type: 'automatisme', titre: 'Retrouver le dividende', generer(d) {
    const b = h(4, 6 + 6 * d), e = h(5, 12 * d), s = h(1, b - 1);
    return q(`Dans une division euclidienne, le diviseur est ${b}, le quotient est ${e} et le reste est ${s}. Quel est le dividende ?`, b * e + s, `dividende = diviseur × quotient + reste : $${b} \\times ${e} + ${s} = ${m(b * e + s)}$.`);
  } },
  { id: 'boites', chapitre: DIV, type: 'probleme', titre: 'Ranger dans des boîtes', generer(d) {
    const b = parmi([6, 8, 10, 12]), e = h(7, 15 + 10 * d), s = h(2, b - 2), n = b * e + s, [chose, boite] = parmi([['œufs', 'boîtes'], ['balles', 'sacs'], ['gâteaux', 'plateaux'], ['bouteilles', 'cartons']]);
    const egal = `$${m(n)} = ${b} \\times ${e} + ${s}$ : cela fait ${e} ${boite} ${boite === 'boîtes' ? 'complètes' : 'complets'}, et il reste ${s} ${chose}.`;
    if (d === 1) return q(`On range ${n} ${chose} par ${b}. Combien de ${boite} peut-on remplir complètement ?`, e, egal, { unite: boite });
    if (d === 2) return q(`On range ${n} ${chose} par ${b}. Combien faut-il de ${boite} pour **tout** ranger ?`, e + 1, `${egal} Il en faut donc encore pour ranger le reste : $${e} + 1 = ${e + 1}$.`, { unite: boite });
    return q(`On range ${n} ${chose} par ${b}, sans rien laisser de côté. Combien de places restent libres à la fin ?`, b - s, `${egal} On range ce reste à part, dans ${b} places : $${b} - ${s} = ${b - s}$ places libres.`, { unite: 'places' });
  } },
  { id: 'durees', chapitre: DIV, type: 'probleme', titre: 'Des durées', generer(d) {
    if (d === 1) { const e = h(2, 6), s = h(5, 55), n = 60 * e + s; return q(`Un film dure ${n} minutes. Combien d'heures **entières** dure-t-il ?`, e, `$${n} = 60 \\times ${e} + ${s}$ : le film dure ${e} h ${s} min.`, { unite: 'h' }); }
    if (d === 2) { const e = h(5, 40), s = h(2, 6), n = 7 * e + s; return q(`Il reste ${n} jours avant les vacances. Après les semaines entières, combien de jours reste-t-il ?`, s, `$${n} = 7 \\times ${e} + ${s}$ : cela fait ${e} semaines et ${s} jours.`, { unite: 'jours' }); }
    const e = h(20, 95), s = h(5, 55), n = 60 * e + s;
    return q(`Une coureuse termine 10 km en ${t(n)} secondes. Son chronomètre affiche des minutes et des secondes. Quel nombre affiche-t-il pour les **secondes** ?`, s, `$${m(n)} = 60 \\times ${e} + ${s}$ : le chronomètre affiche ${e} min ${s} s.`, { unite: 's' });
  } },
  { id: 'cycles', chapitre: DIV, type: 'ouvert', titre: 'Et après ?', generer(d) {
    if (d === 3) { const c = parmi([['rouge', 'bleue', 'verte', 'jaune', 'noire'], ['rouge', 'verte', 'blanche', 'bleue'], ['bleue', 'jaune', 'rouge', 'verte', 'blanche', 'noire']]), n = h(100, 999), s = n % c.length, rep = c[(s + c.length - 1) % c.length];
      return qcm(`On enfile des perles toujours dans le même ordre : ${c.join(', ')}, puis on recommence. De quelle couleur est la ${n}e perle ?`, rep, c, `Le motif a ${c.length} perles : $${n} = ${c.length} \\times ${Math.floor(n / c.length)} + ${s}$. ${s ? `La ${n}e perle est donc comme la perle n° ${s} du motif` : 'Il ne reste rien : c’est la dernière perle du motif'} : ${rep}.`); }
    const j = h(0, 6), n = d === 1 ? h(10, 40) : h(100, 365), s = n % 7, rep = JOURS[(j + s) % 7];
    return qcm(`Aujourd'hui, on est ${JOURS[j]}. Quel jour de la semaine sera-t-on dans ${n} jours ?`, rep, JOURS, `Les jours reviennent tous les 7 jours : $${n} = 7 \\times ${Math.floor(n / 7)} + ${s}$. Il suffit d'avancer de ${s} jour${s > 1 ? 's' : ''} après ${JOURS[j]} : ${rep}.`);
  } },

  // ---------- Les nombres décimaux ----------
  { id: 'fois-dix', chapitre: DEC, type: 'automatisme', titre: 'Multiplier et diviser par 10, 100, 1 000', generer(d) {
    const x = h(101, 9899) / (d === 1 ? 10 : 100), p = parmi(d === 1 ? [10, 100] : [10, 100, 1000]);
    return d === 1 || h(0, 1) ? q(`Calcule $${m(x)} \\times ${m(p)}$.`, x * p, `$${m(x)} \\times ${m(p)} = ${m(x * p)}$.`) : q(`Calcule $${m(x)} \\div ${m(p)}$.`, x / p, `$${m(x)} \\div ${m(p)} = ${m(x / p)}$.`);
  } },
  { id: 'plus-grand-decimal', chapitre: DEC, type: 'automatisme', titre: 'Le plus grand', generer(d) {
    const e = h(1, 40), a = h(2, 8), liste = d === 1 ? [e + a / 10, e + (a - 1) / 10 + h(1, 9) / 100, e + (a - 1) / 10] : d === 2 ? [e + a / 10, e + (a - 1) / 10 + 0.09, e + a / 100 + 0.009, e + 0.1] : [e + a / 10 + 0.01, e + a / 10 + 0.009, e + a / 10 + 0.0099, e + a / 10];
    const max = Math.max(...liste);
    return qcm('Quel est le plus grand de ces nombres ?', t(max), liste.map(t), `Les parties entières sont égales : on compare les dixièmes, puis les centièmes, puis les millièmes. Le plus grand est ${t(max)}.`);
  } },
  { id: 'arrondir', chapitre: DEC, type: 'automatisme', titre: 'Arrondir', generer(d) {
    const n = h(1001, 99899), [pas, nom] = ([[1000, "à l'unité"], [100, 'au dixième'], [10, 'au centième']] as const)[d - 1], a = Math.floor(n / pas) * pas, b = a + pas, rep = n - a < pas / 2 ? a : b;
    return q(`Arrondis ${t(n / 1000)} **${nom}**.`, rep / 1000, `${t(n / 1000)} est entre ${t(a / 1000)} et ${t(b / 1000)}. Le chiffre suivant est ${Math.floor((n % pas) / (pas / 10))}, donc on arrondit à ${t(rep / 1000)}.`);
  } },
  { id: 'fraction-decimale', chapitre: DEC, type: 'automatisme', titre: 'Des fractions décimales', generer(d) {
    if (d === 3) { const e = h(2, 30), a = h(1, 9), c = h(1, 9), x = e + a / 10 + c / 1000; return q(`Donne l'écriture décimale de $${e} + \\dfrac{${a}}{10} + \\dfrac{${c}}{1000}$.`, x, `$${e} + \\dfrac{${a}}{10} + \\dfrac{${c}}{1000} = ${e} + ${m(a / 10)} + ${m(c / 1000)} = ${m(x)}$.`); }
    const b = d === 1 ? parmi([10, 100]) : parmi([100, 1000]), a = h(11, d === 1 ? 99 : 4999);
    return q(`Donne l'écriture décimale de $\\dfrac{${m(a)}}{${m(b)}}$.`, a / b, `$\\dfrac{${m(a)}}{${m(b)}} = ${m(a / b)}$.`);
  } },
  { id: 'prix', chapitre: DEC, type: 'probleme', titre: 'Le juste prix', generer(d) {
    const p = prenom(), x = h(105, 895) / 100, n = parmi([10, 100]);
    if (d === 1) return q(`Un stylo coûte ${t(x)} €. Combien coûtent ${n} stylos ?`, x * n, `$${m(x)} \\times ${n} = ${m(x * n)}$ €.`, { unite: '€' });
    if (d === 2) { const y = h(105, 795) / 100; return q(`${p} achète un sandwich à ${t(x)} € et un jus à ${t(y)} €. Avec un billet de 20 €, combien lui rend-on ?`, 20 - x - y, `Dépense : $${m(x)} + ${m(y)} = ${m(x + y)}$ €. On rend $20 - ${m(x + y)} = ${m(20 - x - y)}$ €.`, { unite: '€' }); }
    const g = h(12, 85) / 10;
    return q(`100 boulons identiques pèsent ${t(g / 10)} kg. Quelle est la masse d'**un** boulon, en grammes ?`, g, `${t(g / 10)} kg, c'est $${m(g / 10)} \\times 1\\,000 = ${m(g * 100)}$ g. Un boulon pèse $${m(g * 100)} \\div 100 = ${m(g)}$ g.`, { unite: 'g' });
  } },
  { id: 'randonnee', chapitre: DEC, type: 'probleme', titre: 'La randonnée', generer(d) {
    const a = h(32, 89) / 10, b = h(215, 699) / 100, c = h(21, 58) / 10;
    if (d === 1) return q(`Une randonnée comporte une étape de ${t(a)} km, puis une étape de ${t(c)} km. Quelle est sa longueur totale ?`, a + c, `$${m(a)} + ${m(c)} = ${m(a + c)}$ km.`, { unite: 'km' });
    if (d === 2) return q(`Une randonnée de ${t(a + b + c)} km comporte trois étapes. Les deux premières mesurent ${t(a)} km et ${t(b)} km. Combien mesure la troisième ?`, c, `Les deux premières font $${m(a)} + ${m(b)} = ${m(a + b)}$ km. Il reste $${m(a + b + c)} - ${m(a + b)} = ${m(c)}$ km.`, { unite: 'km' });
    return q(`Une randonnée comporte trois étapes. La première mesure ${t(a)} km. La deuxième mesure ${t(c)} km de plus. La troisième mesure autant que les deux premières réunies. Quelle est la longueur totale ?`, 2 * (2 * a + c), `Deuxième étape : $${m(a)} + ${m(c)} = ${m(a + c)}$ km. Troisième : $${m(a)} + ${m(a + c)} = ${m(2 * a + c)}$ km. Total : $2 \\times ${m(2 * a + c)} = ${m(2 * (2 * a + c))}$ km.`, { unite: 'km' });
  } },
  { id: 'portrait-decimal', chapitre: DEC, type: 'ouvert', titre: 'Portrait de nombre', generer(d) {
    if (d === 3) { const c = h(1, 4), x = 2 * c + (c + 1) / 10 + c / 100; return q(`Trouve ce nombre décimal : il s'écrit avec trois chiffres, dont deux après la virgule. Son chiffre des unités est le double de son chiffre des centièmes. Son chiffre des dixièmes vaut un de plus que celui des centièmes. La somme de ses chiffres est ${4 * c + 1}.`, x, `Si le chiffre des centièmes est 1, la somme est $2 + 2 + 1 = 5$ ; chaque fois qu'il augmente de 1, la somme augmente de 4. Pour ${4 * c + 1}, ce chiffre est ${c}. On vérifie : $${2 * c} + ${c + 1} + ${c} = ${4 * c + 1}$. Le nombre est ${t(x)}.`); }
    const e = h(2, 9), c = h(1, 5), k = d === 1 ? 0 : h(1, 4), x = e + (c + k) / 10 + c / 100;
    return q(`Trouve ce nombre décimal : sa partie entière est ${e}. Il a deux chiffres après la virgule. ${k ? `Son chiffre des dixièmes vaut ${k} de plus que son chiffre des centièmes` : 'Son chiffre des dixièmes est égal à son chiffre des centièmes'}. La somme de ses trois chiffres est ${e + 2 * c + k}.`, x, `Les deux derniers chiffres ont pour somme $${e + 2 * c + k} - ${e} = ${2 * c + k}$. ${k ? `L'un vaut ${k} de plus que l'autre` : 'Ils sont égaux'} : ce sont ${c + k} et ${c}. Le nombre est ${t(x)}.`);
  } },

  // ---------- Les angles ----------
  { id: 'nature', chapitre: ANG, type: 'automatisme', titre: "Nature d'un angle", generer(d) {
    const x = d === 1 ? parmi([h(10, 80), 90, h(100, 170), 180]) : d === 2 ? parmi([0, h(5, 89), 90, h(91, 179), 180, 360]) : parmi([89, 91, 179, h(45, 88), h(92, 135)]), base = d === 3 ? parmi([-1, 1]) * h(2, 9) : 0;
    const nom = x === 0 ? 'nul' : x < 90 ? 'aigu' : x === 90 ? 'droit' : x < 180 ? 'obtus' : x === 180 ? 'plat' : 'plein';
    const a = x - base, debut = base ? `Un angle mesure ${a}°. On ${base > 0 ? 'augmente' : 'diminue'} sa mesure de ${Math.abs(base)}°. Quelle est la nature du nouvel angle ?` : `Un angle mesure ${x}°. Quelle est sa nature ?`;
    return fig(d === 1 ? F.angles([[0, ''], [x, '']], [[0, x, `${x}°`]], '') : '', qcm(debut, nom, ['nul', 'aigu', 'droit', 'obtus', 'plat', 'plein'], `${base ? `Il mesure $${a} ${base > 0 ? '+' : '-'} ${Math.abs(base)} = ${x}$°. ` : ''}Aigu : entre 0° et 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°. Plein : 360°. Avec ${x}°, il est ${nom}.`));
  } },
  { id: 'supplementaire', chapitre: ANG, type: 'automatisme', titre: 'Angles supplémentaires', generer(d) {
    const a = d === 1 ? 10 * h(2, 16) : d === 2 ? h(12, 168) : h(121, 1679) / 10;
    return fig(F.angles([[0, ''], [a, ''], [180, '']], [[0, a, `${t(a)}°`], [a, 180, '?']], ''), q(`Un angle mesure ${t(a)}°. Combien mesure un angle supplémentaire ?`, 180 - a, `Deux angles supplémentaires ont une somme de 180° : $180 - ${m(a)} = ${m(180 - a)}$°.`, { unite: '°' }));
  } },
  { id: 'adjacents', chapitre: ANG, type: 'automatisme', titre: 'Angles adjacents', generer(d) {
    const a = h(15, 85), b = h(15, 85), X = '\\widehat{xOy}', Y = '\\widehat{yOz}', Z = '\\widehat{xOz}';
    if (d === 1) return fig(F.angles([[0, 'x'], [a, 'y'], [a + b, 'z']], [[0, a, `${a}°`], [a, a + b, `${b}°`]]), q(`$${X}$ et $${Y}$ sont adjacents. $${X} = ${a}°$ et $${Y} = ${b}°$. Combien mesure $${Z}$ ?`, a + b, `On ajoute : $${a} + ${b} = ${a + b}$°.`, { unite: '°' }));
    if (d === 2) return fig(F.angles([[0, 'x'], [a, 'y'], [a + b, 'z']], [[0, a, `${a}°`], [a, a + b, '?'], [0, a + b, `${a + b}°`, 88]]), q(`$${X}$ et $${Y}$ sont adjacents. $${Z} = ${a + b}°$ et $${X} = ${a}°$. Combien mesure $${Y}$ ?`, b, `On soustrait : $${a + b} - ${a} = ${b}$°.`, { unite: '°' }));
    return fig(F.angles([[0, 'x'], [a, 'y'], [2 * a, 'z']], [[0, a, '?'], [a, 2 * a, ''], [0, 2 * a, `${2 * a}°`, 88]]), q(`$${X}$ et $${Y}$ sont adjacents, avec $${Z} = ${2 * a}°$. La demi-droite [Oy) est la bissectrice de $${Z}$. Combien mesure $${X}$ ?`, a, `La bissectrice partage l'angle en deux angles égaux : $${2 * a} \\div 2 = ${a}$°.`, { unite: '°' }));
  } },
  { id: 'triangle', chapitre: ANG, type: 'probleme', titre: 'Dans un triangle', generer(d) {
    if (d === 1) { const a = h(25, 100), b = h(20, 150 - a); return fig(F.triangle([180 - a - b, a, b], { angles: ['?', `${a}°`, `${b}°`] }), q(`Deux angles d'un triangle mesurent ${a}° et ${b}°. Combien mesure le troisième ?`, 180 - a - b, `La somme des angles d'un triangle vaut 180° : $180 - ${a} - ${b} = ${180 - a - b}$°.`, { unite: '°' })); }
    if (d === 2) { const b = h(20, 80), s = 180 - 2 * b; return fig(F.triangle([s, b, b], { angles: [`${s}°`, '?', '?'], egaux: true }), q(`Le toit d'une cabane a la forme d'un triangle isocèle. L'angle au sommet mesure ${s}°. Combien mesure chacun des deux autres angles ?`, b, `Les deux autres angles sont égaux. Ensemble, ils mesurent $180 - ${s} = ${2 * b}$°. Chacun mesure $${2 * b} \\div 2 = ${b}$°.`, { unite: '°' })); }
    const k = parmi([2, 4, 5, 8, 9]);
    return fig(F.triangle([90 / (k + 1), 90, 90 - 90 / (k + 1)], { angles: ['?', '', ''], droit: 1 }), q(`Dans un triangle rectangle, un des angles aigus est ${k} fois plus grand que l'autre. Combien mesure le **plus petit** ?`, 90 / (k + 1), `Les deux angles aigus ont pour somme $180 - 90 = 90$°. Cela fait $1 + ${k} = ${k + 1}$ parts égales : $90 \\div ${k + 1} = ${90 / (k + 1)}$°.`, { unite: '°' }));
  } },
  { id: 'parts', chapitre: ANG, type: 'probleme', titre: 'Parts et aiguilles', generer(d) {
    if (d === 1) { const n = parmi([4, 5, 6, 8, 9, 10, 12]); return fig(F.parts(n), q(`On coupe une pizza en ${n} parts égales. Quel est l'angle de chaque part ?`, 360 / n, `Le tour complet mesure 360° : $360 \\div ${n} = ${360 / n}$°.`, { unite: '°' })); }
    if (d === 2) { const k = h(1, 5); return fig(F.horloge(k, 0), q(`Quelle est la mesure du plus petit angle formé par les deux aiguilles d'une horloge à ${k} heure${k > 1 ? 's' : ''} pile ?`, 30 * k, `Entre deux heures qui se suivent, il y a $360 \\div 12 = 30$°. Ici : $${k} \\times 30 = ${30 * k}$°.`, { unite: '°' })); }
    const k = h(1, 5), a = 30 * k + 15;
    const rep = Math.abs(180 - a);
    return fig(F.horloge(k, 30), q(`Quelle est la mesure du plus petit angle formé par les deux aiguilles d'une horloge à ${k} h 30 ?`, rep, `La grande aiguille est sur le 6, à 180° du 12. La petite est au milieu entre ${k} et ${k + 1} : $${k} \\times 30 + 15 = ${a}$°. L'écart est $180 - ${a} = ${rep}$°.`, { unite: '°' }));
  } },
  { id: 'angles-mystere', chapitre: ANG, type: 'ouvert', titre: 'Les trois angles', generer(d) {
    if (d === 1) { const [a, b] = parmi([[2, 3], [1, 2], [1, 4], [2, 2], [3, 5], [2, 6], [3, 6], [4, 5]]), n = 1 + a + b; return q(`Dans un triangle, le deuxième angle ${a === 1 ? 'est égal au' : `mesure ${a} fois le`} premier, et le troisième mesure ${b} fois le premier. Combien mesure le **premier** ?`, 180 / n, `Cela fait $1 + ${a} + ${b} = ${n}$ parts égales pour 180° : $180 \\div ${n} = ${180 / n}$°.`, { unite: '°' }); }
    const x = h(20, 45), k = d === 2 ? 1 : 2, a = h(5, 25), b = 180 - x - (x + a) - k * x;
    if (!b) return this.generer(d);
    return q(`Dans un triangle, le deuxième angle mesure ${a}° de plus que le premier. Le troisième mesure ${b >= 0 ? `${b}° de plus` : `${-b}° de moins`} que ${k === 1 ? 'le premier' : 'le double du premier'}. Combien mesure le **premier** ?`, x, `Si on enlève les écarts, il reste ${k + 2} fois le premier angle : $180 - ${a} ${b >= 0 ? '-' : '+'} ${Math.abs(b)} = ${(k + 2) * x}$. Donc $${(k + 2) * x} \\div ${k + 2} = ${x}$°.`, { unite: '°' });
  } },
];
