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
