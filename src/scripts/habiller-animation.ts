// Prête les écritures du site à une animation affichée dans une page (ses couleurs, elles, sont dans son fichier).
import andika from '@fontsource/andika/files/andika-latin-400-normal.woff2?url';
import andikaGras from '@fontsource/andika/files/andika-latin-700-normal.woff2?url';
import kalam from '@fontsource/kalam/files/kalam-latin-700-normal.woff2?url';

export function habiller(cadre: HTMLIFrameElement) {
  const tete = cadre.contentDocument?.head;
  if (!tete) return;
  const police = (nom: string, graisse: number, url: string) => `@font-face{font-family:${nom};font-weight:${graisse};src:url(${new URL(url, location.href).href})}`;
  tete.append(Object.assign(document.createElement('style'), { textContent: police('Andika', 400, andika) + police('Andika', 700, andikaGras) + police('Kalam', 700, kalam) }));
}
