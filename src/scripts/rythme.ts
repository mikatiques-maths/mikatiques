// Le rythme au repos : tout ce qui bouge sans fin avance ensemble, douze fois par seconde, comme les monstres dessinés image par image. Vaut pour tout le site.
// Sinon, un seul petit mouvement oblige l'appareil à recomposer tout l'écran 60 à 120 fois par seconde, et le téléphone chauffe. Les actions (coups, portes…) gardent leur pleine vitesse.
const PAS = 83, abonnes = new Set<(t: number) => void>();
let minuterie = 0;
/** Appelle f à chaque battement, sauf page cachée. Renvoie de quoi arrêter. */
export function suivre(f: (t: number) => void) {
  abonnes.add(f);
  minuterie ||= window.setInterval(() => { if (!document.hidden) { const t = performance.now(); abonnes.forEach((g) => g(t)); } }, PAS);
  return () => { abonnes.delete(f); if (!abonnes.size) { clearInterval(minuterie); minuterie = 0; } };
}
const LIBRES = ['pas', 'monte', 'berce']; // les pas du personnage : il avance à pleine vitesse, ses jambes aussi ; les symboles du fond (FondMaths) : ils glissent lentement, à 12 images par seconde on voit les à-coups
const departs = new WeakMap<Animation, number>();
/** À l'écran ? Dans un dessin, on regarde le morceau lui-même ; sinon ce qui le contient, car certains éléments partent de l'extérieur (les symboles qui montent). */
const visible = (e: Element) => { const { left, right, top, bottom } = (e instanceof SVGElement && e.ownerSVGElement ? e : e.parentElement ?? e).getBoundingClientRect(); return right > 0 && bottom > 0 && left < innerWidth && top < innerHeight; };
/** Fait avancer au même rythme toutes les animations CSS sans fin de la page (layouts/Base.astro) ; hors de l'écran, elles attendent. Celles des feuilles (récompenses, cartes) durent peu : elles restent libres. */
export const ralentir = () => suivre((t) => {
  const liste = document.getAnimations().filter((a) => {
    const e = a.effect as KeyframeEffect | null;
    return e?.target && e.getTiming().iterations === Infinity && !LIBRES.includes((a as CSSAnimation).animationName) && !e.target.closest('.feuille');
  });
  const vues = liste.filter((a) => !departs.has(a) || visible((a.effect as KeyframeEffect).target!)); // d'abord toutes les lectures, puis les changements : une seule mise en page
  vues.forEach((a) => avancer(a, t));
});
function avancer(a: Animation, t: number) {
  if (!departs.has(a)) { departs.set(a, t - Number(a.currentTime ?? 0)); a.pause(); }
  a.currentTime = t - departs.get(a)!;
}
/** Les symboles du fond : pleine vitesse sur ordinateur, 30 images par seconde sur téléphone (fluide, sans le faire chauffer). */
export function adoucirFond() {
  const fond = document.querySelector('.fond-maths');
  if (fond && matchMedia('(max-width: 860px)').matches) setInterval(() => { if (!document.hidden) requestAnimationFrame((t) => fond.getAnimations({ subtree: true }).forEach((a) => avancer(a, t))); }, 33);
}
