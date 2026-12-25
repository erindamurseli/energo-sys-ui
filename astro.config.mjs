import cloudflare from '@astrojs/cloudflare';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://energo-sys.com',
  trailingSlash: 'always',
  // Pages read the database on every request, so edits show without a new build.
  output: 'server',
  adapter: cloudflare({
    // Every image is already resized: see src/data/static-images.ts and src/lib/media.ts.
    imageService: 'passthrough',
    // Shared with ../energo-sys-admin. LOCAL_STATE points tests at a copy of the data.
    persistState: { path: process.env.LOCAL_STATE ?? './db/.wrangler/state' },
    inspectorPort: false,
  }),
  session: false,
  // Addresses of the previous website that Google still knows (Search Console, December 2026).
  redirects: {
    '/ballina/': '/',
    '/kontakt/': '/kontakti/',
    '/uber-uns/': '/rreth-nesh/',
    '/leistungen/': '/sherbimet/',
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Titillium Web',
      cssVariable: '--font-titillium',
      weights: [600, 700],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Archivo',
      cssVariable: '--font-archivo',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
