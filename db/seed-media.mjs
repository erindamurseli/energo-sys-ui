// Puts resized copies of the mock photos into the LOCAL R2 bucket, in the layout the admin
// panel writes: <id>/<width>.webp and <id>/og.jpg. Never touches the online bucket.
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { getPlatformProxy } from 'wrangler';
import { photos } from './load-mock.mjs';
import { variantWidths } from './photo-sizes.mjs';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const { env, dispose } = await getPlatformProxy({
  configPath: path('wrangler.jsonc'),
  persist: { path: path('.wrangler/state/v3') },
  remoteBindings: false,
});

for (const photo of Object.values(photos)) {
  const id = photo.src.replace(/\.webp$/, '');
  const source = sharp(path(`../src/assets/photos/${photo.src}`));
  const { width } = await source.metadata();
  for (const step of variantWidths(width)) {
    const file = await source.clone().resize({ width: step }).webp({ quality: 80 }).toBuffer();
    await env.MEDIA.put(`${id}/${step}.webp`, file, { httpMetadata: { contentType: 'image/webp' } });
  }
  const preview = await source.clone().resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80 }).toBuffer();
  await env.MEDIA.put(`${id}/og.jpg`, preview, { httpMetadata: { contentType: 'image/jpeg' } });
}
console.log(`${Object.keys(photos).length} photos stored in the local bucket`);
await dispose();
