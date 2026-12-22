// Modèles d'exercices de quatrième. d : difficulté choisie (1, 2 ou 3).
import { fig, frac, h, m, parmi, pgcd, ppcm, prenom, q, qcm, r, rel, t, type Modele } from './outils.ts';
import * as F from './figures.ts';

const REL = '4e-les-nombres-relatifs', PUI = '4e-les-puissances', AIR = '4e-aires-et-perimetres', ARI = '4e-arithmetique', FRA = '4e-les-fractions';
const texte = { texte: true };
const nonNul = (min: number, max: number) => { let x = 0; while (!x) x = h(min, max); return x; };
/** Relatif selon la difficulté : petit entier, entier, puis décimal. */
const relatif = (d: number) => (d === 1 ? nonNul(-12, 12) : d === 2 ? nonNul(-60, 60) : nonNul(-99, 99) / 10);
const signe = (x: number) => (x < 0 ? '-' : '+');
const premier = (n: number) => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return n > 1; };
const simplifier = (a: number, b: number) => { const g = pgcd(Math.abs(a), b); return [a / g, b / g]; };
const f = (a: number, b: number) => { const [x, y] = simplifier(a, b); return y === 1 ? `${x}` : `${x}/${y}`; };

export const MODELES_4E: Modele[] = [
  // ---------- Les nombres relatifs ----------
  { id: 'addition-relatifs', chapitre: REL, type: 'automatisme', titre: 'Additionner', generer(d) {
    const a = relatif(d), b = relatif(d);
    return q(`Calcule $${rel(a)} + ${rel(b)}$.`, a + b, `${a * b > 0 ? 'Même signe : on ajoute les distances à zéro et on garde le signe' : 'Signes contraires : on soustrait les distances à zéro et on prend le signe du plus loin de zéro'}. $${rel(a)} + ${rel(b)} = ${m(a + b)}$.`, texte);
  } },
  { id: 'soustraction-relatifs', chapitre: REL, type: 'automatisme', titre: 'Soustraire', generer(d) {
    const a = relatif(d), b = relatif(d);
    return q(`Calcule $${rel(a)} - ${rel(b)}$.`, a - b, `Soustraire, c'est ajouter l'opposé : $${rel(a)} - ${rel(b)} = ${rel(a)} + ${rel(-b)} = ${m(a - b)}$.`, texte);
  } },
  { id: 'distance-axe', chapitre: REL, type: 'automatisme', titre: 'Distance sur une droite graduée', generer(d) {
    const a = -Math.abs(relatif(d)), b = d === 1 ? h(1, 12) : relatif(d) + 0.5, [bas, haut] = a < b ? [a, b] : [b, a];
    if (bas === haut) return this.generer(d);
    return fig(F.axe(a, b, t(a), t(b)), q(`Sur une droite graduée, A a pour abscisse ${t(a)} et B a pour abscisse ${t(b)}. Quelle est la distance AB ?`, haut - bas, `Plus grande abscisse moins plus petite abscisse : $${m(haut)} - ${rel(bas)} = ${m(haut - bas)}$.`));
  } },
  { id: 'temperature', chapitre: REL, type: 'probleme', titre: 'Au thermomètre', generer(d) {
    const a = -h(2, 12), b = h(3, 15), c = h(4, 16);
    if (d === 1) return q(`Ce matin, il fait ${t(a)} °C. La température monte de ${b} °C. Quelle température fait-il maintenant ?`, a + b, `$${m(a)} + ${b} = ${m(a + b)}$ °C.`, { unite: '°C', ...texte });
    if (d === 2) return q(`Ce matin, il fait ${t(a)} °C. La température monte de ${b} °C jusqu'à midi, puis baisse de ${c} °C le soir. Quelle température fait-il le soir ?`, a + b - c, `$${m(a)} + ${b} - ${c} = ${m(a + b - c)}$ °C.`, { unite: '°C', ...texte });
    return q(`Entre le matin et midi, la température est montée de ${b} °C. Elle a ensuite baissé de ${c} °C, et il fait ${t(a + b - c)} °C le soir. Quelle température faisait-il le **matin** ?`, a, `On remonte le temps : à midi, il faisait $${m(a + b - c)} + ${c} = ${m(a + b)}$ °C. Le matin : $${m(a + b)} - ${b} = ${m(a)}$ °C.`, { unite: '°C', ...texte });
  } },
  { id: 'compte', chapitre: REL, type: 'probleme', titre: 'Le compte en banque', generer(d) {
    const p = prenom(), a = -h(15, 120), b = h(40, 200), c = h(20, 90);
    if (d === 1) return q(`Le compte de ${p} affiche ${t(a)} €. On y verse ${b} €. Quel est le nouveau solde ?`, a + b, `$${m(a)} + ${b} = ${m(a + b)}$ €.`, { unite: '€', ...texte });
    if (d === 2) return q(`Le compte de ${p} affiche ${t(a)} €. On y verse ${b} €, puis ${p} fait deux achats de ${c} € chacun. Quel est le solde ?`, a + b - 2 * c, `$${m(a)} + ${b} - 2 \\times ${c} = ${m(a + b - 2 * c)}$ €.`, { unite: '€', ...texte });
    return q(`Le compte de ${p} affichait ${t(a)} €. Après un versement et un achat de ${c} €, il affiche ${t(a + b - c)} €. Quel était le montant du **versement** ?`, b, `Avant l'achat, le compte affichait $${m(a + b - c)} + ${c} = ${m(a + b)}$ €. Le versement est $${m(a + b)} - ${rel(a)} = ${b}$ €.`, { unite: '€' });
  } },
  { id: 'somme-ecart', chapitre: REL, type: 'ouvert', titre: 'Deux nombres à trouver', generer(d) {
    const y = d === 3 ? -h(11, 95) / 10 : -h(2, d === 1 ? 9 : 30), e = d === 3 ? 2 * h(5, 60) / 10 : 2 * h(1, d === 1 ? 6 : 20), x = y + e;
    return q(`Deux nombres relatifs ont pour somme ${t(x + y)}. Le plus grand dépasse l'autre de ${t(e)}. Quel est le **plus grand** ?`, x, `Si on ajoute l'écart à la somme, on obtient deux fois le plus grand : $${m(x + y)} + ${m(e)} = ${m(2 * x)}$. Le plus grand est $${m(2 * x)} \\div 2 = ${m(x)}$. On vérifie avec l'autre : $${rel(x)} + ${rel(y)} = ${m(x + y)}$.`, texte);
  } },

  // ---------- Les puissances ----------
  { id: 'puissance', chapitre: PUI, type: 'automatisme', titre: 'Calculer une puissance', generer(d) {
    const n = d === 1 ? h(2, 3) : h(2, 4), a = n === 2 ? h(3, 12) : n === 3 ? h(2, 6) : h(2, 4), v = a ** n, prod = (x: string) => Array(n).fill(x).join(' \\times ');
    if (d === 1) return q(`Calcule $${a}^${n}$.`, v, `$${a}^${n} = ${prod(String(a))} = ${m(v)}$.`);
    if (d === 2) { const w = (-a) ** n; return q(`Calcule $(-${a})^${n}$.`, w, `$(-${a})^${n} = ${prod(`(-${a})`)} = ${m(w)}$. ${n % 2 ? 'Il y a un nombre impair de facteurs négatifs : le résultat est négatif.' : 'Il y a un nombre pair de facteurs négatifs : le résultat est positif.'}`, texte); }
    return h(0, 1) ? q(`Calcule $-${a}^${n}$.`, -v, `L'exposant ne concerne que ${a}, pas le signe : $-(${prod(String(a))}) = ${m(-v)}$.`, texte) : q(`Calcule $${a}^${n} - ${a}^0$.`, v - 1, `Un nombre non nul à la puissance 0 vaut 1 : $${m(v)} - 1 = ${m(v - 1)}$.`);
  } },
  { id: 'puissance-dix', chapitre: PUI, type: 'automatisme', titre: 'Puissances de 10', generer(d) {
    const n = d === 1 ? h(2, 6) : -h(1, 4), a = d === 3 ? h(11, 99) / 10 : 1, k = d === 3 ? parmi([h(2, 5), -h(1, 3)]) : n, v = a * 10 ** k;
    return q(`Donne l'écriture décimale de $${a === 1 ? '' : `${m(a)} \\times `}10^{${k}}$.`, v, k > 0 ? `$10^{${k}} = ${m(10 ** k)}$${a === 1 ? '' : `, donc $${m(a)} \\times ${m(10 ** k)} = ${m(v)}$`}.` : `$10^{${k}} = \\dfrac{1}{${m(10 ** -k)}} = ${m(10 ** k)}$${a === 1 ? '' : `, donc $${m(a)} \\times ${m(10 ** k)} = ${m(v)}$`}.`);
  } },
  { id: 'scientifique', chapitre: PUI, type: 'automatisme', titre: 'Écriture scientifique', generer(d) {
    const a = d === 1 ? h(2, 9) : h(11, 99) / 10, k = d === 3 ? -h(1, 4) : h(3, 7), v = a * 10 ** k;
    return q(`L'écriture scientifique de ${t(v)} est $${m(a)} \\times 10^n$. Quelle est la valeur de $n$ ?`, k, `$${m(v)} = ${m(a)} \\times 10^{${k}}$ : la virgule se déplace de ${Math.abs(k)} rang${Math.abs(k) > 1 ? 's' : ''}${k < 0 ? ', et le nombre est plus petit que 1, donc $n$ est négatif' : ''}. $n$ vaut ${t(k)}.`, texte);
  } },
  { id: 'priorites', chapitre: PUI, type: 'automatisme', titre: 'Priorités avec des puissances', generer(d) {
    const a = h(2, 9), b = h(2, 6), c = h(2, 20);
    if (d === 1) return q(`Calcule $${c} + ${b}^2$.`, c + b * b, `La puissance d'abord : $${c} + ${b * b} = ${c + b * b}$.`);
    if (d === 2) return q(`Calcule $${a} \\times ${b}^2 - ${c}$.`, a * b * b - c, `La puissance, puis la multiplication : $${a} \\times ${b * b} - ${c} = ${a * b * b} - ${c} = ${m(a * b * b - c)}$.`, texte);
    return q(`Calcule $(${b} - ${b + a})^2 + ${c} \\times 10^2$.`, a * a + 100 * c, `La parenthèse : $${b} - ${b + a} = -${a}$. Les puissances : $(-${a})^2 = ${a * a}$ et $10^2 = 100$. Puis $${a * a} + ${c} \\times 100 = ${m(a * a + 100 * c)}$.`);
  } },
  { id: 'bacteries', chapitre: PUI, type: 'probleme', titre: 'Les bactéries', generer(d) {
    const n = h(4, 9), k = h(3, 9);
    if (d === 1) return q(`Une bactérie se divise en deux toutes les heures, et ses descendantes aussi. Au départ, il y a une seule bactérie. Combien y en a-t-il après ${n} heures ?`, 2 ** n, `Leur nombre double ${n} fois : $2^{${n}} = ${m(2 ** n)}$.`, { unite: 'bactéries' });
    if (d === 2) return q(`Le nombre de bactéries d'une culture double toutes les heures. Au départ, il y en a ${k}. Combien y en a-t-il après ${n} heures ?`, k * 2 ** n, `Leur nombre est multiplié ${n} fois par 2 : $${k} \\times 2^{${n}} = ${k} \\times ${m(2 ** n)} = ${m(k * 2 ** n)}$.`, { unite: 'bactéries' });
    return q(`Le nombre de bactéries d'une culture double toutes les heures. Il y en a ${k} au départ, et ${t(k * 2 ** n)} maintenant. Combien d'heures se sont écoulées ?`, n, `Le nombre a été multiplié par $${m(k * 2 ** n)} \\div ${k} = ${m(2 ** n)}$. Or $2^{${n}} = ${m(2 ** n)}$, donc ${n} heures.`, { unite: 'heures' });
  } },
  { id: 'octets', chapitre: PUI, type: 'probleme', titre: 'La mémoire du téléphone', generer(d) {
    const g = parmi([16, 32, 64, 128]), p = parmi([2, 4, 8]);
    if (d === 1) return q(`Un gigaoctet vaut $10^9$ octets, et un mégaoctet vaut $10^6$ octets. Combien de mégaoctets y a-t-il dans ${g} gigaoctets ?`, g * 1000, `$10^9 = 10^3 \\times 10^6$ : un gigaoctet vaut 1 000 mégaoctets. $${g} \\times 1\\,000 = ${m(g * 1000)}$.`, { unite: 'Mo' });
    if (d === 2) return q(`Une carte mémoire contient $${g} \\times 10^9$ octets. Une photo occupe $${p} \\times 10^6$ octets. Combien de photos peut-on enregistrer ?`, (g / p) * 1000, `$${g} \\div ${p} = ${g / p}$ et $10^9 \\div 10^6 = 10^3$. On peut enregistrer $${g / p} \\times 1\\,000 = ${m((g / p) * 1000)}$ photos.`, { unite: 'photos' });
    const s = parmi([2, 4, 5]), v = h(3, 12) * 100;
    return q(`Une vidéo occupe $${s} \\times 10^6$ octets par seconde. Combien de secondes peut-on filmer avec $${m((s * v) / 1000)} \\times 10^9$ octets ?`, v, `$${m((s * v) / 1000)} \\times 10^9 = ${m(s * v)} \\times 10^6$. On divise par le débit : $${m(s * v)} \\div ${s} = ${m(v)}$ secondes.`, { unite: 's' });
  } },
  { id: 'pliage', chapitre: PUI, type: 'ouvert', titre: 'La feuille pliée', generer(d) {
    const n = h(4, 8);
    if (d === 1) return q(`On plie une feuille de papier en deux, puis encore en deux, et ainsi de suite, ${n} fois en tout. Combien y a-t-il d'épaisseurs de papier à la fin ?`, 2 ** n, `Chaque pli double le nombre d'épaisseurs : $2^{${n}} = ${m(2 ** n)}$.`, { unite: 'épaisseurs' });
    if (d === 2) return q(`Une feuille de papier a une épaisseur de 0,1 mm. On la plie en deux ${n} fois de suite. Quelle est l'épaisseur du paquet, en millimètres ?`, 0.1 * 2 ** n, `Il y a $2^{${n}} = ${m(2 ** n)}$ épaisseurs, donc $${m(2 ** n)} \\times 0{,}1 = ${m(0.1 * 2 ** n)}$ mm.`, { unite: 'mm' });
    const k = h(5, 12), seuil = Math.round(0.1 * 2 ** (k - 1) * 1.4);
    return q(`Une feuille de papier a une épaisseur de 0,1 mm. On imagine qu'on peut la plier en deux autant qu'on veut. Au bout de combien de plis l'épaisseur dépasse-t-elle ${t(seuil)} mm pour la première fois ?`, k, `Après ${k - 1} plis : $0{,}1 \\times 2^{${k - 1}} = ${m(0.1 * 2 ** (k - 1))}$ mm, ce n'est pas assez. Après ${k} plis : $0{,}1 \\times 2^{${k}} = ${m(0.1 * 2 ** k)}$ mm, c'est dépassé. Il faut ${k} plis.`, { unite: 'plis' });
  } },

  // ---------- Aires et périmètres ----------
  { id: 'aire-figure', chapitre: AIR, type: 'automatisme', titre: "Aire d'une figure", generer(d) {
    const a = h(4, 15), b = h(3, 12);
    if (d === 1) return h(0, 1) ? fig(F.rectangle(a + b, b, `${a + b} cm`, `${b} cm`), q(`Quelle est l'aire d'un rectangle de longueur ${a + b} cm et de largeur ${b} cm ?`, (a + b) * b, `$${a + b} \\times ${b} = ${(a + b) * b}$ cm².`, { unite: 'cm²' })) : fig(F.rectangle(1, 1, `${a} cm`, '', { carre: true }), q(`Quelle est l'aire d'un carré de côté ${a} cm ?`, a * a, `$${a} \\times ${a} = ${a * a}$ cm².`, { unite: 'cm²' }));
    if (d === 2) return fig(F.hauteur(`${a} cm`, `${2 * b} cm`), q(`Un triangle a une base de ${a} cm. La hauteur relative à cette base mesure ${2 * b} cm. Quelle est son aire ?`, a * b, `$${a} \\times ${2 * b} \\div 2 = ${a * b}$ cm².`, { unite: 'cm²' }));
    const c = a + 0.5;
    return fig(F.parallelogramme(`${2 * b} cm`, '?'), q(`Un parallélogramme a une aire de ${t(c * 2 * b)} cm². Un de ses côtés mesure ${2 * b} cm. Quelle est la hauteur relative à ce côté ?`, c, `Aire = côté × hauteur, donc la hauteur vaut $${m(c * 2 * b)} \\div ${2 * b} = ${m(c)}$ cm.`, { unite: 'cm' }));
  } },
  { id: 'conversion-aire', chapitre: AIR, type: 'automatisme', titre: 'Convertir des aires', generer(d) {
    const x = h(12, 98) / 10;
    if (d === 1) return q(`Convertis ${t(x)} m² en dm².`, x * 100, `1 m² = 100 dm² : $${m(x)} \\times 100 = ${m(x * 100)}$ dm².`, { unite: 'dm²' });
    if (d === 2) return q(`Convertis ${t(x * 1000)} cm² en m².`, x / 10, `1 m² = 10 000 cm² : $${m(x * 1000)} \\div 10\\,000 = ${m(x / 10)}$ m².`, { unite: 'm²' });
    return q(`Un hectare vaut 10 000 m². Convertis ${t(x / 10)} km² en hectares.`, x * 10, `1 km² = 1 000 000 m², soit $1\\,000\\,000 \\div 10\\,000 = 100$ hectares. $${m(x / 10)} \\times 100 = ${m(x * 10)}$ ha.`, { unite: 'ha' });
  } },
  { id: 'disque', chapitre: AIR, type: 'automatisme', titre: 'Le disque', generer(d) {
    const ray = h(2, 12), P = 3.14;
    if (d === 1) return fig(F.disque(`${ray} cm`, 'rayon'), q(`Quel est le périmètre d'un cercle de rayon ${ray} cm ? Prends $\\pi \\approx 3{,}14$.`, 2 * P * ray, `$2 \\times 3{,}14 \\times ${ray} = ${m(2 * P * ray)}$ cm.`, { unite: 'cm', tolerance: 0.1 }));
    if (d === 2) return fig(F.disque(`${ray} cm`, 'rayon'), q(`Quelle est l'aire d'un disque de rayon ${ray} cm ? Prends $\\pi \\approx 3{,}14$.`, P * ray * ray, `$3{,}14 \\times ${ray} \\times ${ray} = ${m(P * ray * ray)}$ cm².`, { unite: 'cm²', tolerance: 0.3 }));
    return fig(F.demiDisque(`${2 * ray} cm`, 'diametre'), q(`Quelle est l'aire d'un **demi**-disque de **diamètre** ${2 * ray} cm ? Prends $\\pi \\approx 3{,}14$.`, (P * ray * ray) / 2, `Le rayon est $${2 * ray} \\div 2 = ${ray}$ cm. Le demi-disque a pour aire $3{,}14 \\times ${ray} \\times ${ray} \\div 2 = ${m((P * ray * ray) / 2)}$ cm².`, { unite: 'cm²', tolerance: 0.2 }));
  } },
  { id: 'cloture', chapitre: AIR, type: 'probleme', titre: 'La clôture', generer(d) {
    const L = h(18, 45), l = h(8, 17), g = h(2, 4), prix = h(6, 15), per = 2 * (L + l);
    if (d === 1) return fig(F.rectangle(L, l, `${L} m`, `${l} m`), q(`Un jardin rectangulaire mesure ${L} m sur ${l} m. Quelle longueur de grillage faut-il pour en faire le tour ?`, per, `On calcule le périmètre : $2 \\times (${L} + ${l}) = ${per}$ m.`, { unite: 'm' }));
    if (d === 2) return fig(F.rectangle(L, l, `${L} m`, `${l} m`, { dedans: F.portail(g, L, `${g} m`) }), q(`Un jardin rectangulaire mesure ${L} m sur ${l} m. On l'entoure d'un grillage, en laissant une ouverture de ${g} m pour le portail. Quelle longueur de grillage faut-il ?`, per - g, `Périmètre : $2 \\times (${L} + ${l}) = ${per}$ m. On retire le portail : $${per} - ${g} = ${per - g}$ m.`, { unite: 'm' }));
    return fig(F.rectangle(L, l, `${L} m`, `${l} m`, { dedans: F.portail(g, L, `${g} m`) }), q(`Un jardin rectangulaire mesure ${L} m sur ${l} m. On l'entoure d'un grillage à ${prix} € le mètre, en laissant une ouverture de ${g} m pour le portail. Combien coûte le grillage ?`, (per - g) * prix, `Longueur de grillage : $2 \\times (${L} + ${l}) - ${g} = ${per - g}$ m. Prix : $${per - g} \\times ${prix} = ${m((per - g) * prix)}$ €.`, { unite: '€' }));
  } },
  { id: 'peinture', chapitre: AIR, type: 'probleme', titre: 'Le mur à peindre', generer(d) {
    const L = h(4, 9), H = parmi([2.5, 3]), c = parmi([4, 5, 6]), aire = L * H - 2;
    if (d === 1) return fig(F.rectangle(L, H, `${L} m`, `${t(H)} m`), q(`Un mur rectangulaire mesure ${L} m de long et ${t(H)} m de haut. Quelle surface faut-il peindre ?`, L * H, `$${L} \\times ${m(H)} = ${m(L * H)}$ m².`, { unite: 'm²' }));
    if (d === 2) return fig(F.rectangle(L, H, `${L} m`, `${t(H)} m`, { dedans: F.porte() }), q(`Un mur mesure ${L} m de long et ${t(H)} m de haut. Il contient une porte de 2 m sur 1 m, qu'on ne peint pas. Quelle surface faut-il peindre ?`, aire, `Mur : $${L} \\times ${m(H)} = ${m(L * H)}$ m². Porte : $2 \\times 1 = 2$ m². À peindre : $${m(L * H)} - 2 = ${m(aire)}$ m².`, { unite: 'm²' }));
    const n = Math.ceil(aire / c);
    return fig(F.rectangle(L, H, `${L} m`, `${t(H)} m`, { dedans: F.porte() }), q(`Un mur mesure ${L} m de long et ${t(H)} m de haut. Il contient une porte de 2 m sur 1 m, qu'on ne peint pas. Un pot de peinture couvre ${c} m². Combien de pots faut-il acheter ?`, n, `Surface à peindre : $${L} \\times ${m(H)} - 2 \\times 1 = ${m(aire)}$ m². ${n - 1} pot${n > 2 ? 's' : ''} couvre${n > 2 ? 'nt' : ''} seulement $${n - 1} \\times ${c} = ${(n - 1) * c}$ m², et ${n} pots couvrent $${n} \\times ${c} = ${n * c}$ m². Il en faut ${n}.`, { unite: 'pots' }));
  } },
  { id: 'aire-cachee', chapitre: AIR, type: 'ouvert', titre: 'Des dimensions cachées', generer(d) {
    if (d === 1) { const c = h(4, 20); return q(`Un carré a un périmètre de ${4 * c} cm. Quelle est son aire ?`, c * c, `Le côté mesure $${4 * c} \\div 4 = ${c}$ cm. L'aire est $${c} \\times ${c} = ${c * c}$ cm².`, { unite: 'cm²' }); }
    if (d === 2) { const l = h(3, 15), k = h(2, 4); return q(`La longueur d'un rectangle vaut ${k} fois sa largeur. Son périmètre est de ${2 * (k + 1) * l} cm. Quelle est son aire ?`, k * l * l, `Longueur + largeur : $${2 * (k + 1) * l} \\div 2 = ${(k + 1) * l}$ cm, soit ${k + 1} largeurs. La largeur mesure $${(k + 1) * l} \\div ${k + 1} = ${l}$ cm et la longueur $${k} \\times ${l} = ${k * l}$ cm. L'aire est $${k * l} \\times ${l} = ${m(k * l * l)}$ cm².`, { unite: 'cm²' }); }
    const L = h(8, 15), l = h(4, 7), w = h(1, 3), g = (L + 2 * w) * (l + 2 * w);
    return fig(F.bande(L, l, `${L} m`, `${l} m`, `${w} m`), q(`Une piscine rectangulaire mesure ${L} m sur ${l} m. Une allée de ${w} m de large en fait tout le tour. Quelle est l'aire de l'**allée** ?`, g - L * l, `Avec l'allée, le grand rectangle mesure ${L + 2 * w} m sur ${l + 2 * w} m : $${L + 2 * w} \\times ${l + 2 * w} = ${g}$ m². La piscine : $${L} \\times ${l} = ${L * l}$ m². L'allée : $${g} - ${L * l} = ${g - L * l}$ m².`, { unite: 'm²' }));
  } },

  // ---------- Arithmétique ----------
  { id: 'divisible', chapitre: ARI, type: 'automatisme', titre: 'Critères de divisibilité', generer(d) {
    if (d === 3) { const k = parmi([1, 3, 9]); let n = h(100, 999) * k; while (k === 1 ? n % 3 === 0 : k === 3 ? n % 9 === 0 : false) n += k; const s = String(n).split('').reduce((a, c) => a + Number(c), 0), rep = k === 1 ? 'ni par 3 ni par 9' : k === 3 ? 'par 3 mais pas par 9' : 'par 3 et par 9';
      return qcm(`Le nombre ${t(n)} est-il divisible par 3 ? par 9 ?`, rep, ['par 3 et par 9', 'par 3 mais pas par 9', 'ni par 3 ni par 9'], `La somme des chiffres est $${String(n).split('').join(' + ')} = ${s}$. On regarde si ${s} est divisible par 3, puis par 9 : ${t(n)} est divisible ${rep}.`.replace('est divisible ni', "n'est divisible ni"), true); }
    const p = parmi([2, 3, 5]), autres = [2, 3, 5].filter((x) => x !== p); let k = h(d === 1 ? 8 : 60, d === 1 ? 40 : 700); while (autres.some((x) => k % x === 0)) k++;
    const n = p * k;
    return qcm(`Parmi ces nombres, lequel est un diviseur de ${t(n)} ?`, String(p), ['2', '3', '5'], `${{ 2: 'Son dernier chiffre est pair', 3: `La somme de ses chiffres, ${String(n).split('').reduce((a, c) => a + Number(c), 0)}, est divisible par 3`, 5: 'Son dernier chiffre est 5' }[p]}, donc ${t(n)} est divisible par ${p}. Les deux autres critères ne marchent pas.`, true);
  } },
  { id: 'premier', chapitre: ARI, type: 'automatisme', titre: 'Premier ou pas ?', generer(d) {
    const max = [30, 60, 100][d - 1]; let n = h(max / 2 - 10, max); if (h(0, 1)) while (!premier(n)) n--; else while (premier(n) || (d > 1 && (n % 2 === 0 || n % 5 === 0))) n--;
    let k = 2; while (n % k) k++;
    return qcm(`Le nombre ${n} est-il premier ?`, premier(n) ? 'oui' : 'non', ['oui', 'non'], premier(n) ? `Oui : ses seuls diviseurs sont 1 et ${n}.` : `Non : $${n} = ${k} \\times ${n / k}$, il a donc d'autres diviseurs que 1 et lui-même.`, true);
  } },
  { id: 'facteur-premier', chapitre: ARI, type: 'automatisme', titre: 'Décomposer en facteurs premiers', generer(d) {
    const p = [2, 3, 5, 7, 11, 13], l = Array.from({ length: d + 1 }, () => parmi(p.slice(0, d + 2))).sort((a, b) => a - b), n = l.reduce((a, b) => a * b, 1), g = l[l.length - 1];
    return q(`Décompose ${t(n)} en produit de facteurs premiers. Quel est le **plus grand** facteur premier ?`, g, `$${m(n)} = ${l.join(' \\times ')}$. Le plus grand facteur premier est ${g}.`);
  } },
  { id: 'diviseur-commun', chapitre: ARI, type: 'automatisme', titre: 'Plus grand diviseur commun', generer(d) {
    const g = d === 1 ? h(2, 9) : h(6, 10 * d), a = h(2, 4 + d); let b = a; while (pgcd(a, b) > 1 || a === b) b = h(2, 6 + 2 * d);
    return q(`Quel est le plus grand diviseur commun de ${g * a} et ${g * b} ?`, g, `$${g * a} = ${g} \\times ${a}$ et $${g * b} = ${g} \\times ${b}$. Les nombres ${a} et ${b} n'ont pas d'autre diviseur commun que 1, donc c'est ${g}.`);
  } },
  { id: 'bouquets', chapitre: ARI, type: 'probleme', titre: 'Des lots identiques', generer(d) {
    const g = h(4, 6 + 4 * d), a = h(2, 5); let b = a; while (pgcd(a, b) > 1 || a === b) b = h(2, 7);
    const [x, y, lot] = parmi([['roses', 'tulipes', 'bouquets'], ['chocolats noirs', 'chocolats au lait', 'sachets'], ['cahiers', 'stylos', 'lots']]), debut = `On veut faire le plus possible de ${lot} identiques avec ${g * a} ${x} et ${g * b} ${y}, en utilisant tout.`;
    const pq = `On cherche le plus grand diviseur commun de ${g * a} et ${g * b} : $${g * a} = ${g} \\times ${a}$ et $${g * b} = ${g} \\times ${b}$, donc ${g} ${lot}.`;
    if (d < 3) return q(`${debut} Combien de ${lot} peut-on faire ?`, g, pq, { unite: lot });
    return q(`${debut} Combien y a-t-il de ${y} dans chacun ?`, b, `${pq} Dans chacun : $${g * b} \\div ${g} = ${b}$ ${y}.`, { unite: y });
  } },
  { id: 'rencontre', chapitre: ARI, type: 'probleme', titre: 'En même temps', generer(d) {
    const [a, b] = parmi(d === 1 ? [[4, 6], [6, 8], [6, 9], [10, 15], [4, 10]] : d === 2 ? [[12, 18], [15, 20], [12, 20], [16, 24], [14, 21]] : [[18, 24], [24, 36], [28, 42], [30, 45], [36, 48]]), p = ppcm(a, b);
    const e = parmi([`Un bus rouge part toutes les ${a} minutes et un bus bleu toutes les ${b} minutes. Ils viennent de partir ensemble.`, `Deux phares s'allument : l'un toutes les ${a} minutes, l'autre toutes les ${b} minutes. Ils viennent de s'allumer ensemble.`]);
    return q(`${e} Dans combien de minutes cela se reproduira-t-il pour la première fois ?`, p, `On cherche le plus petit multiple commun de ${a} et ${b} : $${a} \\times ${p / a} = ${p}$ et $${b} \\times ${p / b} = ${p}$. Aucun multiple commun n'est plus petit, donc ${p} minutes.`, { unite: 'minutes' });
  } },
  { id: 'reste-commun', chapitre: ARI, type: 'ouvert', titre: 'Toujours le même reste', generer(d) {
    const l = parmi(d === 1 ? [[2, 3], [3, 4], [3, 5], [4, 6]] : d === 2 ? [[2, 3, 5], [3, 4, 5], [4, 5, 6], [2, 5, 6]] : [[4, 5, 7], [6, 8, 9], [5, 6, 9], [4, 6, 7]]), p = l.reduce(ppcm, 1), s = d === 3 ? h(1, 3) : 1, n = p + s;
    const liste = l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1];
    return q(`Quel est le plus petit nombre entier, plus grand que ${Math.max(...l)}, dont la division par ${liste} donne toujours le reste ${s} ?`, n, `Si on enlève ${s}, on obtient un multiple commun de ${liste}. Le plus petit est ${p} (${l.map((x) => `$${x} \\times ${p / x} = ${p}$`).join(', ')}). Le nombre cherché est $${p} + ${s} = ${n}$.`);
  } },

  // ---------- Les fractions ----------
  { id: 'fractions-egales', chapitre: FRA, type: 'automatisme', titre: 'Fractions égales', generer(d) {
    const b = h(3, 9), a = h(1, b + 3), k = h(2, 4 + 2 * d);
    if (d === 1) return q(`Complète : $${frac(a, b)} = ${frac('?', b * k)}$`, a * k, `Le dénominateur est multiplié par ${k}, donc le numérateur aussi : $${a} \\times ${k} = ${a * k}$.`);
    if (d === 2) return q(`Complète : $${frac(a * k, b * k)} = ${frac(a, '?')}$`, b, `$${a * k} \\div ${k} = ${a}$ : on divise aussi le dénominateur par ${k}, $${b * k} \\div ${k} = ${b}$.`);
    const [x, y] = simplifier(a, b); let j = h(2, 9); if (j === k) j++;
    return q(`Complète : $${frac(x * k, y * k)} = ${frac('?', y * j)}$`, x * j, `On simplifie : $${frac(x * k, y * k)} = ${frac(x, y)}$. Puis on multiplie en haut et en bas par ${j} : $${x} \\times ${j} = ${x * j}$.`);
  } },
  { id: 'comparer-fractions', chapitre: FRA, type: 'automatisme', titre: 'La plus grande fraction', generer(d) {
    let [a, b, c, e] = [1, 2, 1, 2];
    do { b = h(3, 12); e = d === 1 ? b : d === 2 ? b * h(2, 4) : h(3, 12); a = h(1, b + 2); c = h(1, e + 2); } while (a * e === b * c || (d === 3 && (b === e || b % e === 0 || e % b === 0)));
    const D = ppcm(b, e), x = (a * D) / b, y = (c * D) / e, rep = x > y ? `${a}/${b}` : `${c}/${e}`;
    return qcm(`Quelle est la plus grande fraction : $${frac(a, b)}$ ou $${frac(c, e)}$ ?`, rep, [`${a}/${b}`, `${c}/${e}`], `${d === 1 ? 'Même dénominateur' : `On met au même dénominateur : $${frac(a, b)} = ${frac(x, D)}$ et $${frac(c, e)} = ${frac(y, D)}$`}. On compare les numérateurs ${x} et ${y} : la plus grande est ${rep}.`);
  } },
  { id: 'additionner-fractions', chapitre: FRA, type: 'automatisme', titre: 'Additionner et soustraire', generer(d) {
    const b = h(3, 9), e = d === 1 ? b : d === 2 ? b * h(2, 4) : parmi([4, 5, 6, 7, 8, 9, 10].filter((x) => x !== b && x % b && b % x)), D = ppcm(b, e), a = h(1, b + 3), c = h(1, e - 1), x = (a * D) / b, y = (c * D) / e, plus = x < y || h(0, 1) === 1, s = plus ? x + y : x - y;
    if (!s) return this.generer(d);
    const o = plus ? '+' : '-', [u, v] = simplifier(s, D);
    return q(`Calcule $${frac(a, b)} ${o} ${frac(c, e)}$. Donne une fraction ou un nombre entier.`, f(s, D), `$${frac(a, b)} ${o} ${frac(c, e)} = ${D === b && D === e ? '' : `${frac(x, D)} ${o} ${frac(y, D)} = `}${frac(s, D)}${v === D ? '' : ` = ${v === 1 ? u : frac(u, v)}`}$, soit ${f(s, D)}.`, texte);
  } },
  { id: 'irreductible', chapitre: FRA, type: 'automatisme', titre: 'Rendre irréductible', generer(d) {
    const k = d === 1 ? parmi([2, 5, 10]) : d === 2 ? h(3, 9) : h(11, 24); let b = h(3, 9), a = h(2, 11); while (pgcd(a, b) > 1) a = h(2, 11);
    return q(`On rend irréductible la fraction $${frac(a * k, b * k)}$. Quel est alors son **dénominateur** ?`, b, `On divise en haut et en bas par ${k} : $${frac(a * k, b * k)} = ${frac(a, b)}$, et ${a} et ${b} n'ont pas d'autre diviseur commun que 1. Le dénominateur est ${b}.`);
  } },
  { id: 'gateau', chapitre: FRA, type: 'probleme', titre: 'Le gâteau partagé', generer(d) {
    const p = prenom(); let s = prenom(); while (s === p) s = prenom();
    const [b, e] = parmi(d === 1 ? [[8, 8], [6, 6], [10, 10], [12, 12]] : d === 2 ? [[4, 8], [3, 6], [5, 10], [3, 12], [4, 12]] : [[3, 4], [4, 5], [3, 5], [4, 6], [6, 8]]), D = ppcm(b, e);
    const a = d === 1 ? h(1, 3) : 1, c = d === 1 ? h(1, 2) : d === 2 ? h(1, Math.floor(e / 2) - 1) : h(1, 2), x = (a * D) / b, y = (c * D) / e, z = D - x - y;
    return q(`${p} mange $${frac(a, b)}$ d'un gâteau et ${s} en mange $${frac(c, e)}$. Quelle fraction du gâteau reste-t-il ?`, f(z, D), `Ensemble : $${frac(a, b)} + ${frac(c, e)} = ${frac(x + y, D)}$. Il reste $1 - ${frac(x + y, D)} = ${frac(z, D)}$ du gâteau, soit ${f(z, D)}.`, texte);
  } },
  { id: 'fraction-de', chapitre: FRA, type: 'probleme', titre: "Une fraction d'une quantité", generer(d) {
    const b = h(3, 8); let a = h(1, b - 1); const k = h(4, 15), n = b * k;
    if (d === 1) return q(`Un collège compte ${n} élèves en 4e. $${frac(a, b)}$ d'entre eux mangent à la cantine. Combien d'élèves mangent à la cantine ?`, a * k, `$${n} \\div ${b} \\times ${a} = ${a * k}$ élèves.`, { unite: 'élèves' });
    if (d === 2) return q(`Un livre a ${n} pages. ${prenom()} en a lu $${frac(a, b)}$. Combien de pages reste-t-il à lire ?`, n - a * k, `Pages lues : $${n} \\div ${b} \\times ${a} = ${a * k}$. Il reste $${n} - ${a * k} = ${n - a * k}$ pages.`, { unite: 'pages' });
    a = 1; const c = h(2, 5), M = b * (b - 1) * c * 2, reste = M - M / b, e = b - 1;
    return q(`${prenom()} a ${M} €. Un premier achat coûte $${frac(1, b)}$ de cette somme. Le deuxième coûte $${frac(1, e)}$ de ce qui **reste**. Combien d'argent reste-t-il à la fin ?`, reste - reste / e, `Premier achat : $${M} \\div ${b} = ${M / b}$ €, il reste $${M} - ${M / b} = ${reste}$ €. Deuxième achat : $${reste} \\div ${e} = ${reste / e}$ €. À la fin : $${reste} - ${reste / e} = ${reste - reste / e}$ €.`, { unite: '€' });
  } },
  { id: 'fraction-inverse', chapitre: FRA, type: 'ouvert', titre: 'Retrouver le tout', generer(d) {
    if (d === 1) { const b = h(3, 8), a = h(2, b - 1), k = h(3, 15); return q(`Les $${frac(a, b)}$ d'un nombre valent ${a * k}. Quel est ce nombre ?`, b * k, `$${frac(1, b)}$ du nombre vaut $${a * k} \\div ${a} = ${k}$. Le nombre cherché vaut $${b} \\times ${k} = ${b * k}$.`); }
    if (d === 2) { const b = h(4, 8), k = h(5, 12), a = h(1, b - 2); return q(`Un réservoir était plein. Après avoir utilisé $${frac(a, b)}$ de l'eau, il reste ${(b - a) * k} litres. Combien de litres contient le réservoir plein ?`, b * k, `Il reste $1 - ${frac(a, b)} = ${frac(b - a, b)}$ de l'eau. Donc $${frac(1, b)}$ correspond à $${(b - a) * k} \\div ${b - a} = ${k}$ litres, et le tout à $${b} \\times ${k} = ${b * k}$ litres.`, { unite: 'litres' }); }
    const [b, c] = parmi([[2, 3], [3, 4], [2, 5], [3, 5], [4, 6], [3, 6]]), D = ppcm(b, c), pris = D / b + D / c, reste = D - pris, k = h(4, 25);
    return q(`Une équipe partage une prime. La capitaine en reçoit $${frac(1, b)}$, le gardien $${frac(1, c)}$, et les autres se partagent les ${t(reste * k)} € qui restent. Quel est le montant de la **prime** ?`, D * k, `La capitaine et le gardien reçoivent $${frac(1, b)} + ${frac(1, c)} = ${frac(pris, D)}$. Il reste $1 - ${frac(pris, D)} = ${frac(reste, D)}$ de la prime. Donc $${frac(1, D)}$ vaut $${m(reste * k)} \\div ${reste} = ${k}$ €, et la prime vaut $${D} \\times ${k} = ${m(D * k)}$ €.`, { unite: '€' });
  } },
];
