import { bindings, defineConfig } from 'cf/config';

/** Emails about new requests. The recipient must be a verified destination address in Cloudflare Email Service. */
const ALERT_FROM = 'njoftime@energo-sys.com';
const ALERT_TO = 'info@energo-sys.com';

/**
 * Set to true, here and in ../energo-sys-admin/cloudflare.config.ts, once energo-sys.com is active in this
 * Cloudflare account (its nameservers are changed at Hostinger). A deploy fails before that.
 */
const DOMAIN_IS_ACTIVE = true;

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
      // Email about a new request (src/lib/quote-alert.ts). It can only go from and to these addresses.
      ALERT_EMAIL: bindings.sendEmail({ destinationAddress: ALERT_TO, allowedSenderAddresses: [ALERT_FROM] }),
      ALERT_FROM: bindings.text(ALERT_FROM),
      ALERT_TO: bindings.text(ALERT_TO),
      ALERT_LIMIT: bindings.rateLimit({ namespace: '1004', simple: { limit: 10, period: 60 } }),
      PANEL_URL: bindings.text(
        mode !== 'production' ? 'http://localhost:5180' : DOMAIN_IS_ACTIVE ? 'https://admin.energo-sys.com' : 'https://energo-sys-admin.erindamurseli.workers.dev',
      ),
    },
  },
}));
