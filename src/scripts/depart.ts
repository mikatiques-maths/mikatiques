/** Une animation se joue dans la fiche, puis la page s'ouvre. marque : comment la page qui arrive finit le mouvement (script du début de Base.astro, styles « Arrivée » de global.css).
    ranger : remet la fiche en état si elle se ferme avant (touche Échap) ou au retour en arrière. */
export function partirApres(fiche: HTMLDialogElement, anims: Animation[], marque: string, adresse: string, ranger: () => void) {
  let fini = false;
  const partir = () => {
    if (fini) return;
    fini = true;
    try { sessionStorage.setItem('mk-arrivee', marque); } catch { /* rien */ }
    location.href = adresse;
  };
  fiche.addEventListener('close', () => { fini = true; anims.forEach((a) => a.cancel()); ranger(); }, { once: true });
  anims[0].onfinish = partir;
  setTimeout(partir, Number(anims[0].effect!.getTiming().duration) + 400); // onglet en arrière-plan
}
