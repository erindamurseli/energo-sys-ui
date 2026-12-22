import { bindings, defineConfig } from 'cf/config';

export default defineConfig(({ mode }) => ({
  worker: {
    name: 'energo-sys',
    compatibilityDate: '2026-12-17',
    env: {
      // Only a production build opens the online database (EU). The zeros are the local database,
      // shared with db/wrangler.jsonc and ../energo-sys-admin.
      DB: bindings.d1({ id: mode === 'production' ? 'e2764d9a-320c-4923-8d26-e09c8e143537' : '00000000-0000-0000-0000-000000000000', name: 'energo-sys' }),
      // Quote requests one visitor can send per minute.
      QUOTE_LIMIT: bindings.rateLimit({ namespace: '1001', simple: { limit: 5, period: 60 } }),
    },
  },
}));
