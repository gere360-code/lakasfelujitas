import type { FaqItem, PhotoRef } from './landing';

/* ------------------------------------------------------------------
 * Fürdőszoba-felújítás aloldal (/furdoszoba-felujitas/) – a fürdőszobás
 * Google-hirdetések célja lehet. Az ár a főoldali irányár (priceItems);
 * új számot vagy vállalást csak Zsolt jóváhagyásával írjunk ide.
 * ------------------------------------------------------------------ */
export const furdoPath = '/furdoszoba-felujitas/';

export const furdoSeo = {
  title: 'Fürdőszoba-felújítás Debrecenben | PG Property Kft.',
  description:
    'Komplett fürdőszoba-felújítás Debrecenben, Hajdú-Bihar megyében és Nyíregyházán: bontás, vízszerelés, burkolás, szaniterek. Ingyenes felmérés, tételes ajánlat.',
} as const;

export const furdoAnchors = { works: 'furdoszobak', price: 'ar', callback: 'visszahivas' } as const;

export const furdoHero = {
  eyebrow: 'Debrecen, Hajdú-Bihar megye és Nyíregyháza',
  title: 'Fürdőszoba-felújítás a bontástól a szaniterekig',
  lead: 'Nem kell külön burkolót, vízszerelőt és villanyszerelőt keresnie: a teljes munkát egy kézben tartjuk, panelben, téglalakásban és családi házban is.',
  priceLabel: 'Komplett felújítás, anyaggal együtt',
  callbackLabel: 'Visszahívást kérek',
  note: 'A helyszíni felmérés ingyenes, utána tételes írásos ajánlatot kap.',
  photo: {
    file: 'furdo-zuhanyzos-kesz',
    alt: 'Elkészült fürdőszoba sötét kőhatású falburkolattal, zuhanyzóval, ovális tükörrel és mosdószekrénnyel',
    label: 'Elkészült',
  } satisfies PhotoRef,
};

export const furdoWorks = {
  title: 'Fürdőszobák, amelyeken dolgoztunk',
  done: {
    photo: {
      file: 'csaladi-haz-135m2-furdo-kesz',
      alt: 'Elkészült fürdőszoba márványhatású fehér falburkolattal, sötét padlóval, dupla mosdóval és beépített káddal',
      label: 'Elkészült',
    } satisfies PhotoRef,
    title: 'Családi ház fürdőszobája',
    text: 'Dupla mosdó, beépített kád, márványhatású falburkolat és sötét padló. Egy 135 m²-es ház teljes felújításának részeként készült.',
  },
  progress: {
    photos: [
      { file: 'furdo-gazkazan-elotte', alt: 'Régi fürdőszoba két fali gázkészülékkel és mosdóval, felújítás előtt', label: 'Előtte' },
      { file: 'furdo-gazkazan-bontas', alt: 'Fürdőszoba felújítás közben, új falazással és szabadon álló csövekkel', label: 'Közben' },
    ] satisfies PhotoRef[],
    title: 'Felújítás gázkazán cseréjével',
    text: 'Teljes felújítás egy családi házban, a kapcsolódó gépészeti korszerűsítéssel.',
  },
};

export const furdoPrice = {
  title: 'Mennyibe kerül egy fürdőszoba-felújítás?',
  intro: 'Bruttó irányár a korábbi munkáink alapján. Az anyag is benne van.',
  includedTitle: 'Ez van benne',
  included: [
    'A régi burkolat és a szaniterek bontása',
    'Vízszerelés és gépészet',
    'Hidegburkolás a falon és a padlón',
    'Az új szaniterek beépítése',
  ],
  factorsTitle: 'Ettől függ a végső ár',
  factors: ['A fürdőszoba mérete', 'A lakás vagy ház állapota', 'A választott burkolat és szaniterek'],
};

/**
 * A Formspark-űrlap azonosítója (dashboard.formspark.io → az űrlap „How-to” lapja, a cím vége). Nem titkos.
 * Amíg nincs megadva, a build szándékosan leáll, hogy ne kerüljön ki nem működő űrlap.
 */
export const formsparkId: string = 'p1iSXjDGZ';

export const furdoCallback = {
  title: 'Kérjen visszahívást',
  text: 'Írja meg, hol tudjuk elérni. Visszahívjuk, átbeszéljük a munkát, és időpontot egyeztetünk az ingyenes felmérésre.',
  submit: 'Visszahívást kérek',
  sending: 'Küldés…',
  success: 'Köszönjük, megkaptuk! Hamarosan hívjuk a megadott számon.',
  error: 'Most nem sikerült elküldeni. Kérjük, hívjon minket:',
  workOptions: ['Teljes felújítás', 'Csak burkolás', 'Más munka'],
};

export const furdoFaq: readonly FaqItem[] = [
  {
    question: 'Csak a fürdőszobát is felújítják?',
    answer: 'Igen, a fürdőszobát önállóan is vállaljuk, nem kell hozzá a teljes lakást felújítani.',
  },
  {
    question: 'Panellakásban is dolgoznak?',
    answer: 'Igen. Panel- és téglalakásban, valamint családi házban is felújítunk fürdőszobát.',
  },
  {
    question: 'Mennyire pontos az irányár?',
    answer: 'Az irányár a korábbi munkáinkból indul ki. A pontos összeget a felmérés után, tételes írásos ajánlatban kapja meg.',
  },
  {
    question: 'Kapok szerződést, számlát és garanciát?',
    answer: 'Igen. A munka megkezdése előtt szerződést kötünk, a kivitelezés számlával és garanciával történik.',
  },
];
