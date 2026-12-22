import { bindings, defineConfig } from 'cf/config';

/** The Cloudflare account that owns energo-sys.com, not the account of this Worker. Empty: no email alerts. */
const ALERT_ACCOUNT = '';

/**
 * Set to true, here and in ../energo-sys-admin/cloudflare.config.ts, once energo-sys.com is active in this
 * Cloudflare account (its nameservers are changed at Hostinger). A deploy fails before that.
 */
const DOMAIN_IS_ACTIVE = false;

export default defineConfig(({ mode }) => ({
  worker: {
    name: 'energo-sys',
    compatibilityDate: '2026-12-17',
    domains: DOMAIN_IS_ACTIVE ? ['energo-sys.com', 'www.energo-sys.com'] : [],
    // The preview address stays, hidden from search engines.
    workersDev: true,
    env: {
      // Only a production build opens the online database (EU). The zeros are the local database,
      // shared with db/wrangler.jsonc and ../energo-sys-admin.
      DB: bindings.d1({ id: mode === 'production' ? 'e2764d9a-320c-4923-8d26-e09c8e143537' : '00000000-0000-0000-0000-000000000000', name: 'energo-sys' }),
      // Quote requests one visitor can send per minute.
      QUOTE_LIMIT: bindings.rateLimit({ namespace: '1001', simple: { limit: 5, period: 60 } }),
      // Email about a new request (src/lib/quote-alert.ts). An empty ALERT_API or ALERT_ACCOUNT means
      // no email: always the case locally, where tests may point ALERT_API at a fake server.
      ALERT_API: bindings.text(mode === 'production' ? 'https://api.cloudflare.com/client/v4' : (process.env.ALERT_API ?? '')),
      ALERT_ACCOUNT: bindings.text(mode === 'production' ? ALERT_ACCOUNT : 'test-account'),
      // Declared only when alerts are on: a deploy fails while a declared secret has no value.
      ...((mode === 'production' ? ALERT_ACCOUNT : process.env.ALERT_API) ? { ALERT_TOKEN: bindings.secret() } : {}),
      ALERT_FROM: bindings.text('njoftime@energo-sys.com'),
      ALERT_TO: bindings.text('info@energo-sys.com'),
      ALERT_LIMIT: bindings.rateLimit({ namespace: '1004', simple: { limit: 10, period: 60 } }),
      PANEL_URL: bindings.text(
        mode !== 'production' ? 'http://localhost:5180' : DOMAIN_IS_ACTIVE ? 'https://admin.energo-sys.com' : 'https://energo-sys-admin.erindamurseli.workers.dev',
      ),
    },
  },
}));
