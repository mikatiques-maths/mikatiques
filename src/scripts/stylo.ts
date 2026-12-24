// Le stylo de la leçon (components/Stylo.astro) : une couleur ne garde que ce qui est écrit avec elle ; « Teste-moi » change ce qu'on voit en défis (scripts/defis.ts).
import { defi, motsDe, sorte } from './defis';

type Couleur = 'rouge' | 'vert' | 'tout';
const barre = document.querySelector<HTMLElement>('.barre-stylo'), lecon = document.querySelector<HTMLElement>('#cours .lecon');
const calme = matchMedia('(prefers-reduced-motion: reduce)');
const VOIR = { rouge: 'Voir les définitions, les propriétés et les méthodes', vert: 'Voir les exemples', tout: 'Voir toute la leçon' };
const CONSIGNES = { rouge: 'Remets les étiquettes à leur place. Il peut y avoir des intrus !', vert: 'Refais chaque exemple sur ta feuille, puis compare.' };
const SUITES = { rouge: 'Passer à ce qu\'il faut savoir', vert: 'Passer aux exemples' };

if (barre && lecon) {
  const boutons = [...barre.querySelectorAll<HTMLButtonElement>('[data-couleur]')], teste = barre.querySelector<HTMLButtonElement>('.teste')!, consigne = barre.querySelector<HTMLElement>('.consigne')!;
  const notions = [...lecon.querySelectorAll<HTMLElement>('.notion')], ecrits = (c: Couleur) => [...lecon.querySelectorAll<HTMLElement>(`[data-encre="${c}"]:not(h3)`)];
  const lisible = (c: Couleur) => c === 'tout' || ecrits(c).length > 0, testable = (c: Couleur) => c !== 'tout' && ecrits(c).some(sorte);
  const possible = { lire: { rouge: lisible('rouge'), vert: lisible('vert'), tout: true }, tester: { rouge: testable('rouge'), vert: testable('vert'), tout: true } }; // « Tout » arrête le test
  let couleur: Couleur = 'tout', test = false;
  const joues = new Map<HTMLElement, HTMLElement>(), resultats = new Map<HTMLElement, boolean>(); // copie jouée → encadré d'origine ; copie → réussie ?

  const regler = () => boutons.forEach((b) => {
    const c = b.dataset.couleur as Couleur;
    b.disabled = !possible[test ? 'tester' : 'lire'][c];
    b.title = b.disabled ? 'Rien de cette couleur dans cette leçon' : VOIR[c];
    b.setAttribute('aria-pressed', String(c === couleur));
  });

  function compter() {
    const c = couleur as 'rouge' | 'vert', reussis = [...resultats.values()].filter(Boolean).length, total = joues.size;
    consigne.querySelector('b')!.textContent = `${reussis} sur ${total}`;
    lecon!.querySelector('.fin-test')?.remove();
    if (resultats.size < total) return;
    const fin = document.createElement('div'), titre = document.createElement('b'), encore = document.createElement('button'), autre = c === 'rouge' ? 'vert' : 'rouge';
    fin.className = 'fin-test';
    titre.textContent = reussis === total ? 'Bravo, tout est bon !' : `${reussis} réussi${reussis > 1 ? 's' : ''} sur ${total}.`;
    const bouton = (b: HTMLButtonElement, classe: string, texte: string, vers: Couleur) => { b.type = 'button'; b.className = classe; b.textContent = texte; b.onclick = () => { montrer(vers, true); remonter(); }; return b; };
    fin.append(titre, bouton(encore, 'btn', reussis === total ? 'Recommencer' : 'Refaire', c));
    if (possible.tester[autre]) fin.append(bouton(document.createElement('button'), 'btn ghost', SUITES[autre], autre));
    lecon!.append(fin);
  }

  function montrer(c: Couleur, enTest: boolean) {
    joues.forEach((original, copie) => copie.replaceWith(original)); // la vraie leçon revient
    joues.clear(); resultats.clear();
    lecon!.querySelector('.fin-test')?.remove();
    couleur = c; test = enTest && c !== 'tout';
    barre!.dataset.garde = lecon!.dataset.garde = c;
    lecon!.classList.toggle('en-test', test);
    if (test) {
      const blocs = ecrits(c).filter(sorte), mots = blocs.flatMap(motsDe);
      blocs.forEach((bloc) => { const copie = defi(bloc, mots, (ok) => { resultats.set(copie, ok); compter(); }); joues.set(copie, bloc); bloc.replaceWith(copie); });
      consigne.querySelector('span')!.textContent = CONSIGNES[c as 'rouge' | 'vert'];
      compter();
    }
    notions.forEach((n) => { n.hidden = c !== 'tout' && !n.querySelector(test ? '.defi' : `[data-encre="${c}"]:not(h3)`); });
    consigne.hidden = !test;
    teste.setAttribute('aria-pressed', String(test));
    teste.textContent = test ? 'Arrêter le test' : 'Teste-moi';
    regler();
    dispatchEvent(new Event('scroll')); // le sommaire de la marge se met à jour
    if (!calme.matches) lecon!.animate([{ opacity: .15 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
  }
  /** Revient au début de la leçon si on l'a dépassé. */
  const remonter = () => { const y = lecon!.getBoundingClientRect().top - barre!.getBoundingClientRect().bottom - 10; if (y < 0) scrollBy({ top: y, behavior: 'instant' }); };

  boutons.forEach((b) => b.addEventListener('click', () => {
    const c = b.dataset.couleur as Couleur;
    if (test) { montrer(c, true); return remonter(); }
    // On reste au même endroit de la leçon
    const bas = barre.getBoundingClientRect().bottom, repere = notions.find((n) => n.getBoundingClientRect().bottom > bas + 40), y = repere?.getBoundingClientRect().top ?? 0;
    montrer(c, false);
    if (repere && !repere.hidden && y < bas + 400) scrollBy({ top: repere.getBoundingClientRect().top - y, behavior: 'instant' });
  }));
  teste.addEventListener('click', () => { if (test) montrer('tout', false); else montrer(couleur !== 'tout' && possible.tester[couleur] ? couleur : possible.tester.rouge ? 'rouge' : 'vert', true); remonter(); });
  // Un lien du sommaire vers une partie cachée par le stylo : toute la leçon revient
  document.addEventListener('click', (e) => {
    const lien = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]'), cible = lien && document.getElementById(decodeURIComponent(lien.hash.slice(1)));
    if (cible && lecon.contains(cible) && !cible.getClientRects().length) montrer('tout', false);
  });
  teste.hidden = !possible.tester.rouge && !possible.tester.vert;
  regler();
}

// Le stylo et la colonne se placent sous le menu, qui prend une ou deux lignes selon l'écran
const menu = document.querySelector('.site-head')!;
new ResizeObserver(() => document.documentElement.style.setProperty('--haut-menu', `${menu.getBoundingClientRect().height}px`)).observe(menu);
