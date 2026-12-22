import type { ImageMetadata } from 'astro';
import type { IconName } from '../../src/components/icons';
import instalimeNdertim from '../../src/assets/photos/instalime-ndertim.webp';
import inxhinierPlane from '../../src/assets/photos/inxhinier-plane.webp';
import kabllimPaneli from '../../src/assets/photos/kabllim-paneli.webp';
import kameraSigurie from '../../src/assets/photos/kamera-sigurie.webp';
import kuadroIndustriale from '../../src/assets/photos/kuadro-industriale.webp';
import matjeMultimeter from '../../src/assets/photos/matje-multimeter.webp';
import ndricimDekorativ from '../../src/assets/photos/ndricim-dekorativ.webp';
import projektimVizatime from '../../src/assets/photos/projektim-vizatime.webp';
import smartHomeShtepi from '../../src/assets/photos/smart-home-shtepi.webp';
import smartHomeTelefon from '../../src/assets/photos/smart-home-telefon.webp';

interface Photo {
  src: ImageMetadata;
  alt: string;
}

export interface ServicePage {
  metaTitle: string;
  metaDescription: string;
  photo: Photo;
  overviewTitle: string;
  lead: string;
  overview: string[];
  /** When a client typically needs this service. */
  signs: string[];
  scopeTitle: string;
  scope: { title: string; text: string }[];
  highlights: { icon: IconName; title: string; text: string; photo: Photo }[];
  steps: { title: string; text: string }[];
  propertiesTitle: string;
  properties: { icon: IconName; title: string; text: string }[];
  faqs: { question: string; answer: string }[];
}

/**
 * Keyed by service slug. General technical guidance only: no prices, deadlines, brands,
 * certificates or client claims until Energo Sys confirms them.
 */
export const servicePages: Record<string, ServicePage> = {
  'projektime-matje-elektrike': {
    metaTitle: 'Projektime dhe matje elektrike në Kosovë | Energo Sys',
    metaDescription:
      'Projekte elektrike për shtëpi, biznese dhe industri, me matje të izolimit, tokëzimit dhe mbrojtjes. Kërkoni ofertë sipas projektit nga Energo Sys.',
    photo: { src: projektimVizatime, alt: 'Inxhinier me helmetë duke punuar mbi vizatime teknike' },
    overviewTitle: 'Projekti elektrik vjen para kabllos së parë',
    lead: 'Një projekt i mirë elektrik tregon sa energji i duhet objektit, si shpërndahet ajo dhe si mbrohen njerëzit dhe pajisjet. Matjet tregojnë nëse rrjeti punon ashtu siç është projektuar.',
    overview: [
      'Hartojmë projektin elektrik për ndërtime të reja, rinovime dhe zgjerime. Llogarisim ngarkesat, zgjedhim seksionet e kabllove dhe mbrojtjet, dhe përgatisim skemat që ekipi i ndjek në terren.',
      'Në rrjetet ekzistuese fillojmë nga matjet. Rezultatet tregojnë çfarë mund të mbetet, çfarë duhet riparuar dhe çfarë duhet zëvendësuar.',
    ],
    signs: [
      'Po ndërtoni ose rinovoni një objekt',
      'Shtoni pajisje me fuqi të madhe, si pompë termike ose karikues për veturë',
      'Siguresat bien shpesh dhe nuk e dini arsyen',
      'Nuk keni skemë të rrjetit ekzistues',
    ],
    scopeTitle: 'Çfarë përfshin projektimi dhe matja',
    scope: [
      { title: 'Llogaritja e ngarkesave', text: 'Fuqia e nevojshme për pajisjet që keni dhe ato që planifikoni.' },
      { title: 'Skema njëpolare', text: 'Pamja e qartë e kuadrove, qarqeve dhe mbrojtjeve.' },
      { title: 'Planet e instalimit', text: 'Pozicionet e prizave, ndriçimit, kuadrove dhe trasetë e kabllove.' },
      { title: 'Zgjedhja e mbrojtjeve', text: 'Automatë, mbrojtje diferenciale (RCD) dhe mbrojtje nga mbitensionet.' },
      { title: 'Matjet e rrjetit', text: 'Rezistenca e izolimit, tokëzimi, vazhdimësia dhe prova e RCD-së.' },
      { title: 'Mbikëqyrja e punimeve', text: 'Kontroll që instalimi në terren ndjek projektin.' },
    ],
    highlights: [
      {
        icon: 'eye',
        title: 'Matje me instrument',
        text: 'Gjendja e rrjetit përcaktohet me vlera të matura, jo vetëm me kontroll pamor.',
        photo: { src: matjeMultimeter, alt: 'Matje e tensionit me multimetër në një kuadër elektrik' },
      },
      {
        icon: 'plan',
        title: 'Plan i lexueshëm',
        text: 'Skemat ju ndihmojnë edhe më vonë, kur zgjeroni ose riparoni rrjetin.',
        photo: { src: inxhinierPlane, alt: 'Inxhinier me helmetë duke shqyrtuar planin elektrik në objekt' },
      },
    ],
    steps: [
      { title: 'Mbledhja e të dhënave', text: 'Shqyrtojmë planet e objektit, pajisjet dhe nevojat tuaja.' },
      { title: 'Llogaritjet', text: 'Përcaktojmë ngarkesat, seksionet e kabllove dhe mbrojtjet.' },
      { title: 'Skemat dhe planet', text: 'Hartojmë projektin dhe e kalojmë bashkë me ju.' },
      { title: 'Matjet dhe raporti', text: 'Matim rrjetin dhe ju shpjegojmë rezultatet.' },
    ],
    propertiesTitle: 'Projekte për çdo lloj objekti në Kosovë',
    properties: [
      { icon: 'home', title: 'Shtëpi', text: 'Projekt i ri ose kontroll i rrjetit para rinovimit.' },
      { icon: 'building', title: 'Banesa', text: 'Shpërndarja e qarqeve dhe pjesët e përbashkëta të ndërtesës.' },
      { icon: 'shop', title: 'Biznese', text: 'Zyra, dyqane dhe lokale, me ndriçim e pajisje sipas veprimtarisë.' },
      { icon: 'factory', title: 'Industri', text: 'Ngarkesa trefazore, motorë dhe kuadro shpërndarëse.' },
    ],
    faqs: [
      {
        question: 'Kur duhet bërë projekti elektrik?',
        answer:
          'Para se të nisin punimet, bashkë me planet arkitektonike. Ndryshimet në letër janë shumë më të lehta sesa në mur.',
      },
      {
        question: 'Cilat matje bëhen në një instalim?',
        answer:
          'Zakonisht maten rezistenca e izolimit, rezistenca e tokëzimit, vazhdimësia e përçuesve mbrojtës dhe koha e reagimit të RCD-së. Lista e saktë varet nga objekti.',
      },
      {
        question: 'A mund të maten rrjetet e vjetra pa skemë?',
        answer:
          'Po. Fillimisht identifikojmë qarqet në kuadër, pastaj bëjmë matjet. Nëse duhet, përgatisim edhe skemën e gjendjes ekzistuese.',
      },
      {
        question: 'Sa kushton një projekt elektrik?',
        answer: 'Çmimi caktohet sipas projektit: madhësia e objektit, ngarkesat dhe matjet e nevojshme. Na dërgoni planet, nëse i keni.',
      },
    ],
  },
  'instalime-elektrike': {
    metaTitle: 'Instalime elektrike civile dhe industriale | Energo Sys',
    metaDescription:
      'Instalime elektrike për shtëpi, banesa, biznese dhe industri në Kosovë: kuadro, kabllim, ndriçim dhe tokëzim. Kërkoni ofertë sipas projektit.',
    photo: { src: kuadroIndustriale, alt: 'Siguresa dhe komponentë në një kuadër elektrik industrial' },
    overviewTitle: 'Rrjete elektrike nga kuadri deri te priza e fundit',
    lead: 'Instalimi elektrik fshihet pas murit për vite me radhë. Prandaj kabllot, lidhjet dhe mbrojtjet duhet të jenë të sakta që herën e parë.',
    overview: [
      'Realizojmë instalime të reja dhe rinovojmë rrjete ekzistuese në objekte banimi, afariste dhe industriale. Punojmë sipas projektit, me qarqe të ndara dhe kuadro të etiketuara.',
      'Në objektet industriale vëmendja shkon te ngarkesat trefazore, kanalet e kabllove dhe kuadrot shpërndarëse, që mirëmbajtja të jetë e thjeshtë edhe më vonë.',
    ],
    signs: [
      'Ndërtoni shtëpi, banesë ose lokal të ri',
      'Instalimi është i vjetër ose pa tokëzim',
      'Prizat ose kabllot nxehen gjatë përdorimit',
      'Zgjeroni prodhimin ose shtoni makineri',
    ],
    scopeTitle: 'Çfarë përfshin instalimi elektrik',
    scope: [
      { title: 'Kuadro elektrike', text: 'Montim, lidhje dhe etiketim i qarqeve.' },
      { title: 'Kabllim', text: 'Shtrirje në mur, në kanale ose në trase kabllosh.' },
      { title: 'Priza dhe ndriçim', text: 'Instalim sipas planit, brenda dhe jashtë objektit.' },
      { title: 'Tokëzim dhe mbrojtje', text: 'Tokëzim, automatë, RCD dhe mbrojtje nga mbitensionet.' },
      { title: 'Lidhje trefazore', text: 'Furnizim për makineri, motorë dhe pajisje me fuqi të madhe.' },
      { title: 'Provë dhe dorëzim', text: 'Kontroll i qarqeve dhe matje para se rrjeti të lëshohet në punë.' },
    ],
    highlights: [
      {
        icon: 'panel',
        title: 'Kuadro të rregullta',
        text: 'Lidhje të renditura dhe qarqe të etiketuara, që defekti të gjendet shpejt.',
        photo: { src: kabllimPaneli, alt: 'Kabllo të lidhura në terminalet e një paneli elektrik' },
      },
      {
        icon: 'building',
        title: 'Punë gjatë ndërtimit',
        text: 'Trasetë vendosen në kohën e duhur, para suvatimit dhe shtrimit të dyshemesë.',
        photo: { src: instalimeNdertim, alt: 'Inxhinier me laptop duke kontrolluar instalimet në një objekt në ndërtim' },
      },
    ],
    steps: [
      { title: 'Vizita në objekt', text: 'Shohim gjendjen, trasetë dhe kërkesat tuaja.' },
      { title: 'Projekti dhe oferta', text: 'Përcaktojmë materialet, qarqet dhe rendin e punës.' },
      { title: 'Instalimi', text: 'Shtrijmë kabllot, montojmë kuadrin dhe lidhim pajisjet.' },
      { title: 'Prova dhe dorëzimi', text: 'Matim, kontrollojmë çdo qark dhe jua shpjegojmë kuadrin.' },
    ],
    propertiesTitle: 'Instalime civile dhe industriale në Kosovë',
    properties: [
      { icon: 'home', title: 'Shtëpi', text: 'Instalim i plotë, ndriçim i oborrit dhe lidhje për pajisje të mëdha.' },
      { icon: 'building', title: 'Banesa', text: 'Rinovim i qarqeve, kuzhinë, banjë dhe kuadër i ri.' },
      { icon: 'shop', title: 'Biznese', text: 'Ndriçim, priza dhe rrjet për zyra, dyqane e restorante.' },
      { icon: 'factory', title: 'Industri', text: 'Kuadro shpërndarëse, kanale kabllosh dhe lidhje makinerish.' },
    ],
    faqs: [
      {
        question: 'A duhet ndërruar i gjithë instalimi i vjetër?',
        answer:
          'Jo gjithmonë. Matjet tregojnë cilat qarqe janë në gjendje të mirë. Kabllot e dëmtuara, mungesa e tokëzimit dhe mbingarkesa janë arsyet më të shpeshta për ndërrim.',
      },
      {
        question: 'Çfarë është RCD-ja dhe pse duhet?',
        answer:
          'RCD-ja është mbrojtja diferenciale. Ajo e ndërpret furnizimin kur rryma rrjedh jashtë qarkut, për shembull nëpër trupin e njeriut, dhe ul rrezikun nga goditja elektrike.',
      },
      {
        question: 'A mund të punoni në një objekt që është në përdorim?',
        answer:
          'Shpesh po, duke e ndarë punën në faza dhe duke planifikuar ndërprerjet. Mënyrën e saktë e caktojmë pas vizitës në objekt.',
      },
      {
        question: 'Sa zgjat një instalim elektrik?',
        answer: 'Varet nga madhësia e objektit dhe faza e ndërtimit. Afati caktohet në ofertë, pasi të shohim projektin.',
      },
    ],
  },
  'smart-home': {
    metaTitle: 'Smart Home në Kosovë: ndriçim, ngrohje, siguri | Energo Sys',
    metaDescription:
      'Sisteme Smart Home për shtëpi dhe biznese në Kosovë: ndriçim, temperaturë dhe pajisje të komanduara nga telefoni. Kërkoni ofertë sipas projektit.',
    photo: { src: smartHomeTelefon, alt: 'Telefon me aplikacion për kontrollin e shtëpisë inteligjente' },
    overviewTitle: 'Një shtëpi që punon sipas ritmit tuaj',
    lead: 'Smart Home i lidh ndriçimin, temperaturën dhe pajisjet në një sistem të vetëm. Ju i komandoni nga telefoni ose i lini të punojnë vetë, sipas orarit dhe skenarëve.',
    overview: [
      'Fillojmë nga zakonet tuaja, jo nga pajisjet. Bashkë zgjedhim çfarë ia vlen të automatizohet, pastaj planifikojmë kabllimin, rrjetin dhe pikat e komandimit.',
      'Sistemi mund të nisë me pak funksione dhe të zgjerohet më vonë. Çelësat në mur mbeten në përdorim, që shtëpia të jetë e thjeshtë për të gjithë.',
    ],
    signs: [
      'Ndërtoni ose rinovoni dhe muret janë ende të hapura',
      'Doni t’i fikni dritat dhe pajisjet nga një vend',
      'Doni ta ulni ngrohjen kur nuk jeni në shtëpi',
      'Doni ta shihni gjendjen e shtëpisë kur jeni larg',
    ],
    scopeTitle: 'Çfarë përfshin sistemi Smart Home',
    scope: [
      { title: 'Ndriçim inteligjent', text: 'Ndezje, intensitet dhe skenarë sipas dhomës ose orës.' },
      { title: 'Kontroll i temperaturës', text: 'Ngrohje dhe ftohje sipas zonave dhe orarit.' },
      { title: 'Komandim nga telefoni', text: 'Një aplikacion për funksionet kryesore të shtëpisë.' },
      { title: 'Grila dhe perde', text: 'Hapje e mbyllje me buton, orar ose skenar.' },
      { title: 'Lidhje me sigurinë', text: 'Kamera, sensorë dhe njoftime në të njëjtin sistem, kur pajisjet e lejojnë.' },
      { title: 'Konfigurim dhe udhëzim', text: 'Vendosim skenarët dhe ju tregojmë si t’i ndryshoni vetë.' },
    ],
    highlights: [
      {
        icon: 'home',
        title: 'Skenarë për çdo moment',
        text: 'Një komandë për mbrëmjen, një për daljen nga shtëpia, një për pushimet.',
        photo: { src: smartHomeShtepi, alt: 'Shtëpi e ndriçuar natën, e kontrolluar nga telefoni' },
      },
      {
        icon: 'eye',
        title: 'Ndriçim që përshtatet',
        text: 'Dritë e fortë për punë dhe e butë për pushim, në të njëjtën dhomë.',
        photo: { src: ndricimDekorativ, alt: 'Dhomë ndenjeje me ndriçim dekorativ në tavan' },
      },
    ],
    steps: [
      { title: 'Biseda për nevojat', text: 'Zgjedhim funksionet që ju duhen vërtet.' },
      { title: 'Plani i sistemit', text: 'Përcaktojmë pajisjet, kabllimin dhe rrjetin.' },
      { title: 'Montimi', text: 'Instalojmë modulet, sensorët dhe pikat e komandimit.' },
      { title: 'Skenarët dhe udhëzimi', text: 'Konfigurojmë sistemin dhe e provojmë bashkë me ju.' },
    ],
    propertiesTitle: 'Smart Home për shtëpi dhe biznese në Kosovë',
    properties: [
      { icon: 'home', title: 'Shtëpi', text: 'Ndriçim, ngrohje, grila dhe oborr në një sistem.' },
      { icon: 'building', title: 'Banesa', text: 'Zgjidhje me ndërhyrje të vogël, edhe pas rinovimit.' },
      { icon: 'shop', title: 'Biznese', text: 'Ndriçim dhe temperaturë sipas orarit të punës.' },
      { icon: 'factory', title: 'Industri', text: 'Automatizim i ndriçimit dhe zonave ndihmëse, sipas projektit.' },
    ],
    faqs: [
      {
        question: 'Me kabllo apo pa kabllo?',
        answer:
          'Në ndërtime të reja kabllimi jep lidhje të qëndrueshme. Në shtëpi të përfunduara, pajisjet pa kabllo kërkojnë më pak ndërhyrje. Shpesh të dyja kombinohen.',
      },
      {
        question: 'A punon sistemi pa internet?',
        answer:
          'Varet nga sistemi. Shumë funksione mund të punojnë brenda shtëpisë edhe pa internet, ndërsa komandimi nga larg kërkon lidhje. Këtë e sqarojmë para se të zgjidhni pajisjet.',
      },
      {
        question: 'A mund ta shtoj Smart Home hap pas hapi?',
        answer:
          'Po. Mund të nisni me ndriçimin dhe të shtoni ngrohjen ose grilat më vonë. Mjafton që sistemi të zgjidhet me hapësirë për zgjerim.',
      },
      {
        question: 'Sa kushton një sistem Smart Home?',
        answer: 'Çmimi caktohet sipas projektit: numri i dhomave, funksionet dhe pajisjet që zgjidhni.',
      },
    ],
  },
  'sisteme-te-sigurise': {
    metaTitle: 'Sisteme sigurie dhe kamera (CCTV) në Kosovë | Energo Sys',
    metaDescription:
      'Kamera sigurie, alarme, detektim zjarri dhe kontroll i hyrjeve për shtëpi dhe biznese në Kosovë. Kërkoni ofertë sipas projektit nga Energo Sys.',
    photo: { src: kameraSigurie, alt: 'Kamera sigurie e montuar në ambient të jashtëm' },
    overviewTitle: 'Siguri e planifikuar sipas objektit tuaj',
    lead: 'Një sistem sigurie vlen aq sa vendosja e tij. Shikojmë hyrjet, pikat e verbra dhe ndriçimin, pastaj caktojmë çfarë duhet mbuluar dhe me cilën pajisje.',
    overview: [
      'Planifikojmë dhe instalojmë kamera, alarme, detektim zjarri dhe kontroll të hyrjeve. Pajisjet mund të punojnë veçmas ose si një sistem i vetëm.',
      'Kujdesemi edhe për pjesën që nuk duket: furnizimin me energji, kabllimin, regjistrimin e pamjeve dhe qasjen nga telefoni.',
    ],
    signs: [
      'Objekti mbetet bosh natën ose gjatë pushimeve',
      'Keni disa hyrje dhe shumë njerëz që hyjnë e dalin',
      'Kamerat ekzistuese kanë pamje të dobët ose pika të verbra',
      'Doni njoftim të menjëhershëm për tym ose hyrje të paautorizuar',
    ],
    scopeTitle: 'Çfarë përfshin sistemi i sigurisë',
    scope: [
      { title: 'Kamera sigurie (CCTV)', text: 'Zgjedhja e kamerave dhe vendosja sipas këndit të pamjes.' },
      { title: 'Regjistrim', text: 'Ruajtje e pamjeve dhe rishikim sipas nevojës.' },
      { title: 'Alarm', text: 'Sensorë lëvizjeje, dyersh dhe dritaresh me njoftim.' },
      { title: 'Detektim zjarri', text: 'Detektorë tymi dhe nxehtësie, të vendosur sipas hapësirës.' },
      { title: 'Kontroll i hyrjeve', text: 'Kartela, kode ose interfon për dyer e porta.' },
      { title: 'Shikim nga telefoni', text: 'Qasje e mbrojtur te pamjet dhe njoftimet.' },
    ],
    highlights: [
      {
        icon: 'phone',
        title: 'Pamja në telefon',
        text: 'Shihni objektin kur jeni larg, me qasje të mbrojtur me fjalëkalim.',
        photo: { src: smartHomeTelefon, alt: 'Telefon me aplikacion për kontrollin e objektit' },
      },
      {
        icon: 'panel',
        title: 'Kabllim i rregullt',
        text: 'Furnizim dhe lidhje të qëndrueshme, që sistemi të mos bjerë kur ju duhet.',
        photo: { src: kabllimPaneli, alt: 'Kabllo të lidhura në terminalet e një paneli elektrik' },
      },
    ],
    steps: [
      { title: 'Vlerësimi i rrezikut', text: 'Shohim hyrjet, pikat e verbra dhe ndriçimin.' },
      { title: 'Plani i vendosjes', text: 'Caktojmë pajisjet, këndet e pamjes dhe kabllimin.' },
      { title: 'Montimi', text: 'Instalojmë pajisjet, regjistrimin dhe furnizimin.' },
      { title: 'Prova dhe udhëzimi', text: 'Provojmë çdo sensor dhe ju tregojmë përdorimin.' },
    ],
    propertiesTitle: 'Sisteme sigurie për çdo objekt në Kosovë',
    properties: [
      { icon: 'home', title: 'Shtëpi', text: 'Kamera në hyrje dhe oborr, alarm dhe interfon.' },
      { icon: 'building', title: 'Banesa', text: 'Hyrje të kontrolluara dhe kamera në pjesët e përbashkëta.' },
      { icon: 'shop', title: 'Biznese', text: 'Mbulim i arkës, depos dhe hyrjeve, me qasje sipas stafit.' },
      { icon: 'factory', title: 'Industri', text: 'Perimetër, porta dhe detektim zjarri në hapësira të mëdha.' },
    ],
    faqs: [
      {
        question: 'Sa kamera i duhen objektit tim?',
        answer:
          'Varet nga hyrjet, madhësia dhe këndet e pamjes. Më mirë pak kamera të vendosura drejt, sesa shumë kamera me pika të verbra.',
      },
      {
        question: 'Sa kohë ruhen pamjet?',
        answer:
          'Varet nga kapaciteti i ruajtjes, numri i kamerave dhe cilësia e pamjes. Kohën që ju duhet e përcaktojmë gjatë planifikimit.',
      },
      {
        question: 'A mund t’i drejtoj kamerat nga rruga ose prona e fqinjit?',
        answer:
          'Kamerat duhet ta mbulojnë pronën tuaj dhe ta respektojnë privatësinë e të tjerëve. Në biznese duhet edhe njoftim i dukshëm për vëzhgimin. Rregullat e sakta kontrollojini para instalimit.',
      },
      {
        question: 'A punon sistemi kur ndërpritet rryma?',
        answer:
          'Mund të punojë për një kohë të kufizuar, nëse parashihet furnizim rezervë me bateri. Kohëzgjatja varet nga pajisjet dhe bateria.',
      },
    ],
  },
};
