// Prepares the media library as static files: public/media/<id>/<width>.webp and og.jpg.
// The database keeps only the id and the widths, which give the address. To add a photo, put
// the original in src/assets, list it for the library, run this, and add its database row.
import { mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { library } from '../db/load-mock.mjs';
import { variantWidths } from './photo-sizes.mjs';

const path = (relative) => fileURLToPath(new URL(`../${relative}`, import.meta.url));
await rm(path('public/media'), { recursive: true, force: true });

for (const { id, file } of library) {
  const source = sharp(path(`src/assets/${file}`));
  const { width } = await source.metadata();
  const folder = path(`public/media/${id}`);
  await mkdir(folder, { recursive: true });
  for (const step of variantWidths(width)) {
    await source.clone().resize({ width: step }).webp({ quality: 80 }).toFile(`${folder}/${step}.webp`);
  }
  await source.clone().flatten({ background: '#fff' }).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80 }).toFile(`${folder}/og.jpg`);
}
console.log(`${library.length} photos prepared in public/media`);
