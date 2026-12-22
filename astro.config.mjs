import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://energo-sys.com',
  trailingSlash: 'always',
  output: 'static',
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
