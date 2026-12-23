import { env, waitUntil } from 'cloudflare:workers';
import { sendQuoteAlert } from './quote-alert';
import type { Service } from './site';
import { isHuman, type TurnstileAction } from './turnstile';

export const limits = { name: 100, email: 120, phone: 40, message: 3000 } as const;

export interface QuoteValues {
  name: string;
  email: string;
  phone: string;
  /** Service slug; empty = the visitor does not know yet. */
  service: string;
  message: string;
}

export type QuoteErrors = Partial<Record<keyof QuoteValues, string>>;

export type QuoteResult =
  | { status: 200 }
  | { status: 422; errors: QuoteErrors }
  | { status: 403 | 429 | 500; errors: QuoteErrors };

/** Name of the field that people never see. Only bots fill it in. */
export const TRAP = 'shtesa';

/** Name of the hidden field with the time the form was shown. */
export const STARTED = 'hapur';
/** Nobody fills in a form faster than this, in milliseconds. */
const MIN_TIME = 2_000;

/** False also when the time is missing or in the future. */
const tookTime = (form: FormData) => Date.now() - Number(form.get(STARTED) || NaN) >= MIN_TIME;

export function readQuote(form: FormData): QuoteValues {
  const text = (name: string) => {
    const value = form.get(name);
    return typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim() : '';
  };
  return { name: text('name'), email: text('email'), phone: text('phone'), service: text('service'), message: text('message') };
}

interface QuoteOptions {
  /** The form's name in Turnstile. */
  action: TurnstileAction;
  /** The chat card asks for an email or a phone number; the contact page always needs the email. */
  phoneIsEnough?: boolean;
}

function validate(values: QuoteValues, services: Service[], { phoneIsEnough = false }: QuoteOptions): QuoteErrors {
  const errors: QuoteErrors = {};
  if (!values.name) errors.name = 'Shkruani emrin tuaj.';
  if (!values.email) {
    if (!phoneIsEnough || !values.phone) errors.email = 'Shkruani emailin tuaj.';
  } else if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(values.email)) errors.email = 'Kontrolloni emailin, p.sh. emri@shembull.com.';
  if (values.phone && !/^\+?[\d\s()/.-]{6,}$/.test(values.phone)) errors.phone = 'Kontrolloni numrin e telefonit.';
  if (values.service && !services.some((service) => service.slug === values.service)) errors.service = 'Zgjidhni një shërbim nga lista.';
  if (!values.message) errors.message = 'Shkruani çfarë ju duhet.';
  for (const field of ['name', 'email', 'phone', 'message'] as const) {
    if (values[field].length > limits[field]) errors[field] = `Teksti është tepër i gjatë (deri në ${limits[field]} shenja).`;
  }
  return errors;
}

/** `visitor`, the IP address, only counts attempts and goes to Turnstile. It is never stored. */
export async function submitQuote(form: FormData, values: QuoteValues, services: Service[], visitor: string, options: QuoteOptions): Promise<QuoteResult> {
  // A bot gets the normal answer, so it does not learn what gave it away.
  if (form.get(TRAP)) return { status: 200 };

  const { success } = await env.QUOTE_LIMIT.limit({ key: visitor });
  if (!success) return { status: 429, errors: {} };

  const errors = validate(values, services, options);
  if (Object.keys(errors).length > 0) return { status: 422, errors };

  // Unlike the hidden field, these can also stop a person, so the answer says that nothing was sent.
  if (!tookTime(form) || !(await isHuman(form, options.action, visitor))) return { status: 403, errors: {} };

  try {
    const { meta } = await env.DB.prepare('INSERT INTO quote_requests (name, email, phone, service_slug, message) VALUES (?, ?, ?, ?, ?)')
      .bind(values.name, values.email, values.phone || null, values.service || null, values.message)
      .run();
    // The visitor does not wait for the email, and does not see it fail.
    waitUntil(sendQuoteAlert({ ...values, id: meta.last_row_id, service: services.find(({ slug }) => slug === values.service)?.title }));
    return { status: 200 };
  } catch (error) {
    console.error('Quote request not saved:', error instanceof Error ? error.message : 'unknown error');
    return { status: 500, errors: {} };
  }
}
