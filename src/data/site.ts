/** Facts that never change. The rest is edited in the admin panel: see `src/lib/site.ts`. */
export const company = {
  name: 'Energo Sys',
  /** Must match the Google Business Profile letter for letter. */
  legalName: 'Energo Sys L.L.C.',
  /** NUI in the Kosovo business register (ARBK). */
  businessNumber: '812276576',
  /** ISO date. */
  founded: '2025-05-06',
  teamSize: 2,
  director: { name: 'Arton Aliu', role: 'Drejtor menaxhues' },
  locale: 'sq_XK',
  lang: 'sq',
  /** For structured data and llms.txt. Facts only. */
  description:
    'Energo Sys L.L.C. është kompani e inxhinierisë elektrike në Prishtinë. Ofron projektime dhe matje elektrike, instalime elektrike dhe mirëmbajtje, Smart Home, kamera sigurie dhe sisteme alarmi në Prishtinë dhe në gjithë Kosovën.',
  /** The Google Business Profile. */
  googleProfile: 'https://g.page/r/CYi4fHUmMV57EBM/',
  serviceArea: 'Mbulim i plotë në të gjithë Kosovën',
};

/** Page headings (h1) with the words clients search for. Menus, breadcrumbs and forms keep the short service name. */
export const serviceHeadings: Record<string, string> = {
  'projektime-matje-elektrike': 'Inxhinier elektrik në Prishtinë: projektime dhe matje',
  'instalime-elektrike': 'Instalime elektrike në Prishtinë dhe në gjithë Kosovën',
  'smart-home': 'Smart Home në Prishtinë dhe në gjithë Kosovën',
  'sisteme-te-sigurise': 'Kamera sigurie në Prishtinë dhe në gjithë Kosovën',
  elektricist: 'Elektricist në Prishtinë dhe në gjithë Kosovën',
  'panele-elektrike': 'Panele elektrike në Prishtinë dhe Kosovë: montim dhe rinovim',
  ndricim: 'Ndriçim për shtëpi dhe biznese në Prishtinë dhe Kosovë',
  'riparime-elektrike': 'Riparime elektrike dhe defekte me rrymë në Prishtinë dhe Kosovë',
  'matje-elektrike': 'Matje elektrike në Prishtinë dhe Kosovë: tokëzim, izolim, RCD',
  'sisteme-alarmi': 'Sisteme alarmi në Prishtinë dhe Kosovë, për shtëpi e biznese',
};

/** Short addresses of services whose slug in the database is longer. The slug itself never changes: projects, articles and requests point to it. */
const shortSlugs: Record<string, string> = {
  'projektime-matje-elektrike': 'inxhinier-elektrik',
  'sisteme-te-sigurise': 'kamera-sigurie',
};

/** The public address of a service. */
export const servicePath = (slug: string) => `/${shortSlugs[slug] ?? slug}/`;

/** Texts in the panel link to services as `/sherbimet/<slug>/`; this gives the current address, without a redirect. */
export const currentPath = (href: string) => href.replace(/^\/sherbimet\/([a-z0-9-]+)\/(?=$|[?#])/, (_, slug) => servicePath(slug));

/** The chat button on every page, with a small contact form. */
export const chat = {
  title: 'Energo Sys L.L.C.',
  greeting: 'Përshëndetje! Si mund t’ju ndihmojmë?',
  button: 'Dërgo',
  sent: 'Faleminderit! Mesazhi juaj u dërgua me sukses.',
};

/** The admin panel, its own project (../energo-sys-admin). */
export const adminUrl = 'https://admin.energo-sys.com/';

export const nav = [
  { label: 'Rreth nesh', href: '/rreth-nesh/' },
  { label: 'Shërbimet', href: '/sherbimet/' },
  { label: 'Projektet', href: '/projektet/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Kontakti', href: '/kontakti/' },
];
