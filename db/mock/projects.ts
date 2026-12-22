import type { Project } from '../../src/types/project';
import { photos } from './stock-photos';
import type { Mock } from './types';

/** Facts nobody has confirmed. Real projects replace these with values. */
const unconfirmed = { isExample: true, client: null, location: null, year: null } as const;

/**
 * MOCK DATA. Types of work with general technical text, not client projects.
 * `npm run db:seed` imports it into the local database. The site never reads this file.
 */
export const projects: Mock<Project>[] = [
  {
    ...unconfirmed,
    slug: 'kuadro-elektrike-industriale',
    title: 'Kuadro elektrike industriale',
    category: 'Instalime industriale',
    serviceSlug: 'instalime-elektrike',
    summary:
      'Kuadër shpërndarës për objekt industrial: qarqe të ndara, mbrojtje sipas ngarkesës dhe etiketim që e bën mirëmbajtjen të thjeshtë.',
    cover: photos.board,
    overview: [
      'Kuadri shpërndarës është zemra e rrjetit në një objekt industrial. Prej tij furnizohen makineritë, ndriçimi dhe pajisjet ndihmëse, prandaj çdo qark duhet të ketë mbrojtjen e vet.',
      'Ky lloj projekti përfshin planifikimin e kuadrit, montimin e komponentëve, lidhjen e kabllove dhe matjet para lëshimit në punë.',
    ],
    challenge: {
      text: [
        'Makineritë me motorë kanë rrymë të lartë në nisje dhe ngarkesa që ndryshojnë gjatë ditës. Një kuadër i mbushur pa plan nxehet, bie shpesh dhe e ndal punën.',
        'Edhe vendi ka rëndësi: kuadri duhet të jetë i arritshëm, i mbrojtur nga pluhuri dhe me hapësirë për qarqe të reja.',
      ],
      photo: photos.measuring,
    },
    solution: {
      text: ['Ngarkesat ndahen në grupe dhe shpërndahen në tri fazat. Mbrojtjet zgjidhen sipas kabllos dhe pajisjes, që një defekt të ndalet në qarkun e vet.'],
      points: ['Ndarje e qarqeve sipas makinerive', 'Shpërndarje e balancuar në tri faza', 'Etiketim i çdo automati dhe kablloje', 'Hapësirë rezervë për zgjerim'],
      photo: photos.wiring,
    },
    steps: [
      { title: 'Regjistrimi i ngarkesave', text: 'Mblidhen të dhënat e makinerive dhe mënyra e përdorimit.' },
      { title: 'Skema e kuadrit', text: 'Caktohen qarqet, mbrojtjet dhe seksionet e kabllove.' },
      { title: 'Montimi dhe lidhja', text: 'Vendosen komponentët, lidhen kabllot dhe etiketohen qarqet.' },
      { title: 'Matjet dhe lëshimi në punë', text: 'Kontrollohen izolimi, tokëzimi dhe mbrojtjet para dorëzimit.' },
    ],
    specs: [
      { label: 'Fuqia e instaluar', value: null },
      { label: 'Numri i qarqeve', value: null },
      { label: 'Shkalla e mbrojtjes (IP)', value: null },
    ],
    gallery: [photos.engineer, photos.drawings],
  },
  {
    ...unconfirmed,
    slug: 'shtepi-inteligjente',
    title: 'Shtëpi inteligjente',
    category: 'Smart Home',
    serviceSlug: 'smart-home',
    summary:
      'Sistem Smart Home për shtëpi: ndriçim, temperaturë dhe grila në një aplikacion, me skenarë të thjeshtë për jetën e përditshme.',
    cover: photos.smartHouse,
    overview: [
      'Në një shtëpi inteligjente, ndriçimi, temperatura dhe grilat punojnë bashkë. Familja i komandon nga telefoni, nga çelësat në mur ose i lë të ndjekin orarin.',
      'Ky lloj projekti nis me zakonet e shtëpisë dhe përfundon me skenarë të provuar bashkë me ata që do t’i përdorin.',
    ],
    challenge: {
      text: [
        'Pajisjet e blera veç e veç shpesh nuk flasin mes tyre dhe kërkojnë disa aplikacione. Përdorimi bëhet më i ndërlikuar se çelësi i zakonshëm.',
        'Kabllimi duhet vendosur herët, sepse pas suvatimit ndryshimet kërkojnë ndërhyrje në mur.',
      ],
      photo: photos.construction,
    },
    solution: {
      text: ['Zgjidhet një sistem i vetëm që i mbulon funksionet kryesore dhe lë vend për zgjerim. Çelësat në mur mbeten në përdorim për të gjithë.'],
      points: ['Një aplikacion për të gjithë shtëpinë', 'Ngrohje e ndarë sipas zonave', 'Skenarë për mbrëmje, dalje dhe pushime', 'Komandim edhe nga çelësat në mur'],
      photo: photos.phone,
    },
    steps: [
      { title: 'Biseda për nevojat', text: 'Zgjidhen funksionet që përdoren vërtet çdo ditë.' },
      { title: 'Plani i sistemit', text: 'Caktohen pajisjet, kabllimi dhe rrjeti i shtëpisë.' },
      { title: 'Montimi', text: 'Vendosen modulet, sensorët dhe pikat e komandimit.' },
      { title: 'Skenarët dhe udhëzimi', text: 'Sistemi provohet dhe shpjegohet hap pas hapi.' },
    ],
    specs: [
      { label: 'Sipërfaqja e objektit', value: null },
      { label: 'Numri i pikave të komandimit', value: null },
      { label: 'Sistemi i përdorur', value: null },
    ],
    gallery: [photos.livingRoom, photos.ceiling],
  },
  {
    ...unconfirmed,
    slug: 'ndricim-i-brendshem',
    title: 'Ndriçim i brendshëm',
    category: 'Instalime civile',
    serviceSlug: 'instalime-elektrike',
    summary:
      'Ndriçim i brendshëm i planifikuar sipas hapësirës: dritë e përgjithshme, dekorative dhe pune, me qarqe e çelësa të ndarë.',
    cover: photos.livingRoom,
    overview: [
      'Drita e mirë nuk vjen vetëm nga numri i llambave. Vendosja, këndi dhe ndarja në qarqe vendosin si ndihet dhoma në mëngjes dhe në mbrëmje.',
      'Ky lloj projekti e lidh planin e ndriçimit me tavanin, mobiliet dhe instalimin elektrik që në fillim.',
    ],
    challenge: {
      text: [
        'Një pikë e vetme në mes të tavanit lë hije dhe e lodh syrin. Kur ndriçimi shtohet pas përfundimit të tavanit, kabllot dhe furnizuesit mbeten pa vend.',
        'Shiritat LED kanë nevojë edhe për ftohje dhe për qasje te furnizuesi, nëse duhet ndërruar.',
      ],
      photo: photos.engineer,
    },
    solution: {
      text: ['Drita ndahet në tri shtresa: e përgjithshme, e punës dhe dekorative. Secila ka çelësin e vet dhe, ku duhet, rregullim të intensitetit.'],
      points: ['Plan i pikave para mbylljes së tavanit', 'Qarqe të ndara sipas përdorimit', 'Rregullim i intensitetit ku nevojitet', 'Qasje e lehtë te furnizuesit LED'],
      photo: photos.ceiling,
    },
    steps: [
      { title: 'Leximi i hapësirës', text: 'Shihen planet, mobiliet dhe drita natyrale.' },
      { title: 'Plani i ndriçimit', text: 'Caktohen pikat, llojet e dritës dhe çelësat.' },
      { title: 'Kabllimi', text: 'Shtrihen kabllot para mbylljes së tavanit.' },
      { title: 'Montimi dhe rregullimi', text: 'Vendosen ndriçuesit dhe provohet çdo qark.' },
    ],
    specs: [
      { label: 'Numri i pikave të ndriçimit', value: null },
      { label: 'Lloji i ndriçuesve', value: null },
      { label: 'Mënyra e komandimit', value: null },
    ],
    gallery: [photos.smartHouse, photos.phone],
  },
  {
    ...unconfirmed,
    slug: 'kamera-sigurie',
    title: 'Kamera sigurie',
    category: 'Sisteme sigurie',
    serviceSlug: 'sisteme-te-sigurise',
    summary:
      'Sistem me kamera sigurie për shtëpi ose biznes: mbulim i hyrjeve pa pika të verbra, regjistrim i pamjeve dhe shikim nga telefoni.',
    cover: photos.camera,
    overview: [
      'Kamerat janë të dobishme vetëm kur e shohin pikën e duhur, edhe natën. Prandaj projekti nis me hyrjet, këndet dhe ndriçimin e objektit.',
      'Ky lloj projekti përfshin planin e vendosjes, kabllimin, regjistrimin e pamjeve dhe qasjen e mbrojtur nga telefoni.',
    ],
    challenge: {
      text: [
        'Drita e drejtpërdrejtë, errësira dhe pikat e verbra e bëjnë pamjen të papërdorshme pikërisht kur duhet. Kamera e vendosur shumë lart sheh lëvizjen, por jo fytyrën.',
        'Kamerat duhet ta mbulojnë vetëm pronën dhe ta respektojnë privatësinë e fqinjëve e të kalimtarëve.',
      ],
      photo: photos.engineer,
    },
    solution: {
      text: ['Për çdo hyrje caktohen lartësia dhe këndi i pamjes. Pamjet regjistrohen në një vend të mbrojtur dhe hapen vetëm nga personat e autorizuar.'],
      points: ['Mbulim i hyrjeve dhe pikave kryesore', 'Pamje e përdorshme edhe natën', 'Regjistrim në vend të mbrojtur', 'Qasje nga telefoni me fjalëkalim'],
      photo: photos.phone,
    },
    steps: [
      { title: 'Vlerësimi i objektit', text: 'Shihen hyrjet, pikat e verbra dhe ndriçimi.' },
      { title: 'Plani i vendosjes', text: 'Caktohen kamerat, këndet dhe trasetë e kabllove.' },
      { title: 'Montimi', text: 'Vendosen kamerat, regjistruesi dhe furnizimi.' },
      { title: 'Prova ditën dhe natën', text: 'Kontrollohet çdo pamje dhe shpjegohet përdorimi.' },
    ],
    specs: [
      { label: 'Numri i kamerave', value: null },
      { label: 'Rezolucioni', value: null },
      { label: 'Koha e ruajtjes së pamjeve', value: null },
    ],
    gallery: [photos.wiring, photos.smartHouse],
  },
  {
    ...unconfirmed,
    slug: 'kabllim-paneli',
    title: 'Kabllim paneli',
    category: 'Instalime industriale',
    serviceSlug: 'instalime-elektrike',
    summary:
      'Kabllim dhe riorganizim i panelit elektrik: kabllo të renditura, terminale të shtrënguara dhe etiketa që e lehtësojnë çdo ndërhyrje.',
    cover: photos.wiring,
    overview: [
      'Paneli i kablluar mirë lexohet si një skemë. Çdo kabllo ka rrugën, numrin dhe terminalin e vet, prandaj defekti gjendet shpejt.',
      'Ky lloj projekti vlen për panele të reja dhe për panele ekzistuese që janë zgjeruar disa herë pa dokumentim.',
    ],
    challenge: {
      text: [
        'Me kalimin e viteve, në panel shtohen kabllo pa plan. Lidhjet e lirshme nxehen, ndërsa kabllot pa etiketë e bëjnë çdo ndërhyrje të ngadaltë dhe të rrezikshme.',
        'Shpesh paneli duhet riorganizuar pa e ndalur gjatë punën e objektit.',
      ],
      photo: photos.tangled,
    },
    solution: {
      text: ['Qarqet identifikohen një nga një dhe kalojnë në kanale të ndara. Çdo lidhje shtrëngohet, etiketohet dhe shënohet në skemë.'],
      points: ['Kanale të ndara për fuqi dhe komandim', 'Terminale të numëruara', 'Kontroll i shtrëngimit të lidhjeve', 'Skemë e përditësuar e panelit'],
      photo: photos.measuring,
    },
    steps: [
      { title: 'Identifikimi i qarqeve', text: 'Gjendet çfarë furnizon çdo kabllo dhe në çfarë gjendje është.' },
      { title: 'Plani i ndërprerjeve', text: 'Puna ndahet në faza që objekti të ndalet sa më pak.' },
      { title: 'Kabllimi', text: 'Renditen kabllot, lidhen terminalet dhe vendosen etiketat.' },
      { title: 'Kontrolli dhe skema', text: 'Matet rrjeti dhe dorëzohet skema e re.' },
    ],
    specs: [
      { label: 'Numri i terminaleve', value: null },
      { label: 'Tensioni i punës', value: null },
      { label: 'Kohëzgjatja e ndërprerjes', value: null },
    ],
    gallery: [photos.board, photos.drawings],
  },
  {
    ...unconfirmed,
    slug: 'rrjete-elektrike-ndertime-te-reja',
    title: 'Rrjete elektrike në ndërtime të reja',
    category: 'Projektim & instalim',
    serviceSlug: 'instalime-elektrike',
    summary:
      'Rrjet elektrik për ndërtim të ri: projekt, trase kabllosh, kuadro dhe matje, të koordinuara me fazat e punës në objekt.',
    cover: photos.construction,
    overview: [
      'Në një ndërtim të ri, rrjeti elektrik ecën bashkë me muret, tavanet dhe dyshemetë. Kur projekti është gati në kohë, nuk ka nevojë të hapen muret sërish.',
      'Ky lloj projekti e mbulon rrugën e plotë: nga llogaritja e ngarkesave deri te matjet përfundimtare.',
    ],
    challenge: {
      text: [
        'Në kantier punojnë njëkohësisht disa ekipe. Trasetë e kabllove kryqëzohen me ujin, ngrohjen dhe ventilimin, ndërsa planet ndryshojnë gjatë punës.',
        'Një kabllo e harruar para suvatimit kushton shumë më shumë punë më vonë.',
      ],
      photo: photos.drawings,
    },
    solution: {
      text: ['Trasetë caktohen në plan dhe barten në objekt para çdo faze. Ndryshimet shënohen menjëherë, që skema përfundimtare të tregojë gjendjen reale.'],
      points: ['Trase të koordinuara me ekipet e tjera', 'Kontroll para mbylljes së mureve', 'Priza dhe ndriçim sipas planit', 'Skemë përfundimtare e rrjetit'],
      photo: photos.engineer,
    },
    steps: [
      { title: 'Projekti', text: 'Llogariten ngarkesat dhe vizatohen planet.' },
      { title: 'Trasetë dhe kutitë', text: 'Vendosen gypat dhe kutitë para suvatimit.' },
      { title: 'Kabllimi dhe kuadrot', text: 'Shtrihen kabllot dhe lidhen kuadrot.' },
      { title: 'Matjet dhe dorëzimi', text: 'Kontrollohet rrjeti dhe dorëzohet skema.' },
    ],
    specs: [
      { label: 'Sipërfaqja e objektit', value: null },
      { label: 'Fuqia e projektuar', value: null },
      { label: 'Numri i kuadrove', value: null },
    ],
    gallery: [photos.wiring, photos.measuring],
  },
];
