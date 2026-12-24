// Transforme les blocs spéciaux écrits dans les chapitres en encadrés du site.
//
//   :::definition{titre="Angle"}  …  :::     → encadré « Définition »
//   :::propriete / :::retenir                → encadré rouge « À retenir »
//   :::methode                               → encadré « Méthode »
//   :::exemple                               → encadré « Exemple »
//   :::astuce / :::erreur                    → post-it
//   :::remarque                              → remarque discrète
//   :::reponse / :::indice / :::correction   → texte caché, à déplier
//   ::geogebra{lien="https://www.geogebra.org/m/xxxx"}
//   ::video{lien="https://www.youtube.com/watch?v=xxxx"}
//   ::animation{fichier="mon-animation.html"}
//   :fluo[mot important]                     → surligné au fluo
import { visit } from 'unist-util-visit';

const ENCADRES = {
  definition: { classe: 'bloc bloc-def', titre: 'Définition' },
  propriete: { classe: 'bloc bloc-retenir', titre: 'À retenir' },
  retenir: { classe: 'bloc bloc-retenir', titre: 'À retenir' },
  methode: { classe: 'bloc bloc-methode', titre: 'Méthode' },
  exemple: { classe: 'bloc bloc-exemple', titre: 'Exemple' },
  remarque: { classe: 'bloc bloc-remarque', titre: 'Remarque' },
  astuce: { classe: 'postit', titre: 'Astuce' },
  erreur: { classe: 'postit postit-rose', titre: 'Erreur fréquente' },
};
const DEPLIABLES = { reponse: 'Voir la réponse', indice: 'Indice', correction: 'Correction' };

const echap = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function idGeogebra(lien = '') {
  const m = lien.match(/geogebra\.org\/(?:m|material\/show\/id|classic|calculator|graphing|geometry)\/([A-Za-z0-9]+)/);
  return m ? m[1] : lien.trim();
}
function idYoutube(lien = '') {
  const m = lien.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : lien.trim();
}

/** Un grand nombre (25 204 879 603) ne se coupe pas en fin de ligne, et « : » ou « ? » ne commence jamais une ligne. */
export const insecables = (t) => t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/ (?=[:;?!»])/g, '\u00a0').replace(/« /g, '«\u00a0');

export default function remarkMikatiques(options = {}) {
  const base = (options.base || '/').replace(/\/$/, '');
  return (tree) => {
    visit(tree, 'text', (node) => { node.value = insecables(node.value); });
    visit(tree, (node, index, parent) => {
      // Images : on ajoute l'adresse de base du site (utile sur GitHub Pages).
      if (node.type === 'image' && node.url?.startsWith('/') && base && !node.url.startsWith(base + '/')) {
        node.url = base + node.url;
      }

      if (node.type === 'textDirective' && node.name === 'fluo') {
        node.data = { hName: 'mark' };
        return;
      }

      if (node.type === 'containerDirective') {
        const attrs = node.attributes || {};
        // Le titre peut venir de {titre="..."} ou de la syntaxe :::definition[Mon titre]
        let titre = attrs.titre;
        const premier = node.children[0];
        if (premier?.data?.directiveLabel) {
          titre = premier.children.map((c) => c.value || '').join('');
          node.children.shift();
        }
        if (ENCADRES[node.name]) {
          const e = ENCADRES[node.name];
          const libelle = e.titre + (titre && titre !== e.titre ? ' : ' + titre : '');
          node.data = { hName: 'aside', hProperties: { className: e.classe.split(' ') } };
          node.children.unshift({
            type: 'paragraph',
            data: { hName: 'p', hProperties: { className: ['bloc-titre'] } },
            children: [{ type: 'text', value: libelle }],
          });
        } else if (DEPLIABLES[node.name]) {
          node.data = { hName: 'details', hProperties: { className: ['depliable', 'depliable-' + node.name] } };
          node.children.unshift({
            type: 'paragraph',
            data: { hName: 'summary' },
            children: [{ type: 'text', value: titre || DEPLIABLES[node.name] }],
          });
        }
        return;
      }

      if (node.type === 'leafDirective' && parent && typeof index === 'number') {
        const a = node.attributes || {};
        let html = '';
        if (node.name === 'geogebra') {
          const id = idGeogebra(a.lien || a.id);
          html = `<div class="media-clic" data-media="geogebra" data-id="${echap(id)}" data-titre="${echap(a.titre || 'Figure GeoGebra')}"></div>`;
        } else if (node.name === 'video') {
          const id = idYoutube(a.lien || a.id);
          html = `<div class="media-clic" data-media="video" data-id="${echap(id)}" data-titre="${echap(a.titre || 'Vidéo')}"></div>`;
        } else if (node.name === 'animation') {
          const src = `${base}/animations/${echap(a.fichier || '')}`;
          html = `<figure class="animation"><iframe src="${src}" title="${echap(a.titre || 'Animation')}" loading="lazy" sandbox="allow-scripts allow-same-origin allow-modals" allow="fullscreen" style="height:${parseInt(a.hauteur) || 420}px"></iframe>${a.titre ? `<figcaption>${echap(a.titre)}</figcaption>` : ''}</figure>`;
        }
        if (html) parent.children[index] = { type: 'html', value: html };
      }
    });
  };
}
