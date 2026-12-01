# Referenciafotók

Ide kerülnek a valódi munkafotók (JPG, PNG vagy WebP; iPhone-on a HEIC formátumot előbb JPG-be kell menteni).

**Feltöltés előtt vegye ki a helyadatot.** A telefon a fotóba menti, hol készült, a repó pedig nyilvános, így egy
ügyfél lakásának helye kiolvasható lenne. iPhone-on: Megosztás → Beállítások → Helyadat kikapcsolása.
Windowson: jobb gomb a fájlon → Tulajdonságok → Részletek → Tulajdonságok és személyes adatok eltávolítása.

- Csere: az új fotót ugyanazzal a fájlnévvel töltse fel, és ha más látszik rajta, írja át az `alt` szöveget a
  `src/content/landing.ts`-ben.
- Új fotó: kisbetűs, ékezet nélküli, kötőjeles név (pl. `furdo-2027-kesz.jpg`), majd a `landing.ts`-ben a `file`
  mezőben kiterjesztés nélkül (`file: 'furdo-2027-kesz'`), egy tartalmi `alt` szöveggel és egy rövid címkével.
- Ha egy hivatkozott fotó hiányzik, az adott referenciablokk nem jelenik meg az oldalon.
