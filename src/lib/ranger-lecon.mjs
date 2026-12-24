// Range le cours d'un chapitre en notions, à la fabrication du site : la règle à gauche (.regle), ses exemples et ses astuces en face (.face).
// data-encre donne la couleur du stylo : rouge = à savoir (définitions, propriétés, méthodes), vert = exemples. Styles : styles/lecon.css
const classes = (n) => n.properties?.className ?? [];
const genre = (n) =>
  n.type !== 'element' ? 'texte'
  : classes(n).some((c) => ['bloc-def', 'bloc-retenir', 'bloc-methode'].includes(c)) ? 'regle'
  : classes(n).includes('bloc-exemple') ? 'exemple'
  : classes(n).some((c) => ['postit', 'bloc-remarque'].includes(c)) ? 'note'
  : n.tagName === 'h3' ? 'titre' : 'texte';
const ENCRES = { regle: 'rouge', titre: 'rouge', exemple: 'vert' };
const div = (className, children) => ({ type: 'element', tagName: 'div', properties: { className: [className] }, children });

export function ranger(noeuds) {
  const parties = [];
  let partie, notion;
  for (const n of noeuds) {
    if (n.type === 'text' && !n.value.trim()) continue;
    if (n.tagName === 'h2' || !partie) { parties.push((partie = { titre: [], notions: [] })); notion = null; }
    if (n.tagName === 'h2') { partie.titre.push(n); continue; }
    const g = genre(n), enFace = g === 'exemple' || g === 'note';
    if (ENCRES[g]) n.properties.dataEncre = ENCRES[g];
    // Une nouvelle notion commence après un exemple, à un sous-titre, ou à la deuxième règle
    if (!notion || (!enFace && (notion.exemple || (g === 'titre' && notion.regle.length) || (g === 'regle' && notion.aSaRegle)))) partie.notions.push((notion = { regle: [], exemples: [], notes: [] }));
    if (g === 'regle') notion.aSaRegle = true;
    if (g === 'exemple') notion.exemple = true;
    (g === 'exemple' ? notion.exemples : g === 'note' ? notion.notes : notion.regle).push(n);
  }
  return parties.map((p) => div('partie-lecon', [...p.titre, ...p.notions.map((x) => {
    const face = [...x.exemples, ...x.notes];
    return div('notion', [div('regle', x.regle), ...(face.length ? [div('face', face)] : [])]);
  })]));
}

export default function rangerLecon() {
  return (arbre, fichier) => { if (/[\\/]content[\\/]chapitres[\\/]/.test(fichier.path ?? '')) arbre.children = ranger(arbre.children); };
}
