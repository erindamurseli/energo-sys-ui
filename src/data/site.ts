import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/icons';

/** Shown wherever the client has not confirmed a fact yet. */
export const TO_CONFIRM = 'Për t’u konfirmuar';

/** `null` = not confirmed. Render TO_CONFIRM, and leave it out of structured data. */
export const site = {
  name: 'Energo Sys',
  locale: 'sq_XK',
  lang: 'sq',
  email: 'info@energo-sys.com',
  serviceArea: 'Mbulim i plotë në të gjithë Kosovën',
  facebook: 'https://www.facebook.com/profile.php?id=61551859161334',
  phone: null as string | null,
  address: null as string | null,
  hours: null as string | null,
  emergency: null as string | null,
};

export const nav = [
  { label: 'Rreth nesh', href: '/rreth-nesh/' },
  { label: 'Shërbimet', href: '/sherbimet/' },
  { label: 'Projektet', href: '/projektet/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Kontakti', href: '/kontakti/' },
];

export interface Service {
  /** One short line for the mega menu. */
  menuText: string;
  slug: string;
  label: string;
  icon: IconName;
  title: string;
  description: string;
  items: string[];
}

export const services: Service[] = [
  {
    slug: 'projektime-matje-elektrike',
    menuText: 'Projekte, skema dhe matje në terren',
    label: 'Projektim',
    icon: 'plan',
    title: 'Projektime & Matje elektrike',
    description: 'Projekte elektrike dhe matje të sakta që tregojnë gjendjen reale të rrjetit tuaj.',
    items: ['Projekte për çdo lloj objekti', 'Matje dhe vlerësim i rrjetit', 'Mbikëqyrje e punimeve'],
  },
  {
    slug: 'instalime-elektrike',
    menuText: 'Kuadro, kabllim, ndriçim dhe tokëzim',
    label: 'Instalim',
    icon: 'panel',
    title: 'Instalime elektrike Civile & Industriale',
    description: 'Rrjete elektrike nga fillimi në fund, për banesa, objekte afariste dhe industri.',
    items: ['Instalime në banesa e objekte', 'Kuadro elektrike', 'Infrastrukturë industriale'],
  },
  {
    slug: 'smart-home',
    menuText: 'Ndriçim dhe ngrohje nga telefoni',
    label: 'Automatizim',
    icon: 'home',
    title: 'Smart Home',
    description: 'Ndriçimi, temperatura dhe pajisjet e shtëpisë, të kontrolluara nga telefoni.',
    items: ['Ndriçim inteligjent', 'Kontroll i temperaturës', 'Komandim nga telefoni'],
  },
  {
    slug: 'sisteme-te-sigurise',
    menuText: 'Kamera, alarme dhe kontroll i hyrjeve',
    label: 'Siguri',
    icon: 'shield',
    title: 'Sisteme të sigurisë',
    description: 'Mbrojtje për shtëpinë dhe biznesin, nga kamerat deri te kontrolli i hyrjeve.',
    items: ['Kamera sigurie (CCTV)', 'Alarme dhe detektim zjarri', 'Kontroll i hyrjeve'],
  },
];

/** `null` = the client has not confirmed the figure. */
export const stats: { label: string; value: string | null }[] = [
  { label: 'Fusha shërbimi', value: String(services.length) },
  { label: 'Vite përvojë', value: null },
  { label: 'Projekte të realizuara', value: null },
  { label: 'Klientë', value: null },
];

export interface TeamMember {
  name: string;
  role: string;
  /** `null` shows a drawn placeholder until the client sends a portrait. */
  photo: ImageMetadata | null;
}

/** Names and titles as published on energo-sys.com. */
export const team: TeamMember[] = [
  { name: 'Arton Aliu', role: 'Inxhinier i Energjetikës (MSc)', photo: null },
  { name: 'Alban Jupolli', role: 'Inxhinier i Energjetikës (MSc)', photo: null },
];

export const faqs = [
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
    answer: `Linja emergjente dhe orari: ${TO_CONFIRM.toLowerCase()}. Ndërkohë, na shkruani me email.`,
  },
];
