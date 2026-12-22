import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'energo-sys',
    compatibilityDate: '2026-12-17',
    env: {
      // Placeholder id shared with db/wrangler.jsonc and ../energo-sys-admin, so all of them open
      // the same local database. With it a deploy fails, which is intended: the real id replaces
      // it once the online database exists.
      DB: bindings.d1({ id: '00000000-0000-0000-0000-000000000000', name: 'energo-sys' }),
      MEDIA: bindings.r2({ name: 'energo-sys-media' }),
      // Quote requests one visitor can send per minute.
      QUOTE_LIMIT: bindings.rateLimit({ namespace: '1001', simple: { limit: 5, period: 60 } }),
    },
  },
});
