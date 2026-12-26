// Page Thèmes : le vaisseau de l'élève. Il tourne autour de sa planète (devant, puis derrière) et vole jusqu'à celle qu'on choisit, en laissant de la fumée.
// Tout est dessiné image par image ; avec « mouvement réduit », il reste garé à côté de la planète.
import { suivre } from './rythme';

type Point = [number, number];
interface Vol { depuis: Point; a: Point; b: Point; fin: Point; angle: number; debut: number; duree: number; arrive: () => void }
interface Bouffee { x: number; y: number; vx: number; vy: number; r: number; age: number; vie: number; force: number }

const TOUR = 11000; // durée d'un tour de planète, en millisecondes
const PENTE = -0.28; // l'orbite est penchée comme l'anneau des planètes

export function creerVaisseau(vaisseau: HTMLElement, calme: MediaQueryList) {
  const fumee = document.createElement('canvas'), toile = fumee.getContext('2d')!;
  fumee.className = 'fumee';
  let vue: HTMLElement | null = null, escale: HTMLElement | null = null, vol: Vol | null = null, bouffees: Bouffee[] = [];
  let ici: Point = [0, 0], avant: Point = [0, 0], angle = 0, sens = 1, penche = 0, image = 0, dernier = 0, attente = 0;

  const telephone = () => innerWidth <= 760;
  /** Centre d'une planète dans la galaxie. Mesuré sans les animations en cours ; hors téléphone, un astre est placé par le centre de sa planète. */
  function centre(astre: HTMLElement): Point {
    if (!telephone()) return [astre.offsetLeft, astre.offsetTop];
    let e: HTMLElement | null = astre.querySelector<HTMLElement>('.planete')!, x = e.offsetWidth / 2, y = e.offsetHeight / 2;
    for (; e && e !== vue; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; }
    return [x, y];
  }
  const diametre = () => escale!.querySelector<HTMLElement>('.planete')!.offsetWidth;
  /** Point de l'orbite autour d'une planète, à un angle donné. */
  function orbite(astre: HTMLElement, t: number): Point {
    const [x, y] = centre(astre), d = diametre(), a = d * (telephone() ? 0.72 : 1.12) * Math.cos(t), b = d * 0.32 * Math.sin(t);
    return [x + a * Math.cos(PENTE) - b * Math.sin(PENTE), y - d * 0.12 + a * Math.sin(PENTE) + b * Math.cos(PENTE)];
  }
  function poser([x, y]: Point, taille: number, derriere: boolean) {
    vaisseau.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${penche}rad) scale(${taille})`;
    vaisseau.style.zIndex = derriere ? '-1' : '1';
    vaisseau.style.setProperty('--sens', sens.toFixed(3));
  }
  /** Une bouffée à la sortie du moteur. force : 1 en vol, moins au repos ; recul : de 0 à 1 vers la position de l'image précédente, pour une traînée continue. */
  function souffler(force: number, recul = 0) {
    const l = vaisseau.offsetWidth, x = -Math.sign(sens) * l * 0.52, y = l * 0.16, cos = Math.cos(penche), sin = Math.sin(penche), flou = () => (Math.random() - 0.5) * 9 * force;
    bouffees.push({ x: ici[0] + (avant[0] - ici[0]) * recul + x * cos - y * sin + flou(), y: ici[1] + (avant[1] - ici[1]) * recul + x * sin + y * cos + flou(), vx: (Math.random() - 0.5) * 0.025, vy: (Math.random() - 0.5) * 0.025, r: (4 + Math.random() * 4) * (0.5 + force / 2), age: 0, vie: 600 + Math.random() * 900 * force, force });
  }
  function dessinerFumee(dt: number) {
    toile.clearRect(0, 0, fumee.width, fumee.height);
    bouffees = bouffees.filter((b) => (b.age += dt) < b.vie);
    for (const b of bouffees) {
      const k = b.age / b.vie;
      b.x += b.vx * dt; b.y += b.vy * dt;
      toile.globalAlpha = (1 - k) ** 1.3 * 0.38 * b.force;
      toile.fillStyle = k < 0.1 ? '#FFB857' : '#E6E2D6'; // d'abord la lueur du moteur, puis la fumée
      toile.beginPath(); toile.arc(b.x, b.y, b.r + k ** 0.6 * 20 * b.force, 0, 7); toile.fill();
    }
  }
  function avancer(t: number) {
    image = vol ? requestAnimationFrame(avancer) : 0; // en vol, à pleine vitesse ; en orbite, au rythme calme du site
    const dt = Math.min(100, t - (dernier || t));
    dernier = t;
    if (!vue || !escale || !vue.offsetWidth) return;
    let taille = 1, derriere = false;
    if (vol) {
      vol.debut ||= t;
      const k = Math.min(1, (t - vol.debut) / vol.duree), p = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2, q = 1 - p, { depuis, a, b, fin } = vol; // courbe de Bézier
      ici = [0, 1].map((i) => q ** 3 * depuis[i] + 3 * q * q * p * a[i] + 3 * q * p * p * b[i] + p ** 3 * fin[i]) as Point;
      taille = 1 + 0.18 * Math.sin(Math.PI * k);
      const nb = Math.ceil(Math.hypot(ici[0] - avant[0], ici[1] - avant[1]) / 7);
      for (let i = 0; i < nb; i++) souffler(1, i / nb);
      if (k === 1) { angle = vol.angle; const { arrive } = vol; vol = null; arrive(); }
    } else {
      angle += dt / TOUR * 2 * Math.PI;
      ici = orbite(escale, angle);
      derriere = Math.sin(angle) < 0;
      taille = 0.9 + 0.1 * Math.sin(angle);
      if ((attente += dt) > 150) { attente = 0; if (!derriere) souffler(0.4); }
    }
    const vx = ici[0] - avant[0], vy = ici[1] - avant[1];
    if (Math.hypot(vx, vy) > 0.05) {
      sens += ((vx < 0 ? -1 : 1) - sens) * Math.min(1, dt / 110); // demi-tour en douceur
      const voulu = Math.max(-0.6, Math.min(0.6, Math.atan2(vy, Math.abs(vx)))) * (vx < 0 ? -1 : 1);
      penche += (voulu - penche) * Math.min(1, dt / 140);
    }
    avant = ici;
    vaisseau.classList.toggle('plein-gaz', !!vol);
    poser(ici, taille, derriere);
    dessinerFumee(dt);
  }
  suivre((t) => { if (!vol && vue && escale && !calme.matches) avancer(t); });
  function mesurer() {
    if (!vue) return;
    fumee.width = vue.clientWidth; fumee.height = vue.clientHeight;
    if (calme.matches && escale) { const [x, y] = centre(escale), d = diametre(); sens = 1; penche = 0; poser([x - d * 0.7, y - d * 0.5], 0.9, false); }
  }
  function partir(vers: HTMLElement, arrive: () => void) {
    vol?.arrive(); // un vol en cours s'arrête là : on repart d'où il en est
    escale = vers;
    const c = centre(vers), t = Math.atan2(ici[1] - c[1], ici[0] - c[0]), fin = orbite(vers, t), apres = orbite(vers, t + 0.1);
    const loin = Math.hypot(fin[0] - ici[0], fin[1] - ici[1]), n = Math.hypot(apres[0] - fin[0], apres[1] - fin[1]) || 1, cap = Math.sign(fin[0] - ici[0]) || 1;
    vol = { depuis: ici, a: [ici[0] + cap * loin * 0.3, ici[1] - loin * 0.12], b: [fin[0] - (apres[0] - fin[0]) / n * loin * 0.3, fin[1] - (apres[1] - fin[1]) / n * loin * 0.3], fin, angle: t, debut: 0, duree: Math.max(400, Math.min(900, loin * 1.05)), arrive };
    image ||= requestAnimationFrame(avancer);
  }
  addEventListener('resize', () => requestAnimationFrame(mesurer));
  calme.addEventListener('change', () => { cancelAnimationFrame(image); image = 0; vol?.arrive(); vol = null; bouffees = []; mesurer(); });

  return {
    /** La planète où il se trouve, ou vers laquelle il vole. */
    get escale() { return escale; },
    /** Installe le vaisseau dans une galaxie, près d'une planète. En arrivant dans la galaxie, il entre par le bord gauche. Sans planète, il se cache. */
    installer(galaxie: HTMLElement, astre: HTMLElement | null) {
      const nouvelle = galaxie !== vue;
      vaisseau.hidden = fumee.hidden = !astre;
      if (!astre) { cancelAnimationFrame(image); image = 0; vol?.arrive(); vol = vue = escale = null; return; }
      if (nouvelle) { vol?.arrive(); vol = null; bouffees = []; vue = galaxie; vue.append(fumee, vaisseau); escale = astre; }
      mesurer();
      if (calme.matches) { escale = astre; mesurer(); return; }
      if (nouvelle) { ici = avant = [-vaisseau.offsetWidth, centre(astre)[1] + 60]; sens = 1; }
      if (nouvelle || astre !== escale) partir(astre, () => {});
      dernier = 0;
    },
    /** Vole jusqu'à une planète. La promesse se termine à l'arrivée. */
    voler: (astre: HTMLElement) => new Promise<void>((fini) => {
      if (calme.matches) { escale = astre; mesurer(); return fini(); }
      if (astre === escale && !vol) return fini();
      partir(astre, fini);
      setTimeout(fini, vol!.duree + 500); // onglet en arrière-plan : la fiche s'ouvre quand même
    }),
  };
}
