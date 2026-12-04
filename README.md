# PG Property Kft. – lakasfelujitasdebrecen.hu

Statikusan generált lakásfelújítási oldal (Astro 5, TypeScript, Tailwind CSS v4): főoldal + impresszum + adatkezelési tájékoztató.

- Közzététel: a `main` ágra kerülő minden változtatás után a GitHub Actions (`.github/workflows/kozzetetel.yml`) lefuttatja a buildet, és 1–2 perc múlva a GitHub Pages-en élesben van. Beállítás: Settings → Pages → Source: „GitHub Actions”.
- Szerkesztés böngészőben: a github.com-on nyissa meg a fájlt, a ceruza ikonnal szerkessze, majd „Commit changes”. Új fotó: a `src/assets/referenciak` mappában „Add file” → „Upload files”.
- Minden szöveg, referencia, GYIK és cégadat: `src/content/landing.ts`. A telefonszám és az e-mail-cím csak a `contact` objektumban szerepel.
- Fotók: `src/assets/referenciak` (útmutató: az ottani README). Feltöltés előtt a helyadatot ki kell venni belőlük, mert a repó nyilvános. A build után a `scripts/eredetik-torlese.mjs` törli a kész oldalból a nem használt eredeti képfájlokat.
- Helyi előnézet: `npm install`, majd `npm run dev` (http://localhost:4321). Éles build: `npm run build` → `dist/`.
- Színek és betűk: `src/styles/global.css` (`@theme`), ugyanezek a Figma „PG Property – Arculati színek” változói. Szakaszok: `src/components/*.astro`.
- Jogi oldalak: `src/pages/impresszum.astro`, `src/pages/adatkezelesi-tajekoztato.astro`; adataik a `company`, `hosting` és `privacyNotice` objektumban. Tárhely: GitHub Pages (a Rackhostnál csak a domain van).
- Mérés: `tracking.gtmId` (most: `GTM-N97BFWZD`). A kódok csak a sütisávban adott hozzájárulás után töltődnek be (Consent Mode v2). Minden `tel:` és `mailto:` link `data-cta-type` és `data-cta-location` attribútumot kap; kattintáskor `cta_click` esemény megy a dataLayerbe (GA4-ben `phone_click` / `email_click`).
- A sitemap automatikusan készül (`/sitemap-index.xml`); a kanonikus URL a `site` beállításból jön (`astro.config.mjs`).
- Google Search Console: a `public/google7ea9be3e7b35c98b.html` fájl igazolja a tulajdonjogot – ne töröld.
