import { env } from 'cloudflare:workers';

/** What the alert needs to know. The phone, email address and message stay in the panel. */
export interface QuoteAlert {
  id: number;
  name: string;
  service: string | undefined;
}

/** The name is typed by a stranger, so it must not be able to put a link or extra lines in the email. */
const safeName = (name: string) =>
  name
    .replace(/[^\p{L}\p{M}\p{N}\s.'’-]/gu, ' ')
    .replace(/\.(?=\S)/g, '. ')
    .replace(/\s+/g, ' ')
    .trim() || 'Pa emër';

function compose({ id, name, service }: QuoteAlert) {
  return {
    from: { address: env.ALERT_FROM, name: 'Energo Sys' },
    to: env.ALERT_TO,
    subject: `Kërkesë e re: ${service ?? 'shërbim i pacaktuar'}`,
    text: [
      'Keni një kërkesë të re nga faqja.',
      '',
      `Emri: ${safeName(name)}`,
      `Shërbimi: ${service ?? 'Nuk e ka zgjedhur'}`,
      '',
      'Kontaktin dhe mesazhin i gjeni në panel:',
      `${env.PANEL_URL}/kerkesat/${id}`,
      '',
      'Ky email dërgohet automatikisht. Mos iu përgjigjni.',
    ].join('\n'),
  };
}

/**
 * Tells the company about a saved request, through Cloudflare Email Sending in the account that
 * owns energo-sys.com. Never throws: the request is already in the panel. ALERT_API is empty
 * outside production, so a local form never sends an email.
 */
export async function sendQuoteAlert(quote: QuoteAlert): Promise<void> {
  if (!env.ALERT_API || !env.ALERT_ACCOUNT || !env.ALERT_TOKEN) return;
  try {
    // One limit for all visitors together, so a flood of requests cannot fill the mailbox.
    const { success } = await env.ALERT_LIMIT.limit({ key: 'all' });
    if (!success) return console.warn(`Alert for request ${quote.id} skipped: too many in a minute`);

    const send = () =>
      fetch(`${env.ALERT_API}/accounts/${env.ALERT_ACCOUNT}/email/sending/send`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.ALERT_TOKEN}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(compose(quote)),
        signal: AbortSignal.timeout(10_000),
      });
    let response = await send();
    // Only an answer that says "not sent, try later" is repeated, so nobody gets the email twice.
    if (response.status === 429 || response.status === 503) {
      await scheduler.wait(2_000);
      response = await send();
    }
    if (!response.ok) {
      const { errors } = await response.json<{ errors?: { code: number }[] }>().catch(() => ({ errors: [] }));
      console.error(`Alert for request ${quote.id} not sent: HTTP ${response.status}, code ${errors?.[0]?.code ?? 'unknown'}`);
    }
  } catch (error) {
    console.error(`Alert for request ${quote.id} not sent:`, error instanceof Error ? error.name : 'unknown error');
  }
}
