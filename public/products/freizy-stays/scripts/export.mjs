import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Run after `npm run build`. Vite inlines scripts, fonts and CSS. Embed each
// public photo once too, so the exported page also works when opened offline.
let html = await readFile('dist/index.html', 'utf8');
const sources = new Set(html.match(/\.\/images\/[a-z-]+\.jpg/g));
if (!sources.size) throw new Error('No local Stays photographs found in dist/index.html');

for (const src of sources) {
  const wide = /accra-evening|coast|stays-hero|stays-exterior/.test(src);
  const image = await sharp(`dist/${src}`)
    .resize({ width: wide ? 1680 : 920, withoutEnlargement: true })
    .webp({ quality: wide ? 82 : 78 })
    .toBuffer();
  html = html.replaceAll(src, `data:image/webp;base64,${image.toString('base64')}`);
}

await writeFile('stays.html', html);
await writeFile('dist/stays.html', html);
console.log(`Exported stays.html with ${sources.size} images (${(Buffer.byteLength(html) / 1e6).toFixed(2)} MB)`);