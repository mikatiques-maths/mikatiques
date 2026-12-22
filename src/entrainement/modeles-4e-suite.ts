// Suite des modèles d'exercices de quatrième. d : difficulté choisie (1, 2 ou 3).
import { fig, dix, frac, h, m, melanger, parmi, pgcd, ppcm, prenom, q, qcm, r, rel, t, type Modele } from './outils.ts';
import * as F from './figures.ts';

const REL = '4e-les-nombres-relatifs', PUI = '4e-les-puissances', AIR = '4e-aires-et-perimetres', ARI = '4e-arithmetique', FRA = '4e-les-fractions';
const texte = { texte: true };
const nonNul = (min: number, max: number) => { let x = 0; while (!x) x = h(min, max); return x; };
const relatif = (d: number) => (d === 1 ? nonNul(-12, 12) : d === 2 ? nonNul(-50, 50) : nonNul(-99, 99) / 10);
const premier = (n: number) => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return n > 1; };
const facteurs = (n: number) => { const l = []; for (let i = 2; n > 1; i++) while (n % i === 0) { l.push(i); n /= i; } return l; };
const diviseurs = (n: number) => { const l = []; for (let i = 1; i <= n; i++) if (n % i === 0) l.push(i); return l; };
const f = (a: number, b: number) => { const g = pgcd(Math.abs(a), b); return b === g ? `${a / g}` : `${a / g}/${b / g}`; };
/** Somme écrite sans parenthèses : -7 + 12 - 3. */
const suite = (l: number[]) => l.map((x, i) => (i ? (x < 0 ? ' - ' : ' + ') + m(Math.abs(x)) : m(x))).join('');

export const MODELES_4E_SUITE: Modele[] = [
  // ---------- Les nombres relatifs ----------
  { id: 'oppose', chapitre: REL, type: 'automatisme', titre: "L'opposé", generer(d) {
    const a = relatif(d);
    if (d < 3) return q(`Quel est l'opposé de ${t(a)} ?`, -a, `L'opposé a la même distance à zéro et le signe contraire : c'est ${t(-a)}.`, texte);
    const b = relatif(2); if (a + b === 0) return this.generer(d);
    return q(`Quel est l'opposé de la somme $${rel(a)} + ${rel(b)}$ ?`, -(a + b), `$${rel(a)} + ${rel(b)} = ${m(a + b)}$. Son opposé est ${t(-(a + b))}.`, texte);
  } },
  { id: 'plus-petit-relatif', chapitre: REL, type: 'automatisme', titre: 'Le plus petit', generer(d) {
    const l = d === 1 ? melanger([-12, -9, -7, -4, -2, 1, 3, 5, 8]).slice(0, 3) : d === 2 ? melanger([-31, -30, -13, -3, -1, 0, 13]).slice(0, 4) : melanger([-2.5, -2.45, -2.51, -2.05, -2.4, 2.4]).slice(0, 4), min = Math.min(...l);
    return qcm('Quel est le plus **petit** de ces nombres ?', t(min), l.map(t), `Entre deux nombres négatifs, le plus petit est celui qui est le plus loin de zéro. Le plus petit est ${t(min)}.`);
  } },
  { id: 'trou-relatifs', chapitre: REL, type: 'automatisme', titre: 'Somme à trou', generer(d) {
    const a = relatif(d), b = relatif(d);
    return q(`Complète : $${rel(a)} + ? = ${m(a + b)}$`, b, `On soustrait le terme connu : $${m(a + b)} - ${rel(a)} = ${m(a + b)} + ${rel(-a)} = ${m(b)}$.`, texte);
  } },
  { id: 'chaine-relatifs', chapitre: REL, type: 'automatisme', titre: 'Un calcul en chaîne', generer(d) {
    const l = Array.from({ length: d + 2 }, () => nonNul(-15, 15)), pos = l.filter((x) => x > 0).reduce((a, b) => a + b, 0), neg = l.filter((x) => x < 0).reduce((a, b) => a + b, 0);
    if (!pos || !neg) return this.generer(d);
    return q(`Calcule $${suite(l)}$.`, pos + neg, `On regroupe les nombres positifs (${pos}) et les nombres négatifs (${t(neg)}) : $${pos} + ${rel(neg)} = ${pos + neg}$.`, texte);
  } },
  { id: 'altitudes', chapitre: REL, type: 'probleme', titre: 'Du sommet au fond', generer(d) {
    const a = h(4, 60) * 10, b = h(2, 30) * 10, [haut, bas] = parmi([['Un oiseau vole', 'un poisson nage'], ['Un drone vole', 'un sous-marin se trouve'], ['Un phare culmine', 'une épave repose']]);
    if (d === 1) return q(`${haut} à ${a} m au-dessus de la mer, et ${bas} à ${b} m sous le niveau de la mer. Quelle est la différence d'altitude ?`, a + b, `Les altitudes sont ${a} et ${t(-b)} : $${a} - (-${b}) = ${a + b}$ m.`, { unite: 'm' });
    if (d === 2) return q(`Un plongeur est à l'altitude ${t(-b)} m. Il descend de ${b + 10} m, puis remonte de ${b / 2} m. À quelle altitude est-il ?`, -b - (b + 10) + b / 2, `$${m(-b)} - ${b + 10} + ${m(b / 2)} = ${m(-b - (b + 10) + b / 2)}$ m.`, { unite: 'm', ...texte });
    const c = h(3, 9) * 10; if (a - b < 20) return this.generer(d);
    return q(`Un sous-marin est à l'altitude ${t(-(b + c))} m. Il est ${c} m plus bas qu'une épave. L'épave est à ${a} m d'écart d'altitude avec le haut d'un phare. Quelle est l'altitude du haut du phare ?`, a - b, `L'épave est à $${m(-(b + c))} + ${c} = ${m(-b)}$ m. Le haut du phare est plus haut : $${m(-b)} + ${a} = ${m(a - b)}$ m.`, { unite: 'm', ...texte });
  } },
  { id: 'jeu-points', chapitre: REL, type: 'probleme', titre: 'Le jeu de points', generer(d) {
    const p = prenom(), l = Array.from({ length: d + 2 }, () => nonNul(-12, 12)), s = l.reduce((a, b) => a + b, 0), liste = (x: number[]) => x.map((y) => (y > 0 ? '+' : '') + t(y)).join(' ; ');
    if (d < 3) return q(`À un jeu, ${p} obtient ces scores : ${liste(l)}. Quel est son total ?`, s, `$${l.map(rel).join(' + ')} = ${s}$.`, { unite: 'points', ...texte });
    const x = l[l.length - 1], debut = l.slice(0, -1), sd = s - x;
    return q(`À un jeu, ${p} a obtenu ces scores : ${liste(debut)}. Après une dernière partie, le total est ${t(s)}. Quel est le score de la dernière partie ?`, x, `Total avant : $${debut.map(rel).join(' + ')} = ${sd}$. Dernière partie : $${s} - ${rel(sd)} = ${x}$.`, { unite: 'points', ...texte });
  } },
  { id: 'decalage', chapitre: REL, type: 'probleme', titre: 'Le décalage horaire', generer(d) {
    const villes: [string, number][] = [['New York', -5], ['Montréal', -5], ['Londres', 0], ['Dubaï', 4], ['Tokyo', 9], ['Rio de Janeiro', -3], ['Mexico', -6], ['Bangkok', 7]], [[A, a], [B, b]] = melanger(villes).slice(0, 2), ec = b - a, sg = (x: number) => (x < 0 ? '' : '+') + t(x);
    if (!ec) return this.generer(d);
    const debut = `En hiver, l'heure de ${A} est UTC ${sg(a)} et celle de ${B} est UTC ${sg(b)}.`;
    if (d === 1) return q(`${debut} Combien d'heures de décalage y a-t-il entre les deux villes ?`, Math.abs(ec), `$${Math.max(a, b)} - ${rel(Math.min(a, b))} = ${Math.abs(ec)}$ heures.`, { unite: 'h' });
    const H = ec > 0 ? h(1, 23 - ec) : h(1 - ec, 22), dur = h(1, 3);
    if (d === 2) return q(`${debut} Il est ${H} h à ${A}. Quelle heure est-il à ${B} ?`, H + ec, `Décalage : $${b} - ${rel(a)} = ${ec}$ heures. À ${B}, il est $${H} + ${rel(ec)} = ${H + ec}$ h.`, { unite: 'h' });
    if (H + ec + dur > 23) return this.generer(d);
    return q(`${debut} Un appel vidéo commence à ${H} h, heure de ${A}, et dure ${dur} h. À quelle heure se termine-t-il, à l'heure de ${B} ?`, H + ec + dur, `Décalage : $${b} - ${rel(a)} = ${ec}$ heures. L'appel commence à $${H} + ${rel(ec)} = ${H + ec}$ h à ${B}, et se termine à $${H + ec} + ${dur} = ${H + ec + dur}$ h.`, { unite: 'h' });
  } },
  { id: 'ascenseur', chapitre: REL, type: 'probleme', titre: "L'ascenseur", generer(d) {
    const a = h(-4, 6), b = h(3, 9), c = h(4, 12), fin = a + b - c, et = (x: number) => (x ? `l'étage ${t(x)}` : "l'étage 0");
    if (d < 3) return q(`Un ascenseur part de ${et(a)}. Il monte de ${b} étages${d === 1 ? '' : `, puis descend de ${c} étages`}. À quel étage arrive-t-il ?`, d === 1 ? a + b : fin, d === 1 ? `$${a} + ${b} = ${a + b}$.` : `$${a} + ${b} - ${c} = ${fin}$.`, texte);
    return q(`Un ascenseur monte de ${b} étages, puis descend de ${c} étages. Il arrive à ${et(fin)}. De quel étage est-il parti ?`, a, `On fait le trajet à l'envers : $${fin} + ${c} - ${b} = ${a}$.`, texte);
  } },
  { id: 'carre-magique', chapitre: REL, type: 'ouvert', titre: 'Le carré magique', generer(d) {
    const c = h(-6, 6), a = nonNul(-5, 5), b = nonNul(-7, 7); if (Math.abs(a) === Math.abs(b) || b === 2 * a || a === 2 * b || b === -2 * a || a === -2 * b) return this.generer(d);
    const [x, y] = [c - a, c + a + b], z = c - b, S = 3 * c; // première ligne : somme 3c
    if (d === 1) return q(`Dans un carré magique, chaque ligne, chaque colonne et chaque diagonale a la même somme. Ici, cette somme est ${t(S)}. La première ligne contient ${t(x)}, puis ${t(y)}. Quel est le troisième nombre de cette ligne ?`, z, `$${m(S)} - ${rel(x)} - ${rel(y)} = ${m(z)}$.`, texte);
    if (d === 2) return q(`Dans un carré magique de 3 cases sur 3, chaque ligne, chaque colonne et chaque diagonale a la même somme. La première ligne est ${t(x)} ; ${t(y)} ; ${t(z)}. Une diagonale commence par ${t(x)}, puis contient ${t(c)} au centre. Quel nombre la termine ?`, S - x - c, `Somme commune : $${rel(x)} + ${rel(y)} + ${rel(z)} = ${m(S)}$. Le dernier nombre est $${m(S)} - ${rel(x)} - ${rel(c)} = ${m(S - x - c)}$.`, texte);
    return q(`Dans un carré magique de 3 cases sur 3, chaque ligne, chaque colonne et chaque diagonale a la même somme. La première ligne est ${t(x)} ; ${t(y)} ; ${t(z)}. On sait que la somme commune vaut toujours trois fois le nombre du centre. Quel est le nombre qui se trouve juste **sous** le centre ?`, S - y - c, `Somme : $${rel(x)} + ${rel(y)} + ${rel(z)} = ${m(S)}$. Centre : $${m(S)} \\div 3 = ${m(c)}$. Dans la colonne du milieu : $${m(S)} - ${rel(y)} - ${rel(c)} = ${m(S - y - c)}$.`, texte);
  } },
  { id: 'suite-relatifs', chapitre: REL, type: 'ouvert', titre: 'La suite logique', generer(d) {
    const a = h(5, 30), s = h(3, 9), n = d === 1 ? 5 : d === 2 ? h(9, 15) : 0, l = [a, a - s, a - 2 * s, a - 3 * s].map(t).join(' ; ');
    if (d < 3) return q(`Une suite de nombres commence par ${l}. Elle continue de la même façon. Quel est le ${n}e nombre ?`, a - (n - 1) * s, `On retire ${s} à chaque fois. Pour arriver au ${n}e nombre, on le fait $${n} - 1 = ${n - 1}$ fois : $${a} - ${n - 1} \\times ${s} = ${m(a - (n - 1) * s)}$.`, texte);
    const k = Math.floor(a / s) + 1; return q(`Une suite de nombres commence par ${l}. Elle continue de la même façon. Quel est le premier nombre **négatif** de la suite ?`, a - k * s, `On retire ${s} à chaque fois. $${a} - ${k - 1} \\times ${s} = ${m(a - (k - 1) * s)}$ n'est pas négatif, et le suivant est $${a} - ${k} \\times ${s} = ${m(a - k * s)}$.`, texte);
  } },
  { id: 'entiers-entre', chapitre: REL, type: 'ouvert', titre: 'Combien de nombres entiers ?', generer(d) {
    const a = h(3, 10 * d), b = h(3, 10 * d);
    if (d < 3) return q(`Combien y a-t-il de nombres **entiers** strictement compris entre ${t(-a)} et ${b} ? N'oublie pas zéro.`, a + b - 1, `Il y a $${a} - 1 = ${a - 1}$ entiers négatifs, $${b} - 1 = ${b - 1}$ positifs, et zéro : $${a - 1} + ${b - 1} + 1 = ${a + b - 1}$.`, { unite: 'entiers' });
    const c = a + h(1, 5), l = Array.from({ length: c - a }, (_, i) => a + 1 + i), s = l.reduce((x, y) => x + y, 0);
    return q(`On additionne **tous** les nombres entiers de ${t(-a)} à ${c}. Quel est le résultat ?`, s, `Chaque nombre de ${t(-a)} à ${a} s'annule avec son opposé. Il reste ${l.length > 1 ? `$${l.join(' + ')} = ${s}$` : s}.`);
  } },

  // ---------- Les puissances ----------
  { id: 'notation-puissance', chapitre: PUI, type: 'automatisme', titre: "Trouver l'exposant", generer(d) {
    const a = h(2, 9), n = h(3, 6);
    if (d === 1) return q(`Complète : $${Array(n).fill(a).join(' \\times ')} = ${a}^{?}$`, n, `Il y a ${n} facteurs égaux à ${a} : l'exposant est ${n}.`);
    if (d === 2) { const b = h(2, 5), k = b === 2 ? h(3, 7) : h(2, 4), v = b ** k; return q(`Complète : $${m(v)} = ${b}^{?}$`, k, `$${m(v)} = ${Array(k).fill(b).join(' \\times ')} = ${b}^{${k}}$ : l'exposant est ${k}.`); }
    const x = h(2, 6), y = h(2, 6); return q(`Complète : $10^{${x}} \\times 10^{${y}} = 10^{?}$`, x + y, `Il y a ${x} facteurs 10, puis ${y} autres : $10^{${x}} \\times 10^{${y}} = 10^{${x + y}}$. L'exposant est ${x + y}.`);
  } },
  { id: 'carre-parfait', chapitre: PUI, type: 'automatisme', titre: 'Les carrés parfaits', generer(d) {
    const a = d === 1 ? h(2, 9) : d === 2 ? h(10, 15) : h(2, 9) * 10;
    return h(0, 1) ? q(`Quel est le carré de ${a} ?`, a * a, `$${a}^2 = ${a} \\times ${a} = ${m(a * a)}$.`) : q(`Quel nombre positif a pour carré ${t(a * a)} ?`, a, `$${a}^2 = ${a} \\times ${a} = ${m(a * a)}$, donc c'est ${a}.`);
  } },
  { id: 'prefixes', chapitre: PUI, type: 'automatisme', titre: 'Les préfixes', generer(d) {
    const [u, v, n] = parmi(([[['un kilomètre', 'mètres', 3], ['un kilogramme', 'grammes', 3], ['un mégawatt', 'watts', 6]], [['un millimètre', 'mètres', -3], ['un gigaoctet', 'octets', 9], ['un micromètre', 'mètres', -6], ['un milligramme', 'grammes', -3]], [['un nanomètre', 'mètres', -9], ['un téraoctet', 'octets', 12], ['un gigaoctet', 'mégaoctets', 3], ['un kilomètre', 'millimètres', 6]]] as [string, string, number][][])[d - 1]);
    return q(`Complète : ${u} vaut $10^{?}$ ${v}.`, n, `kilo : $10^3$ ; méga : $10^6$ ; giga : $10^9$ ; téra : $10^{12}$ ; milli : $10^{-3}$ ; micro : $10^{-6}$ ; nano : $10^{-9}$. ${u[0].toUpperCase() + u.slice(1)} vaut $10^{${n}}$ ${v} : l'exposant est ${t(n)}.`, texte);
  } },
  { id: 'comparer-scientifique', chapitre: PUI, type: 'automatisme', titre: 'Comparer de grands nombres', generer(d) {
    const e = d === 3 ? -h(4, 8) : h(4, 9), a = h(11, 45) / 10, b = h(51, 98) / 10, A = `${t(b)} × ${dix(e)}`, B = `${t(a)} × ${dix(e + 1)}`, grand = d === 1 ? A : B, autre = d === 1 ? `${t(a)} × ${dix(e)}` : A;
    return qcm('Quel est le plus grand de ces deux nombres ?', grand, [autre], d === 1 ? `Les puissances de 10 sont les mêmes : on compare ${t(a)} et ${t(b)}. Le plus grand est ${grand}.` : `Ils sont en écriture scientifique : on compare d'abord les exposants, ${t(e)} et ${t(e + 1)}. Le plus grand est ${grand}.`);
  } },
  { id: 'lumiere', chapitre: PUI, type: 'probleme', titre: 'La vitesse de la lumière', generer(d) {
    const s = h(2, 9), k = h(2, 6);
    if (d === 1) return q(`La lumière parcourt environ $3 \\times 10^5$ km en une seconde. Quelle distance parcourt-elle en ${s} secondes ?`, 300000 * s, `$3 \\times 10^5 = 300\\,000$ km. $300\\,000 \\times ${s} = ${m(300000 * s)}$ km.`, { unite: 'km' });
    if (d === 2) return q(`La lumière parcourt environ $3 \\times 10^5$ km en une seconde. Combien de secondes met-elle pour parcourir $${m(3 * k)} \\times 10^6$ km ?`, k * 10, `$${m(3 * k)} \\div 3 = ${k}$ et $10^6 \\div 10^5 = 10$ : $${k} \\times 10 = ${k * 10}$ secondes.`, { unite: 's' });
    return q(`La lumière parcourt environ $3 \\times 10^8$ m en une seconde. Une sonde se trouve à $${m(1.8 * k)} \\times 10^{10}$ m de la Terre. Combien de **minutes** met un signal lumineux pour nous parvenir ?`, k, `$${m(1.8 * k)} \\div 3 = ${m(0.6 * k)}$ et $10^{10} \\div 10^8 = 100$ : $${m(0.6 * k)} \\times 100 = ${60 * k}$ secondes. $${60 * k} \\div 60 = ${k}$ minutes.`, { unite: 'minutes' });
  } },
  { id: 'petites-choses', chapitre: PUI, type: 'probleme', titre: "L'infiniment petit", generer(d) {
    const [nom, a, e] = parmi([['Une bactérie', 2, -6], ['Un globule rouge', 8, -6], ['Un grain de pollen', 4, -5], ['Un cheveu', 5, -5]] as [string, number, number][]), k = h(2, 9);
    if (d === 1) return q(`${nom} mesure environ $${a} \\times 10^{${e}}$ m de large. Combien cela fait-il en micromètres ? (1 mètre vaut $10^6$ micromètres.)`, a * 10 ** (e + 6), `$${a} \\times 10^{${e}} \\times 10^6 = ${m(a * 10 ** (e + 6))}$ micromètres.`, { unite: 'µm' });
    if (d === 2) return q(`${nom} mesure environ $${a} \\times 10^{${e}}$ m de large. On en aligne $${k} \\times 10^4$ côte à côte. Quelle est la longueur de la file, en mètres ?`, r(a * k * 10 ** (e + 4)), `$${a} \\times ${k} = ${a * k}$ et $10^{${e}} \\times 10^4 = 10^{${e + 4}}$ : $${a * k} \\times ${m(10 ** (e + 4))} = ${m(a * k * 10 ** (e + 4))}$ m.`, { unite: 'm' });
    return q(`${nom} mesure environ $${a} \\times 10^{${e}}$ m de large. Combien faut-il en aligner pour obtenir ${t(a * k)} **millimètres** ?`, k * 10 ** (-e - 3), `${t(a * k)} mm, c'est $${a * k} \\times 10^{-3}$ m. $${a * k} \\div ${a} = ${k}$ et $10^{-3} \\div 10^{${e}} = 10^{${-3 - e}}$ : $${k} \\times ${m(10 ** (-3 - e))} = ${m(k * 10 ** (-3 - e))}$.`);
  } },
  { id: 'messages', chapitre: PUI, type: 'probleme', titre: 'La chaîne de messages', generer(d) {
    const k = h(3, 5), n = h(3, 5);
    if (d === 1) return q(`Une personne envoie un message à ${k} amis. Une heure après, chacun l'envoie à ${k} nouvelles personnes, et ainsi de suite toutes les heures. Combien de personnes reçoivent le message lors du ${n}e envoi ?`, k ** n, `Le nombre est multiplié par ${k} à chaque envoi : $${k}^{${n}} = ${m(k ** n)}$ personnes.`, { unite: 'personnes' });
    const l = Array.from({ length: n }, (_, i) => k ** (i + 1)), s = l.reduce((a, b) => a + b, 0);
    if (d === 2) return q(`Une personne envoie un message à ${k} amis. Une heure après, chacun l'envoie à ${k} nouvelles personnes, et ainsi de suite toutes les heures. Combien de personnes en tout ont **reçu** le message après ${n} envois ?`, s, `Envois : $${l.join(' + ')} = ${m(s)}$ personnes.`, { unite: 'personnes' });
    return q(`Une rumeur est connue d'une personne. Chaque heure, toute personne qui la connaît la raconte à ${k - 1} nouvelles personnes. Combien de personnes la connaissent après ${n} heures ?`, k ** n, `Chaque heure, une personne devient $1 + ${k - 1} = ${k}$ personnes : le nombre est multiplié par ${k}. $${k}^{${n}} = ${m(k ** n)}$.`, { unite: 'personnes' });
  } },
  { id: 'coeur', chapitre: PUI, type: 'probleme', titre: 'Les battements du cœur', generer(d) {
    const b = parmi([60, 70, 80, 90]), n = h(2, 9);
    if (d === 1) return q(`Un cœur bat ${b} fois par minute. Combien de fois bat-il en une heure ?`, b * 60, `$${b} \\times 60 = ${m(b * 60)}$ battements.`, { unite: 'battements' });
    if (d === 2) return q(`Un cœur bat ${b} fois par minute. Le nombre de battements en un jour s'écrit $${m((b * 1440) / 10 ** 5 >= 1 ? r((b * 1440) / 10 ** 5) : r((b * 1440) / 10 ** 4))} \\times 10^n$ en écriture scientifique. Quelle est la valeur de $n$ ?`, b * 1440 >= 1e5 ? 5 : 4, `En un jour : $${b} \\times 60 \\times 24 = ${m(b * 1440)}$ battements. La virgule se déplace de ${b * 1440 >= 1e5 ? 5 : 4} rangs : $n$ vaut ${b * 1440 >= 1e5 ? 5 : 4}.`);
    return q(`Le cœur d'une souris bat 600 fois par minute. Combien de jours lui faut-il pour battre $${m(8.64 * n)} \\times 10^6$ fois ?`, 10 * n, `En un jour : $600 \\times 60 \\times 24 = 864\\,000$ battements. $${m(8.64 * n)} \\times 10^6 = ${m(8640000 * n)}$. $${m(8640000 * n)} \\div 864\\,000 = ${10 * n}$ jours.`, { unite: 'jours' });
  } },
  { id: 'dernier-chiffre', chapitre: PUI, type: 'ouvert', titre: 'Le dernier chiffre', generer(d) {
    const [a, cycle] = parmi((d === 1 ? [[5, [5]], [6, [6]], [9, [9, 1]], [4, [4, 6]]] : [[2, [2, 4, 8, 6]], [3, [3, 9, 7, 1]], [7, [7, 9, 3, 1]], [8, [8, 4, 2, 6]]]) as [number, number[]][]), n = d === 1 ? h(10, 30) : d === 2 ? h(12, 40) : h(100, 999), c = cycle.length, s = n % c || c;
    return q(`Quel est le dernier chiffre (celui des unités) de $${a}^{${n}}$ ?`, cycle[s - 1], `On calcule les premières puissances de ${a} et on regarde leur dernier chiffre : ${cycle.concat(cycle).slice(0, Math.max(4, c)).join(', ')}… ${c === 1 ? `C'est toujours ${a}.` : `Il se répète toutes les ${c} puissances. $${n} = ${c} \\times ${Math.floor(n / c)} + ${n % c}$ : c'est le ${n % c ? `n° ${n % c}` : 'dernier'} de la liste, ${cycle[s - 1]}.`}`);
  } },
  { id: 'tournoi', chapitre: PUI, type: 'ouvert', titre: 'Le tournoi', generer(d) {
    const n = d === 1 ? h(3, 4) : d === 2 ? h(5, 7) : h(4, 7), N = 2 ** n, sport = parmi(['tennis', 'ping-pong', 'échecs', 'badminton']);
    if (d < 3) return q(`${N} personnes participent à un tournoi d${sport === 'échecs' ? "'" : 'e '}${sport} à élimination directe : qui perd est éliminé. Combien de matchs y a-t-il en tout ?`, N - 1, `Chaque match élimine une personne, et il ne doit en rester qu'une : $${N} - 1 = ${N - 1}$ matchs.`, { unite: 'matchs' });
    return q(`Un tournoi à élimination directe compte ${N - 1} matchs en tout. Combien de tours la personne qui gagne le tournoi a-t-elle joués ?`, n, `Chaque match élimine une personne : il y a $${N - 1} + 1 = ${N}$ participants. À chaque tour, leur nombre est divisé par 2, et $${N} = 2^{${n}}$ : il y a ${n} tours.`, { unite: 'tours' });
  } },
  { id: 'boites-gigognes', chapitre: PUI, type: 'ouvert', titre: 'Des boîtes dans des boîtes', generer(d) {
    const k = h(3, 6), n = d + 2, noms = ['armoires', 'tiroirs', 'boîtes', 'sachets', 'perles'], v = k ** n;
    return q(`Dans une réserve, il y a ${k} ${noms[0]}. ${noms.slice(1, n).map((x, i) => `Chaque ${noms[i].slice(0, -1)} contient ${k} ${x}.`).join(' ')} Combien y a-t-il de ${noms[n - 1]} en tout ?`, v, `On multiplie ${n} fois ${k} : $${Array(n).fill(k).join(' \\times ')} = ${k}^{${n}} = ${m(v)}$ ${noms[n - 1]}.`, { unite: noms[n - 1] });
  } },

  // ---------- Aires et périmètres ----------
  { id: 'perimetre-figure', chapitre: AIR, type: 'automatisme', titre: 'Le périmètre', generer(d) {
    const a = h(5, 20), b = h(2, a - 1), x = h(21, 95) / 10;
    if (d === 1) return h(0, 1) ? fig(F.rectangle(1, 1, `${a} cm`, '', { carre: true }), q(`Quel est le périmètre d'un carré de côté ${a} cm ?`, 4 * a, `$4 \\times ${a} = ${4 * a}$ cm.`, { unite: 'cm' })) : fig(F.rectangle(a, b, `${a} cm`, `${b} cm`), q(`Quel est le périmètre d'un rectangle de ${a} cm sur ${b} cm ?`, 2 * (a + b), `$2 \\times (${a} + ${b}) = ${2 * (a + b)}$ cm.`, { unite: 'cm' }));
    if (d === 2) return fig(F.rectangle(a, b, `${a} cm`, '?'), q(`Un rectangle a un périmètre de ${2 * (a + b)} cm et une longueur de ${a} cm. Quelle est sa largeur ?`, b, `Longueur + largeur : $${2 * (a + b)} \\div 2 = ${a + b}$ cm. Largeur : $${a + b} - ${a} = ${b}$ cm.`, { unite: 'cm' }));
    return q(`Quel est le périmètre d'un rectangle de ${t(x)} m sur ${a * 10} **cm** ? Donne la réponse en mètres.`, 2 * (x + a / 10), `${a * 10} cm, c'est $${a * 10} \\div 100 = ${m(a / 10)}$ m. Périmètre : $2 \\times (${m(x)} + ${m(a / 10)}) = ${m(2 * (x + a / 10))}$ m.`, { unite: 'm' });
  } },
  { id: 'cote-manquant', chapitre: AIR, type: 'automatisme', titre: 'La dimension manquante', generer(d) {
    const a = h(4, 15), b = h(3, 12);
    if (d === 1) return fig(F.rectangle(Math.max(a, b), Math.min(a, b), `${Math.max(a, b)} cm`, '?', { milieu: `${a * b} cm²` }), q(`Un rectangle a une aire de ${a * b} cm² et une longueur de ${Math.max(a, b)} cm. Quelle est sa largeur ?`, Math.min(a, b), `$${a * b} \\div ${Math.max(a, b)} = ${Math.min(a, b)}$ cm.`, { unite: 'cm' }));
    if (d === 2) return fig(F.rectangle(1, 1, '?', '', { carre: true, milieu: `${a * a} cm²` }), q(`Un carré a une aire de ${a * a} cm². Combien mesure son côté ?`, a, `On cherche le nombre positif dont le carré vaut ${a * a} : $${a} \\times ${a} = ${a * a}$, donc ${a} cm.`, { unite: 'cm' }));
    return fig(F.hauteur(`${2 * a} cm`, '?'), q(`Un triangle a une aire de ${a * b} cm² et une base de ${2 * a} cm. Quelle est la hauteur relative à cette base ?`, b, `Base × hauteur vaut le double de l'aire : $2 \\times ${a * b} = ${2 * a * b}$. Hauteur : $${2 * a * b} \\div ${2 * a} = ${b}$ cm.`, { unite: 'cm' }));
  } },
  { id: 'secteurs', chapitre: AIR, type: 'automatisme', titre: 'Morceaux de cercle', generer(d) {
    const ray = 2 * h(2, 10), P = 3.14;
    if (d === 1) return fig(F.disque(`${ray} cm`, 'diametre'), q(`Quel est le périmètre d'un cercle de **diamètre** ${ray} cm ? Prends $\\pi \\approx 3{,}14$.`, P * ray, `$3{,}14 \\times ${ray} = ${m(P * ray)}$ cm.`, { unite: 'cm', tolerance: 0.05 }));
    if (d === 2) return fig(F.quartDisque(`${ray} cm`), q(`Quelle est l'aire d'un **quart** de disque de rayon ${ray} cm ? Prends $\\pi \\approx 3{,}14$.`, (P * ray * ray) / 4, `Disque entier : $3{,}14 \\times ${ray} \\times ${ray} = ${m(P * ray * ray)}$ cm². Le quart : $${m(P * ray * ray)} \\div 4 = ${m((P * ray * ray) / 4)}$ cm².`, { unite: 'cm²', tolerance: 0.2 }));
    return fig(F.demiDisque(`${ray} cm`, 'rayon'), q(`Quel est le périmètre d'un **demi**-disque de rayon ${ray} cm ? N'oublie pas le côté droit. Prends $\\pi \\approx 3{,}14$.`, P * ray + 2 * ray, `Demi-cercle : $2 \\times 3{,}14 \\times ${ray} \\div 2 = ${m(P * ray)}$ cm. Côté droit : $2 \\times ${ray} = ${2 * ray}$ cm. Total : $${m(P * ray)} + ${2 * ray} = ${m(P * ray + 2 * ray)}$ cm.`, { unite: 'cm', tolerance: 0.05 }));
  } },
  { id: 'carrelage', chapitre: AIR, type: 'probleme', titre: 'Le carrelage', generer(d) {
    const L = h(3, 8), l = h(2, 5), c = parmi([20, 25, 50]), n = ((L * 100) / c) * ((l * 100) / c), b = parmi([10, 12, 20]);
    if (d === 1) return q(`On recouvre un sol de ${L} m sur ${l} m avec des dalles carrées de 1 m de côté. Combien faut-il de dalles ?`, L * l, `Une dalle couvre 1 m² : $${L} \\times ${l} = ${L * l}$ dalles.`, { unite: 'dalles' });
    const ex = `Sur la longueur : $${L * 100} \\div ${c} = ${(L * 100) / c}$ carreaux. Sur la largeur : $${l * 100} \\div ${c} = ${(l * 100) / c}$. En tout : $${(L * 100) / c} \\times ${(l * 100) / c} = ${m(n)}$ carreaux.`;
    if (d === 2) return q(`On recouvre un sol de ${L} m sur ${l} m avec des carreaux de ${c} cm de côté. Combien faut-il de carreaux ?`, n, ex, { unite: 'carreaux' });
    const p = Math.ceil(n / b); return q(`On recouvre un sol de ${L} m sur ${l} m avec des carreaux de ${c} cm de côté, vendus par paquets de ${b}. Combien de paquets faut-il acheter ?`, p, `${ex} $${p} \\times ${b} = ${m(p * b)}$ suffit, mais $${p - 1} \\times ${b} = ${m((p - 1) * b)}$ ne suffit pas : ${p} paquets.`, { unite: 'paquets' });
  } },
  { id: 'gazon', chapitre: AIR, type: 'probleme', titre: 'Semer du gazon', generer(d) {
    const L = h(8, 25), l = h(5, L - 1), g = parmi([30, 40, 50]), A = L * l, c = h(2, 4), B = A - c * c;
    if (d === 1) return fig(F.rectangle(L, l, `${L} m`, `${l} m`), q(`Un terrain rectangulaire mesure ${L} m sur ${l} m. On y sème ${g} g de graines par mètre carré. Quelle masse de graines faut-il, en grammes ?`, A * g, `Aire : $${L} \\times ${l} = ${A}$ m². Graines : $${A} \\times ${g} = ${m(A * g)}$ g.`, { unite: 'g' }));
    if (d === 2) return fig(F.rectangle(L, l, `${L} m`, `${l} m`, { dedans: F.carreInterieur(`${c} m`) }), q(`Un terrain rectangulaire mesure ${L} m sur ${l} m. Il contient une terrasse carrée de ${c} m de côté. Quelle est l'aire de la pelouse ?`, B, `Terrain : $${L} \\times ${l} = ${A}$ m². Terrasse : $${c} \\times ${c} = ${c * c}$ m². Pelouse : $${A} - ${c * c} = ${B}$ m².`, { unite: 'm²' }));
    return fig(F.rectangle(L, l, `${L} m`, `${l} m`, { dedans: F.carreInterieur(`${c} m`) }), q(`Un terrain rectangulaire mesure ${L} m sur ${l} m. Il contient une terrasse carrée de ${c} m de côté. On sème ${g} g de graines par mètre carré de pelouse. Quelle masse de graines faut-il, en **kilogrammes** ?`, (B * g) / 1000, `Pelouse : $${L} \\times ${l} - ${c} \\times ${c} = ${B}$ m². Graines : $${B} \\times ${g} = ${m(B * g)}$ g, soit $${m(B * g)} \\div 1\\,000 = ${m((B * g) / 1000)}$ kg.`, { unite: 'kg' }));
  } },
  { id: 'roue', chapitre: AIR, type: 'probleme', titre: 'La roue du vélo', generer(d) {
    const D = parmi([50, 60, 70]), n = h(2, 9) * 10, P = 3.14;
    if (d === 1) return fig(F.disque(`${D} cm`, 'diametre'), q(`Une roue de vélo a un diamètre de ${D} cm. De combien de centimètres avance le vélo quand la roue fait un tour ? Prends $\\pi \\approx 3{,}14$.`, P * D, `Il avance du périmètre de la roue : $3{,}14 \\times ${D} = ${m(P * D)}$ cm.`, { unite: 'cm', tolerance: 0.2 }));
    if (d === 2) return q(`Une roue de vélo a un diamètre de ${D} cm. De combien de **mètres** avance le vélo quand la roue fait ${n} tours ? Prends $\\pi \\approx 3{,}14$.`, (P * D * n) / 100, `Un tour : $3{,}14 \\times ${D} = ${m(P * D)}$ cm. ${n} tours : $${m(P * D)} \\times ${n} = ${m(P * D * n)}$ cm, soit $${m(P * D * n)} \\div 100 = ${m((P * D * n) / 100)}$ m.`, { unite: 'm', tolerance: 0.2 });
    return q(`Une roue de vélo a un diamètre de ${D} cm. Combien de tours fait-elle quand le vélo avance de ${t((P * D * n) / 100)} m ? Prends $\\pi \\approx 3{,}14$.`, n, `Un tour : $3{,}14 \\times ${D} = ${m(P * D)}$ cm, soit $${m(P * D)} \\div 100 = ${m((P * D) / 100)}$ m. Nombre de tours : $${m((P * D * n) / 100)} \\div ${m((P * D) / 100)} = ${n}$.`, { unite: 'tours', tolerance: 0.1 });
  } },
  { id: 'figure-composee', chapitre: AIR, type: 'probleme', titre: 'Une figure composée', generer(d) {
    const a = h(8, 15), b = h(6, 12), c = h(2, 5), e = h(2, 4), H = 2 * h(2, 5);
    if (d === 1) return fig(F.facade(`${a} m`, `${b} m`, `${H} m`), q(`Une façade est formée d'un rectangle de ${a} m sur ${b} m, surmonté d'un triangle de base ${a} m et de hauteur ${H} m. Quelle est l'aire de la façade ?`, a * b + (a * H) / 2, `Rectangle : $${a} \\times ${b} = ${a * b}$ m². Triangle : $${a} \\times ${H} \\div 2 = ${(a * H) / 2}$ m². Total : $${a * b} + ${(a * H) / 2} = ${a * b + (a * H) / 2}$ m².`, { unite: 'm²' }));
    if (d === 2) return fig(F.coinDecoupe(`${a} cm`, `${b} cm`, `${c} cm`, `${e} cm`), q(`Dans un coin d'une plaque rectangulaire de ${a} cm sur ${b} cm, on découpe un rectangle de ${c} cm sur ${e} cm. Quelle est l'aire de la plaque restante ?`, a * b - c * e, `Plaque : $${a} \\times ${b} = ${a * b}$ cm². Morceau : $${c} \\times ${e} = ${c * e}$ cm². Reste : $${a * b} - ${c * e} = ${a * b - c * e}$ cm².`, { unite: 'cm²' }));
    return fig(F.coinDecoupe(`${a} cm`, `${b} cm`, `${c} cm`, `${e} cm`), q(`Dans un coin d'une plaque rectangulaire de ${a} cm sur ${b} cm, on découpe un rectangle de ${c} cm sur ${e} cm. Quel est le **périmètre** de la plaque restante ?`, 2 * (a + b), `Le découpage remplace deux bouts de côtés par deux segments de mêmes longueurs, ${c} cm et ${e} cm : le périmètre ne change pas. $2 \\times (${a} + ${b}) = ${2 * (a + b)}$ cm.`, { unite: 'cm' }));
  } },
  { id: 'agrandir', chapitre: AIR, type: 'ouvert', titre: 'Agrandir une figure', generer(d) {
    const k = d === 1 ? parmi([2, 10]) : d === 2 ? h(3, 9) : h(2, 3), a = h(3, 12);
    if (d < 3) return q(`On multiplie par ${k} la longueur de tous les côtés d'un carré. Par combien son **aire** est-elle multipliée ?`, k * k, `Essayons avec un carré de côté ${a} : son aire passe de $${a} \\times ${a} = ${a * a}$ à $${k * a} \\times ${k * a} = ${m(k * k * a * a)}$. Et $${m(k * k * a * a)} \\div ${a * a} = ${k * k}$.`);
    const D = 2 * h(5, 10); return q(`Une petite pizza a un diamètre de ${D} cm, et une grande a un diamètre de ${k * D} cm. Combien de petites pizzas faut-il pour avoir la même surface qu'une grande ?`, k * k, `Rayons : ${D / 2} cm et ${(k * D) / 2} cm. Les aires sont proportionnelles aux carrés des rayons : $${m(((k * D) / 2) ** 2)} \\div ${m((D / 2) ** 2)} = ${k * k}$ petites pizzas.`, { unite: 'pizzas' });
  } },
  { id: 'enclos', chapitre: AIR, type: 'ouvert', titre: "Le plus grand enclos", generer(d) {
    const c = h(4, 8 * d), P = 4 * c;
    if (d < 3) return q(`Avec ${P} m de grillage, on veut entourer un enclos rectangulaire dont les dimensions sont des nombres entiers de mètres. Quelle est la plus grande **aire** possible ?`, c * c, `Longueur + largeur doit valoir $${P} \\div 2 = ${2 * c}$ m. On essaie : $${c + 1} \\times ${c - 1} = ${c * c - 1}$, puis $${c} \\times ${c} = ${c * c}$. L'aire est la plus grande pour un carré : ${t(c * c)} m².`, { unite: 'm²' });
    const x = h(6, 20); return q(`Le long d'un mur, on veut fermer un enclos rectangulaire avec ${4 * x} m de grillage. Le mur sert de côté, donc on ne met du grillage que sur les trois autres côtés. Quelle est la plus grande **aire** possible, avec des dimensions entières ?`, 2 * x * x, `Si la profondeur est ${x} m, il reste $${4 * x} - 2 \\times ${x} = ${2 * x}$ m pour le côté parallèle au mur : $${x} \\times ${2 * x} = ${m(2 * x * x)}$ m². Avec ${x - 1} m : $${x - 1} \\times ${2 * x + 2} = ${m((x - 1) * (2 * x + 2))}$, et avec ${x + 1} m : $${x + 1} \\times ${2 * x - 2} = ${m((x + 1) * (2 * x - 2))}$. C'est moins.`, { unite: 'm²' });
  } },
  { id: 'decoupage-carre', chapitre: AIR, type: 'ouvert', titre: 'La surface colorée', generer(d) {
    const c = 2 * h(3, 12), P = 3.14;
    if (d === 1) return fig(F.rectangle(1, 1, `${c} cm`, '', { carre: true, dedans: F.carreMilieux() }), q(`Dans un carré de côté ${c} cm, on relie les milieux des quatre côtés. On obtient un carré plus petit. Quelle est son aire ?`, (c * c) / 2, `On découpe les quatre coins : ils se replient exactement sur le petit carré. Il occupe donc la moitié : $${c} \\times ${c} \\div 2 = ${(c * c) / 2}$ cm².`, { unite: 'cm²' }));
    if (d === 2) return fig(F.rectangle(1, 1, `${c} cm`, '', { carre: true, dedans: F.disqueInscrit() }), q(`On découpe le plus grand disque possible dans un carré de ${c} cm de côté. Quelle est l'aire des chutes ? Prends $\\pi \\approx 3{,}14$.`, c * c - (P * c * c) / 4, `Carré : $${c} \\times ${c} = ${c * c}$ cm². Le disque a pour rayon ${c / 2} cm : $3{,}14 \\times ${c / 2} \\times ${c / 2} = ${m((P * c * c) / 4)}$ cm². Chutes : $${c * c} - ${m((P * c * c) / 4)} = ${m(c * c - (P * c * c) / 4)}$ cm².`, { unite: 'cm²', tolerance: 0.3 }));
    const a = h(3, 9), e = h(1, 4), g = a + 2 * e; return fig(F.bande(1, 1, '?', '', `${e} cm`, true), q(`Une photo carrée est entourée d'un cadre de ${e} cm de large. L'aire **du cadre seul** est ${g * g - a * a} cm². Combien mesure le côté de la photo ?`, a, `Essaie plusieurs valeurs. Avec un côté de ${a} cm, l'ensemble mesure $${a} + 2 \\times ${e} = ${g}$ cm de côté : $${g} \\times ${g} - ${a} \\times ${a} = ${g * g - a * a}$ cm². C'est bien ${a} cm.`, { unite: 'cm' }));
  } },

  // ---------- Arithmétique ----------
  { id: 'nombre-diviseurs', chapitre: ARI, type: 'automatisme', titre: 'Compter les diviseurs', generer(d) {
    const n = parmi(d === 1 ? [6, 8, 10, 12, 14, 15, 9, 13] : d === 2 ? [18, 20, 24, 28, 30, 32, 25, 27] : [36, 48, 60, 72, 90, 64, 84, 100]), l = diviseurs(n);
    return q(`Combien le nombre ${n} a-t-il de diviseurs ?`, l.length, `Les diviseurs de ${n} sont : ${l.join(', ')}. Il y en a ${l.length}.`, { unite: 'diviseurs' });
  } },
  { id: 'chiffre-cache', chapitre: ARI, type: 'automatisme', titre: 'Le chiffre caché', generer(d) {
    const a = h(1, 9), b = h(0, 9), k = d === 1 ? 3 : 9, s = a + b, x = (k - (s % k)) % k;
    if (d < 3) return q(`Quel est le plus **petit** chiffre qui peut remplacer ■ pour que le nombre ${a}■${b} soit divisible par ${k} ?`, x, `La somme des chiffres doit être divisible par ${k}. $${a} + ${b} = ${s}$, et $${s} + ${x} = ${s + x}$ est le premier multiple de ${k}. Le chiffre est ${x}.`);
    const l = [0, 2, 4, 6, 8].filter((c) => (s + c) % 3 === 0); return q(`Combien de chiffres différents peuvent remplacer ■ pour que le nombre ${a}${b}■ soit divisible par **6** (donc par 2 et par 3) ?`, l.length, `Le dernier chiffre doit être pair, et la somme $${a} + ${b} = ${s}$, plus ce chiffre, doit être divisible par 3. ${l.length > 1 ? 'Conviennent' : 'Convient'} : ${l.join(', ')}. Il y en a ${l.length}.`);
  } },
  { id: 'premier-suivant', chapitre: ARI, type: 'automatisme', titre: 'Le prochain nombre premier', generer(d) {
    const n = d === 1 ? h(8, 28) : d === 2 ? h(30, 60) : h(60, 110); let p = n + 1; while (!premier(p)) p++;
    const rates = Array.from({ length: p - n - 1 }, (_, i) => n + 1 + i).map((x) => `$${x} = ${facteurs(x)[0]} \\times ${x / facteurs(x)[0]}$`);
    return q(`Quel est le plus petit nombre premier strictement supérieur à ${n} ?`, p, `${rates.length ? `${rates.join(', ')} : ${rates.length > 1 ? 'ils ne sont pas premiers' : "il n'est pas premier"}. ` : ''}${p} n'est divisible que par 1 et par lui-même.`);
  } },
  { id: 'bonne-decomposition', chapitre: ARI, type: 'automatisme', titre: 'La bonne décomposition', generer(d) {
    const l = Array.from({ length: d + 1 }, () => parmi([2, 2, 3, 3, 5, 7].slice(0, d + 3))).sort((a, b) => a - b), n = 2 * l.reduce((a, b) => a * b, 1) * (d === 1 ? 2 : 1), bon = facteurs(n), e = (x: number[]) => x.join(' × ');
    return qcm(`Quelle est la décomposition de ${n} en produit de facteurs **premiers** ?`, e(bon), [e([bon[0] * bon[1], ...bon.slice(2)].sort((a, b) => a - b)), e([1, ...bon]), e([...bon.slice(0, -1), bon[bon.length - 1] + 2])], `${n} vaut ${e(bon)}, et tous ces facteurs sont premiers. Attention : 1 n'est pas un nombre premier.`);
  } },
  { id: 'multiple-commun', chapitre: ARI, type: 'automatisme', titre: 'Plus petit multiple commun', generer(d) {
    const [a, b] = parmi(d === 1 ? [[2, 3], [4, 6], [3, 5], [6, 9], [2, 7], [4, 5]] : d === 2 ? [[6, 8], [9, 12], [10, 15], [8, 12], [7, 9], [10, 12]] : [[12, 16], [15, 18], [14, 20], [18, 27], [16, 20], [21, 28]]), p = ppcm(a, b);
    return q(`Quel est le plus petit nombre, différent de 0, qui est à la fois multiple de ${a} et de ${b} ?`, p, `Multiples de ${b} : ${Array.from({ length: p / b }, (_, i) => b * (i + 1)).join(', ')}. Le premier qui est aussi multiple de ${a} est ${p} : $${a} \\times ${p / a} = ${p}$.`);
  } },
  { id: 'rangees', chapitre: ARI, type: 'probleme', titre: 'Des rangées égales', generer(d) {
    const n = parmi(d === 1 ? [24, 30, 28, 36] : d === 2 ? [48, 60, 72] : [90, 96, 120, 144]), min = d === 1 ? 2 : 4, max = Math.floor(n / min), l = diviseurs(n).filter((x) => x >= min && x <= max), qui = parmi(['danseurs', 'élèves', 'chaises', 'plants de tomates']);
    return q(`On range ${n} ${qui} en rangées égales. ${d === 1 ? 'Il doit y avoir au moins 2 rangées, et au moins 2 par rangée' : 'Il doit y avoir au moins 4 rangées, et au moins 4 par rangée'}. Combien y a-t-il de possibilités pour le nombre de rangées ?`, l.length, `Le nombre de rangées est un diviseur de ${n}, entre ${min} et ${max} (pour avoir assez de monde ou d'objets par rangée) : ${l.join(', ')}. Il y a ${l.length} possibilités.`, { unite: 'possibilités' });
  } },
  { id: 'engrenage', chapitre: ARI, type: 'probleme', titre: "L'engrenage", generer(d) {
    const [a, b] = parmi(d === 1 ? [[6, 8], [8, 12], [9, 12], [10, 15]] : [[12, 18], [15, 20], [16, 24], [18, 24], [20, 24], [14, 21]]), p = ppcm(a, b), debut = `Une petite roue de ${a} dents entraîne une grande roue de ${b} dents. On marque les deux dents qui se touchent au départ.`, ex = `Il faut qu'un même nombre de dents soit passé sur les deux roues, multiple de ${a} et de ${b}. Le plus petit est ${p}.`;
    if (d < 3) return q(`${debut} Combien de tours fait la **petite** roue avant que les deux marques se touchent de nouveau ?`, p / a, `${ex} La petite roue fait $${p} \\div ${a} = ${p / a}$ tours.`, { unite: 'tours' });
    const k = h(3, 9); return q(`${debut} Combien de tours a faits la **grande** roue quand les deux marques se touchent pour la ${k}e fois après le départ ?`, (k * p) / b, `${ex} Cela se produit tous les $${p} \\div ${b} = ${p / b}$ tours de la grande roue : $${k} \\times ${p / b} = ${(k * p) / b}$ tours.`, { unite: 'tours' });
  } },
  { id: 'plus-grand-carreau', chapitre: ARI, type: 'probleme', titre: 'Le plus grand carreau', generer(d) {
    const g = d === 1 ? h(5, 12) : h(12, 30); let a = h(3, 8), b = h(2, 7); while (pgcd(a, b) > 1 || a <= b) { a = h(3, 8); b = h(2, 7); }
    const ex = `Le côté doit diviser ${g * a} et ${g * b}. Le plus grand diviseur commun est ${g} : $${g * a} = ${g} \\times ${a}$ et $${g * b} = ${g} \\times ${b}$.`;
    if (d < 3) return q(`On veut recouvrir une planche de ${g * a} cm sur ${g * b} cm avec des carreaux carrés identiques, les plus grands possibles, sans découpe. Combien mesure le côté d'un carreau ?`, g, ex, { unite: 'cm' });
    return q(`On veut recouvrir une planche de ${g * a} cm sur ${g * b} cm avec des carreaux carrés identiques, les plus grands possibles, sans découpe. Combien faut-il de carreaux ?`, a * b, `${ex} Il faut $${a} \\times ${b} = ${a * b}$ carreaux.`, { unite: 'carreaux' });
  } },
  { id: 'casiers', chapitre: ARI, type: 'ouvert', titre: 'Les casiers', generer(d) {
    const n = d === 1 ? h(10, 24) : d === 2 ? h(30, 80) : h(100, 400), k = Math.floor(Math.sqrt(n));
    return q(`Un couloir a ${n} casiers fermés, numérotés de 1 à ${n}. Une 1re personne change l'état de tous les casiers (elle les ouvre). Une 2e change l'état des casiers 2, 4, 6… Une 3e, celui des casiers 3, 6, 9… et ainsi de suite, jusqu'à la ${n}e. Combien de casiers sont **ouverts** à la fin ?`, k, `Un casier change d'état une fois par diviseur de son numéro. Il finit ouvert si ce nombre de diviseurs est impair, ce qui arrive seulement pour les carrés : 1, 4, 9… $${k} \\times ${k} = ${k * k}$ convient, et $${k + 1} \\times ${k + 1} = ${(k + 1) ** 2}$ dépasse ${n}. Il y en a ${k}.`, { unite: 'casiers' });
  } },
  { id: 'consecutifs-produit', chapitre: ARI, type: 'ouvert', titre: 'Un produit mystérieux', generer(d) {
    const a = d === 1 ? h(4, 12) : d === 2 ? h(13, 30) : h(4, 12);
    if (d < 3) return q(`Le produit de deux nombres entiers positifs qui se suivent est ${t(a * (a + 1))}. Quel est le plus **grand** des deux ?`, a + 1, `Le produit est proche du carré de chacun. On essaie : $${a} \\times ${a + 1} = ${m(a * (a + 1))}$. Le plus grand est ${a + 1}.`);
    return q(`Le produit de trois nombres entiers positifs qui se suivent est ${t(a * (a + 1) * (a + 2))}. Quel est le plus **grand** des trois ?`, a + 2, `Une décomposition en facteurs premiers aide : $${m(a * (a + 1) * (a + 2))} = ${facteurs(a * (a + 1) * (a + 2)).join(' \\times ')}$. On regroupe : $${a} \\times ${a + 1} \\times ${a + 2} = ${m(a * (a + 1) * (a + 2))}$. Le plus grand est ${a + 2}.`);
  } },
  { id: 'nombre-parfait', chapitre: ARI, type: 'ouvert', titre: 'Les nombres et leurs diviseurs', generer(d) {
    const n = parmi(d === 1 ? [6, 10, 12, 14, 15, 16] : d === 2 ? [18, 20, 24, 28, 30, 21] : [36, 40, 42, 45, 48, 60]), l = diviseurs(n).slice(0, -1), s = l.reduce((a, b) => a + b, 0);
    return q(`On additionne tous les diviseurs de ${n}, **sauf** ${n} lui-même. Quel est le résultat ? (S'il est égal à ${n}, le nombre est dit « parfait ».)`, s, `$${l.join(' + ')} = ${s}$. ${s === n ? `${n} est un nombre parfait !` : `${n} n'est pas parfait.`}`);
  } },

  // ---------- Les fractions ----------
  { id: 'fraction-vers-decimal', chapitre: FRA, type: 'automatisme', titre: 'De la fraction au décimal', generer(d) {
    const b = parmi(d === 1 ? [2, 4, 5, 10] : d === 2 ? [4, 5, 20, 25] : [8, 40, 50, 125]); let a = h(1, b * (d === 1 ? 2 : 3)); while (a % b === 0) a++;
    return q(`Donne l'écriture décimale de $${frac(a, b)}$.`, a / b, `On divise le numérateur par le dénominateur : $${a} \\div ${b} = ${m(a / b)}$.`);
  } },
  { id: 'partie-entiere', chapitre: FRA, type: 'automatisme', titre: 'Encadrer une fraction', generer(d) {
    const b = h(3, 6 + 2 * d), e = h(1, 4 * d), s = h(1, b - 1), a = b * e + s;
    if (d < 3) return q(`La fraction $${frac(a, b)}$ est comprise entre deux nombres entiers qui se suivent. Quel est le plus **petit** des deux ?`, e, `$${a} = ${b} \\times ${e} + ${s}$, donc $${frac(a, b)} = ${e} + ${frac(s, b)}$, et $${frac(s, b)}$ est plus petit que 1. La fraction est entre ${e} et ${e + 1}.`);
    return q(`Complète : $${frac(a, b)} = ${e} + ${frac('?', b)}$`, s, `$${e} = ${frac(b * e, b)}$, et $${a} - ${b * e} = ${s}$.`);
  } },
  { id: 'fraction-heure', chapitre: FRA, type: 'automatisme', titre: "Des fractions d'heure", generer(d) {
    const b = parmi(d === 1 ? [2, 4, 3] : d === 2 ? [3, 4, 5, 6] : [10, 12, 15, 20]); let a = d === 1 ? 1 : h(2, b - 1); while (pgcd(a, b) > 1) a = h(1, b - 1);
    return q(`Combien de minutes y a-t-il dans $${frac(a, b)}$ d'heure ?`, (60 * a) / b, `$${frac(1, b)}$ d'heure, c'est $60 \\div ${b} = ${60 / b}$ minutes. $${a} \\times ${60 / b} = ${(60 * a) / b}$ minutes.`, { unite: 'minutes' });
  } },
  { id: 'entier-plus-fraction', chapitre: FRA, type: 'automatisme', titre: 'Un entier et une fraction', generer(d) {
    const b = h(3, 9), a = h(1, b - 1), e = h(1, 2 + 2 * d);
    if (d === 1) return q(`Calcule $${e} + ${frac(a, b)}$. Donne une fraction.`, f(e * b + a, b), `$${e} = ${frac(e * b, b)}$, donc $${frac(e * b, b)} + ${frac(a, b)} = ${frac(e * b + a, b)}$, soit ${f(e * b + a, b)}.`, texte);
    if (d === 2) return q(`Calcule $${e} - ${frac(a, b)}$. Donne une fraction.`, f(e * b - a, b), `$${e} = ${frac(e * b, b)}$, donc $${frac(e * b, b)} - ${frac(a, b)} = ${frac(e * b - a, b)}$, soit ${f(e * b - a, b)}.`, texte);
    const c = h(1, 3), k = 2 * b, s = e * k + 2 * a - c; return q(`Calcule $${e} + ${frac(a, b)} - ${frac(c, k)}$. Donne une fraction ou un nombre entier.`, f(s, k), `On met tout sur ${k} : $${frac(e * k, k)} + ${frac(2 * a, k)} - ${frac(c, k)} = ${frac(s, k)}$, soit ${f(s, k)}.`, texte);
  } },
  { id: 'produits-croix', chapitre: FRA, type: 'automatisme', titre: 'Égales ou pas ?', generer(d) {
    const b = h(3, 6 + 3 * d), a = h(2, b + 2), k = h(2, 3 + 2 * d), egal = h(0, 1), c = a * k + (egal ? 0 : parmi([-1, 1])), e = b * k;
    return qcm(`Les fractions $${frac(a, b)}$ et $${frac(c, e)}$ sont-elles égales ?`, egal ? 'oui' : 'non', ['oui', 'non'], `On compare les produits en croix : $${a} \\times ${e} = ${a * e}$ et $${b} \\times ${c} = ${b * c}$. ${egal ? 'Oui, ils sont égaux.' : 'Non, ils sont différents.'}`, true);
  } },
  { id: 'recette', chapitre: FRA, type: 'probleme', titre: 'La recette', generer(d) {
    const n = parmi([4, 6, 8]), k = h(2, 9), g = k * 5 * n, u = parmi(['farine', 'sucre', 'chocolat', 'riz']);
    if (d === 1) return q(`Un sachet contient ${g * 3} g de ${u}. On en utilise $${frac(1, 3)}$. Quelle masse utilise-t-on ?`, g, `$${m(g * 3)} \\div 3 = ${g}$ g.`, { unite: 'g' });
    if (d === 2) return q(`Pour ${n} personnes, une recette demande ${g} g de ${u}. Quelle masse faut-il pour ${n / 2 + n} personnes ?`, (g * 3) / 2, `Pour une personne : $${g} \\div ${n} = ${g / n}$ g. Pour ${n * 1.5} personnes : $${g / n} \\times ${n * 1.5} = ${m(g * 1.5)}$ g.`, { unite: 'g' });
    const M = 60 * k; return q(`Un sachet contient ${M} g de ${u}. On en utilise $${frac(1, 4)}$ pour un gâteau et $${frac(2, 5)}$ pour un autre. Quelle masse **reste-t-il** ?`, (M * 7) / 20, `Utilisé : $${frac(1, 4)} + ${frac(2, 5)} = ${frac(13, 20)}$. Il reste $1 - ${frac(13, 20)} = ${frac(7, 20)}$ du sachet : $${M} \\div 20 \\times 7 = ${(M * 7) / 20}$ g.`, { unite: 'g' });
  } },
  { id: 'trajet-fractions', chapitre: FRA, type: 'probleme', titre: 'Le trajet en plusieurs étapes', generer(d) {
    const [a, b, c, e] = parmi(d === 1 ? [[1, 5, 2, 5], [2, 7, 3, 7], [3, 8, 2, 8]] : d === 2 ? [[1, 2, 1, 4], [1, 3, 1, 6], [2, 5, 3, 10], [1, 4, 3, 8]] : [[1, 2, 1, 3], [2, 5, 1, 4], [1, 3, 2, 5], [1, 4, 1, 3]]), D = ppcm(b, e), x = (a * D) / b, y = (c * D) / e, z = D - x - y, k = h(4, 20), p = prenom();
    if (d < 3) return q(`${p} parcourt $${frac(a, b)}$ d'un trajet en train et $${frac(c, e)}$ en bus. Le reste se fait à pied. Quelle fraction du trajet se fait à pied ?`, f(z, D), `Train et bus : $${frac(a, b)} + ${frac(c, e)} = ${frac(x + y, D)}$. À pied : $1 - ${frac(x + y, D)} = ${frac(z, D)}$, soit ${f(z, D)}.`, texte);
    return q(`${p} parcourt $${frac(a, b)}$ d'un trajet en train et $${frac(c, e)}$ en bus. Les ${z * k} km restants se font à vélo. Quelle est la longueur totale du trajet ?`, D * k, `Train et bus : $${frac(a, b)} + ${frac(c, e)} = ${frac(x + y, D)}$. À vélo : $1 - ${frac(x + y, D)} = ${frac(z, D)}$. Donc $${frac(1, D)}$ du trajet mesure $${z * k} \\div ${z} = ${k}$ km, et le trajet $${D} \\times ${k} = ${D * k}$ km.`, { unite: 'km' });
  } },
  { id: 'sondage', chapitre: FRA, type: 'probleme', titre: 'Le sondage', generer(d) {
    const [b, c] = parmi([[4, 3], [5, 2], [3, 4], [6, 4], [5, 3]]), D = ppcm(b, c), k = h(5, 15), n = D * k, x = n / b, y = n / c, theme = parmi([['le football', 'la danse', 'un autre sport'], ['le rap', 'le rock', 'un autre style'], ['les chats', 'les chiens', 'un autre animal']]);
    if (d === 1) return q(`On interroge ${n} jeunes. $${frac(1, b)}$ préfèrent ${theme[0]}. Combien de jeunes cela fait-il ?`, x, `$${n} \\div ${b} = ${x}$ jeunes.`, { unite: 'jeunes' });
    if (d === 2) return q(`On interroge ${n} jeunes. $${frac(1, b)}$ préfèrent ${theme[0]} et $${frac(1, c)}$ préfèrent ${theme[1]}. Combien de jeunes préfèrent ${theme[2]} ?`, n - x - y, `$${n} \\div ${b} = ${x}$ et $${n} \\div ${c} = ${y}$. Il reste $${n} - ${x} - ${y} = ${n - x - y}$ jeunes.`, { unite: 'jeunes' });
    return q(`Dans un sondage, $${frac(1, b)}$ des jeunes préfèrent ${theme[0]}, soit ${x} jeunes. $${frac(1, c)}$ préfèrent ${theme[1]}. Combien de jeunes préfèrent ${theme[2]} ?`, n - x - y, `Nombre de jeunes interrogés : $${x} \\times ${b} = ${n}$. $${n} \\div ${c} = ${y}$ préfèrent ${theme[1]}. Il reste $${n} - ${x} - ${y} = ${n - x - y}$ jeunes.`, { unite: 'jeunes' });
  } },
  { id: 'moitie-moitie', chapitre: FRA, type: 'ouvert', titre: 'Toujours la moitié', generer(d) {
    const n = d + 2, D = 2 ** n, l = Array.from({ length: n }, (_, i) => frac(1, 2 ** (i + 1))), [verbe, chose] = parmi([['boit', 'bouteille'], ['mange', 'tarte'], ['découpe', 'ficelle'], ['dépense', 'somme'], ['utilise', 'pelote de laine']]);
    if (d < 3) return q(`On ${verbe} la moitié d'une ${chose}, puis la moitié de ce qui reste, et ainsi de suite. Quelle fraction de la ${chose} **reste-t-il** après ${n} fois ?`, `1/${D}`, `Le reste est divisé par 2 à chaque fois : $${l.join('$, $')}$. Il reste 1/${D} de la ${chose}.`, texte);
    return q(`Calcule astucieusement $${l.join(' + ')}$.`, `${D - 1}/${D}`, `Imagine un carré dont on colorie la moitié, puis la moitié du reste, etc. À la fin, il reste seulement $${frac(1, D)}$ : $1 - ${frac(1, D)} = ${frac(D - 1, D)}$, soit ${D - 1}/${D}.`, texte);
  } },
  { id: 'meme-ajout', chapitre: FRA, type: 'ouvert', titre: 'Le même nombre en haut et en bas', generer(d) {
    const e = h(2, 3 + d), c = h(1, e - 1), k = h(3, 5 + 2 * d), X = c * k, Y = e * k, x = h(1, Math.min(X - 1, 4 * d));
    if (X < 2 || pgcd(c, e) > 1) return this.generer(d);
    return q(`On ajoute le **même** nombre au numérateur et au dénominateur de $${frac(X - x, Y - x)}$. On obtient une fraction égale à $${frac(c, e)}$. Quel est ce nombre ?`, x, `L'écart entre le dénominateur et le numérateur ne change pas : $${Y - x} - ${X - x} = ${Y - X}$. Dans $${frac(c, e)}$, l'écart est ${e - c}, donc on multiplie par $${Y - X} \\div ${e - c} = ${k}$ : la fraction obtenue est $${frac(X, Y)}$. On a ajouté $${X} - ${X - x} = ${x}$.`);
  } },
  { id: 'robinets', chapitre: FRA, type: 'ouvert', titre: 'Les deux robinets', generer(d) {
    const [a, b] = parmi(d === 1 ? [[3, 6], [2, 2], [4, 4], [6, 6]] : d === 2 ? [[4, 12], [6, 12], [6, 3], [5, 20]] : [[10, 15], [12, 6], [20, 30], [8, 24], [15, 30], [12, 24]]), D = ppcm(a, b), s = D / a + D / b, x = D / s;
    return q(`Un robinet remplit un bassin en ${a} heures. Un autre le remplit en ${b} heures. Si on ouvre les deux en même temps, en combien d'heures le bassin est-il rempli ?`, x, `En une heure, ils remplissent $${frac(1, a)} + ${frac(1, b)} = ${frac(s, D)}$ du bassin. Il faut donc $${D} \\div ${s} = ${m(x)}$ heures.`, { unite: 'heures' });
  } },
];
