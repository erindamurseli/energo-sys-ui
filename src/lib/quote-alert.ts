import { env } from 'cloudflare:workers';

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

/** Strangers type these values, so none of them may become HTML. */
const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);

/** One line of the email's table. `value` is already HTML. */
const row = (label: string, value: string) =>
  `<tr><td style="padding:6px 20px 6px 0;color:#636c72;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:6px 0;font-weight:bold;vertical-align:top;word-break:break-word">${value}</td></tr>`;

function compose(quote: QuoteAlert) {
  const { service, message } = quote;
  // The order the company asked for. A service nobody chose is left out: the chat card does not ask for it.
  const details: [label: string, value: string][] = [
    ['Emri', oneLine(quote.name)],
    ['Telefoni', oneLine(quote.phone) || '-'],
    ['Email', oneLine(quote.email) || '-'],
    ...(service ? [['Shërbimi', service] as [string, string]] : []),
  ];
  return {
    from: { email: env.ALERT_FROM, name: 'Energo Sys' },
    to: env.ALERT_TO,
    // Reply writes to the client.
    ...(quote.email ? { replyTo: quote.email } : {}),
    subject: `Kërkesë e re: ${service ?? 'shërbim i pacaktuar'}`,
    // The message comes last, so everything after its label is the visitor's own words.
    text: [
      'Keni një kërkesë të re nga faqja.',
      '',
      ...details.map(([label, value]) => `${label}: ${value}`),
      '',
      'Mesazhi:',
      '',
      message,
    ].join('\n'),
    // Tables and inline styles, because Outlook ignores most other CSS.
    html: `<!doctype html>
<html lang="sq">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:24px;background:#ffffff;color:#171717;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5">
<p style="margin:0 0 16px">Keni një kërkesë të re nga faqja.</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="font-size:16px;line-height:1.5">
${details.map(([label, value]) => row(`${label}:`, escapeHtml(value))).join('\n')}
</table>
<p style="margin:24px 0 8px;color:#636c72">Mesazhi:</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;font-size:16px;line-height:1.5"><tr><td style="padding:16px;background:#f4f9fc;word-break:break-word">${escapeHtml(message).replaceAll('\n', '<br>')}</td></tr></table>
</body>
</html>`,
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
