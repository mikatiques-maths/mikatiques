// Le grand monstre de l'arène, en 3D : il attend, esquive, encaisse et tombe. Images : public/monstres3d (planches de 24 ou 12 images, 6 par ligne), fabriquées par maquettes/monstres3d.
// Le dessin de monstres.js reste en dessous : il sert tant que les images ne sont pas là, ou si le navigateur ne lit pas l'AVIF.
import { u } from '../lib/url';
import { CADRES, ECH } from './cadres.js';
import { suivre } from '../scripts/rythme';

/** Noms des fichiers, quand ce ne sont pas ceux des monstres. */
export const NOMS: Record<string, string> = { glouton: 'gelatitan', minotaure: 'minodedale', dragon: 'fractalgor', kraken: 'krakencre' };
/** Durée d'une image au repos : les gluants tremblotent vite, la pierre est lente. */
const RYTHMES: Record<string, number> = { virgulin: 85, signos: 90, retenard: 85, rapporthibou: 100, hexatortue: 140, pythonagore: 95, kubor: 125, pyrax: 120, octaedros: 135, gommator: 80, calculox: 90, kompassor: 95, troikar: 75, dedoublob: 80, zeros: 100, gelatitan: 109, minodedale: 132, fractalgor: 109, sphinx: 150, divizero: 127, krakencre: 115 };
const V = '?v=1';
/** L'adresse d'une planche. */
export const image3d = (m: string, planche: string) => u(`/monstres3d/${m}-${planche}.avif`) + V;
const calme = matchMedia('(prefers-reduced-motion: reduce)'), attendre = (ms: number) => new Promise((r) => setTimeout(r, ms));
type Planche = { img: HTMLImageElement; nom: string };
/** repeindre : change l'image qu'on vient de dessiner (la corruption de la tour) ; k : son numéro. vite : actions plus courtes. */
interface Options { repeindre?: (dessin: CanvasRenderingContext2D, m: string, x: number, y: number, l: number, h: number, k: number) => void; vite?: boolean }

/** Pose le monstre dans l'arène. part : ce qu'il lui reste de vie, de 0 à 1. */
export function animer(corps: HTMLElement, id: string, boss: boolean, part: number, { repeindre, vite = false }: Options = {}) {
  const m = NOMS[id] ?? id, cadres = (CADRES as Record<string, Record<string, number[]>>)[m], [l, h] = boss ? [880, 840] : [680, 680], ms = RYTHMES[m], toile = document.createElement('canvas'), dessin = toile.getContext('2d', { willReadFrequently: !!repeindre })!, r = vite ? .7 : 1;
  toile.width = l * ECH; toile.height = h * ECH; toile.className = 'anime'; toile.setAttribute('aria-hidden', 'true');
  const recues = new Map<string, Promise<Planche | null>>(), pretes = new Map<string, Planche>();
  let vie = part, tour = 0, fini = false;
  const niveau = () => (vie > 2 / 3 ? 0 : vie > 1 / 3 ? 1 : 2);
  function charger(nom: string) {
    if (!cadres?.[nom]) return Promise.resolve(null);
    if (!recues.has(nom)) { const img = new Image(); img.src = image3d(m, nom); recues.set(nom, img.decode().then(() => { const p = { img, nom }; pretes.set(nom, p); return p; }).catch(() => { recues.delete(nom); return null; })); }
    return recues.get(nom)!;
  }
  let peinte: { nom: string; c: HTMLCanvasElement; vues: Set<number> } | undefined; // la planche en boucle déjà repeinte : chaque image ne se repeint qu'une fois
  function peindre({ img, nom }: Planche, k: number, garder = false) {
    const [x, y, w, t] = cadres[nom], W = Math.round(w * ECH), H = Math.round(t * ECH), dx = (k % 6) * W, dy = Math.floor(k / 6) * H;
    dessin.clearRect(0, 0, toile.width, toile.height);
    if (repeindre && garder && peinte?.nom !== nom) peinte = { nom, c: Object.assign(document.createElement('canvas'), { width: W * 6, height: H * 4 }), vues: new Set() };
    const prete = garder && peinte?.vues.has(k);
    dessin.drawImage(prete ? peinte!.c : img, dx, dy, W, H, x * ECH, y * ECH, W, H);
    if (repeindre && !prete) { repeindre(dessin, m, x * ECH, y * ECH, W, H, k); if (garder) { peinte!.c.getContext('2d')!.drawImage(toile, x * ECH, y * ECH, W, H, dx, dy, W, H); peinte!.vues.add(k); } }
    if (!toile.isConnected && !fini) { corps.append(toile); corps.classList.add('en-3d'); }
  }
  /** Une planche en boucle, jusqu'à la prochaine action. */
  function boucler(p: Planche, duree: number) {
    const moi = ++tour; let vu = -1;
    peindre(p, 0, true);
    if (calme.matches) return;
    const arreter = suivre((temps) => {
      if (moi !== tour || fini) return arreter();
      const k = Math.floor(temps / duree) % 24, { top, bottom, width } = toile.getBoundingClientRect();
      if (k !== vu && width && bottom > 0 && top < innerHeight) peindre(p, vu = k, true); // caché ou hors de l'écran : il attend
    });
  }
  async function jouer(p: Planche, n: number, duree: number) { const moi = ++tour; for (let k = 0; k < n && moi === tour && !fini; k++) { peindre(p, k); await attendre(duree); } }
  async function repos() { const moi = tour, n = niveau(), p = await charger(`vie${n}`); if (p && moi === tour && !fini) boucler(p, ms * [1, 1.12, 1.3][n]); }
  /** À terre : s'il respire encore, sa boucle de K.O. ; sinon le tas ou la flaque. */
  async function aTerre() { const moi = tour, ko = await charger('ko'), p = ko ?? await charger('mort'); if (!p || moi !== tour || fini) return; if (ko) boucler(p, 150); else { tour++; peindre(p, 23); } }
  /** D'abord ce qui peut servir au prochain coup. coup : la part de vie qu'enlève une bonne réponse. */
  async function prevoir(coup: number) {
    const n = niveau(); if (calme.matches) return;
    await charger(`esquive${n}`);
    if (vie - coup < .01) { if (await charger('mort')) charger('ko'); return; }
    vie -= coup; const s = niveau(); vie += coup;
    await charger(`coup${s}`); if (s !== n) charger(`vie${s}`);
  }
  (vie > 0 ? repos() : aTerre());
  return {
    prevoir,
    /** Renvoient false si les images ne sont pas arrivées : le duel garde alors son ancien mouvement. */
    esquiver() { const p = pretes.get(`esquive${niveau()}`); if (!p || !toile.isConnected) return false; jouer(p, 12, (boss ? 72 : 60) * r).then(repos); return true; },
    toucher(part2: number) { vie = part2; const p = pretes.get(`coup${niveau()}`); if (!p || !toile.isConnected) { repos(); return false; } jouer(p, 12, (boss ? 76 : 64) * r).then(repos); return true; },
    async tomber() { vie = 0; const p = toile.isConnected ? await Promise.race([charger('mort'), attendre(2500).then(() => null)]) : null; if (!p) { toile.remove(); corps.classList.remove('en-3d'); return; } if (!calme.matches) await jouer(p, 24, (boss ? 78 : 66) * r); await aTerre(); },
    retirer() { fini = true; tour++; toile.remove(); corps.classList.remove('en-3d'); },
  };
}
