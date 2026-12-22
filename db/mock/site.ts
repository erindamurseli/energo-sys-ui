import type { IconName } from '../../src/components/icons';

/** First values of the settings table. `null` = not confirmed. */
export const site = {
  email: 'info@energo-sys.com',
  facebook: 'https://www.facebook.com/profile.php?id=61551859161334',
  phone: null as string | null,
  address: null as string | null,
  hours: null as string | null,
  emergency: null as string | null,
};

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
