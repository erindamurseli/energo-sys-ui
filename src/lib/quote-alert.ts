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

/** The mark on each line shows where the visitor's words end and ours begin. */
const quoted = (message: string) =>
  message
    .split(/[\n\v\f\u0085\u2028\u2029]/)
    .map((line) => `> ${line}`.trimEnd())
    .join('\n');

function compose({ name, email, phone, service, message }: QuoteAlert) {
  return {
    from: { email: env.ALERT_FROM, name: 'Energo Sys' },
    to: env.ALERT_TO,
    // Reply writes to the client.
    ...(email ? { replyTo: email } : {}),
    subject: `Kërkesë e re: ${service ?? 'shërbim i pacaktuar'}`,
    text: [
      'Keni një kërkesë të re nga faqja.',
      '',
      `Emri: ${oneLine(name)}`,
      `Email: ${oneLine(email) || 'Nuk e ka shkruar'}`,
      `Telefoni: ${oneLine(phone) || 'Nuk e ka shkruar'}`,
      `Shërbimi: ${service ?? 'Nuk e ka zgjedhur'}`,
      '',
      'Mesazhi:',
      quoted(message),
    ].join('\n'),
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
