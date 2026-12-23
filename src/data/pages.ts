import type { PageSections, PageSlug, StoredPage } from '../types/page';
import type { StaticImageName } from './static-images';

/**
 * The original content of every static page. It has two uses: `npm run db:seed` stores it in
 * the database, and `src/lib/pages.ts` falls back to it when a page or section is missing or
 * unreadable there. Everyday edits happen in the admin panel, not here.
 *
 * `{emaili}`, `{telefoni}`, `{adresa}`, `{orari}` and `{emergjenca}` are filled in from the
 * settings.
 */

/** Media library photos that also have copies prepared with the design. */
export const preparedPhotos: Record<string, { name: StaticImageName; alt: string; transparent?: boolean }> = {
  'elektricist-plan': { name: 'hero-worker', alt: 'Elektricist me helmetë duke lexuar një plan elektrik', transparent: true },
  'elektricist-plan-ngjyra': { name: 'page-worker', alt: 'Elektricist me helmetë duke lexuar një plan elektrik', transparent: true },
  'inxhinier-tablet': { name: 'hero-engineer', alt: 'Inxhinier me helmetë duke shikuar skemën elektrike në tablet', transparent: true },
  kamera: { name: 'hero-camera', alt: 'Kamera sigurie e montuar në shtyllë', transparent: true },
  'kuadro-industriale': { name: 'hero-panel', alt: 'Siguresa dhe komponentë në një kuadër elektrik industrial' },
  'kabllim-paneli': { name: 'hero-wiring', alt: 'Kabllo të lidhura në terminalet e një paneli elektrik' },
  'smart-home-shtepi': { name: 'hero-house', alt: 'Shtëpi e ndriçuar natën, e kontrolluar nga telefoni' },
  'matje-multimeter': { name: 'about-measuring', alt: 'Matje e tensionit me multimetër në një kuadër elektrik' },
  'projektim-vizatime': { name: 'about-planning', alt: 'Inxhinier me helmetë duke punuar mbi vizatime teknike' },
  'instalim-kuadro': { name: 'cta-electrician', alt: 'Elektricist me plan në dorë përballë një kuadri elektrik' },
  'inxhinier-plane': { name: 'why-plan', alt: 'Inxhinier me helmetë duke shqyrtuar planin elektrik në objekt' },
  'instalime-ndertim': { name: 'contact-site', alt: 'Inxhinier me laptop duke kontrolluar instalimet në një objekt në ndërtim' },
};

const BANNER = 'elektricist-plan-ngjyra';
const quote = (label: string) => ({ label, href: '/kontakti/' });

const about = (action: { label: string; href: string }) => ({
  tagline: 'Rreth nesh',
  title: 'Ndërtojmë të ardhmen mbi një bazë të sigurt energjetike',
  paragraphs: [
    'Energo Sys udhëhiqet nga inxhinierë të diplomuar në Master të Energjetikës. Punojmë në projekte rezidenciale dhe industriale, nga ideja deri te rrjeti i gatshëm për përdorim.',
    'Ofrojmë projektim, ekzekutim dhe mbikëqyrje profesionale të punimeve elektrike, si dhe zgjidhje Smart Home dhe sisteme sigurie.',
  ],
  badge: 'Inxhinierë me Master në Energjetikë',
  photo: 'matje-multimeter',
  photoSmall: 'projektim-vizatime',
  action,
});

const services = { tagline: 'Shërbimet tona', title: 'Shërbime elektrike për çdo objekt' };
const offers = { tagline: 'Oferta', title: 'Çfarë përfshin çdo shërbim' };

const process: PageSections['home']['process'] = {
  steps: [
    { title: 'Vlerësimi', text: 'Na tregoni çfarë ju duhet dhe ne shqyrtojmë objektin.' },
    { title: 'Projektimi', text: 'Përgatisim zgjidhjen teknike dhe ofertën.' },
    { title: 'Realizimi', text: 'Kryejmë instalimin sipas projektit të miratuar.' },
    { title: 'Matja dhe dorëzimi', text: 'Kontrollojmë rrjetin me matje dhe jua dorëzojmë punën.' },
  ],
  places: [
    { icon: 'home', label: 'Shtëpi' },
    { icon: 'building', label: 'Banesa' },
    { icon: 'shop', label: 'Biznese' },
    { icon: 'factory', label: 'Industri' },
  ],
};

const why = {
  tagline: 'Pse Energo Sys',
  title: 'Çdo rrjet fillon me një projekt të saktë',
  paragraphs: [
    'Një instalim i mirë nis para kabllos së parë. Shqyrtojmë objektin, llogarisim nevojat dhe përgatisim projektin, që puna në terren të ecë sipas planit.',
    'Në fund, matjet tregojnë gjendjen reale të rrjetit që merrni në dorëzim.',
  ],
  photo: 'inxhinier-plane',
  primary: quote('Kërko ofertë'),
  secondary: { label: 'Shiko projektet', href: '/projektet/' },
};

const stats = {
  services: 'Fusha shërbimi',
  years: 'Vite përvojë',
  projects: 'Projekte të realizuara',
  clients: 'Klientë',
};

const faq = {
  tagline: 'Pyetje të shpeshta',
  title: 'Çfarë duhet të dini para se të nisni punën',
  text: 'Nuk e gjeni përgjigjen? Na shkruani dhe ju përgjigjet një inxhinier.',
  action: quote('Bëni një pyetje'),
  items: [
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
      answer: 'Linja emergjente dhe orari: {emergjenca}. Ndërkohë, na shkruani me email.',
    },
  ],
};

const aboutFaq: PageSections['rreth-nesh']['faq'] = {
  tagline: 'Pyetje të shpeshta',
  title: 'Pyetje për Energo Sys',
  text: faq.text,
  action: faq.action,
  items: [
    {
      question: 'Çfarë është Energo Sys L.L.C.?',
      answer:
        'Energo Sys L.L.C. është kompani e inxhinierisë elektrike në Prishtinë, e themeluar më 6 maj 2025 dhe e drejtuar nga Arton Aliu.',
    },
    {
      question: 'Cilat shërbime ofron Energo Sys?',
      answer:
        '[Projektime dhe matje elektrike](/sherbimet/projektime-matje-elektrike/), [instalime elektrike dhe mirëmbajtje](/sherbimet/instalime-elektrike/), [Smart Home](/sherbimet/smart-home/), si dhe [kamera sigurie dhe sisteme alarmi](/sherbimet/sisteme-te-sigurise/).',
    },
    {
      question: 'Kush i udhëheq punimet?',
      answer:
        'Punimet i udhëheqin inxhinierë elektrikë me Master në Energjetikë.',
    },
    {
      question: 'Kur mund t’ju kontaktoj?',
      answer:
        'Orari ynë: {orari}. Na telefononi në {telefoni} ose na shkruani në {emaili}.',
    },
    {
      question: 'Cili është ndryshimi mes inxhinierit elektrik dhe elektricistit?',
      answer:
        'Inxhinieri elektrik projekton rrjetin dhe llogarit ngarkesat, ndërsa elektricisti kryen instalimin. Energo Sys i ofron të dyja.',
    },
  ],
};

const cta = {
  tagline: 'Kontakti',
  title: 'Keni një projekt elektrik?',
  text: 'Na shkruani çfarë ju duhet dhe ku ndodhet objekti. Inxhinierët tanë ju përgjigjen me hapat e radhës.',
  photo: 'instalim-kuadro',
  action: quote('Shkruani për ofertë'),
};

export const defaultPages: { [S in PageSlug]: StoredPage<S> } = {
  home: {
    path: '/',
    title: 'Ballina',
    heroId: null,
    seoTitle: 'Energo Sys | Inxhinieri Elektrike në Kosovë',
    seoDescription:
      'Projektime dhe matje elektrike, instalime civile e industriale, Smart Home dhe sisteme sigurie në të gjithë Kosovën. Kërkoni ofertë nga Energo Sys.',
    sections: {
      hero: {
        slides: [
          {
            kicker: 'Inxhinieri elektrike & Smart Home',
            title: 'Inxhinieri elektrike',
            underlined: 'pa kompromis',
            text: 'Projektojmë, instalojmë dhe matim rrjete elektrike për shtëpi, biznese dhe industri, në të gjithë Kosovën.',
            photo: 'elektricist-plan',
            backdrop: 'kuadro-industriale',
          },
          {
            kicker: 'Projektim & instalim',
            title: 'Projektime, matje',
            underlined: 'dhe instalime',
            text: 'Rrjete elektrike nga fillimi në fund, për banesa, objekte afariste dhe industri.',
            photo: 'inxhinier-tablet',
            backdrop: 'kabllim-paneli',
          },
          {
            kicker: 'Automatizim & siguri',
            title: 'Smart Home',
            underlined: 'dhe siguri',
            text: 'Ndriçimi dhe pajisjet nga telefoni, bashkë me kamera, alarme dhe kontroll të hyrjeve.',
            photo: 'kamera',
            backdrop: 'smart-home-shtepi',
          },
        ],
        primary: quote('Kërko ofertë'),
        secondary: { label: 'Shërbimet tona', href: '/sherbimet/' },
      },
      features: {
        items: [
          { icon: 'plan', title: 'Projektim', text: 'Zgjidhje teknike të përshtatura për objektin dhe nevojat tuaja.' },
          { icon: 'tools', title: 'Ekzekutim', text: 'Instalime të realizuara sipas projektit dhe rregullave të sigurisë.' },
          { icon: 'eye', title: 'Mbikëqyrje', text: 'Kontroll profesional i punimeve elektrike gjatë realizimit.' },
        ],
      },
      about: about({ label: 'Më shumë për ne', href: '/rreth-nesh/' }),
      services,
      process,
      why,
      stats,
      projects: {
        tagline: 'Projektet',
        title: 'Llojet e projekteve që marrim përsipër',
        action: { label: 'Të gjitha projektet', href: '/projektet/' },
      },
      team: {
        tagline: 'Ekipi ynë',
        title: 'Inxhinierët që udhëheqin projektet tuaja',
        // Names and titles as published on energo-sys.com.
        members: [
          { name: 'Arton Aliu', role: 'Inxhinier i Energjetikës (MSc)', photo: null },
          { name: 'Alban Jupolli', role: 'Inxhinier i Energjetikës (MSc)', photo: null },
        ],
      },
      offers,
      reviews: {
        tagline: 'Vlerësime',
        title: 'Çfarë thonë klientët tanë',
        // Empty until a client gives a real review.
        items: Array.from({ length: 3 }, () => ({ name: '', service: '', rating: 5, quote: '' })),
        // The company's Google Business Profile.
        action: { label: 'Vlerësimet në Google', href: 'https://g.page/r/CYi4fHUmMV57EBM/' },
      },
      faq,
      blog: {
        tagline: 'Blog',
        title: 'Këshilla për rrjetin tuaj elektrik',
        action: { label: 'Të gjithë artikujt', href: '/blog/' },
      },
      cta,
    },
  },
  'rreth-nesh': {
    path: '/rreth-nesh/',
    title: 'Rreth nesh',
    heroId: BANNER,
    seoTitle: 'Rreth nesh | Energo Sys, inxhinierë elektrikë në Kosovë',
    seoDescription:
      'Energo Sys udhëhiqet nga inxhinierë me Master në Energjetikë. Projektim, ekzekutim dhe mbikëqyrje e punimeve elektrike në të gjithë Kosovën.',
    sections: { about: about(quote('Na kontaktoni')), process, why, stats, offers, faq: aboutFaq, cta },
  },
  sherbimet: {
    path: '/sherbimet/',
    title: 'Shërbimet',
    heroId: BANNER,
    seoTitle: 'Shërbimet | Projektime, instalime elektrike dhe Smart Home',
    seoDescription:
      'Shërbimet e Energo Sys: projektime dhe matje elektrike, instalime civile e industriale, Smart Home dhe sisteme sigurie. Kërkoni ofertë sipas projektit.',
    sections: { services, faq, cta },
  },
  projektet: {
    path: '/projektet/',
    title: 'Projektet',
    heroId: BANNER,
    seoTitle: 'Projektet | Instalime elektrike dhe Smart Home, Energo Sys',
    seoDescription:
      'Llojet e projekteve që merr përsipër Energo Sys: kuadro industriale, instalime civile, Smart Home, ndriçim dhe kamera sigurie në të gjithë Kosovën.',
    sections: {
      gallery: { tagline: 'Galeria', title: 'Llojet e projekteve që marrim përsipër', action: quote('Diskutoni projektin') },
      cta,
    },
  },
  blog: {
    path: '/blog/',
    title: 'Blog',
    heroId: BANNER,
    seoTitle: 'Blog | Këshilla për instalime elektrike, Energo Sys',
    seoDescription:
      'Këshilla praktike nga fusha elektrike: kontrolli i instalimit, ndriçimi, Smart Home, kamerat e sigurisë dhe projekti elektrik, të shpjeguara thjesht.',
    sections: { listing: { title: 'Këshilla për rrjetin tuaj elektrik' }, cta },
  },
  kontakti: {
    path: '/kontakti/',
    title: 'Kontakti',
    heroId: BANNER,
    seoTitle: 'Kontakti | Kërkoni ofertë nga Energo Sys',
    seoDescription:
      'Kontaktoni Energo Sys për projektime, instalime elektrike, Smart Home dhe sisteme sigurie në Kosovë. Na shkruani dhe marrim hapat e radhës bashkë.',
    sections: {
      cards: { phone: 'Na telefononi', email: 'Na shkruani', address: 'Adresa' },
      form: {
        title: 'Kërkoni ofertë',
        photo: 'instalime-ndertim',
        button: 'Dërgo kërkesën',
        note: 'Të dhënat i përdorim vetëm për t’iu përgjigjur kërkesës suaj. [Si i ruajmë](/privatesia/)',
        sentTitle: 'Kërkesa u dërgua',
        sentText: 'Faleminderit! E morëm kërkesën tuaj dhe ju përgjigjemi me hapat e radhës.',
      },
    },
  },
  // Follows Article 12 of Law No. 06/L-082. While `notice` has text, the page shows it and
  // stays out of search engines: clear it only after a lawyer has approved the text.
  privatesia: {
    path: '/privatesia/',
    title: 'Privatësia',
    heroId: BANNER,
    seoTitle: 'Privatësia | Si i përdor të dhënat Energo Sys',
    seoDescription:
      'Cilat të dhëna mbledh faqja e Energo Sys, pse na duhen, kush i sheh, sa kohë ruhen dhe si mund të kërkoni qasje, korrigjim ose fshirje.',
    sections: {
      content: {
        notice: 'Draft. Teksti duhet të kontrollohet nga një jurist para publikimit. Data e hyrjes në fuqi: për t’u konfirmuar.',
        lead: 'Kur na kërkoni ofertë, na besoni emrin dhe kontaktin tuaj. Këtu shpjegojmë çfarë bëjmë me to.',
        blocks: [
          { type: 'heading', text: 'Kush përgjigjet për të dhënat' },
          { type: 'paragraph', text: 'Kontrollues i të dhënave është Energo Sys. Për çdo pyetje rreth privatësisë, na shkruani te {emaili}.' },
          {
            type: 'table',
            items: [
              { label: 'Emri ligjor dhe numri i biznesit', value: 'Energo Sys L.L.C. NUI: 812276576' },
              { label: 'Adresa', value: '{adresa}' },
              { label: 'Telefoni', value: '{telefoni}' },
            ],
          },
          { type: 'heading', text: 'Çfarë mbledhim dhe pse' },
          { type: 'subheading', text: 'Kur dërgoni formularin e kontaktit' },
          {
            type: 'paragraph',
            text: 'Ruajmë emrin, emailin, telefonin nëse e shkruani, shërbimin që zgjidhni, mesazhin dhe kohën e dërgimit. I përdorim për t’iu përgjigjur kërkesës dhe për të përgatitur ofertën. Baza ligjore janë veprimet që ndërmarrim me kërkesën tuaj para lidhjes së një kontrate (neni 5, nën-paragrafi 1.2).',
          },
          {
            type: 'paragraph',
            text: 'Emri, emaili dhe mesazhi janë të nevojshëm, sepse pa to nuk mund t’ju përgjigjemi. Telefoni dhe shërbimi janë opsionalë. Në formularin e shkurtër në këndin e faqes mjafton emaili ose telefoni. Ju lutemi mos shkruani në mesazh të dhëna të ndjeshme, si numri personal ose të dhëna shëndetësore.',
          },
          { type: 'subheading', text: 'Kur na shkruani me email' },
          { type: 'paragraph', text: 'Përdorim adresën dhe përmbajtjen e emailit për të njëjtin qëllim dhe mbi të njëjtën bazë ligjore.' },
          { type: 'subheading', text: 'Kur vizitoni faqen' },
          {
            type: 'paragraph',
            text: 'Që faqja të hapet, serveri përpunon të dhëna teknike, si adresa IP dhe lloji i shfletuesit. Kur dërgoni formularin, adresa IP përdoret edhe për të kufizuar dërgimet e përsëritura. Për të dalluar njerëzit nga programet automatike përdorim Cloudflare Turnstile: kur filloni të plotësoni një formular, Cloudflare kontrollon adresën IP dhe të dhëna teknike të shfletuesit. Ne nuk e ruajmë atë bashkë me kërkesën tuaj. Baza ligjore është interesi ynë legjitim për ta mbajtur faqen të sigurt dhe pa mesazhe të padëshiruara (neni 5, nën-paragrafi 1.6).',
          },
          { type: 'paragraph', text: 'Nuk i përdorim të dhënat për reklama, nuk i shesim dhe nuk marrim vendime automatike për ju.' },
          { type: 'heading', text: 'Cookies' },
          {
            type: 'paragraph',
            text: 'Faqja nuk vendos cookies dhe nuk përdor mjete për matjen ose ndjekjen e vizitorëve. Lidhjet drejt rrjeteve sociale ju çojnë në faqe të tjera, ku vlejnë rregullat e tyre.',
          },
          { type: 'heading', text: 'Kush i sheh të dhënat' },
          { type: 'paragraph', text: 'Kërkesat i shohin vetëm personat e autorizuar të Energo Sys që merren me ofertat. Për çdo kërkesë të re, të gjitha të dhënat e formularit (emri, emaili, telefoni, shërbimi dhe mesazhi) dërgohen edhe në emailin tonë të punës, që e mban Hostinger.' },
          {
            type: 'paragraph',
            text: 'Faqja dhe baza e të dhënave mbahen nga Cloudflare, që i përpunon të dhënat për llogarinë tonë. Kërkesat ruhen në Bashkimin Evropian. Cloudflare është kompani amerikane dhe disa të dhëna teknike mund të përpunohen edhe në vende të tjera. Baza ligjore për këtë transferim: për t’u konfirmuar.',
          },
          { type: 'paragraph', text: 'Të dhënat mund t’ua japim autoriteteve vetëm kur na detyron ligji.' },
          { type: 'heading', text: 'Sa kohë i ruajmë' },
          {
            type: 'paragraph',
            text: 'Kërkesat që nuk bëhen projekt i fshijmë pas: për t’u konfirmuar. Nëse lidhim kontratë, të dhënat e nevojshme ruhen aq sa kërkojnë kontrata dhe ligji.',
          },
          { type: 'heading', text: 'Të drejtat tuaja' },
          { type: 'paragraph', text: 'Sipas Ligjit Nr. 06/L-082 për Mbrojtjen e të Dhënave Personale, keni të drejtë për:' },
          {
            type: 'list',
            items: [
              { title: 'Qasja:', text: 'të dini nëse kemi të dhëna për ju dhe të merrni një kopje të tyre.' },
              { title: 'Korrigjimi:', text: 'të kërkoni ndreqjen ose plotësimin e të dhënave të pasakta.' },
              { title: 'Fshirja:', text: 'të kërkoni fshirjen e të dhënave, për shembull kur nuk na duhen më.' },
              { title: 'Kufizimi:', text: 'të kërkoni që përkohësisht t’i ruajmë pa i përdorur, në rastet që parasheh ligji.' },
              { title: 'Kundërshtimi:', text: 'të kundërshtoni përpunimin që mbështetet në interesin tonë legjitim.' },
              {
                title: 'Transferimi:',
                text: 'të merrni të dhënat që na keni dhënë në një format të lexueshëm nga kompjuteri, në rastet që parasheh ligji.',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Shkruani te {emaili}. Përgjigjemi pa pagesë brenda një muaji. Nëse kërkesa është e ndërlikuar, afati mund të zgjatet me deri në dy muaj të tjerë dhe ju njoftojmë për arsyen. Mund t’ju kërkojmë të vërtetoni identitetin, që të mos ia japim të dhënat tuaja dikujt tjetër.',
          },
          { type: 'heading', text: 'Ankesat' },
          {
            type: 'paragraph',
            text: 'Nëse mendoni se të dhënat tuaja nuk po trajtohen sipas ligjit, mund të paraqisni ankesë te Agjencia për Informim dhe Privatësi: [aip.rks-gov.net/ankesat](https://aip.rks-gov.net/ankesat), info.aip@rks-gov.net ose numri pa pagesë [0800 600 10](tel:080060010).',
          },
          { type: 'heading', text: 'Ndryshimet' },
          { type: 'paragraph', text: 'Nëse ndryshon mënyra si i përdorim të dhënat, e përditësojmë këtë faqe dhe datën e saj.' },
        ],
      },
    },
  },
};
