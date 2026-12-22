// Puts resized copies of the mock photos into the LOCAL R2 bucket, in the layout the admin
// panel writes: <id>/<width>.webp and <id>/og.jpg. Never touches the online bucket.
// With --pages, only the photos that the static pages added.
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { getPlatformProxy } from 'wrangler';
import { library } from './load-mock.mjs';
import { variantWidths } from './photo-sizes.mjs';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const { env, dispose } = await getPlatformProxy({
  configPath: path('wrangler.jsonc'),
  persist: { path: `${process.env.LOCAL_STATE ?? path('.wrangler/state')}/v3` },
  remoteBindings: false,
});

const isPagesOnly = process.argv.includes('--pages');
const chosen = library.filter((photo) => photo.isPageOnly || !isPagesOnly);
for (const { id, file: name } of chosen) {
  const source = sharp(path(`../src/assets/${name}`));
  const { width } = await source.metadata();
  for (const step of variantWidths(width)) {
    const file = await source.clone().resize({ width: step }).webp({ quality: 80 }).toBuffer();
    await env.MEDIA.put(`${id}/${step}.webp`, file, { httpMetadata: { contentType: 'image/webp' } });
  }
  const preview = await source.clone().flatten({ background: '#fff' }).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80 }).toBuffer();
  await env.MEDIA.put(`${id}/og.jpg`, preview, { httpMetadata: { contentType: 'image/jpeg' } });
}
console.log(`${chosen.length} photos stored in the local bucket`);
await dispose();
