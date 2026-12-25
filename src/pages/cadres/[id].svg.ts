// Les vignettes des cadres, pour l'onglet « Cadres » de l'inventaire : une image par cadre, fabriquée avec le site.
import { FAMILLES, PALIERS, TROPHEES } from '../../cadres/regles.js';

const DESSINS = import.meta.glob<{ default: any }>('../../cadres/{maths,armurerie,foret,cosmos,trophees}.js');
export const getStaticPaths = () => [...Object.keys(FAMILLES).map((f) => [f, PALIERS] as const), ['trophees', Object.keys(TROPHEES)] as const].flatMap(([famille, paliers]) => paliers.map((palier) => ({ params: { id: `${famille}-${palier}` }, props: { famille, palier } })));
export async function GET({ props: { famille, palier } }: { props: { famille: string; palier: number | string } }) {
  const { derriere = '', devant } = (await DESSINS[`../../cadres/${famille}.js`]()).default.paliers[palier];
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-200 -200 400 400" font-family="sans-serif" font-weight="700">${derriere}<circle r="121" fill="#59634f"/><circle r="99" fill="#92a487"/>${devant}</svg>`.replace(/\d+\.\d{3,}/g, (x) => String(Math.round(Number(x) * 100) / 100)), { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
}
