/** Shown wherever the client has not confirmed a fact yet. */
export const TO_CONFIRM = 'Për t’u konfirmuar';

/** Facts that never change. The rest is edited in the admin panel: see `src/lib/site.ts`. */
export const company = {
  name: 'Energo Sys',
  /** Must match the Google Business Profile letter for letter. */
  legalName: 'Energo Sys L.L.C.',
  /** ISO date. */
  founded: '2025-05-06',
  teamSize: 2,
  director: { name: 'Arton Aliu', role: 'Drejtor menaxhues' },
  locale: 'sq_XK',
  lang: 'sq',
  serviceArea: 'Mbulim i plotë në të gjithë Kosovën',
};

/** Page headings (h1) with the words clients search for. Menus, breadcrumbs and forms keep the short service name. */
export const serviceHeadings: Record<string, string> = {
  'projektime-matje-elektrike': 'Inxhinier elektrik në Prishtinë: projektime dhe matje',
  'instalime-elektrike': 'Elektricist në Prishtinë: instalime elektrike dhe mirëmbajtje',
};

/** The chat button on every page. Its links open the company's Facebook page in Messenger. */
export const messenger = {
  /** Phones: opens the Messenger app, or the browser without it. */
  url: 'https://m.me/61551859161334',
  /** Computers: m.me still leads to messenger.com there, which Meta is closing and which stops at a login screen. */
  computerUrl: 'https://www.facebook.com/messages/t/61551859161334',
  title: 'Energo Sys L.L.C.',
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
