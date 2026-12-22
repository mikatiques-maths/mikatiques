// Suite des modèles d'exercices de sixième. d : difficulté choisie (1, 2 ou 3).
import { fig, h, m, melanger, parmi, prenom, q, qcm, r, t, type Modele } from './outils.ts';
import * as F from './figures.ts';

const ENTIERS = '6e-les-nombres-entiers', GEO = '6e-rappels-de-geometrie', DIV = '6e-la-division-euclidienne', DEC = '6e-les-nombres-decimaux', ANG = '6e-les-angles';
const deux = () => { const a = prenom(); let b = prenom(); while (b === a) b = prenom(); return [a, b]; };
/** Trois lettres de points différentes. */
const lettres = (n: number) => melanger(['A', 'B', 'C', 'D', 'E', 'F', 'M', 'N', 'R', 'S', 'T']).slice(0, n);

export const MODELES_6E_SUITE: Modele[] = [
  // ---------- Les nombres entiers ----------
  { id: 'complement', chapitre: ENTIERS, type: 'automatisme', titre: "Trouver ce qu'il manque", generer(d) {
    const b = [100, 1000, 10000][d - 1], a = h(b / 10 + 1, b - 5);
    return q(`Quel nombre faut-il ajouter à ${t(a)} pour obtenir ${t(b)} ?`, b - a, `On cherche une différence : $${m(b)} - ${m(a)} = ${m(b - a)}$.`);
  } },
  { id: 'double-moitie', chapitre: ENTIERS, type: 'automatisme', titre: 'Double, moitié, triple, quart', generer(d) {
    const [nom, k, fois] = parmi(([[['le double', 2, true], ['la moitié', 2, false]], [['le triple', 3, true], ['le quart', 4, false], ['le tiers', 3, false]], [['le quadruple', 4, true], ['le quart', 4, false], ['le quintuple', 5, true], ['le cinquième', 5, false]]] as [string, number, boolean][][])[d - 1]);
    const x = h(12, 40 * d), n = fois ? x : k * x, rep = fois ? k * x : x;
    return q(`${nom.startsWith('la') ? 'Quelle' : 'Quel'} est ${nom} de ${n} ?`, rep, fois ? `On multiplie par ${k} : $${n} \\times ${k} = ${m(rep)}$.` : `On divise par ${k} : $${n} \\div ${k} = ${rep}$.`);
  } },
  { id: 'decomposition', chapitre: ENTIERS, type: 'automatisme', titre: 'Recomposer un nombre', generer(d) {
    const rangs = d === 1 ? [100, 10, 1] : d === 2 ? [10000, 100, 1] : [1000000, 10000, 100, 10], c = rangs.map(() => h(2, 9)), n = rangs.reduce((s, x, i) => s + x * c[i], 0);
    const somme = rangs.map((x, i) => (x === 1 ? `${c[i]}` : `(${c[i]} \\times ${m(x)})`)).join(' + ');
    return q(`Quel nombre est égal à $${somme}$ ?`, n, `$${somme} = ${rangs.map((x, i) => m(x * c[i])).join(' + ')} = ${m(n)}$. Attention aux zéros dans les rangs absents.`);
  } },
  { id: 'astuces', chapitre: ENTIERS, type: 'automatisme', titre: 'Multiplier astucieusement', generer(d) {
    if (d === 1) { const a = h(13, 99), k = parmi([10, 100, 1000]); return q(`Calcule $${a} \\times ${m(k)}$.`, a * k, `Chaque chiffre avance de ${String(k).length - 1} rang${k > 10 ? 's' : ''} vers la gauche : $${a} \\times ${m(k)} = ${m(a * k)}$.`); }
    if (d === 2) { const a = 2 * h(7, 45), k = parmi([5, 50]); return q(`Calcule astucieusement $${a} \\times ${k}$.`, a * k, `Multiplier par ${k}, c'est multiplier par ${2 * k} puis diviser par 2 : $${a} \\times ${2 * k} \\div 2 = ${m(a * 2 * k)} \\div 2 = ${m(a * k)}$.`); }
    const a = 4 * h(4, 22), k = parmi([25, 99, 101]);
    return q(`Calcule astucieusement $${a} \\times ${k}$.`, a * k, k === 25 ? `Multiplier par 25, c'est multiplier par 100 puis diviser par 4 : $${m(100 * a)} \\div 4 = ${m(25 * a)}$.` : `$${a} \\times 100 ${k > 100 ? '+' : '-'} ${a} = ${m(100 * a)} ${k > 100 ? '+' : '-'} ${a} = ${m(a * k)}$.`);
  } },
  { id: 'trou-entiers', chapitre: ENTIERS, type: 'automatisme', titre: 'Opération à trou', generer(d) {
    const a = h(12, 60 * d), b = h(11, 50 * d);
    if (d === 1) return q(`Complète : $? + ${a} = ${a + b}$`, b, `$${a + b} - ${a} = ${b}$.`);
    if (d === 2) return q(`Complète : $? - ${a} = ${b}$`, a + b, `On ajoute ce qui a été retiré : $${b} + ${a} = ${a + b}$.`);
    const k = h(6, 12), x = h(12, 45);
    return h(0, 1) ? q(`Complète : $${k} \\times ? = ${k * x}$`, x, `$${k * x} \\div ${k} = ${x}$.`) : q(`Complète : $? \\div ${k} = ${x}$`, k * x, `$${x} \\times ${k} = ${k * x}$.`);
  } },
  { id: 'ordre-grandeur', chapitre: ENTIERS, type: 'automatisme', titre: 'Ordre de grandeur', generer(d) {
    const a = h(2, 9) * 100, b = d === 1 ? h(2, 9) * 100 : h(2, 9) * 10 ** (d - 1), x = a + parmi([-3, -2, 2, 4]), y = b + parmi(d === 2 ? [-1, 1] : [-3, 2]), v = d === 1 ? a + b : a * b;
    return qcm(`Quel est le meilleur ordre de grandeur de ${x} ${d === 1 ? '+' : '×'} ${y} ?`, t(v), [t(v * 10), t(v / 10), t(v * 100)], `${x} est proche de ${a} et ${y} est proche de ${b} : $${a} ${d === 1 ? '+' : '\\times'} ${b} = ${m(v)}$.`);
  } },
  { id: 'ages', chapitre: ENTIERS, type: 'probleme', titre: 'Les âges', generer(d) {
    const [p, s] = deux(), a = h(8, 14), k = h(3, 5);
    if (d === 1) return q(`${p} a ${a} ans. Sa grand-mère est ${k + 1} fois plus âgée. Quel est l'âge de sa grand-mère ?`, a * (k + 1), `$${a} \\times ${k + 1} = ${a * (k + 1)}$ ans.`, { unite: 'ans' });
    if (d === 2) { const e = h(2, 6); return q(`${p} a ${a} ans, et ${s} a ${e} ans de plus. L'âge de leur père est le double de la somme de leurs âges. Quel est l'âge de leur père ?`, 2 * (2 * a + e), `${s} a $${a} + ${e} = ${a + e}$ ans. Somme : $${a} + ${a + e} = ${2 * a + e}$. Le double : $2 \\times ${2 * a + e} = ${2 * (2 * a + e)}$ ans.`, { unite: 'ans' }); }
    const x = h(3, 15); return q(`${p} a ${a} ans et sa mère a ${a + 26} ans. Quel sera l'âge de sa mère quand ${p} aura ${a + x} ans ?`, a + 26 + x, `L'écart d'âge ne change jamais : $${a + 26} - ${a} = 26$ ans. Sa mère aura $${a + x} + 26 = ${a + 26 + x}$ ans.`, { unite: 'ans' });
  } },
  { id: 'salle', chapitre: ENTIERS, type: 'probleme', titre: 'La salle de spectacle', generer(d) {
    const l = h(12, 28), c = h(14, 32), v = h(15, 90), prix = h(6, 15), lieu = parmi(['cinéma', 'théâtre', 'cirque']);
    if (d === 1) return q(`Un ${lieu} a ${l} rangées de ${c} places. Combien y a-t-il de places ?`, l * c, `$${l} \\times ${c} = ${m(l * c)}$ places.`, { unite: 'places' });
    if (d === 2) return q(`Un ${lieu} a ${l} rangées de ${c} places. Ce soir, ${v} places sont vides. Combien y a-t-il de spectateurs ?`, l * c - v, `Il y a $${l} \\times ${c} = ${m(l * c)}$ places, donc $${m(l * c)} - ${v} = ${m(l * c - v)}$ spectateurs.`, { unite: 'spectateurs' });
    return q(`Un ${lieu} a ${l} rangées de ${c} places. Ce soir, ${v} places sont vides. Le billet coûte ${prix} €. Quelle est la recette ?`, (l * c - v) * prix, `Spectateurs : $${l} \\times ${c} - ${v} = ${m(l * c - v)}$. Recette : $${m(l * c - v)} \\times ${prix} = ${m((l * c - v) * prix)}$ €.`, { unite: '€' });
  } },
  { id: 'fabrique', chapitre: ENTIERS, type: 'probleme', titre: 'La fabrique', generer(d) {
    const [objet, lieu] = parmi([['vélos', 'usine'], ['pains', 'boulangerie'], ['bougies', 'entreprise'], ['jouets', 'usine']]), n = h(45, 240), j = h(5, 7), s = h(3, 8), vendu = h(50, 200);
    if (d === 1) return q(`Une ${lieu} fabrique ${n} ${objet} par jour. Combien en fabrique-t-elle en ${j} jours ?`, n * j, `$${n} \\times ${j} = ${m(n * j)}$ ${objet}.`, { unite: objet });
    if (d === 2) return q(`Une ${lieu} fabrique ${n} ${objet} par jour, ${j} jours par semaine. Combien en fabrique-t-elle en ${s} semaines ?`, n * j * s, `Par semaine : $${n} \\times ${j} = ${m(n * j)}$. En ${s} semaines : $${m(n * j)} \\times ${s} = ${m(n * j * s)}$ ${objet}.`, { unite: objet });
    return q(`Une ${lieu} a ${t(n * 4)} ${objet} en réserve. Elle en fabrique ${n} par jour pendant ${j} jours, et en vend ${vendu} en tout. Combien lui en reste-t-il ?`, n * 4 + n * j - vendu, `Fabriqués : $${n} \\times ${j} = ${m(n * j)}$. Il reste $${m(n * 4)} + ${m(n * j)} - ${vendu} = ${m(n * 4 + n * j - vendu)}$ ${objet}.`, { unite: objet });
  } },
  { id: 'compteur-km', chapitre: ENTIERS, type: 'probleme', titre: 'Le compteur de la voiture', generer(d) {
    const a = h(12000, 86000), x = h(180, 790), y = h(110, 480);
    if (d === 1) return q(`Avant un voyage, le compteur d'une voiture affiche ${t(a)} km. Après, il affiche ${t(a + x)} km. Quelle distance a-t-elle parcourue ?`, x, `$${m(a + x)} - ${m(a)} = ${x}$ km.`, { unite: 'km' });
    if (d === 2) return q(`Le compteur d'une voiture affiche ${t(a)} km. Elle fait un trajet de ${x} km à l'aller, et autant au retour. Qu'affiche le compteur à la fin ?`, a + 2 * x, `Aller et retour : $2 \\times ${x} = ${m(2 * x)}$ km. Compteur : $${m(a)} + ${m(2 * x)} = ${m(a + 2 * x)}$ km.`, { unite: 'km' });
    return q(`Une voiture fait trois étapes. Son compteur passe de ${t(a)} km à ${t(a + 2 * x + y)} km. La première et la deuxième étape mesurent chacune ${x} km. Combien mesure la troisième ?`, y, `Distance totale : $${m(a + 2 * x + y)} - ${m(a)} = ${m(2 * x + y)}$ km. On retire deux étapes : $${m(2 * x + y)} - 2 \\times ${x} = ${y}$ km.`, { unite: 'km' });
  } },
  { id: 'tetes-pattes', chapitre: ENTIERS, type: 'ouvert', titre: 'Des têtes et des roues', generer(d) {
    const n = h(6, 8 * d + 4), b = h(2, n - 2), a = n - b, [x, kx, y, ky, sur] = parmi([['poules', 2, 'lapins', 4, 'pattes'], ['vélos', 2, 'voitures', 4, 'roues'], ['vélos', 2, 'tricycles', 3, 'roues'], ['chats', 4, 'fourmis', 6, 'pattes']] as [string, number, string, number, string][]), p = a * kx + b * ky;
    return q(`On compte ${n} ${sur === 'pattes' ? 'animaux' : 'véhicules'} : des ${x} (${kx} ${sur}) et des ${y} (${ky} ${sur}). Il y a ${p} ${sur} en tout. Combien y a-t-il de ${y} ?`, b, `S'il n'y avait que des ${x}, il y aurait $${n} \\times ${kx} = ${n * kx}$ ${sur}. Il en manque $${p} - ${n * kx} = ${p - n * kx}$. Chaque fois qu'on remplace, on gagne $${ky} - ${kx} = ${ky - kx}$ : $${p - n * kx} \\div ${ky - kx} = ${b}$ ${y}.`, { unite: y });
  } },
  { id: 'numerotation', chapitre: ENTIERS, type: 'ouvert', titre: 'Numéroter les pages', generer(d) {
    if (d < 3) { const n = d === 1 ? h(15, 60) : h(110, 260), rep = n < 100 ? 9 + 2 * (n - 9) : 189 + 3 * (n - 99);
      return q(`On numérote les pages d'un livre de 1 à ${n}. Combien de **chiffres** écrit-on en tout ?`, rep, `De 1 à 9 : 9 chiffres. ${n < 100 ? `De 10 à ${n} : $${n - 9} \\times 2 = ${2 * (n - 9)}$. Total : $9 + ${2 * (n - 9)} = ${rep}$.` : `De 10 à 99 : $90 \\times 2 = 180$. De 100 à ${n} : $${n - 99} \\times 3 = ${3 * (n - 99)}$. Total : $9 + 180 + ${3 * (n - 99)} = ${rep}$.`}`, { unite: 'chiffres' }); }
    const n = h(110, 400), c = 189 + 3 * (n - 99);
    return q(`Pour numéroter toutes les pages d'un livre à partir de 1, on a écrit ${t(c)} chiffres. Combien le livre a-t-il de pages ?`, n, `Les pages 1 à 99 utilisent $9 + 90 \\times 2 = 189$ chiffres. Il reste $${m(c)} - 189 = ${m(c - 189)}$ chiffres, donc $${m(c - 189)} \\div 3 = ${n - 99}$ pages à trois chiffres. En tout : $99 + ${n - 99} = ${n}$ pages.`, { unite: 'pages' });
  } },
  { id: 'partage-inegal', chapitre: ENTIERS, type: 'ouvert', titre: 'Un partage inégal', generer(d) {
    const [p, s] = deux(), b = h(8, 30 * d), e = 2 * h(2, 8 * d), chose = parmi(['billes', 'cartes', 'autocollants']);
    if (d < 3) return q(`${p} et ${s} ont ensemble ${2 * b + e} ${chose}. ${p} en a ${e} de plus que ${s}. Combien y en a-t-il pour ${s} ?`, b, `Si on enlève les ${e} de plus, il reste deux parts égales : $${2 * b + e} - ${e} = ${2 * b}$, puis $${2 * b} \\div 2 = ${b}$.`, { unite: chose });
    const n = 3 * b + 3 * e; return q(`Trois enfants se partagent ${n} ${chose}. Le deuxième en reçoit ${e} de plus que le premier. Le troisième en reçoit ${e} de plus que le deuxième. Combien en reçoit le **premier** ?`, b, `Le deuxième a ${e} de plus que le premier, et le troisième ${2 * e} de plus. On retire ces écarts : $${n} - ${e} - ${2 * e} = ${3 * b}$, puis $${3 * b} \\div 3 = ${b}$.`, { unite: chose });
  } },
  { id: 'pyramide-boites', chapitre: ENTIERS, type: 'ouvert', titre: 'La pyramide de boîtes', generer(d) {
    const n = d === 1 ? h(4, 6) : d === 2 ? h(8, 14) : h(20, 50), s = (n * (n + 1)) / 2;
    return q(`On empile des boîtes : 1 boîte tout en haut, 2 en dessous, puis 3, et ainsi de suite. Il y a ${n} étages. Combien y a-t-il de boîtes en tout ?`, s, d === 1 ? `$${Array.from({ length: n }, (_, i) => i + 1).join(' + ')} = ${s}$ boîtes.` : `On cherche la somme des nombres de 1 à ${n}. Deux pyramides mises tête-bêche forment ${n} étages de ${n + 1} boîtes : $${n} \\times ${n + 1} \\div 2 = ${m(s)}$ boîtes.`, { unite: 'boîtes' });
  } },

  // ---------- Rappels de géométrie ----------
  { id: 'vocabulaire-cercle', chapitre: GEO, type: 'automatisme', titre: 'Le vocabulaire du cercle', generer(d) {
    const [O, A, B] = ['O', ...lettres(2)], mots = ['un rayon', 'un diamètre', 'une corde', 'le centre'];
    const [texte, rep, pourquoi] = parmi(d === 1 ? [[`${A} est un point d'un cercle de centre ${O}. Que représente [${O}${A}] pour ce cercle ?`, mots[0], 'ce segment relie le centre à un point du cercle'], [`Un cercle a pour centre ${O}. Que représente le point ${O} ?`, mots[3], 'tous les points du cercle sont à la même distance de lui']]
      : d === 2 ? [[`${A} et ${B} sont deux points d'un cercle de centre ${O}, et ${O} est le milieu de [${A}${B}]. Que représente [${A}${B}] ?`, mots[1], 'ce segment relie deux points du cercle en passant par le centre'], [`${A} et ${B} sont deux points d'un cercle. [${A}${B}] ne passe pas par le centre. Que représente [${A}${B}] ?`, mots[2], 'ce segment relie deux points du cercle']]
      : [[`${A} et ${B} sont deux points d'un cercle de rayon 5 cm, et ${A}${B} = 10 cm. Que représente [${A}${B}] ?`, mots[1], 'sa longueur est le double du rayon, donc il passe par le centre'], [`${A} et ${B} sont deux points d'un cercle de rayon 5 cm, et ${A}${B} = 5 cm. Que représente [${A}${B}] ?`, mots[2], 'ce segment relie deux points du cercle, mais sa longueur n’est pas le double du rayon']]);
    return qcm(texte, rep, mots, `C'est ${rep} : ${pourquoi}.`);
  } },
  { id: 'mediatrice', chapitre: GEO, type: 'automatisme', titre: 'La médiatrice', generer(d) {
    const [A, B, M] = lettres(3), x = h(21, 95) / 10;
    if (d === 1) return fig(F.mediatrice(A, B, M, { ma: `${t(x)} cm`, mb: '?' }), q(`${M} est un point de la médiatrice de [${A}${B}], et ${M}${A} = ${t(x)} cm. Combien mesure ${M}${B} ?`, x, `Un point de la médiatrice est à la même distance des deux extrémités : ${M}${B} = ${M}${A} = ${t(x)} cm.`, { unite: 'cm' }));
    if (d === 2) return fig(F.mediatrice(A, B, '', { ai: `${t(x)} cm` }), q(`La médiatrice de [${A}${B}] coupe ce segment en I. On sait que ${A}I = ${t(x)} cm. Combien mesure ${A}${B} ?`, 2 * x, `La médiatrice passe par le milieu : ${A}${B} vaut $2 \\times ${m(x)} = ${m(2 * x)}$ cm.`, { unite: 'cm' }));
    const y = h(21, 60) / 10; return fig(F.mediatrice(A, B, M, { ma: `${t(x)} cm`, ab: `${t(y)} cm` }), q(`${M} est un point de la médiatrice de [${A}${B}]. ${M}${A} = ${t(x)} cm et ${A}${B} = ${t(y)} cm. Quel est le périmètre du triangle ${M}${A}${B} ?`, 2 * x + y, `${M}${B} = ${M}${A} = ${t(x)} cm. Périmètre : $${m(x)} + ${m(x)} + ${m(y)} = ${m(2 * x + y)}$ cm.`, { unite: 'cm' }));
  } },
  { id: 'appartient', chapitre: GEO, type: 'automatisme', titre: 'Appartient ou pas ?', generer(d) {
    const [A, B, C] = lettres(3), base = `Les points ${A}, ${B} et ${C} sont alignés dans cet ordre.`;
    const [rep, autres, pourquoi] = d === 1 ? [`${B} est sur [${A}${C}]`, [`${C} est sur [${A}${B}]`, `${A} est sur [${B}${C}]`], `${B} est entre ${A} et ${C}`]
      : d === 2 ? [`${C} est sur [${A}${B})`, [`${A} est sur [${B}${C})`, `${C} est sur [${B}${A})`], `la demi-droite d'origine ${A} qui passe par ${B} continue jusqu'à ${C} et au-delà`]
      : [`${A} n'est pas sur [${B}${C})`, [`${A} n'est pas sur (${B}${C})`, `${C} n'est pas sur [${A}${B})`, `${B} n'est pas sur [${A}${C}]`], `la demi-droite d'origine ${B} part vers ${C}, du côté opposé à ${A}`];
    return fig(F.alignes([[0, A], [1.2, B], [2, C]], [], { droite: true }), qcm(`${base} Quelle phrase est vraie ?`, rep, autres, `${rep} : ${pourquoi}.`));
  } },
  { id: 'cercle-triangle', chapitre: GEO, type: 'probleme', titre: 'Un triangle dans un cercle', generer(d) {
    const ray = h(25, 80) / 10, c = r(ray + h(5, 20) / 10), [A, B] = lettres(2);
    if (d === 1) return fig(F.rayons(2 * Math.asin(Math.min(0.97, c / ray / 2)) * 57.3, A, B, `${t(ray)} cm`, `${t(c)} cm`), q(`${A} et ${B} sont deux points d'un cercle de centre O et de rayon ${t(ray)} cm. ${A}${B} = ${t(c)} cm. Quel est le périmètre du triangle O${A}${B} ?`, 2 * ray + c, `O${A} et O${B} sont des rayons : $${m(ray)} + ${m(ray)} + ${m(c)} = ${m(2 * ray + c)}$ cm.`, { unite: 'cm' }));
    if (d === 2) return fig(F.rayons(2 * Math.asin(Math.min(0.97, c / ray / 2)) * 57.3, A, B, '?', `${t(c)} cm`), q(`${A} et ${B} sont deux points d'un cercle de centre O. Le périmètre du triangle O${A}${B} est ${t(2 * ray + c)} cm, et ${A}${B} = ${t(c)} cm. Quel est le rayon du cercle ?`, ray, `Les deux autres côtés sont des rayons. Ensemble : $${m(2 * ray + c)} - ${m(c)} = ${m(2 * ray)}$ cm. Le rayon : $${m(2 * ray)} \\div 2 = ${m(ray)}$ cm.`, { unite: 'cm' }));
    return fig(F.rayons(60, A, B, '', ''), q(`Un cercle de centre O a un **diamètre** de ${t(2 * ray)} cm. ${A} et ${B} sont deux points du cercle, et le triangle O${A}${B} est équilatéral. Quel est son périmètre ?`, 3 * ray, `Les côtés sont tous égaux au rayon : $${m(2 * ray)} \\div 2 = ${m(ray)}$ cm. Périmètre : $3 \\times ${m(ray)} = ${m(3 * ray)}$ cm.`, { unite: 'cm' }));
  } },
  { id: 'cercles-tangents', chapitre: GEO, type: 'probleme', titre: 'Deux cercles qui se touchent', generer(d) {
    const a = h(31, 80) / 10, b = h(11, 30) / 10;
    if (d === 1) return fig(F.tangents(a, b, `${t(a)} cm`, `${t(b)} cm`, false), q(`Deux roues dentées de rayons ${t(a)} cm et ${t(b)} cm se touchent, l'une à côté de l'autre. Quelle distance y a-t-il entre leurs centres ?`, a + b, `Le point de contact est entre les deux centres : on ajoute les rayons, $${m(a)} + ${m(b)} = ${m(a + b)}$ cm.`, { unite: 'cm' }));
    if (d === 2) return q(`Deux roues se touchent, l'une à côté de l'autre. Leurs centres sont à ${t(a + b)} cm l'un de l'autre. La première a un **diamètre** de ${t(2 * a)} cm. Quel est le rayon de la seconde ?`, b, `Rayon de la première : $${m(2 * a)} \\div 2 = ${m(a)}$ cm. Rayon de la seconde : $${m(a + b)} - ${m(a)} = ${m(b)}$ cm.`, { unite: 'cm' });
    return fig(F.tangents(a, b, `${t(a)} cm`, '', true), q(`Un petit disque de rayon ${t(b)} cm est posé **à l'intérieur** d'un grand disque de rayon ${t(a)} cm, et touche son bord. Quelle distance y a-t-il entre les deux centres ?`, a - b, `Du centre du grand disque au bord, il y a ${t(a)} cm. On retire le rayon du petit : $${m(a)} - ${m(b)} = ${m(a - b)}$ cm.`, { unite: 'cm' }));
  } },
  { id: 'poteaux', chapitre: GEO, type: 'probleme', titre: 'Les poteaux', generer(d) {
    const n = h(6, 20), e = h(2, 9), objet = parmi(['poteaux', 'arbres', 'lampadaires']);
    if (d === 1) return q(`On plante ${n} ${objet} en ligne droite, tous les ${e} m. Quelle distance y a-t-il entre le premier et le dernier ?`, (n - 1) * e, `Entre ${n} ${objet}, il y a $${n} - 1 = ${n - 1}$ intervalles : $${n - 1} \\times ${e} = ${(n - 1) * e}$ m.`, { unite: 'm' });
    if (d === 2) return q(`Une allée droite mesure ${(n - 1) * e} m. On y met des ${objet} tous les ${e} m, avec un à chaque bout. Combien en faut-il ?`, n, `Il y a $${(n - 1) * e} \\div ${e} = ${n - 1}$ intervalles, donc $${n - 1} + 1 = ${n}$ ${objet}.`, { unite: objet });
    return q(`Une allée droite mesure ${(n - 1) * e} m. On met des ${objet} tous les ${e} m **des deux côtés**, avec un à chaque bout. Combien en faut-il en tout ?`, 2 * n, `D'un côté : $${(n - 1) * e} \\div ${e} = ${n - 1}$ intervalles, donc $${n - 1} + 1 = ${n}$. Des deux côtés : $2 \\times ${n} = ${2 * n}$ ${objet}.`, { unite: objet });
  } },
  { id: 'intersection-cercles', chapitre: GEO, type: 'ouvert', titre: 'Le trésor', generer(d) {
    const L = h(6, 8 + 4 * d), cas = h(0, 2), a = h(2, L - 2), b = cas === 0 ? L - a - 1 : cas === 1 ? L - a : L - a + 1, n = cas;
    if (b < 1) return this.generer(d);
    return q(`Deux arbres A et B sont à ${L} m l'un de l'autre. Un trésor est enterré à ${a} m de A **et** à ${b} m de B. Combien y a-t-il d'endroits possibles ?`, n, `On imagine le cercle de centre A et de rayon ${a} m, et celui de centre B et de rayon ${b} m. $${a} + ${b} = ${a + b}$, à comparer à la distance AB, ${L} m. ${cas === 0 ? 'Les cercles sont trop petits pour se rencontrer : 0 endroit.' : cas === 1 ? 'Les cercles se touchent juste, sur [AB] : 1 endroit.' : 'Les cercles se coupent en deux points : 2 endroits.'}`);
  } },
  { id: 'droites-secantes', chapitre: GEO, type: 'ouvert', titre: 'Des droites qui se coupent', generer(d) {
    const n = d === 1 ? h(3, 4) : d === 2 ? h(5, 7) : h(8, 20);
    return q(`On trace ${n} droites. Combien de points d'intersection peut-on obtenir **au maximum** ?`, (n * (n - 1)) / 2, `Chaque droite peut couper les ${n - 1} autres : $${n} \\times ${n - 1} = ${n * (n - 1)}$. Chaque point est compté deux fois : $${n * (n - 1)} \\div 2 = ${(n * (n - 1)) / 2}$.`, { unite: 'points' });
  } },
  { id: 'sur-un-segment', chapitre: GEO, type: 'ouvert', titre: 'Deux points sur un segment', generer(d) {
    const L = h(12, 24), a = d === 1 ? h(2, 5) : h(7, 11), b = d === 1 ? h(2, 5) : h(L - a + 1, L - 1);
    if (d < 3) return fig(F.alignes([[0, 'A'], [a, 'C'], [L - b, 'D'], [L, 'B']], [[0, a, `${a} cm`, 1], [L - b, L, `${b} cm`, d === 1 ? 1 : 0], ...(d === 1 ? [[0, L, `${L} cm`] as [number, number, string]] : [])]), q(`Un segment [AB] mesure ${L} cm. C est sur [AB], à ${a} cm de A. D est sur [AB], à ${b} cm de B. Combien mesure CD ?`, Math.abs(L - a - b), `D est à $${L} - ${b} = ${L - b}$ cm de A, et C à ${a} cm de A. L'écart : $${Math.max(a, L - b)} - ${Math.min(a, L - b)} = ${Math.abs(L - a - b)}$ cm.`, { unite: 'cm' }));
    const x = h(3, 9), k = h(2, 4); return fig(F.alignes([[0, 'A'], [1, 'C'], [k + 1, 'B']], [[0, k + 1, `${(k + 1) * x} cm`], [0, 1, '?', 1]]), q(`Un segment [AB] mesure ${(k + 1) * x} cm. Le point C est sur [AB], et CB mesure ${k} fois AC. Combien mesure AC ?`, x, `AB est formé de $1 + ${k} = ${k + 1}$ longueurs égales à AC : $${(k + 1) * x} \\div ${k + 1} = ${x}$ cm.`, { unite: 'cm' }));
  } },

  // ---------- La division euclidienne ----------
  { id: 'multiple-avant', chapitre: DIV, type: 'automatisme', titre: 'Le multiple juste avant', generer(d) {
    const b = d === 1 ? h(3, 9) : d === 2 ? h(6, 12) : h(13, 25), e = h(5, 12 * d), s = h(1, b - 1), n = b * e + s;
    return q(`Quel est le plus grand multiple de ${b} qui est plus petit que ${n} ?`, b * e, `$${b} \\times ${e} = ${b * e}$ et $${b} \\times ${e + 1} = ${b * (e + 1)}$. Le plus grand multiple avant ${n} est ${b * e}.`);
  } },
  { id: 'bonne-egalite', chapitre: DIV, type: 'automatisme', titre: 'La bonne égalité', generer(d) {
    const b = d === 1 ? h(4, 9) : h(6, 5 + 5 * d), e = h(5, 15 * d), s = h(1, b - 1), n = b * e + s, eg = (k: number) => `${n} = ${b} × ${k} + ${n - b * k}`;
    return qcm(`Quelle égalité correspond à la division euclidienne de ${n} par ${b} ?`, eg(e), [eg(e - 1), eg(e - 2)], `Les trois égalités sont justes, mais le reste doit être plus petit que ${b}. La bonne est ${eg(e)}.`);
  } },
  { id: 'combien-de-fois', chapitre: DIV, type: 'automatisme', titre: 'Combien de fois ?', generer(d) {
    const b = parmi(d === 1 ? [5, 10, 4] : d === 2 ? [7, 8, 9, 12] : [15, 25, 30, 45]), e = h(4, 9 + 3 * d), s = h(1, b - 1), n = b * e + s;
    return q(`Combien de fois ${b} est-il contenu dans ${n} ?`, e, `$${b} \\times ${e} = ${b * e}$, et $${b} \\times ${e + 1} = ${b * (e + 1)}$ dépasse ${n}. ${b} est contenu ${e} fois.`, { unite: 'fois' });
  } },
  { id: 'partage-equitable', chapitre: DIV, type: 'probleme', titre: 'Un partage équitable', generer(d) {
    const b = h(4, 6 + 3 * d), e = h(6, 12 + 5 * d), s = h(2, b - 2), n = b * e + s, [chose, qui] = parmi([['bonbons', 'enfants'], ['cartes', 'joueurs'], ['crayons', 'élèves'], ['pièces d’or', 'pirates']]), eg = `$${n} = ${b} \\times ${e} + ${s}$.`;
    if (d === 1) return q(`On partage équitablement ${n} ${chose} entre ${b} ${qui}. Combien chacun en reçoit-il ?`, e, `${eg} Chacun reçoit ${e} ${chose}, et il en reste ${s}.`, { unite: chose });
    if (d === 2) return q(`On partage équitablement ${n} ${chose} entre ${b} ${qui}. Combien en reste-t-il ?`, s, `${eg} Il reste ${s} ${chose}.`, { unite: chose });
    return q(`On partage équitablement ${n} ${chose} entre ${b} ${qui}. Combien faudrait-il de ${chose} **en plus** pour que chacun en ait un de plus et qu'il n'en reste pas ?`.replace(/un de plus/, chose === 'cartes' || chose === 'pièces d’or' ? 'une de plus' : 'un de plus'), b - s, `${eg} Il en reste ${s}, et il en faut ${b} : $${b} - ${s} = ${b - s}$.`, { unite: chose });
  } },
  { id: 'cars', chapitre: DIV, type: 'probleme', titre: 'La sortie scolaire', generer(d) {
    const c = parmi([45, 50, 52, 55]), e = h(2, 5), s = h(8, c - 8), n = c * e + s, prix = h(28, 60) * 10, eg = `$${n} = ${c} \\times ${e} + ${s}$`;
    if (d === 1) return q(`${n} élèves partent en sortie. Un car a ${c} places. Combien de cars seront complètement remplis ?`, e, `${eg} : ${e} cars sont remplis, et il reste ${s} élèves.`, { unite: 'cars' });
    if (d === 2) return q(`${n} élèves partent en sortie. Un car a ${c} places. Combien de cars faut-il réserver ?`, e + 1, `${eg}. Il faut un car de plus pour les ${s} derniers élèves : $${e} + 1 = ${e + 1}$ cars.`, { unite: 'cars' });
    return q(`${n} élèves partent en sortie. Un car a ${c} places et coûte ${prix} €. Combien coûte le transport ?`, (e + 1) * prix, `${eg}. Il faut $${e} + 1 = ${e + 1}$ cars : $${e + 1} \\times ${prix} = ${m((e + 1) * prix)}$ €.`, { unite: '€' });
  } },
  { id: 'ruban', chapitre: DIV, type: 'probleme', titre: 'Découper un ruban', generer(d) {
    const b = h(12, 35), e = h(5, 14), s = h(2, b - 2), n = b * e + s, chose = parmi(['ruban', 'fil', 'cordon']);
    if (d === 1) return q(`Dans un ${chose} de ${n} cm, on coupe des morceaux de ${b} cm. Combien de morceaux obtient-on ?`, e, `$${n} = ${b} \\times ${e} + ${s}$ : on obtient ${e} morceaux.`, { unite: 'morceaux' });
    if (d === 2) return q(`Dans un ${chose} de ${n} cm, on coupe le plus possible de morceaux de ${b} cm. Quelle longueur reste-t-il ?`, s, `$${n} = ${b} \\times ${e} + ${s}$ : il reste ${s} cm.`, { unite: 'cm' });
    const k = h(3, 6); return q(`On a ${k} rouleaux de ${chose} de ${n} cm chacun. On y coupe des morceaux de ${b} cm, sans coller les restes. Combien de morceaux obtient-on en tout ?`, k * e, `Dans un rouleau : $${n} = ${b} \\times ${e} + ${s}$, donc ${e} morceaux. En tout : $${k} \\times ${e} = ${k * e}$ morceaux.`, { unite: 'morceaux' });
  } },
  { id: 'lecture', chapitre: DIV, type: 'probleme', titre: 'Le livre à finir', generer(d) {
    const b = h(12, 25), e = h(6, 15), s = h(2, b - 2), n = b * e + s, p = prenom();
    if (d === 1) return q(`Un livre a ${n} pages. ${p} en lit ${b} par jour. Combien de journées complètes de lecture cela fait-il ?`, e, `$${n} = ${b} \\times ${e} + ${s}$ : ${e} journées complètes, et il reste ${s} pages.`, { unite: 'jours' });
    if (d === 2) return q(`Un livre a ${n} pages. ${p} en lit ${b} par jour. Combien de pages lui reste-t-il pour le **dernier** jour ?`, s, `$${n} = ${b} \\times ${e} + ${s}$ : après ${e} jours, il reste ${s} pages.`, { unite: 'pages' });
    return q(`Un livre a ${n} pages. ${p} en lit ${b} par jour et commence un 1er mars. Quel jour de mars finira la lecture ?`, e + 1, `$${n} = ${b} \\times ${e} + ${s}$ : il faut ${e} jours complets et une dernière journée pour ${s} pages. Cela fait $${e} + 1 = ${e + 1}$ jours, donc le ${e + 1} mars.`, { unite: 'mars' });
  } },
  { id: 'devinette-reste', chapitre: DIV, type: 'ouvert', titre: 'Qui suis-je ?', generer(d) {
    const a = h(3, 5 + d), b = h(4, 7 + d), s = h(1, a - 1), u = h(0, b - 1), min = 10 * h(2, 5 * d), max = min + (d === 1 ? 15 : 25), sol = [];
    for (let n = min + 1; n < max; n++) if (n % a === s && n % b === u) sol.push(n);
    if (a === b || sol.length !== 1) return this.generer(d);
    const n = sol[0], liste = []; for (let k = min + 1; k < max; k++) if (k % a === s) liste.push(k);
    return q(`Je suis un nombre entier compris entre ${min} et ${max}. Si on me divise par ${a}, il reste ${s}. ${u ? `Si on me divise par ${b}, il reste ${u}` : `Je suis un multiple de ${b}`}. Qui suis-je ?`, n, `Entre ${min} et ${max}, les nombres dont le reste est ${s} dans la division par ${a} sont : ${liste.join(', ')}. Un seul convient aussi pour ${b} : $${n} = ${b} \\times ${Math.floor(n / b)} + ${u}$.`);
  } },
  { id: 'compter-multiples', chapitre: DIV, type: 'ouvert', titre: 'Compter des multiples', generer(d) {
    const k = h(3, 9), max = d === 1 ? h(40, 100) : h(150, 500), n = Math.floor(max / k);
    if (d < 3) return q(`Combien y a-t-il de multiples de ${k} entre 1 et ${max} ?`, n, `$${max} = ${k} \\times ${n} + ${max % k}$ : les multiples vont de $${k} \\times 1 = ${k}$ à $${k} \\times ${n} = ${k * n}$. Il y en a ${n}.`, { unite: 'multiples' });
    const min = h(30, 120), a = Math.floor(min / k); return q(`Combien y a-t-il de multiples de ${k} qui sont plus grands que ${min} et plus petits que ${max + 1} ?`, n - a, `Jusqu'à ${max}, il y en a ${n} car $${k} \\times ${n} = ${k * n}$. Jusqu'à ${min}, il y en a ${a} car $${k} \\times ${a} = ${k * a}$. Donc $${n} - ${a} = ${n - a}$.`, { unite: 'multiples' });
  } },
  { id: 'quotient-egal-reste', chapitre: DIV, type: 'ouvert', titre: 'Quotient et reste égaux', generer(d) {
    const b = d === 1 ? h(3, 6) : d === 2 ? h(7, 12) : h(15, 40);
    return q(`Dans une division euclidienne par ${b}, le quotient et le reste sont **égaux**. Quel est le plus grand dividende possible ?`, (b - 1) * (b + 1), `Le reste est plus petit que ${b}, donc il vaut au plus $${b} - 1 = ${b - 1}$. Le quotient aussi. Le dividende est $${b} \\times ${b - 1} + ${b - 1} = ${m((b - 1) * (b + 1))}$.`);
  } },

  // ---------- Les nombres décimaux ----------
  { id: 'calcul-decimal', chapitre: DEC, type: 'automatisme', titre: 'Additionner et soustraire', generer(d) {
    const a = h(21, 99) / 10, b = d === 1 ? h(11, 20) / 10 : h(101, 209) / 100, x = d === 3 ? h(3, 20) + 10 : a;
    return h(0, 1) || d === 3 ? q(`Calcule $${m(x)} - ${m(b)}$.`, x - b, `On aligne les virgules : $${m(x)} - ${m(b)} = ${m(x - b)}$.`) : q(`Calcule $${m(a)} + ${m(b)}$.`, a + b, `On aligne les virgules : $${m(a)} + ${m(b)} = ${m(a + b)}$.`);
  } },
  { id: 'chiffre-dixiemes', chapitre: DEC, type: 'automatisme', titre: 'Le bon rang', generer(d) {
    const n = h(10001, 99999), x = n / 1000, rangs = [['dixièmes', 100], ['centièmes', 10], ['millièmes', 1]] as const, [nom, k] = parmi(d === 1 ? rangs.slice(0, 2) : rangs);
    if (d < 3) { const c = Math.floor(n / k) % 10; return q(`Dans ${t(x)}, quel est le **chiffre** des ${nom} ?`, c, `On lit après la virgule : dixièmes, centièmes, millièmes. Dans ${t(x)}, celui des ${nom} est ${c}.`); }
    const [nom2, k2] = parmi(rangs.slice(0, 2)), e = Math.floor(n / k2); return q(`Combien y a-t-il de ${nom2} **en tout** dans ${t(x)} ?`, e, `On garde tous les chiffres jusqu'au rang des ${nom2}, sans la virgule : ${t(e)}.`);
  } },
  { id: 'intercaler', chapitre: DEC, type: 'automatisme', titre: 'Entre deux nombres', generer(d) {
    const e = h(2, 30), a = h(1, 7), x = d === 1 ? e : d === 2 ? e + a / 10 : e + a / 10 + 0.02, pas = d === 1 ? 1 : d === 2 ? 0.1 : 0.01, y = x + pas, rep = r(x + (pas * h(2, 8)) / 10);
    return qcm(`Quel nombre est compris entre ${t(x)} et ${t(y)} ?`, t(rep), [t(r(y + pas / 2)), t(r(x - pas / 2)), t(r(y + pas))], `On écrit les nombres avec autant de chiffres après la virgule : ${t(rep)} est plus grand que ${t(x)} et plus petit que ${t(y)}.`);
  } },
  { id: 'pourcentage', chapitre: DEC, type: 'automatisme', titre: 'Pourcentages simples', generer(d) {
    const p = parmi(d === 1 ? [50, 10] : d === 2 ? [25, 20, 50, 10] : [75, 30, 5, 15]), n = 20 * h(2, 15), k = { 50: 2, 10: 10, 25: 4, 20: 5 }[p];
    return q(`Calcule ${p} % de ${n}.`, (n * p) / 100, k ? `${p} %, c'est diviser par ${k} : $${n} \\div ${k} = ${m((n * p) / 100)}$.` : `10 % de ${n}, c'est $${n} \\div 10 = ${m(n / 10)}$. ${p} % : $${m(n / 10)} \\times ${m(p / 10)} = ${m((n * p) / 100)}$.`);
  } },
  { id: 'convertir-longueur', chapitre: DEC, type: 'automatisme', titre: 'Convertir', generer(d) {
    const [u, v, k] = parmi(([[['m', 'cm', 100], ['cm', 'mm', 10], ['km', 'm', 1000]], [['cm', 'm', 0.01], ['g', 'kg', 0.001], ['cL', 'L', 0.01]], [['mm', 'm', 0.001], ['m', 'km', 0.001], ['kg', 'g', 1000], ['mL', 'L', 0.001]]] as [string, string, number][][])[d - 1]), x = k > 1 ? h(12, 990) / 100 : h(25, 4800);
    return q(`Convertis ${t(x)} ${u} en ${v}.`, x * k, k > 1 ? `1 ${u} = ${t(k)} ${v} : $${m(x)} \\times ${m(k)} = ${m(x * k)}$ ${v}.` : `1 ${v} = ${t(1 / k)} ${u} : $${m(x)} \\div ${m(1 / k)} = ${m(x * k)}$ ${v}.`, { unite: v });
  } },
  { id: 'graduation', chapitre: DEC, type: 'automatisme', titre: 'Sur une droite graduée', generer(d) {
    const e = h(2, 40), k = h(2, 9);
    if (d === 1) return fig(F.graduation(`${e}`, `${e + 1}`, 10, k), q(`Sur une droite graduée, l'intervalle entre ${e} et ${e + 1} est partagé en 10 parties égales. Quelle est l'abscisse de la graduation n° ${k} après ${e} ?`, e + k / 10, `Chaque partie vaut $1 \\div 10 = 0{,}1$. L'abscisse est $${e} + ${k} \\times 0{,}1 = ${m(e + k / 10)}$.`));
    if (d === 2) { const a = h(1, 8) / 10; return fig(F.graduation(t(e + a), t(e + a + 0.1), 10, k), q(`Sur une droite graduée, l'intervalle entre ${t(e + a)} et ${t(e + a + 0.1)} est partagé en 10 parties égales. Quelle est l'abscisse de la graduation n° ${k} après ${t(e + a)} ?`, e + a + k / 100, `Chaque partie vaut $0{,}1 \\div 10 = 0{,}01$. L'abscisse est $${m(e + a)} + ${k} \\times 0{,}01 = ${m(e + a + k / 100)}$.`)); }
    const n = parmi([4, 5]), j = h(1, n - 1); return fig(F.graduation(`${e}`, `${e + 1}`, n, j), q(`Sur une droite graduée, l'intervalle entre ${e} et ${e + 1} est partagé en ${n} parties égales. Quelle est l'abscisse de la graduation n° ${j} après ${e} ?`, e + j / n, `Chaque partie vaut $1 \\div ${n} = ${m(1 / n)}$. L'abscisse est $${e} + ${j} \\times ${m(1 / n)} = ${m(e + j / n)}$.`));
  } },
  { id: 'carburant', chapitre: DEC, type: 'probleme', titre: 'La consommation', generer(d) {
    const c = h(42, 78) / 10, k = h(2, 7), prix = parmi([1.6, 1.7, 1.8, 1.9]);
    if (d === 1) return q(`Une voiture consomme ${t(c)} L d'essence pour 100 km. Combien consomme-t-elle pour ${k * 100} km ?`, c * k, `${k * 100} km, c'est ${k} fois 100 km : $${m(c)} \\times ${k} = ${m(c * k)}$ L.`, { unite: 'L' });
    if (d === 2) return q(`Une voiture consomme ${t(c)} L d'essence pour 100 km. Combien consomme-t-elle pour ${k * 10} km ?`, (c * k) / 10, `Pour 10 km : $${m(c)} \\div 10 = ${m(c / 10)}$ L. Pour ${k * 10} km : $${m(c / 10)} \\times ${k} = ${m((c * k) / 10)}$ L.`, { unite: 'L' });
    return q(`Une voiture consomme ${t(c)} L d'essence pour 100 km. L'essence coûte ${t(prix)} € le litre. Combien coûte l'essence pour ${k * 100} km ?`, c * k * prix, `Essence : $${m(c)} \\times ${k} = ${m(c * k)}$ L. Prix : $${m(c * k)} \\times ${m(prix)} = ${m(c * k * prix)}$ €.`, { unite: '€' });
  } },
  { id: 'tirelire', chapitre: DEC, type: 'probleme', titre: 'La tirelire', generer(d) {
    const a = h(4, 18), b = h(3, 15), p = prenom(), T = 0.2 * a + 0.5 * b;
    if (d === 1) return q(`La tirelire de ${p} contient ${b} pièces de 0,50 €. Quelle somme cela fait-il ?`, 0.5 * b, `$${b} \\times 0{,}5 = ${m(0.5 * b)}$ €.`, { unite: '€' });
    if (d === 2) return q(`La tirelire de ${p} contient ${a} pièces de 0,20 € et ${b} pièces de 0,50 €. Quelle somme cela fait-il ?`, T, `$${a} \\times 0{,}2 + ${b} \\times 0{,}5 = ${m(0.2 * a)} + ${m(0.5 * b)} = ${m(T)}$ €.`, { unite: '€' });
    return q(`La tirelire de ${p} contient ${t(T)} €, en pièces de 0,20 € et de 0,50 €. Il y a ${b} pièces de 0,50 €. Combien y a-t-il de pièces de 0,20 € ?`, a, `Les pièces de 0,50 € font $${b} \\times 0{,}5 = ${m(0.5 * b)}$ €. Il reste $${m(T)} - ${m(0.5 * b)} = ${m(0.2 * a)}$ €. $${m(0.2 * a)} \\div 0{,}2 = ${a}$ pièces.`, { unite: 'pièces' });
  } },
  { id: 'panier', chapitre: DEC, type: 'probleme', titre: 'Le panier du marché', generer(d) {
    const v = h(3, 9) / 10, a = h(11, 28) / 10, b = h(105, 245) / 100;
    if (d === 1) return q(`Un panier vide pèse ${t(v)} kg. On y met ${t(a)} kg de pommes et ${t(b)} kg de poires. Combien pèse le panier rempli ?`, v + a + b, `$${m(v)} + ${m(a)} + ${m(b)} = ${m(v + a + b)}$ kg.`, { unite: 'kg' });
    if (d === 2) return q(`Un panier rempli pèse ${t(v + a + b)} kg. Il contient ${t(a)} kg de pommes, et des poires. Le panier vide pèse ${t(v)} kg. Quelle masse de poires contient-il ?`, b, `$${m(v + a + b)} - ${m(a)} - ${m(v)} = ${m(b)}$ kg.`, { unite: 'kg' });
    const k = h(2, 5), M = parmi([250, 350, 370, 450, 750]), P = M / 1000; return q(`Un panier contenant ${k} pots de confiture identiques pèse ${t(v + k * P)} kg. Vide, il pèse ${t(v)} kg. Quelle est la masse d'un pot, en **grammes** ?`, M, `Les ${k} pots pèsent $${m(v + k * P)} - ${m(v)} = ${m(k * P)}$ kg, soit $${m(k * P)} \\times 1\\,000 = ${m(k * M)}$ g. Un pot : $${m(k * M)} \\div ${k} = ${M}$ g.`, { unite: 'g' });
  } },
  { id: 'relais', chapitre: DEC, type: 'probleme', titre: 'La course de relais', generer(d) {
    const T = [0, 1, 2, 3].map(() => h(1105, 1395) / 100), s = r(T[0] + T[1] + T[2] + T[3]);
    if (d === 1) return q(`Deux nageuses se relaient. Leurs temps sont ${t(T[0])} s et ${t(T[1])} s. Quel est le temps total ?`, T[0] + T[1], `$${m(T[0])} + ${m(T[1])} = ${m(T[0] + T[1])}$ s.`, { unite: 's' });
    if (d === 2) return q(`Une équipe de quatre coureurs termine un relais en ${t(s)} s. Les trois premiers ont mis ${t(T[0])} s, ${t(T[1])} s et ${t(T[2])} s. Combien de temps a mis le quatrième ?`, T[3], `Les trois premiers : $${m(T[0])} + ${m(T[1])} + ${m(T[2])} = ${m(T[0] + T[1] + T[2])}$ s. Le quatrième : $${m(s)} - ${m(T[0] + T[1] + T[2])} = ${m(T[3])}$ s.`, { unite: 's' });
    const e = h(12, 95) / 100; return q(`Une équipe termine un relais en ${t(s)} s. Le record est de ${t(r(s - e))} s. De combien de **centièmes** de seconde l'équipe a-t-elle manqué le record ?`, e * 100, `Écart : $${m(s)} - ${m(s - e)} = ${m(e)}$ s. Dans une seconde, il y a 100 centièmes : $${m(e)} \\times 100 = ${m(e * 100)}$ centièmes.`, { unite: 'centièmes' });
  } },
  { id: 'deux-additions', chapitre: DEC, type: 'ouvert', titre: 'Deux tickets de caisse', generer(d) {
    const a = h(d === 1 ? 4 : 21, d === 1 ? 9 : 79) / (d === 1 ? 1 : 10), b = h(11, 29) / 10, k = d === 3 ? 3 : 2, [x, y] = parmi([['sandwich', 'jus'], ['magazine', 'stylo'], ['livre', 'stylo']]);
    return q(`${k} ${x}s et un ${y} coûtent ${t(k * a + b)} €. Un ${x} et un ${y} coûtent ${t(a + b)} €. Quel est le prix du ${y} ?`, b, `La différence entre les deux tickets correspond à ${k - 1} ${x}${k > 2 ? 's' : ''} : $${m(k * a + b)} - ${m(a + b)} = ${m((k - 1) * a)}$ €${k > 2 ? `, donc un ${x} coûte $${m(2 * a)} \\div 2 = ${m(a)}$ €` : ''}. Le ${y} coûte $${m(a + b)} - ${m(a)} = ${m(b)}$ €.`, { unite: '€' });
  } },
  { id: 'rebonds', chapitre: DEC, type: 'ouvert', titre: 'La balle rebondissante', generer(d) {
    const H = parmi([2, 4, 6, 10, 12]), n = d + 1, haut = H / 2 ** n, etapes = Array.from({ length: n }, (_, i) => m(H / 2 ** (i + 1)));
    if (d < 3) return q(`On lâche une balle d'une hauteur de ${H} m. À chaque rebond, elle remonte à la moitié de la hauteur précédente. À quelle hauteur remonte-t-elle après ${n} rebonds ?`, haut, `On divise par 2 à chaque rebond : $${etapes.join('$, puis $')}$ m.`, { unite: 'm' });
    const L = H + 2 * (H / 2) + 2 * (H / 4); return q(`On lâche une balle d'une hauteur de ${H} m. À chaque rebond, elle remonte à la moitié de la hauteur précédente. Quelle distance a-t-elle parcourue en tout quand elle touche le sol pour la **troisième** fois ?`, L, `Elle descend de ${H} m, monte puis descend de ${t(H / 2)} m, monte puis descend de ${t(H / 4)} m : $${H} + 2 \\times ${m(H / 2)} + 2 \\times ${m(H / 4)} = ${m(L)}$ m.`, { unite: 'm' });
  } },
  { id: 'escargot', chapitre: DEC, type: 'ouvert', titre: "L'escargot", generer(d) {
    const nuit = h(2, 9) / 10, net = parmi([0.5, 1]), jour = r(net + nuit), n = h(3, 4 + 3 * d), H = r((n - 1) * net + jour);
    return q(`Un escargot grimpe à un mur de ${t(H)} m. Chaque jour, il monte de ${t(jour)} m. Chaque nuit, il redescend de ${t(nuit)} m. Pendant quel jour arrive-t-il en haut ? (Écris le numéro du jour.)`, n, `En un jour et une nuit, il gagne $${m(jour)} - ${m(nuit)} = ${m(net)}$ m. Le dernier jour, il monte de ${t(jour)} m et ne redescend pas. Avant ce jour, il lui faut $${m(H)} - ${m(jour)} = ${m(H - jour)}$ m, soit $${m(H - jour)} \\div ${m(net)} = ${n - 1}$ jours. Il arrive le jour n° ${n}.`);
  } },

  // ---------- Les angles ----------
  { id: 'nommer-angle', chapitre: ANG, type: 'automatisme', titre: 'Sommet et côtés', generer(d) {
    const [A, B, C] = lettres(3), nom = `$\\widehat{${A}${B}${C}}$`;
    if (d === 1) return fig(F.angleNomme(A, B, C), qcm(`Quel est le sommet de l'angle ${nom} ?`, B, [A, C], `Le sommet est la lettre du milieu : ${B}.`));
    if (d === 2) return fig(F.angleNomme(A, B, C), qcm(`Quels sont les côtés de l'angle ${nom} ?`, `[${B}${A}) et [${B}${C})`, [`[${A}${B}) et [${C}${B})`, `[${A}${C}) et [${B}${C})`], `Les côtés sont les demi-droites qui partent du sommet ${B} : [${B}${A}) et [${B}${C}).`));
    return fig(F.angleNomme(A, B, C), qcm(`Quel est un autre nom de l'angle ${nom} ?`, `${C}${B}${A}`, [`${B}${A}${C}`, `${A}${C}${B}`, `${C}${A}${B}`], `Le sommet ${B} doit rester au milieu : on peut échanger les deux autres lettres, ${C}${B}${A}.`));
  } },
  { id: 'opposes-sommet', chapitre: ANG, type: 'automatisme', titre: 'Deux droites qui se coupent', generer(d) {
    const a = h(20, 160), b = 180 - a;
    if (a === 90) return this.generer(d);
    if (d === 1) return fig(F.secantes(a, `${a}°`, '?', true), q(`Deux droites se coupent. Un des angles mesure ${a}°. Combien mesure l'angle qui lui est **opposé par le sommet** ?`, a, `Deux angles opposés par le sommet ont la même mesure : ${a}°.`, { unite: '°' }));
    if (d === 2) return fig(F.secantes(a, `${a}°`, '?', false), q(`Deux droites se coupent. Un des angles mesure ${a}°. Combien mesure un angle **voisin** ?`, b, `Les deux angles voisins forment un angle plat : $180 - ${a} = ${b}$°.`, { unite: '°' }));
    return q(`Deux droites se coupent et forment quatre angles. L'un d'eux mesure ${a}°. Quelle est la mesure du plus **grand** des quatre ?`, Math.max(a, b), `Les angles voisins mesurent $180 - ${a} = ${b}$°, et les angles opposés sont égaux. Il y a donc deux angles de ${a}° et deux de ${b}°. Le plus grand mesure ${Math.max(a, b)}°.`, { unite: '°' });
  } },
  { id: 'tours', chapitre: ANG, type: 'automatisme', titre: 'Des tours et des angles', generer(d) {
    const [nom, x, calcul] = parmi(([[['un quart de tour', 90, '360 \\div 4 = 90'], ['un demi-tour', 180, '360 \\div 2 = 180']], [['trois quarts de tour', 270, '3 \\times 90 = 270'], ['un tiers de tour', 120, '360 \\div 3 = 120'], ['un huitième de tour', 45, '360 \\div 8 = 45']], [['deux tiers de tour', 240, '2 \\times 120 = 240'], ['un sixième de tour', 60, '360 \\div 6 = 60'], ['cinq sixièmes de tour', 300, '5 \\times 60 = 300'], ['trois huitièmes de tour', 135, '3 \\times 45 = 135']]] as [string, number, string][][])[d - 1]);
    return fig(F.tour(x), q(`Quelle est la mesure de l'angle correspondant à ${nom} ?`, x, `Un tour complet mesure 360° : $${calcul}$°.`, { unite: '°' }));
  } },
  { id: 'mesure-possible', chapitre: ANG, type: 'automatisme', titre: 'Une mesure possible', generer(d) {
    const x = h(12, d === 3 ? 89 : 80), y = h(d === 3 ? 91 : 100, d === 3 ? 179 : 170), a = h(0, 1);
    return qcm(`Lequel de ces nombres peut être la mesure d'un angle **${a ? 'aigu' : 'obtus'}** ?`, `${a ? x : y}°`, [`${a ? y : x}°`, '90°', '180°'], a ? `Un angle aigu mesure entre 0° et 90° : c'est ${x}°.` : `Un angle obtus mesure entre 90° et 180° : c'est ${y}°.`);
  } },
  { id: 'aiguille', chapitre: ANG, type: 'probleme', titre: "L'aiguille des minutes", generer(d) {
    const n = 5 * h(1, 11);
    if (d === 1) return fig(F.horloge(0, n, 6 * n), q(`De quel angle tourne la grande aiguille d'une horloge en ${n} minutes ?`, 6 * n, `En 60 minutes, elle fait un tour de 360°, donc $360 \\div 60 = 6$° par minute. En ${n} minutes : $${n} \\times 6 = ${6 * n}$°.`, { unite: '°' }));
    if (d === 2) return q(`La grande aiguille d'une horloge a tourné de ${6 * n}°. Combien de minutes se sont écoulées ?`, n, `Elle tourne de $360 \\div 60 = 6$° par minute : $${6 * n} \\div 6 = ${n}$ minutes.`, { unite: 'minutes' });
    const k = 2 * h(5, 55); return q(`De quel angle tourne la **petite** aiguille d'une horloge en ${k} minutes ?`, k / 2, `Elle avance de $360 \\div 12 = 30$° par heure, donc de $30 \\div 60 = 0{,}5$° par minute. En ${k} minutes : $${k} \\times 0{,}5 = ${k / 2}$°.`, { unite: '°' });
  } },
  { id: 'eventail', chapitre: ANG, type: 'probleme', titre: "L'éventail", generer(d) {
    const n = h(4, 9), a = h(12, 20);
    if (d === 1) return fig(F.eventail(n, a, `${a}°`, '?'), q(`Un éventail ouvert est formé de ${n} plis identiques. Chaque pli forme un angle de ${a}°. Quel est l'angle total de l'éventail ?`, n * a, `$${n} \\times ${a} = ${n * a}$°.`, { unite: '°' }));
    if (d === 2) return fig(F.eventail(n, a, '?', `${n * a}°`), q(`Un éventail ouvert forme un angle de ${n * a}°. Il a ${n} plis identiques. Quel est l'angle d'un pli ?`, a, `$${n * a} \\div ${n} = ${a}$°.`, { unite: '°' }));
    return fig(F.eventail(n, a, '?', `${n * a}°`), q(`Un éventail a ${n + 1} branches, et l'angle est le même entre deux branches qui se suivent. Il forme un angle total de ${n * a}°. Quel est l'angle entre deux branches qui se suivent ?`, a, `Entre ${n + 1} branches, il y a $${n + 1} - 1 = ${n}$ espaces : $${n * a} \\div ${n} = ${a}$°.`, { unite: '°' }));
  } },
  { id: 'boussole', chapitre: ANG, type: 'probleme', titre: 'Le robot', generer(d) {
    const a = h(25, 140), b = h(20, 110);
    if (d === 1) return q(`Un robot tourne de ${a}°, puis de ${b}° dans le même sens. De quel angle a-t-il tourné en tout ?`, a + b, `$${a} + ${b} = ${a + b}$°.`, { unite: '°' });
    if (d === 2) return q(`Un robot tourne de ${a}°, puis de ${b}° dans le même sens. De quel angle doit-il encore tourner pour avoir fait un tour complet ?`, 360 - a - b, `Un tour complet mesure 360° : $360 - ${a} - ${b} = ${360 - a - b}$°.`, { unite: '°' });
    const k = parmi([15, 20, 24, 30, 36, 40, 45]); return q(`Un robot avance de 1 m, tourne de ${k}°, et recommence toujours dans le même sens. Après combien de mètres sera-t-il revenu dans sa direction de départ pour la première fois ?`, 360 / k, `Il doit faire un tour complet : $360 \\div ${k} = ${360 / k}$ rotations, donc ${360 / k} m.`, { unite: 'm' });
  } },
  { id: 'polygone', chapitre: ANG, type: 'ouvert', titre: 'La somme des angles', generer(d) {
    const [n, nom] = parmi(([[[4, 'quadrilatère']], [[5, 'pentagone'], [6, 'hexagone']], [[8, 'octogone'], [10, 'décagone'], [12, 'polygone à 12 côtés'], [7, 'heptagone']]] as [number, string][][])[d - 1]), a = h(70, 110), b = h(60, 100), c = h(65, 105);
    if (d === 1) return fig(F.quadrilatere([`${a}°`, `${b}°`, `${c}°`, '?']), q(`Un quadrilatère a trois angles de ${a}°, ${b}° et ${c}°. Combien mesure le quatrième ? (Aide-toi d'une diagonale.)`, 360 - a - b - c, `Une diagonale partage le quadrilatère en deux triangles : la somme des angles est $2 \\times 180 = 360$°. Le quatrième mesure $360 - ${a} - ${b} - ${c} = ${360 - a - b - c}$°.`, { unite: '°' }));
    return fig(F.polygone(n, d === 2), q(`En traçant toutes les diagonales à partir d'un sommet, on découpe un ${nom} (${n} côtés) en triangles. Quelle est la somme de ses angles ?`, (n - 2) * 180, `On obtient $${n} - 2 = ${n - 2}$ triangles. Chacun a une somme de 180° : $${n - 2} \\times 180 = ${m((n - 2) * 180)}$°.`, { unite: '°' }));
  } },
  { id: 'isocele-deux-cas', chapitre: ANG, type: 'ouvert', titre: 'Un triangle isocèle', generer(d) {
    const a = 2 * h(12, 28), base = 180 - 2 * a, somm = (180 - a) / 2;
    if (d === 1) return fig(F.triangle([base, a, a], { angles: ['?', `${a}°`, `${a}°`], egaux: true }), q(`Un triangle isocèle a deux angles égaux de ${a}°. Combien mesure le troisième ?`, base, `$180 - 2 \\times ${a} = ${base}$°.`, { unite: '°' }));
    if (d === 2) return q(`Un triangle isocèle a un angle de ${a}°. On ne sait pas lequel. Quelle est la plus **grande** mesure possible pour un autre de ses angles ?`, Math.max(base, somm), `Premier cas : ${a}° est l'un des deux angles égaux, et le dernier mesure $180 - 2 \\times ${a} = ${base}$°. Deuxième cas : ${a}° est l'angle au sommet, et les autres mesurent $(180 - ${a}) \\div 2 = ${somm}$°. La plus grande mesure est ${Math.max(base, somm)}°.`, { unite: '°' });
    const x = h(20, 40); return fig(F.bissectrice(x), q(`Dans un triangle ABC, AB = AC et l'angle $\\widehat{ABC}$ mesure ${2 * x}°. La bissectrice de $\\widehat{ABC}$ coupe [AC] en D. Combien mesure l'angle $\\widehat{BDC}$ ?`, 180 - 3 * x, `Le triangle est isocèle : $\\widehat{ACB}$ mesure aussi ${2 * x}°. La bissectrice donne $${2 * x} \\div 2 = ${x}$° pour $\\widehat{DBC}$. Dans le triangle BDC : $180 - ${2 * x} - ${x} = ${180 - 3 * x}$°.`, { unite: '°' }));
  } },
];
