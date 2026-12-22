// Prepares the sizes listed in src/data/static-images.ts. Rebuilds the folder from scratch.
import { mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { shareImage, staticImages } from '../src/data/static-images.ts';

const path = (relative) => fileURLToPath(new URL(`../src/assets/${relative}`, import.meta.url));
await rm(path('generated'), { recursive: true, force: true });
await mkdir(path('generated'), { recursive: true });

for (const [name, { file, widths }] of Object.entries(staticImages)) {
  const original = await sharp(path(file)).metadata();
  for (const step of widths) {
    const width = step === 'original' ? original.width : Math.min(step, original.width);
    await sharp(path(file)).resize({ width }).webp().toFile(path(`generated/${name}-${width}.webp`));
  }
}
await sharp(path(shareImage)).resize(1200, 630, { fit: 'cover' }).jpeg().toFile(path('generated/share-home.jpg'));
console.log(`${Object.keys(staticImages).length} images prepared`);
