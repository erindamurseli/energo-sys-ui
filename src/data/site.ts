import type { StaticImageName } from './static-images';

/** Shown wherever the client has not confirmed a fact yet. */
export const TO_CONFIRM = 'Për t’u konfirmuar';

/** Facts that never change. The rest is edited in the admin panel: see `src/lib/site.ts`. */
export const company = {
  name: 'Energo Sys',
  locale: 'sq_XK',
  lang: 'sq',
  serviceArea: 'Mbulim i plotë në të gjithë Kosovën',
};

export const nav = [
  { label: 'Rreth nesh', href: '/rreth-nesh/' },
  { label: 'Shërbimet', href: '/sherbimet/' },
  { label: 'Projektet', href: '/projektet/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Kontakti', href: '/kontakti/' },
];

export interface TeamMember {
  name: string;
  role: string;
  /** `null` shows a drawn placeholder until the client sends a portrait. */
  photo: StaticImageName | null;
}

/** Names and titles as published on energo-sys.com. */
export const team: TeamMember[] = [
  { name: 'Arton Aliu', role: 'Inxhinier i Energjetikës (MSc)', photo: null },
  { name: 'Alban Jupolli', role: 'Inxhinier i Energjetikës (MSc)', photo: null },
];

/** `emergency` is the confirmed emergency line, if there is one. */
export const getFaqs = (emergency: string | null) => [
  {
    question: 'Çfarë përfshin projektimi elektrik?',
    answer:
      'Shqyrtimin e objektit, llogaritjen e nevojave për energji dhe përgatitjen e zgjidhjes teknike. Sipas nevojës, shtojmë matjet dhe mbikëqyrjen e punimeve.',
  },
  {
    question: 'Sa kushton një instalim elektrik?',
    answer:
      'Çmimi caktohet sipas projektit. Varet nga madhësia e objektit, gjendja e rrjetit dhe pajisjet që zgjidhni. Na shkruani dhe përgatisim ofertën.',
  },
  {
    question: 'A mund të shtohet Smart Home në një shtëpi ekzistuese?',
    answer:
      'Shpesh po, por varet nga instalimi që keni. Fillimisht shqyrtojmë rrjetin, pastaj ju tregojmë cilat funksione mund të shtohen.',
  },
  {
    question: 'Ku punoni?',
    answer: 'Në të gjithë Kosovën, në shtëpi, banesa, biznese dhe objekte industriale.',
  },
  {
    question: 'A keni shërbim emergjent?',
    answer: emergency
      ? `Linja emergjente: ${emergency}.`
      : `Linja emergjente dhe orari: ${TO_CONFIRM.toLowerCase()}. Ndërkohë, na shkruani me email.`,
  },
];
