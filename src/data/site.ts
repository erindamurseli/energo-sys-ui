/** Shown wherever the client has not confirmed a fact yet. */
export const TO_CONFIRM = 'Për t’u konfirmuar';

/** Facts that never change. The rest is edited in the admin panel: see `src/lib/site.ts`. */
export const company = {
  name: 'Energo Sys',
  locale: 'sq_XK',
  lang: 'sq',
  serviceArea: 'Mbulim i plotë në të gjithë Kosovën',
};

/** The chat button on every page. Its links open the company's Facebook page in Messenger. */
export const messenger = {
  url: 'https://m.me/61551859161334',
  title: 'Energo Sys L.L.C',
  greeting: 'Përshëndetje! Si mund t’ju ndihmojmë?',
  questions: ['Ku gjendeni?', 'Cili është orari?', 'Dua një ofertë'],
  button: 'Shkruani në Messenger',
};

export const nav = [
  { label: 'Rreth nesh', href: '/rreth-nesh/' },
  { label: 'Shërbimet', href: '/sherbimet/' },
  { label: 'Projektet', href: '/projektet/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Kontakti', href: '/kontakti/' },
];
