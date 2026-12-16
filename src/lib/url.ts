// Construit une adresse interne en tenant compte de l'adresse de base du site
// (sur GitHub Pages, le site vit dans un sous-dossier, par ex. /mikatiques/).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function u(chemin = '/'): string {
  if (!chemin.startsWith('/')) chemin = '/' + chemin;
  return BASE + chemin;
}
