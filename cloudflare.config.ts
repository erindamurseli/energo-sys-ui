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
      // Times one visitor can press send per minute, in all forms together.
      QUOTE_LIMIT: bindings.rateLimit({ namespace: '1001', simple: { limit: 5, period: 60 } }),
      // Turnstile on the forms (src/lib/turnstile.ts), widget "energo-sys forms". The online secret is stored in the
      // Worker, never here. Local servers use Cloudflare's public test keys, which always pass.
      TURNSTILE_SITE_KEY: bindings.text(mode === 'production' ? '0x4AAAAAAG-vfeRmXTUiYuc2' : '1x00000000000000000000AA'),
      TURNSTILE_SECRET: mode === 'production' ? bindings.secret() : bindings.text('1x0000000000000000000000000000000AA'),
      // Email about a new request (src/lib/quote-alert.ts). It can only go from and to these addresses.
      ALERT_EMAIL: bindings.sendEmail({ destinationAddress: ALERT_TO, allowedSenderAddresses: [ALERT_FROM] }),
      ALERT_FROM: bindings.text(ALERT_FROM),
      ALERT_TO: bindings.text(ALERT_TO),
      ALERT_LIMIT: bindings.rateLimit({ namespace: '1004', simple: { limit: 10, period: 60 } }),
    },
  },
}));
