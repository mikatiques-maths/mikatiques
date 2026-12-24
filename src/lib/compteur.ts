// Ce que le site envoie à GoatCounter pour compter les visites, et rien d'autre. Leur programme officiel n'est pas utilisé : il envoie aussi les mots cherchés.
const COMPTEUR = 'https://mikatiques.goatcounter.com/count';

export function adresseCompteur({ chemin, base = '', titre, provenance = '', site = '', largeur }: { chemin: string; base?: string; titre: string; provenance?: string; site?: string; largeur: number }) {
  let depuis = '';
  try { const { protocol, hostname } = new URL(provenance); if (/^https?:$/.test(protocol) && hostname !== site) depuis = hostname; } catch { /* arrivée directe */ } // seulement le nom du site d'où l'on vient
  const p = new URLSearchParams({ p: (base && chemin.startsWith(base + '/') ? chemin.slice(base.length) : chemin) || '/', t: titre.replace(/ \| MikaTiques$/, ''), s: String(largeur), rnd: Math.random().toString(36).slice(2, 7) });
  if (depuis) p.set('r', depuis);
  return `${COMPTEUR}?${p}`;
}
