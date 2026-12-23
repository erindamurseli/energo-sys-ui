import type { APIRoute } from 'astro';
import { readQuote, submitQuote } from '../../lib/quote-form';

/** Receives the small form in the chat card (`ContactChat.astro`). Same checks, inbox and email as /kontakti/. */
export const POST: APIRoute = async ({ request, locals }) => {
  const form = await request.formData();
  const values = readQuote(form);
  // One field for both: an address has an @, a phone number never does.
  const contact = String(form.get('contact') ?? '').trim();
  Object.assign(values, contact.includes('@') ? { email: contact, phone: '' } : { email: '', phone: contact });

  const visitor = request.headers.get('CF-Connecting-IP') ?? 'local';
  const result = await submitQuote(form, values, locals.services, visitor, { action: 'chat', phoneIsEnough: true });
  if (result.status === 200) return Response.json({});

  const { name, email, phone, message } = result.errors;
  const contactError = contact ? 'Kontrolloni emailin ose numrin e telefonit.' : 'Shkruani emailin ose telefonin tuaj.';
  return Response.json({ errors: { name, contact: (email ?? phone) && contactError, message } }, { status: result.status });
};
