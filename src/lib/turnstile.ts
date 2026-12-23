import { env } from 'cloudflare:workers';

/** Which form asked for the token. A token from one form is not accepted by another. */
export type TurnstileAction = 'contact' | 'chat';

/** The widget is registered for this address only, so the forms do not work on the workers.dev copy. */
const HOSTNAME = 'energo-sys.com';

interface Verdict {
  success: boolean;
  hostname?: string;
  action?: string;
  'error-codes'?: string[];
  /** Only with Cloudflare's public test keys, which local servers use. */
  metadata?: { result_with_testing_key?: boolean };
}

/** Asks Cloudflare whether the token is real, unused and ours. No clear yes means no. */
export async function isHuman(form: FormData, action: TurnstileAction, visitor: string): Promise<boolean> {
  const token = form.get('cf-turnstile-response');
  if (typeof token !== 'string' || !token || token.length > 2048) return false;

  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, ...(visitor !== 'local' && { remoteip: visitor }) }),
    });
    if (!response.ok) throw new Error(`status ${response.status}`);
    const verdict: Verdict = await response.json();
    const isOurs = verdict.metadata?.result_with_testing_key || (verdict.hostname === HOSTNAME && verdict.action === action);
    if (verdict.success && isOurs) return true;
    console.warn(`Turnstile refused a ${action} form:`, verdict['error-codes']?.join(', ') || 'wrong form or address');
  } catch (error) {
    console.error('Turnstile not reached:', error instanceof Error ? error.message : 'unknown error');
  }
  return false;
}
