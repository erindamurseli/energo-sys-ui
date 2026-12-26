import type { ServicePage } from '../lib/site';

/**
 * Pages for one kind of work inside a service, each for its own search. They are not in the panel: the four
 * services there stay the menu, the cards and the form options. General technical guidance only, as on the
 * service pages: no prices, deadlines, brands, certificates or client claims.
 */
export interface Topic {
  /** The address: `/<slug>/`. */
  slug: string;
  /** Slug of the service it belongs to. Without that service the page does not exist. */
  parent: string;
  /** Short name for menus and breadcrumbs. */
  title: string;
  /** The h1. */
  heading: string;
  /** For structured data. */
  serviceTypes: string[];
  /** Media library id. */
  photo: string;
  page: Omit<ServicePage, 'highlights'> & {
    highlights: (Omit<ServicePage['highlights'][number], 'photo'> & { photo: string })[];
  };
}

export const topics: Topic[] = [
  {
    slug: 'elektricist',
    parent: 'instalime-elektrike',
    title: 'Elektricist',
    heading: 'Elektricist në Prishtinë dhe në gjithë Kosovën',
    serviceTypes: ['Elektricist', 'Punime elektrike', 'Punime me rrymë'],
    photo: 'instalim-kuadro',
    page: {
      metaTitle: 'Elektricist në Prishtinë dhe Kosovë | Energo Sys',
      metaDescription:
        'Kërkoni elektricist në Prishtinë? Energo Sys kryen punime me rrymë në shtëpi, banesa, lokale dhe industri, në gjithë Kosovën. Na telefononi ose na shkruani.',
      overviewTitle: 'Elektricist për punë të vogla dhe të mëdha',
      lead: 'Një prizë që nuk punon, një kuadër i vjetër ose një shtëpi e re pa asnjë kabllo: puna ndryshon, por rregullat e sigurisë janë të njëjtat.',
      overview: [
        'Energo Sys ka seli në Prishtinë dhe kryen punime me rrymë në të gjithë Kosovën. Punimet i udhëheqin inxhinierë elektrikë, prandaj elektricisti nuk punon me hamendje: ngarkesa llogaritet, mbrojtja zgjidhet sipas kabllos dhe qarku provohet para se të lëshohet në punë.',
        'Për objekte të reja dhe rinovime të plota shihni [instalimet elektrike](/instalime-elektrike/). Kur diçka ka pushuar së punuari, filloni nga [riparimet elektrike](/riparime-elektrike/).',
        'Kur na kontaktoni, na tregoni ku ndodhet objekti, çfarë nuk punon ose çfarë doni të shtoni. Një fotografi e kuadrit elektrik na ndihmon ta kuptojmë gjendjen para vizitës.',
      ],
      signs: [
        'Doni të shtoni priza, ndriçim ose një pajisje të re',
        'Siguresa bie sa herë që ndizni një pajisje',
        'Po rinovoni kuzhinën, banjën ose krejt banesën',
        'Keni blerë objekt të vjetër dhe nuk e dini gjendjen e rrjetit',
      ],
      scopeTitle: 'Punët që kryen elektricisti ynë',
      scope: [
        { title: 'Priza dhe çelësa', text: 'Shtim, zhvendosje dhe ndërrim, me kontroll të qarkut që i furnizon.' },
        { title: 'Kuadri i banesës', text: 'Ndërrim i automatëve, shtim i RCD-së dhe etiketim i qarqeve.' },
        { title: 'Lidhje pajisjesh', text: 'Furrë, bojler, kondicioner dhe pajisje të tjera që kërkojnë qark të vetin.' },
        { title: 'Ndriçim', text: 'Montim i llambave dhe çelësave, brenda dhe jashtë.' },
        { title: 'Gjetje e defektit', text: 'Kontroll dhe matje për ta gjetur shkakun, jo vetëm pasojën.' },
        { title: 'Tokëzim', text: 'Kontroll dhe përmirësim i tokëzimit në objekte ekzistuese.' },
      ],
      highlights: [
        {
          icon: 'eye',
          title: 'Matje para përfundimit',
          text: 'Qarku kontrollohet me instrument, që të dihet se mbrojtja punon.',
          photo: 'matje-multimeter',
        },
        {
          icon: 'panel',
          title: 'Kuadër që kuptohet',
          text: 'Çdo automat etiketohet, që ta dini cilën pjesë të banesës mbron.',
          photo: 'kabllim-paneli',
        },
      ],
      steps: [
        { title: 'Përshkrimi', text: 'Na thoni çfarë ju duhet dhe ku ndodhet objekti.' },
        { title: 'Kontrolli', text: 'Shohim kuadrin, qarqet dhe gjendjen e kabllove.' },
        { title: 'Oferta dhe puna', text: 'Ju tregojmë zgjidhjen dhe e kryejmë pasi ta miratoni.' },
        { title: 'Prova', text: 'E provojmë qarkun bashkë me ju dhe shpjegojmë çfarë u ndryshua.' },
      ],
      propertiesTitle: 'Elektricist për shtëpi, banesa, biznese dhe industri',
      properties: [
        { icon: 'home', title: 'Shtëpi', text: 'Priza, ndriçim oborri, kuadër dhe lidhje të pajisjeve të mëdha.' },
        { icon: 'building', title: 'Banesa', text: 'Punë brenda banesës dhe në pjesët e përbashkëta të ndërtesës.' },
        { icon: 'shop', title: 'Biznese', text: 'Lokale, zyra dhe dyqane, me punë të planifikuar sipas orarit tuaj.' },
        { icon: 'factory', title: 'Industri', text: 'Lidhje makinerish dhe qarqe trefazore.' },
      ],
      faqs: [
        {
          question: 'Në cilat qytete punon elektricisti juaj?',
          answer: 'Selia jonë është në Prishtinë, ndërsa punojmë në të gjithë Kosovën. Na tregoni vendndodhjen kur na [kontaktoni](/kontakti/).',
        },
        {
          question: 'Sa kushton një elektricist në Prishtinë?',
          answer: 'Çmimi varet nga puna, materiali dhe gjendja e rrjetit ekzistues, prandaj ofertën e japim pasi ta kuptojmë kërkesën tuaj.',
        },
        {
          question: 'A mund ta ndërroj vetë një prizë?',
          answer:
            'Nuk e këshillojmë. Edhe një lidhje e vogël e lirshme mund të nxehet me kohë, dhe pa matje nuk dihet nëse tokëzimi punon. Punën në rrjet lëreni te një person i kualifikuar.',
        },
        {
          question: 'Cilat punime me rrymë kërkojnë elektricist?',
          answer:
            'Çdo punë në kuadër, në kabllot brenda murit, në tokëzim dhe në lidhjen e pajisjeve të mëdha, si furra ose bojleri. Edhe kur puna duket e thjeshtë, rryma duhet ndërprerë dhe qarku duhet provuar në fund.',
        },
        {
          question: 'Më duhet elektricist apo inxhinier elektrik?',
          answer:
            'Për riparime dhe punë në rrjetin ekzistues zakonisht mjafton elektricisti. Për objekte të reja ose ngarkesa të mëdha duhet fillimisht [projekti elektrik](/inxhinier-elektrik/). Ne i ofrojmë të dyja.',
        },
      ],
    },
  },
  {
    slug: 'panele-elektrike',
    parent: 'instalime-elektrike',
    title: 'Panele elektrike',
    heading: 'Panele elektrike në Prishtinë dhe Kosovë: montim dhe rinovim',
    serviceTypes: ['Panele elektrike', 'Kuadro elektrike', 'Kuadro elektrike industriale'],
    photo: 'kabllim-paneli',
    page: {
      metaTitle: 'Panele elektrike dhe kuadro në Prishtinë | Energo Sys',
      metaDescription:
        'Montim, lidhje dhe rinovim i paneleve elektrike dhe kuadrove industriale në Prishtinë dhe në gjithë Kosovën. Qarqe të ndara dhe të etiketuara. Kërkoni ofertë.',
      overviewTitle: 'Paneli elektrik është qendra e rrjetit',
      lead: 'Në panel, i quajtur edhe kuadër elektrik ose tabelë e siguresave, energjia ndahet në qarqe dhe secili qark merr mbrojtjen e vet. Nëse paneli është i mbingarkuar ose i paqartë, e ndien i gjithë objekti.',
      overview: [
        'Montojmë panele elektrike të reja dhe rinovojmë ato ekzistuese, nga kuadri i një banese deri te kuadrot shpërndarëse në industri. Numrin e qarqeve dhe madhësinë e mbrojtjeve i caktojmë sipas ngarkesës, jo sipas vendit që ka mbetur bosh.',
        'Në kuadrot industriale rëndësi kanë edhe balancimi i fazave, ftohja dhe hapësira për zgjerim. Shihni si duket një [kuadër elektrik industrial](/projektet/kuadro-elektrike-industriale/).',
        'Kur paneli lidhet me një rrjet të vjetër, fillojmë me [matje elektrike](/matje-elektrike/), sepse një kuadër i ri nuk i rregullon kabllot e dëmtuara pas tij.',
      ],
      signs: [
        'Automatët bien shpesh ose nxehen',
        'Kuadri ka ende siguresa të vjetra me tel',
        'Mungon mbrojtja diferenciale (RCD)',
        'Nuk ka më vend për qarqe të reja',
      ],
      scopeTitle: 'Çfarë përfshin puna në panelin elektrik',
      scope: [
        { title: 'Përcaktimi i qarqeve', text: 'Ndarje sipas dhomave, pajisjeve dhe ngarkesës.' },
        { title: 'Montimi i kuadrit', text: 'Vendosje në mur ose mbi mur, me qasje të lehtë për mirëmbajtje.' },
        { title: 'Automatë dhe RCD', text: 'Mbrojtje nga mbingarkesa, lidhja e shkurtër dhe rrjedhja e rrymës.' },
        { title: 'Mbrojtje nga mbitensionet', text: 'Pajisje mbrojtëse për elektronikën, kur objekti e kërkon.' },
        { title: 'Etiketim dhe skemë', text: 'Emër për çdo qark dhe skemë që mbetet te kuadri.' },
        { title: 'Kuadro industriale', text: 'Shpërndarje trefazore për makineri dhe linja pune.' },
      ],
      highlights: [
        {
          icon: 'panel',
          title: 'Hapësirë për më vonë',
          text: 'Disa vende të lira në kuadër e bëjnë zgjerimin e ardhshëm shumë më të thjeshtë.',
          photo: 'kuadro-industriale',
        },
        {
          icon: 'plan',
          title: 'Sipas llogaritjes',
          text: 'Automati zgjidhet sipas seksionit të kabllos që mbron, jo sipas pajisjes më të fuqishme.',
          photo: 'instalim-kuadro',
        },
      ],
      steps: [
        { title: 'Kontrolli i gjendjes', text: 'Shohim kuadrin, kabllot hyrëse dhe ngarkesat.' },
        { title: 'Skema', text: 'Përcaktojmë qarqet, mbrojtjet dhe madhësinë e kuadrit.' },
        { title: 'Montimi', text: 'Planifikojmë ndërprerjen dhe lidhim qarqet një nga një.' },
        { title: 'Prova', text: 'Kontrollojmë lidhjet dhe RCD-në, pastaj ju dorëzojmë skemën.' },
      ],
      propertiesTitle: 'Panele elektrike për çdo madhësi objekti',
      properties: [
        { icon: 'home', title: 'Shtëpi', text: 'Kuadër kryesor dhe nënkuadro për katet, garazhin ose oborrin.' },
        { icon: 'building', title: 'Banesa', text: 'Ndërrim i kuadrit të vjetër dhe ndarje e re e qarqeve.' },
        { icon: 'shop', title: 'Biznese', text: 'Qarqe të veçanta për kuzhinë, frigoriferë, ndriçim dhe pajisje zyre.' },
        { icon: 'factory', title: 'Industri', text: 'Kuadro shpërndarëse trefazore pranë makinerive.' },
      ],
      faqs: [
        {
          question: 'Cili është ndryshimi mes panelit dhe kuadrit elektrik?',
          answer: 'Në të folur janë e njëjta gjë: kutia ku ndahen qarqet dhe vendosen mbrojtjet. Disa e quajnë edhe tabelë e siguresave.',
        },
        {
          question: 'Pse bie automati në panel?',
          answer:
            'Zakonisht nga mbingarkesa, lidhja e shkurtër ose një pajisje me defekt. Mos e ndërroni me një automat më të fortë: kablloja mund të nxehet pa e fikur askush. Shkaku duhet gjetur më parë.',
        },
        {
          question: 'A duhet RCD në çdo panel?',
          answer:
            'RCD-ja e ul rrezikun nga goditja elektrike dhe është veçanërisht e rëndësishme për banjën, kuzhinën dhe prizat jashtë. Lexoni [çfarë është RCD-ja dhe pse duhet](/blog/cfare-eshte-rcd-dhe-pse-duhet/).',
        },
        {
          question: 'A mbetet objekti pa rrymë gjatë ndërrimit?',
          answer: 'Po, gjatë punës në kuadër furnizimi ndërpritet. Kohën e planifikojmë me ju, sidomos kur objekti është në punë.',
        },
      ],
    },
  },
  {
    slug: 'ndricim',
    parent: 'instalime-elektrike',
    title: 'Ndriçim',
    heading: 'Ndriçim për shtëpi dhe biznese në Prishtinë dhe Kosovë',
    serviceTypes: ['Ndriçim', 'Montim i ndriçimit', 'Ndriçim LED'],
    photo: 'ndricim-tavani',
    page: {
      metaTitle: 'Ndriçim i brendshëm dhe i jashtëm në Prishtinë | Energo Sys',
      metaDescription:
        'Planifikim dhe montim i ndriçimit LED, dekorativ dhe të jashtëm për shtëpi, zyra e lokale në Prishtinë dhe në gjithë Kosovën. Kërkoni ofertë nga Energo Sys.',
      overviewTitle: 'Ndriçimi fillon nga plani, jo nga llamba',
      lead: 'E njëjta llambë duket ndryshe në një dhomë tjetër. Prandaj fillojmë nga mënyra si e përdorni hapësirën, pastaj caktojmë ku duhet drita, sa e fortë dhe me cilin çelës ndizet.',
      overview: [
        'Planifikojmë dhe montojmë ndriçim të brendshëm e të jashtëm: drita kryesore, ndriçim pune në kuzhinë dhe zyrë, shirita LED, drita dekorative dhe ndriçim oborri.',
        'Pikat e ndriçimit është më mirë të caktohen para suvatimit dhe tavanit të varur. Në objekte të përfunduara kërkojmë zgjidhje me sa më pak ndërhyrje në mur. Shihni edhe [si ta planifikoni ndriçimin e shtëpisë](/blog/si-ta-planifikoni-ndricimin-e-shtepise/).',
        'Nëse doni skenarë, orare ose komandim nga telefoni, ndriçimin e lidhim me sistemin [Smart Home](/smart-home/).',
      ],
      signs: [
        'Po ndërtoni ose po bëni tavan të varur',
        'Dhoma ka vetëm një dritë në mes dhe qoshe të errëta',
        'Doni t’i ndërroni llambat e vjetra me LED',
        'Oborri, hyrja ose shkallët janë të errëta natën',
      ],
      scopeTitle: 'Çfarë përfshin puna me ndriçimin',
      scope: [
        { title: 'Plani i pikave', text: 'Vendet e dritave dhe çelësave, sipas mobilieve dhe lëvizjes.' },
        { title: 'Ndriçim LED', text: 'Spote, panele dhe shirita LED, me furnizuesin e duhur.' },
        { title: 'Ndriçim dekorativ', text: 'Dritë e tërthortë në tavan, mur dhe mobilie.' },
        { title: 'Ndriçim i jashtëm', text: 'Oborr, hyrje dhe fasadë, me pajisje të mbrojtura nga uji.' },
        { title: 'Rregullim i intensitetit', text: 'Çelësa dimer, kur llambat e mbështesin.' },
        { title: 'Sensorë dhe orar', text: 'Ndezje sipas lëvizjes, errësirës ose orës.' },
      ],
      highlights: [
        {
          icon: 'home',
          title: 'Dritë në shtresa',
          text: 'Drita e përgjithshme, e punës dhe ajo dekorative ndizen veçmas, sipas nevojës.',
          photo: 'ndricim-dekorativ',
        },
        {
          icon: 'building',
          title: 'Edhe jashtë shtëpisë',
          text: 'Ndriçimi i hyrjes dhe i oborrit e bën lëvizjen natën më të sigurt.',
          photo: 'smart-home-shtepi',
        },
      ],
      steps: [
        { title: 'Hapësira', text: 'Shohim planin, tavanin dhe mënyrën si e përdorni dhomën.' },
        { title: 'Plani i dritës', text: 'Caktojmë pikat, grupet dhe çelësat.' },
        { title: 'Kabllimi dhe montimi', text: 'Përgatisim qarqet dhe montojmë llambat.' },
        { title: 'Rregullimi', text: 'Provojmë grupet dhe drejtojmë dritën ku duhet.' },
      ],
      propertiesTitle: 'Ndriçim sipas llojit të hapësirës',
      properties: [
        { icon: 'home', title: 'Shtëpi', text: 'Dhoma, kuzhinë, shkallë, fasadë dhe oborr.' },
        { icon: 'building', title: 'Banesa', text: 'Tavan i varur me LED dhe ndriçim i korridoreve të përbashkëta.' },
        { icon: 'shop', title: 'Biznese', text: 'Dritë që nxjerr në pah produktin ose e bën zyrën të rehatshme.' },
        { icon: 'factory', title: 'Industri', text: 'Dritë e njëtrajtshme në vendin e punës dhe në depo.' },
      ],
      faqs: [
        {
          question: 'Kur duhet planifikuar ndriçimi?',
          answer: 'Para suvatimit dhe tavanit të varur, kur kabllot mund të shtrihen lirshëm. Më pas çdo pikë e re kërkon hapje ose kanal.',
        },
        {
          question: 'Dritë e ngrohtë apo e ftohtë?',
          answer:
            'Për dhomën e ndenjjes dhe gjumit zakonisht zgjidhet dritë e ngrohtë, rreth 2700 deri 3000 K. Për kuzhinë dhe punë shpesh përshtatet drita neutrale, rreth 4000 K.',
        },
        {
          question: 'Pse vezullojnë llambat LED?',
          answer:
            'Shkaqet e zakonshme janë çelësi dimer që nuk përputhet me llambën, furnizuesi i dobët ose një lidhje e lirshme. Nëse vezullojnë disa dhoma njëherësh, duhet kontrolluar rrjeti.',
        },
        {
          question: 'A mund ta komandoj ndriçimin nga telefoni?',
          answer: 'Po, me pajisje inteligjente. Mund të filloni me një dhomë dhe ta zgjeroni më vonë me [Smart Home](/smart-home/).',
        },
      ],
    },
  },
  {
    slug: 'riparime-elektrike',
    parent: 'instalime-elektrike',
    title: 'Riparime elektrike',
    heading: 'Riparime elektrike dhe defekte me rrymë në Prishtinë dhe Kosovë',
    serviceTypes: ['Riparime elektrike', 'Riparim i defekteve me rrymë', 'Mirëmbajtje elektrike', 'Gjetje e defekteve elektrike'],
    photo: 'kabllo-te-ngaterruara',
    page: {
      metaTitle: 'Riparime elektrike dhe defekte me rrymë në Prishtinë',
      metaDescription:
        'Keni defekt me rrymë? Riparime dhe mirëmbajtje elektrike në Prishtinë e në gjithë Kosovën: priza pa rrymë, siguresa që bien, lidhje që nxehen. Na kontaktoni.',
      overviewTitle: 'Gjejmë shkakun, pastaj riparojmë',
      lead: 'Siguresa që bie është shenjë, jo defekti vetë. Riparimi vlen vetëm kur dihet pse ndodhi problemi, përndryshe ai kthehet.',
      overview: [
        'Te defektet me rrymë kontrollojmë kuadrin, lidhjet dhe qarkun me problem, e ndajmë pjesën me defekt dhe zëvendësojmë vetëm atë që duhet. Kur shkaku nuk shihet, e gjejmë me [matje elektrike](/matje-elektrike/).',
        'Kryejmë edhe mirëmbajtje elektrike për banesa, ndërtesa, biznese dhe objekte industriale: shtrëngim i lidhjeve, kontroll i mbrojtjeve dhe zëvendësim i pjesëve të konsumuara para se të ndalet puna.',
        'Nëse ndieni erë djegieje, shihni shkëndija ose priza është e nxehtë, mos e përdorni atë qark. Fikeni automatin, nëse mund ta arrini pa rrezik. Në rast zjarri, largohuni dhe telefononi 112.',
      ],
      signs: [
        'Një pjesë e banesës ka mbetur pa rrymë',
        'Siguresa ose RCD-ja bie dhe nuk rri e ngritur',
        'Dritat dridhen ose dobësohen kur ndizet një pajisje',
        'Priza nxehet, kërcet ose ka njolla',
      ],
      scopeTitle: 'Çfarë riparojmë dhe mirëmbajmë',
      scope: [
        { title: 'Priza dhe çelësa', text: 'Zëvendësim i pjesëve të djegura dhe kontroll i kabllos pas tyre.' },
        { title: 'Siguresa që bien', text: 'Ndarje e qarqeve një nga një, derisa të gjendet shkaku.' },
        { title: 'Kabllo të dëmtuara', text: 'Gjetje e ndërprerjes dhe riparim ose zëvendësim i pjesës.' },
        { title: 'Lidhje të lirshme', text: 'Kontroll dhe shtrëngim në kuadër dhe në kutitë e degëzimit.' },
        { title: 'RCD dhe tokëzim', text: 'Provë e mbrojtjes dhe riparim kur nuk reagon siç duhet.' },
        { title: 'Mirëmbajtje e planifikuar', text: 'Kontroll periodik për biznese, ndërtesa dhe industri.' },
      ],
      highlights: [
        {
          icon: 'eye',
          title: 'Diagnozë me matje',
          text: 'Vlerat e matura tregojnë ku është defekti, pa hapur mure kot.',
          photo: 'matje-multimeter',
        },
        {
          icon: 'tools',
          title: 'Mirëmbajtje para defektit',
          text: 'Një lidhje e lirshme që gjendet me kohë nuk e ndal punën më vonë.',
          photo: 'kabllim-paneli',
        },
      ],
      steps: [
        { title: 'Çfarë ndodhi', text: 'Na tregoni kur nisi problemi dhe çfarë ishte ndezur.' },
        { title: 'Gjetja e defektit', text: 'Kontrollojmë kuadrin dhe e ndajmë qarkun me problem.' },
        { title: 'Riparimi', text: 'Ju tregojmë shkakun dhe zëvendësojmë pjesën e dëmtuar.' },
        { title: 'Prova', text: 'E lëshojmë qarkun në punë dhe kontrollojmë mbrojtjen.' },
      ],
      propertiesTitle: 'Riparime dhe mirëmbajtje për çdo objekt',
      properties: [
        { icon: 'home', title: 'Shtëpi', text: 'Defekte në priza, ndriçim, kuadër dhe rrjetin e oborrit.' },
        { icon: 'building', title: 'Banesa', text: 'Riparime në banesë dhe mirëmbajtje e pjesëve të përbashkëta.' },
        { icon: 'shop', title: 'Biznese', text: 'Kontroll i planifikuar jashtë orarit më të ngarkuar.' },
        { icon: 'factory', title: 'Industri', text: 'Kontroll i kuadrove, lidhjeve dhe qarqeve të makinerive.' },
      ],
      faqs: [
        {
          question: 'Çfarë të bëj kur siguresa bie vazhdimisht?',
          answer:
            'Hiqni pajisjet nga prizat e atij qarku dhe provoni ta ngrini një herë. Nëse bie përsëri, lëreni të fikur dhe na telefononi. Mos e mbani me forcë dhe mos vendosni siguresë më të fortë.',
        },
        {
          question: 'Cilat janë defektet më të shpeshta me rrymë?',
          answer:
            'Lidhjet e lirshme, qarqet e mbingarkuara, prizat e djegura, kabllot e dëmtuara nga lagështia ose shpimi, dhe pajisjet me defekt që e rrëzojnë RCD-në. Riparimi i rrymës nis gjithmonë nga gjetja e shkakut.',
        },
        {
          question: 'Pse më ka mbetur pa rrymë vetëm një dhomë?',
          answer: 'Zakonisht ka rënë automati i atij qarku ose është shkëputur një lidhje në prizë, çelës a kuti degëzimi. Nëse automati është i ngritur, duhet kontroll.',
        },
        {
          question: 'Sa shpesh duhet mirëmbajtja elektrike?',
          answer:
            'Varet nga mosha e rrjetit, ngarkesa dhe ambienti. Lagështia, pluhuri dhe puna me makineri kërkojnë kontroll më të shpeshtë. Shihni [kur duhet kontrolluar instalimi elektrik](/blog/kur-duhet-kontrolluar-instalimi-elektrik/).',
        },
        {
          question: 'A ia vlen riparimi apo duhet instalim i ri?',
          answer:
            'Nëse defekti është në një pikë, mjafton riparimi. Kur kabllot janë të vjetra, pa tokëzim dhe defektet përsëriten, më e arsyeshme është [rinovimi i instalimit](/instalime-elektrike/).',
        },
      ],
    },
  },
  {
    slug: 'matje-elektrike',
    parent: 'projektime-matje-elektrike',
    title: 'Matje elektrike',
    heading: 'Matje elektrike në Prishtinë dhe Kosovë: tokëzim, izolim, RCD',
    serviceTypes: ['Matje elektrike', 'Matje e tokëzimit', 'Matje e rezistencës së izolimit', 'Provë e RCD-së'],
    photo: 'matje-multimeter',
    page: {
      metaTitle: 'Matje elektrike: tokëzim dhe izolim, Prishtinë | Energo Sys',
      metaDescription:
        'Matje elektrike në Prishtinë dhe në gjithë Kosovën: tokëzim, rezistencë e izolimit, vazhdimësi dhe provë e RCD-së, me shpjegim të rezultateve. Kërkoni ofertë.',
      overviewTitle: 'Çfarë nuk shihet, matet',
      lead: 'Një rrjet mund të duket në rregull dhe prapë të mos ju mbrojë. Matjet elektrike tregojnë nëse tokëzimi, izolimi dhe mbrojtjet punojnë vërtet.',
      overview: [
        'Matim instalime të reja para se të lëshohen në punë dhe rrjete ekzistuese para rinovimit, blerjes ose shtimit të ngarkesës. Rezultatet i shpjegojmë me fjalë të thjeshta: çfarë është në rregull, çfarë duhet riparuar dhe çfarë mund të presë.',
        'Për çdo matje ka rëndësi edhe mënyra e punës. Rezistenca e izolimit matet pa tension dhe me pajisjet e ndjeshme të shkëputura, prandaj ndërprerjen e caktojmë bashkë me ju.',
        'Nëse matjet tregojnë problem, mund të vazhdojmë me [riparimin](/riparime-elektrike/) ose me [projektin elektrik](/inxhinier-elektrik/) për rinovim.',
      ],
      signs: [
        'Instalimi i ri duhet kontrolluar para përdorimit',
        'Nuk e dini nëse objekti ka tokëzim',
        'RCD-ja bie pa arsye të dukshme',
        'Doni të shtoni makineri, pompë termike ose karikues veture',
      ],
      scopeTitle: 'Matjet që kryejmë',
      scope: [
        { title: 'Rezistenca e tokëzimit', text: 'Tregon sa mirë e përcjell toka rrymën e defektit.' },
        { title: 'Rezistenca e izolimit', text: 'Zbulon kabllo të dëmtuara ose të prekura nga lagështia.' },
        { title: 'Vazhdimësia', text: 'Vërteton se përçuesi mbrojtës arrin te çdo prizë.' },
        { title: 'Prova e RCD-së', text: 'Koha dhe rryma me të cilën reagon mbrojtja diferenciale.' },
        { title: 'Tensioni dhe ngarkesa', text: 'Vlerat në qarqe dhe ndarja e ngarkesës mes fazave.' },
        { title: 'Shpjegimi i rezultateve', text: 'Çfarë do të thotë çdo vlerë dhe cili është hapi tjetër.' },
      ],
      highlights: [
        {
          icon: 'plan',
          title: 'Bazë për projektin',
          text: 'Me vlera të sakta, rinovimi planifikohet vetëm aty ku duhet.',
          photo: 'projektim-vizatime',
        },
        {
          icon: 'eye',
          title: 'Kontroll i pavarur nga pamja',
          text: 'Edhe një kuadër i rregullt mund të fshehë një tokëzim të dobët.',
          photo: 'inxhinier-plane',
        },
      ],
      steps: [
        { title: 'Objekti', text: 'Mësojmë moshën e rrjetit, ngarkesat dhe arsyen e kontrollit.' },
        { title: 'Kontrolli pamor', text: 'Shohim kuadrin, lidhjet dhe skemën, nëse ekziston.' },
        { title: 'Matjet', text: 'Matim qark pas qarku, me ndërprerje të planifikuar.' },
        { title: 'Rezultatet', text: 'Ju tregojmë vlerat dhe përparësitë për riparim.' },
      ],
      propertiesTitle: 'Matje për objekte të reja dhe ekzistuese',
      properties: [
        { icon: 'home', title: 'Shtëpi', text: 'Tokëzimi dhe gjendja e rrjetit para banimit ose rinovimit.' },
        { icon: 'building', title: 'Banesa', text: 'Kontroll i qarqeve para blerjes ose pas punimeve.' },
        { icon: 'shop', title: 'Biznese', text: 'Kontroll i mbrojtjeve në lokale, zyra dhe dyqane.' },
        { icon: 'factory', title: 'Industri', text: 'Ngarkesa e fazave dhe izolimi i linjave të makinerive.' },
      ],
      faqs: [
        {
          question: 'Si e di nëse shtëpia ka tokëzim?',
          answer:
            'Priza me kontakt tokëzimi nuk është provë, sepse përçuesi mund të mos jetë i lidhur. Vazhdimësia dhe rezistenca e tokëzimit duhen matur me instrument.',
        },
        {
          question: 'A duhet ndërprerë rryma gjatë matjeve?',
          answer: 'Për disa matje po, sidomos për izolimin. Të tjerat bëhen me rrjetin në punë. Ju njoftojmë para çdo ndërprerjeje.',
        },
        {
          question: 'Kur duhet bërë matja elektrike?',
          answer:
            'Pas një instalimi të ri, para rinovimit ose blerjes, pas dëmtimeve nga uji dhe para se të shtoni ngarkesë të madhe.',
        },
        {
          question: 'A mund ta provoj vetë RCD-në?',
          answer: 'Butoni “T” ose “Test” kontrollon nëse mekanizmi e shkëput furnizimin. Kohën e reagimit e tregon vetëm matja me instrument.',
        },
      ],
    },
  },
  {
    slug: 'sisteme-alarmi',
    parent: 'sisteme-te-sigurise',
    title: 'Sisteme alarmi',
    heading: 'Sisteme alarmi në Prishtinë dhe Kosovë, për shtëpi e biznese',
    serviceTypes: ['Sisteme alarmi', 'Detektim zjarri', 'Kontroll i hyrjeve'],
    photo: 'smart-home-telefon',
    page: {
      metaTitle: 'Sisteme alarmi dhe detektim zjarri në Prishtinë | Energo Sys',
      metaDescription:
        'Sisteme alarmi për shtëpi dhe biznese në Prishtinë dhe në gjithë Kosovën: sensorë lëvizjeje, dyersh e tymi, sirenë dhe njoftim në telefon. Kërkoni ofertë.',
      overviewTitle: 'Alarmi ju njofton në kohë',
      lead: 'Kamera tregon çfarë ka ndodhur. Alarmi reagon ndërsa po ndodh: ndien hapjen e derës, lëvizjen ose tymin dhe ju njofton menjëherë.',
      overview: [
        'Planifikojmë dhe montojmë sisteme alarmi me sensorë për dyer, dritare dhe lëvizje, sirenë dhe njoftim në telefon. Zonat i ndajmë që natën të mbrohet kati i poshtëm, ndërsa ju lëvizni lirshëm lart.',
        'Në të njëjtin plan përfshijmë edhe detektimin e tymit e të nxehtësisë dhe kontrollin e hyrjeve me kartelë, kod ose interfon, kur objekti e kërkon.',
        'Alarmi plotësohet mirë me [kamera sigurie](/kamera-sigurie/), që ta shihni arsyen e njoftimit, dhe mund të lidhet me [Smart Home](/smart-home/) kur pajisjet e lejojnë.',
      ],
      signs: [
        'Shtëpia mbetet bosh gjatë ditës ose pushimeve',
        'Dyqani, zyra ose depoja ka mall me vlerë',
        'Doni të njoftoheni për tym edhe kur nuk jeni aty',
        'Alarmi i vjetër jep njoftime të rreme',
      ],
      scopeTitle: 'Çfarë përfshin sistemi i alarmit',
      scope: [
        { title: 'Sensorë dyersh e dritaresh', text: 'Njoftojnë sapo hapet një hyrje e mbrojtur.' },
        { title: 'Sensorë lëvizjeje', text: 'Vendosen larg burimeve të nxehtësisë, për më pak alarme të rreme.' },
        { title: 'Detektorë tymi e nxehtësie', text: 'Zgjidhen sipas hapësirës: tymi për dhoma, nxehtësia për kuzhinë.' },
        { title: 'Sirenë dhe tastierë', text: 'Ndezje e fikje me kod, me sinjal brenda ose jashtë.' },
        { title: 'Njoftim në telefon', text: 'Mesazh te personat që ju zgjidhni.' },
        { title: 'Kontroll i hyrjeve', text: 'Kartelë, kod ose interfon për dyer dhe porta.' },
      ],
      highlights: [
        {
          icon: 'shield',
          title: 'Alarm bashkë me kamera',
          text: 'Kur vjen njoftimi, e hapni pamjen dhe e shihni çfarë e shkaktoi.',
          photo: 'kamera-sigurie',
        },
        {
          icon: 'home',
          title: 'Zona sipas jetës suaj',
          text: 'Një mënyrë për natën, një për daljen dhe një për pushimet.',
          photo: 'smart-home-shtepi',
        },
      ],
      steps: [
        { title: 'Hyrjet dhe zonat', text: 'Shohim dyert, dritaret dhe lëvizjen e përditshme.' },
        { title: 'Zgjedhja e sensorëve', text: 'Caktojmë llojin dhe vendin e secilit sensor.' },
        { title: 'Montimi', text: 'Vendosim qendrën, sensorët dhe furnizimin rezervë.' },
        { title: 'Prova dhe përdorimi', text: 'Provojmë çdo zonë dhe ju mësojmë ta përdorni.' },
      ],
      propertiesTitle: 'Alarm sipas objektit',
      properties: [
        { icon: 'home', title: 'Shtëpi', text: 'Dyer, dritare të katit përdhes, garazh dhe tym.' },
        { icon: 'building', title: 'Banesa', text: 'Dera kryesore, ballkoni dhe detektor tymi.' },
        { icon: 'shop', title: 'Biznese', text: 'Vitrinë, depo dhe kode të ndara për stafin.' },
        { icon: 'factory', title: 'Industri', text: 'Zona të ndara, porta dhe detektim zjarri në hapësira të mëdha.' },
      ],
      faqs: [
        {
          question: 'Alarm me kabllo apo pa kabllo?',
          answer:
            'Me kabllo është zgjidhje e qëndrueshme për ndërtime të reja. Pa kabllo montohet me pak ndërhyrje në objekte të përfunduara, por bateritë e sensorëve duhen ndërruar herë pas here.',
        },
        {
          question: 'A do të bjerë alarmi nga kafshët shtëpiake?',
          answer: 'Ka sensorë që i shpërfillin kafshët e vogla, por varet nga pesha e tyre dhe nga vendosja. Na tregoni kur të planifikojmë sistemin.',
        },
        {
          question: 'A punon alarmi pa rrymë dhe pa internet?',
          answer:
            'Me bateri rezervë qendra vazhdon për një kohë të kufizuar. Pa internet sirena mund të punojë, ndërsa njoftimi në telefon kërkon lidhje tjetër, për shembull kartelë SIM, nëse qendra e mbështet.',
        },
        {
          question: 'Më duhet alarm, kamerë apo të dyja?',
          answer:
            'Alarmi ju njofton, kamera ju tregon. Për shtëpi të vogla shpesh nisin me njërën, ndërsa për biznese zakonisht planifikohen bashkë me [kamerat e sigurisë](/kamera-sigurie/).',
        },
      ],
    },
  },
];
