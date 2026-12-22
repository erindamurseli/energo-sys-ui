// Loads the mock data in plain Node. A photo import becomes its file name instead of
// Astro's image metadata, so each photo can be traced to a file in src/assets/photos.
import { registerHooks } from 'node:module';

const project = new URL('../', import.meta.url).href;

registerHooks({
  resolve(specifier, context, next) {
    const isLocal = context.parentURL?.startsWith(project) && specifier.startsWith('.') && !/\.\w+$/.test(specifier);
    return next(isLocal ? `${specifier}.ts` : specifier, context);
  },
  load(url, context, next) {
    if (!url.endsWith('.webp')) return next(url, context);
    const code = `export default ${JSON.stringify(url.split('/').pop())}`;
    return { format: 'module', source: code, shortCircuit: true };
  },
});

export const { projects } = await import('./mock/projects.ts');
export const { posts } = await import('./mock/blog.ts');
export const { photos } = await import('./mock/stock-photos.ts');
export const { services, site } = await import('./mock/site.ts');
export const { servicePages } = await import('./mock/service-pages.ts');
export const { defaultPages, preparedPhotos } = await import('../src/data/pages.ts');

const idOf = (file) => file.replace(/^.*\/|\.webp$/g, '');
const mockPhotos = Object.values(photos).map((photo) => ({ ...photo, id: idOf(photo.src), file: `photos/${photo.src}`, transparent: false }));
/** Photos that only the static pages use. */
const { staticImages } = await import('../src/data/static-images.ts');
const pagePhotos = Object.entries(preparedPhotos)
  .filter(([id]) => !mockPhotos.some((photo) => photo.id === id))
  .map(([id, { name, alt, transparent = false }]) => ({ id, file: staticImages[name].file, alt, illustrative: true, transparent, isPageOnly: true }));
/** Every photo of the first media library; `file` is relative to src/assets. */
export const library = [...mockPhotos, ...pagePhotos];
