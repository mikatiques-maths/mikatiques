// Le strict nécessaire d'un navigateur pour exécuter l'assembleur du site dans Node : images lues par sharp. À importer avant src/rpg/dessin/assembler.js.
import { sharp } from './base.mjs'; import path from 'node:path';
const PUBLIC = path.resolve('../../mikatiques/public');
globalThis.Image = class { async decode() { const s = this.src, src = s.startsWith('data:') ? Buffer.from(decodeURIComponent(s.slice(s.indexOf(',') + 1))) : PUBLIC + s, { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); this.data = data; this.width = info.width; this.height = info.height; } };
globalThis.OffscreenCanvas = class { getContext() { let im; return { drawImage: (i) => { im = i; }, getImageData: () => im }; } };
globalThis.ImageData = class { constructor(width, height) { this.width = width; this.height = height; this.data = new Uint8ClampedArray(width * height * 4); } };
export { sharp, PUBLIC };
