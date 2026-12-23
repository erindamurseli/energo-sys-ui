import { env } from 'cloudflare:workers';
import { company } from '../data/site';

/** Everything the visitor sent, with the service as its title. Add new form fields here and in `compose`. */
export interface QuoteAlert {
  id: number;
  name: string;
  /** Empty when the visitor left only a phone number. */
  email: string;
  phone: string;
  service: string | undefined;
  message: string;
}

/** Strangers type these values, so a short field must not be able to add its own lines to the email. */
const oneLine = (value: string) => value.replace(/\s+/g, ' ').trim();

/**
 * Removes HTML tags, but keeps other uses of < and >, such as "Arta <arta@shembull.com>" or "5 < 10".
 * Repeats, because removing one tag can leave another. The panel keeps the original text.
 */
function stripTags(value: string): string {
  const stripped = value.replace(/<!--[\s\S]*?-->|<\/?[a-z][a-z0-9-]*(?:[\s/][^<>]*)?>/gi, '');
  return stripped === value ? value : stripTags(stripped);
}

/** Strangers type these values, so whatever is left after `stripTags` still must not become HTML. */
const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);

/** Letters such as ë and ç as HTML codes, so they show correctly whatever encoding a mail program assumes. */
const asciiOnly = (html: string) => html.replace(/[^\x00-\x7f]/gu, (character) => `&#${character.codePointAt(0)};`);

const MUTED = '#6b7280';
const DIVIDER = '1px solid #e5e7eb';

/** Tables and inline styles, because Outlook ignores most other CSS. Normal weight everywhere (the user's wish). */
const layout = (intro: string, details: [label: string, value: string][], message: string, footer: string[]) => `<!doctype html>
<html lang="sq">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:#ffffff">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:400;line-height:1.6;color:#1f2937">
<tr><td style="padding:24px 24px 16px">${intro}</td></tr>
<tr><td style="padding:0 24px 20px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="font-size:15px;font-weight:400;line-height:1.6;color:#1f2937">
${details.map(([label, value]) => `<tr><td style="padding:4px 24px 4px 0;color:${MUTED};vertical-align:top;white-space:nowrap">${label}:</td><td style="padding:4px 0;vertical-align:top;word-break:break-word">${escapeHtml(value)}</td></tr>`).join('\n')}
</table>
</td></tr>
<tr><td style="padding:0 24px"><div style="border-top:${DIVIDER};padding:20px 0 4px;color:${MUTED}">Mesazhi:</div></td></tr>
<tr><td style="padding:0 24px 28px;word-break:break-word">${escapeHtml(message).replaceAll('\n', '<br>')}</td></tr>
<tr><td style="padding:0 24px 24px"><div style="border-top:${DIVIDER};padding-top:16px;font-size:12px;color:${MUTED}">${footer.join('<br>')}</div></td></tr>
</table>
</body>
</html>`;

function compose(quote: QuoteAlert) {
  const { service } = quote;
  const clean = (value: string) => oneLine(stripTags(value)) || '-';
  // The order the company asked for. A service nobody chose is left out: the chat card does not ask for it.
  const details: [label: string, value: string][] = [
    ['Emri', clean(quote.name)],
    ['Telefoni', clean(quote.phone)],
    ['Email', clean(quote.email)],
    ...(service ? [['Shërbimi', service] as [string, string]] : []),
  ];
  const intro = 'Keni një kërkesë të re nga faqja.';
  const message = stripTags(quote.message).trim() || '-';
  const footer = [company.legalName, 'Prishtinë', env.ALERT_TO];
  return {
    from: { email: env.ALERT_FROM, name: 'Energo Sys' },
    to: env.ALERT_TO,
    // Reply writes to the client.
    ...(quote.email ? { replyTo: quote.email } : {}),
    subject: `Kërkesë e re: ${service ?? 'shërbim i pacaktuar'}`,
    text: [intro, '', ...details.map(([label, value]) => `${label}: ${value}`), '', 'Mesazhi:', message, '', '--', ...footer].join('\n'),
    html: asciiOnly(layout(intro, details, message, footer)),
  };
}

/** Errors that mean "not sent, try later". Only these and a refused address are repeated, so nobody gets the email twice. */
const TRY_LATER = ['E_RATE_LIMIT_EXCEEDED', 'E_EMAIL_SENDING_NOT_READY'];

const errorCode = (error: unknown) =>
  error instanceof Error ? ('code' in error ? String(error.code) : error.name) : 'unknown error';

/**
 * Tells the company about a saved request, through Cloudflare Email Sending. Never throws: the
 * request is already in the panel. Local servers only simulate the email.
 */
export async function sendQuoteAlert(quote: QuoteAlert): Promise<void> {
  try {
    // One limit for all visitors together, so a flood of requests cannot fill the mailbox.
    const { success } = await env.ALERT_LIMIT.limit({ key: 'all' });
    if (!success) return console.warn(`Alert for request ${quote.id} skipped: too many in a minute`);

    const email = compose(quote);
    try {
      await env.ALERT_EMAIL.send(email);
    } catch (error) {
      const code = errorCode(error);
      if (code === 'E_VALIDATION_ERROR') {
        // Nothing was sent, most likely because of the client's address. The alert matters more than Reply.
        const { replyTo, ...withoutReply } = email;
        await env.ALERT_EMAIL.send(withoutReply);
      } else if (TRY_LATER.includes(code)) {
        await scheduler.wait(2_000);
        await env.ALERT_EMAIL.send(email);
      } else throw error;
    }
  } catch (error) {
    console.error(`Alert for request ${quote.id} not sent: ${errorCode(error)}`);
  }
}
