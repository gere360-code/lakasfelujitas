import type { ImageMetadata } from 'astro';

/* ------------------------------------------------------------------
 * Elérhetőségek – a telefonszámot és az e-mail-címet csak itt kell módosítani.
 * ------------------------------------------------------------------ */
export const contact = {
  phoneDisplay: '+36 20 408 6331',
  phoneE164: '+36204086331',
  email: 'hello@lakasfelujitasdebrecen.hu',
  area: 'Hajdú-Bihar megye és Nyíregyháza',
} as const;

export const phoneHref = `tel:${contact.phoneE164}`;
export const emailHref = `mailto:${contact.email}?subject=${encodeURIComponent('Ajánlatkérés lakásfelújításra')}`;

export const company = {
  name: 'PG Property Kft.',
  siteUrl: 'https://lakasfelujitasdebrecen.hu',
  areaServed: ['Debrecen', 'Hajdú-Bihar megye', 'Nyíregyháza'],
  /* Impresszum (Ekertv. 4. §) és adatkezelési tájékoztató adatai */
  seat: '4032 Debrecen, Görgey utca 12. 9/75.',
  companyRegNumber: '09-09-038128',
  registryCourt: 'Debreceni Törvényszék Cégbírósága',
  taxNumber: '33128201-1-09',
} as const;

/**
 * A weboldal tárhelyszolgáltatója (Ekertv. 4. §). Az oldal a GitHub Pages szolgáltatáson fut;
 * a Rackhostnál csak a domain van regisztrálva.
 */
export const hosting = {
  name: 'GitHub, Inc.',
  service: 'GitHub Pages',
  seat: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Amerikai Egyesült Államok',
  email: 'privacy@github.com',
  contactUrl: 'https://support.github.com',
  privacyUrl: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
} as const;

/*
 * Mérés – két mód közül az egyik:
 *  - gtmId: Google Tag Manager-tároló ('GTM-XXXXXXX'); a címkéket a GTM-ben kell beállítani.
 *  - ga4Id: Google Analytics 4 mérési azonosító ('G-XXXXXXXXXX'); közvetlen gtag.js, GTM nélkül.
 * Ha mindkettő meg van adva, a GTM az elsődleges. Ha egyik sincs, az oldal nem tölt be
 * külső kódot, és nincs sütisáv (nulla kliensoldali JavaScript).
 * A kódok csak az „Elfogadom” után töltődnek be.
 */
export const tracking: { gtmId: string; ga4Id: string } = {
  gtmId: 'GTM-N97BFWZD',
  ga4Id: '',
};

export const trackingConfig = {
  gtmId: /^GTM-[A-Z0-9]+$/.test(tracking.gtmId) ? tracking.gtmId : '',
  ga4Id: /^G-[A-Z0-9]+$/.test(tracking.ga4Id) ? tracking.ga4Id : '',
};

export const trackingEnabled = Boolean(trackingConfig.gtmId || trackingConfig.ga4Id);

export const privacyNotice = {
  /** A tájékoztató hatálybalépésének napja – publikáláskor frissítendő. */
  effectiveDate: '2026. december 21.',
} as const;

export const seo = {
  title: 'Lakásfelújítás Debrecenben – fürdőszoba és teljes lakás | PG Property Kft.',
  description:
    'Lakásfelújítás Debrecenben, Hajdú-Bihar megyében és Nyíregyházán: fürdőszoba, teljes lakás, családi ház. Ingyenes felmérés, tételes írásos ajánlat.',
} as const;

/* ------------------------------------------------------------------
 * Mérés: minden telefonos és e-mailes link data-cta-type és
 * data-cta-location attribútumot kap (GTM-ben szűrhető).
 * ------------------------------------------------------------------ */
export type CtaType = 'phone' | 'email';
export type CtaLocation =
  | 'header'
  | 'hero'
  | 'trades'
  | 'references'
  | 'prices'
  | 'faq'
  | 'contact'
  | 'footer'
  | 'legal';

export interface NavItem {
  /** A „/#…” alak a jogi aloldalakról is a főoldal megfelelő szakaszára vezet. */
  href: `/#${string}`;
  label: string;
}

/** Stabil horgonyok – a komponensek is ezeket használják. */
export const anchors = {
  services: 'szolgaltatasok',
  /** A Szakipari Google Ads-kampány végső URL-je erre mutat: /#szakipari – ne nevezzük át. */
  trades: 'szakipari',
  references: 'referenciak',
  process: 'folyamat',
  prices: 'arak',
  faq: 'gyik',
  contact: 'kapcsolat',
} as const;

export const nav: readonly NavItem[] = [
  { href: `/#${anchors.services}`, label: 'Szolgáltatások' },
  { href: `/#${anchors.references}`, label: 'Referenciák' },
  { href: `/#${anchors.prices}`, label: 'Árak' },
  { href: `/#${anchors.contact}`, label: 'Kapcsolat' },
];

/* ------------------------------------------------------------------
 * Fotók – valódi munkafotók az src/assets/referenciak mappából.
 * A `file` a fájlnév kiterjesztés nélkül. Ha egy fotó hiányzik,
 * a hozzá tartozó blokk nem jelenik meg (nincs üres kártya).
 * ------------------------------------------------------------------ */
export interface PhotoRef {
  file: string;
  alt: string;
  /** Rövid címke a fotón, pl. „Előtte”, „Utána”. */
  label: string;
}

export interface ResolvedPhoto extends PhotoRef {
  src: ImageMetadata;
}

const photoModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/referenciak/*.{jpg,jpeg,JPG,JPEG,png,webp}',
  { eager: true },
);

const photoIndex = new Map<string, ImageMetadata>(
  Object.entries(photoModules).map(([path, mod]) => {
    const fileName = path.split('/').pop() ?? path;
    return [fileName.replace(/\.[^.]+$/, ''), mod.default];
  }),
);

export function resolvePhoto(photo: PhotoRef): ResolvedPhoto | undefined {
  const src = photoIndex.get(photo.file);
  return src ? { ...photo, src } : undefined;
}

/* ------------------------------------------------------------------
 * Nyitóképernyő
 * ------------------------------------------------------------------ */
export interface HeroContent {
  eyebrow: string;
  title: string;
  lead: string;
  ctaLabel: string;
  ctaNote: string;
  emailLabel: string;
  photo: PhotoRef;
  caption: string;
  jumpLabel: string;
}

export const hero: HeroContent = {
  eyebrow: 'Hajdú-Bihar megye és Nyíregyháza',
  title: 'Teljes körű lakásfelújítás Debrecenben',
  lead: 'A kisebb munkáktól a fürdőszoba és a teljes lakás felújításáig vállalunk kivitelezést, tételes írásos ajánlattal, számlával és garanciával.',
  ctaLabel: 'Hívás felmérésért',
  ctaNote: 'Ingyenes helyszíni felmérés, telefonos időpont-egyeztetéssel.',
  emailLabel: 'Ajánlatkérés e-mailben',
  photo: {
    file: 'panel-51m2-konyha-utana',
    alt: 'Felújított konyha világos szekrényekkel, sötét munkalappal és kerek étkezőasztallal',
    label: 'Elkészült munka',
  },
  caption: '51 m²-es panellakás konyhája a felújítás után.',
  jumpLabel: 'Előtte–utána fotók a referenciáknál',
};

/* ------------------------------------------------------------------
 * Szolgáltatások
 * ------------------------------------------------------------------ */
export interface Service {
  title: string;
  text: string;
  photo?: PhotoRef;
}

export interface Phase {
  title: string;
  text: string;
}

export interface ServicesContent {
  eyebrow: string;
  title: string;
  intro: string;
  main: readonly Service[];
  phasesTitle: string;
  phases: readonly Phase[];
  phasesNote: string;
}

export const services: ServicesContent = {
  eyebrow: 'Szolgáltatások',
  title: 'Kisebb javítástól a teljes lakásig',
  intro:
    'Egy felújításnál több munkafázist kell összehangolni a bontástól a festésig, és jó előre tudni, mire kap ajánlatot. Mi egy kézben tartjuk a kivitelezést, és a felmért munkákra tételes írásos ajánlatot adunk.',
  main: [
    {
      title: 'Fürdőszoba-felújítás',
      text: 'Komplett felújítás bontással, vízszereléssel, burkolással és a szaniterek beépítésével. A fürdőszobát önállóan is felújítjuk.',
      photo: {
        file: 'furdo-zuhanyzos-kesz',
        alt: 'Felújított fürdőszoba sötét, nagylapos falburkolattal, üvegfalas zuhanyzóval, ovális tükörrel és fehér mosdószekrénnyel',
        label: 'Elkészült',
      },
    },
    {
      title: 'Teljes lakásfelújítás',
      text: 'Panel- és téglalakások teljes felújítása egy kézben. Önnek nem kell külön szakembereket keresnie és a munkájukat összehangolnia.',
    },
    {
      title: 'Családi házak teljes körű felújítása',
      text: 'Családi házak belső terének teljes felújítása a falbontástól és az új padlórétegrendtől a villanyhálózaton át a burkolásig és a festésig, egy kézben összehangolva.',
    },
    {
      title: 'Befektetési célú lakások',
      text: 'Kiadásra vagy eladásra szánt lakások költségtudatos, piacképes felújítása.',
    },
  ],
  phasesTitle: 'Munkafázisok egy kézben',
  phases: [
    { title: 'Bontás és előkészítés', text: 'Régi burkolatok, szaniterek és belső elemek bontása, a terület előkészítése.' },
    { title: 'Vízszerelés', text: 'Vízkiállások, csőcserék, fürdőszobai és konyhai előkészítés.' },
    { title: 'Villanyszerelés', text: 'Új vezetékek, kapcsolók, konnektorok és lámpakiállások.' },
    { title: 'Burkolás', text: 'Hideg- és melegburkolat fürdőszobában, konyhában és a lakás többi részében.' },
    { title: 'Faljavítás és glettelés', text: 'Falhibák javítása, glettelés és csiszolás festés előtt.' },
    { title: 'Festés', text: 'Tiszta, igényes festés, az átadás előtti utolsó fázisként.' },
  ],
  phasesNote: 'Emellett ajtó- és ablakbeépítést, konyhai burkolást és kiállásokat is vállalunk.',
};

/* ------------------------------------------------------------------
 * Szakipari munkák önállóan – a Szakipari hirdetések célja (#szakipari).
 * Szöveg: Zsolt jóváhagyta 2026. 12. 21.
 * ------------------------------------------------------------------ */
export interface TradeItem {
  title: string;
  text: string;
}

export const tradesIntro = {
  eyebrow: 'Szakipari munkák',
  title: 'Villanyszerelés, burkolás, kőműves munka – önállóan is',
  intro:
    'Nem csak teljes felújítást vállalunk. Ha csak egy szakipari munkára van szüksége, azt is elvégezzük Debrecenben és Hajdú-Bihar megyében.',
  ctaText: 'A munkát telefonon megbeszéljük, és ha kell, kimegyünk felmérni.',
  ctaLabel: 'Hívás',
} as const;

export const tradeItems: readonly TradeItem[] = [
  {
    title: 'Villanyszerelés',
    text: 'Új vezetékek, konnektorok, kapcsolók és lámpakiállások kiépítése, a régi vezetékek cseréje lakásban és családi házban.',
  },
  {
    title: 'Burkolás',
    text: 'Hideg- és melegburkolás fürdőszobában, konyhában és a lakás többi helyiségében, igény szerint a régi burkolat bontásával együtt.',
  },
  {
    title: 'Kőműves munkák',
    text: 'Falbontás, falazás és vakolás, ajtó- és ablaknyílások kialakítása, kisebb kőműves munkák is.',
  },
];

/* ------------------------------------------------------------------
 * Referenciák – csak valódi, elkészült munkák.
 * layout: featured = teljes szélesség (asztalon fotók + szöveg egymás mellett),
 *         wide / narrow = 7 + 5 oszlop, half = 6 + 6 oszlop.
 * Helyszínt, időtartamot és műszaki részletet csak megadott adatból írjunk.
 * ------------------------------------------------------------------ */
export type ReferenceLayout = 'featured' | 'wide' | 'narrow' | 'half';

export interface Reference {
  id: string;
  title: string;
  summary: string;
  layout: ReferenceLayout;
  photos: readonly [PhotoRef] | readonly [PhotoRef, PhotoRef];
}

export interface ResolvedReference extends Omit<Reference, 'photos'> {
  photos: ResolvedPhoto[];
}

export const referencesIntro = {
  eyebrow: 'Referenciák',
  title: 'Elkészült felújítások',
  intro: 'Saját munkáink fotói. Ahol van, a felújítás előtti állapotot is megmutatjuk.',
  ctaTitle: 'Hasonló felújítást tervez?',
  ctaText: 'Hívjon, és egyeztetünk egy ingyenes helyszíni felmérést.',
} as const;

export const references: readonly Reference[] = [
  {
    id: 'panel-51m2',
    title: '51 m²-es panellakás felújítása',
    summary: 'Kétszobás panellakás piacképes felújítása befektető számára, a fürdőszoba kivételével.',
    layout: 'featured',
    photos: [
      { file: 'panel-51m2-konyha-elotte', alt: 'Régi konyha sárga falakkal, kopott bútorokkal és csempével, felújítás előtt', label: 'Előtte' },
      { file: 'panel-51m2-konyha-utana', alt: 'Felújított konyha világos szekrényekkel, sötét munkalappal és kerek étkezőasztallal', label: 'Utána' },
    ],
  },
  {
    id: 'csaladi-haz-135m2',
    title: '135 m²-es családi ház teljes felújítása',
    summary: 'Falbontás és újrafalazás, a padló felbontása új rétegrenddel és padlófűtéssel, új elektromos hálózat.',
    layout: 'featured',
    photos: [
      { file: 'csaladi-haz-135m2-bontas', alt: 'Családi ház belső tere bontás közben, felbontott padlóval', label: 'Bontás közben' },
      { file: 'csaladi-haz-135m2-furdo-kesz', alt: 'Elkészült fürdőszoba márványhatású fehér falburkolattal, sötét padlóval, dupla mosdóval és beépített káddal', label: 'Elkészült' },
    ],
  },
  {
    id: 'panel-70m2',
    title: '70 m²-es, háromszobás panellakás',
    summary: 'Teljes felújítás a konyha kivételével, több szakági munka összehangolásával.',
    layout: 'wide',
    photos: [
      { file: 'panel-70m2-haloszoba-kesz', alt: 'Felújított hálószoba laminált padlóval, rejtett mennyezeti világítással és fehér bútorokkal', label: 'Elkészült' },
    ],
  },
  {
    id: 'ujepitesu-lakas',
    title: 'Újépítésű lakás befejező munkái',
    summary: 'Befejező munkák és belső kivitelezési feladatok újépítésű lakásban.',
    layout: 'narrow',
    photos: [
      { file: 'ujepitesu-lakas-nappali-kesz', alt: 'Újépítésű lakás nappalija sötét konyhabútorral és világos laminált padlóval', label: 'Elkészült' },
    ],
  },
  {
    id: 'furdo-gazkazan',
    title: 'Fürdőszoba-felújítás gázkazán cseréjével',
    summary: 'Családi ház fürdőszobájának teljes felújítása, a kapcsolódó gépészeti korszerűsítéssel.',
    layout: 'half',
    photos: [
      { file: 'furdo-gazkazan-elotte', alt: 'Régi fürdőszoba két fali gázkészülékkel és mosdóval, felújítás előtt', label: 'Előtte' },
      { file: 'furdo-gazkazan-bontas', alt: 'Fürdőszoba felújítás közben, új falazással és szabadon álló csövekkel', label: 'Felújítás közben' },
    ],
  },
  {
    id: 'panel-69m2',
    title: '69 m²-es panellakás teljes belső felújítása',
    summary: 'Teljes belső felújítás korszerűsítési és esztétikai munkákkal.',
    layout: 'half',
    photos: [
      { file: 'panel-konyha-elotte', alt: 'Régi konyha csempézett falakkal és hűtőszekrénnyel, felújítás előtt', label: 'Előtte' },
      { file: 'panel-konyha-utana', alt: 'Felújított konyha világos szekrényekkel, sötét munkalappal és fehér csempével', label: 'Utána' },
    ],
  },
];

/** Csak azok a referenciák, amelyeknek minden fotója megvan. */
export const visibleReferences: ResolvedReference[] = references.flatMap((reference) => {
  const photos = reference.photos
    .map(resolvePhoto)
    .filter((photo): photo is ResolvedPhoto => photo !== undefined);
  return photos.length === reference.photos.length ? [{ ...reference, photos }] : [];
});

/* ------------------------------------------------------------------
 * Folyamat
 * ------------------------------------------------------------------ */
export interface ProcessStep {
  label: string;
  title: string;
  text: string;
}

export const processIntro = {
  eyebrow: 'Folyamat',
  title: 'Hogyan zajlik a felújítás?',
  intro: 'Három lépés a telefonhívástól az átadásig.',
} as const;

export const processSteps: readonly ProcessStep[] = [
  {
    label: '1. lépés',
    title: 'Telefonos egyeztetés és ingyenes helyszíni felmérés',
    text: 'Telefonon röviden átbeszéljük, mit szeretne felújítani, és időpontot egyeztetünk. A helyszínen felmérjük a lakás állapotát és a tervezett munkákat.',
  },
  {
    label: '2. lépés',
    title: 'Tételes írásos ajánlat',
    text: 'A felmért munkákra tételes, írásos ajánlatot adunk, így előre látja, melyik munka mennyibe kerül.',
  },
  {
    label: '3. lépés',
    title: 'Kivitelezés és átadás',
    text: 'Az elfogadott ajánlat alapján szerződést kötünk és elvégezzük a munkát. Az átadáskor számlát és garanciát adunk.',
  },
];

/* ------------------------------------------------------------------
 * Irányárak – Zsolt által megadott számok (2026. 12. 06.), bruttó,
 * anyaggal együtt. Új számot csak Zsolt jóváhagyásával írjunk ide.
 * ------------------------------------------------------------------ */
export interface PriceItem {
  title: string;
  price: string;
  note: string;
}

export const pricesIntro = {
  eyebrow: 'Árak',
  title: 'Mennyibe kerül a felújítás?',
  intro: 'Irányárak a korábbi munkáink alapján, hogy előre lássa, mire számíthat.',
  footnote:
    'Az árak bruttó összegek, és az anyagot is tartalmazzák. A végső ár a felújítás méretétől, az ingatlan állapotától és a választott anyagoktól függ, ezért a helyszíni felmérés után tételes írásos ajánlatot adunk.',
  ctaText: 'Pontos árért kérjen ingyenes felmérést:',
} as const;

export const priceItems: readonly PriceItem[] = [
  {
    title: 'Fürdőszoba-felújítás',
    price: '2–4 millió Ft',
    note: 'Komplett felújítás bontással, gépészettel, burkolással és a szaniterekkel, a fürdőszoba méretétől és a kivitel szintjétől függően.',
  },
  {
    title: 'Teljes lakásfelújítás',
    price: '300–400 ezer Ft/m²',
    note: 'Közepes kivitelben, konyhabútorral.',
  },
  {
    title: 'Családi ház belső felújítása',
    price: 'kb. 400 ezer Ft/m²',
    note: 'Teljes belső felújítás, nyílászárócsere nélkül.',
  },
];

/* ------------------------------------------------------------------
 * Gyakori kérdések – a válaszban a {phone} és {email} helyére
 * kattintható, mérhető link kerül.
 * ------------------------------------------------------------------ */
export interface FaqItem {
  question: string;
  answer: string;
}

export const faqIntro = {
  eyebrow: 'Mielőtt hív',
  title: 'Gyakori kérdések',
  helpText: 'Ha nem talál választ, hívjon minket bátran:',
} as const;

export const faq: readonly FaqItem[] = [
  { question: 'Hol vállalnak munkát?', answer: 'Debrecenben és Hajdú-Bihar megye településein, valamint Nyíregyházán.' },
  {
    question: 'Kérhető csak fürdőszoba-felújítás?',
    answer: 'Igen. A fürdőszobát önállóan is felújítjuk: bontással, vízszereléssel, burkolással és a szaniterek beépítésével.',
  },
  {
    question: 'Milyen ingatlanokat újítanak fel?',
    answer: 'Tégla- és panellakásokat, valamint családi házakat. Kiadásra vagy eladásra szánt lakások felújítását is vállaljuk.',
  },
  {
    question: 'Hogyan kérhetek felmérést?',
    answer:
      'Hívjon minket a {phone} számon, és telefonon egyeztetünk egy időpontot. E-mailben is írhat a {email} címre, 24 órán belül válaszolunk. A helyszíni felmérés ingyenes.',
  },
  {
    question: 'Mit tartalmaz az ajánlat?',
    answer: 'A helyszíni felmérés alapján tételes, írásos ajánlatot adunk. A felmért munkák egyenként szerepelnek benne, így előre látja, mire számíthat.',
  },
  {
    question: 'Kapok szerződést, számlát és garanciát?',
    answer: 'Igen. A munka megkezdése előtt szerződést kötünk, a kivitelezés számlával és garanciával történik.',
  },
];

/* ------------------------------------------------------------------
 * Záró kapcsolatfelvétel és lábléc
 * ------------------------------------------------------------------ */
export const contactSection = {
  eyebrow: 'Kapcsolat',
  title: 'Kérjen ingyenes helyszíni felmérést',
  text: 'Hívjon minket, és egyeztetünk egy időpontot. A felmérés után tételes írásos ajánlatot kap.',
  emailLabel: 'Ajánlatkérés e-mailben',
} as const;

export interface LegalLink {
  href: string;
  label: string;
}

export const legalLinks: readonly LegalLink[] = [
  { href: '/impresszum/', label: 'Impresszum' },
  { href: '/adatkezelesi-tajekoztato/', label: 'Adatkezelési tájékoztató' },
];
