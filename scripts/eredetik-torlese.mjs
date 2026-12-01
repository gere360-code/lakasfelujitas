// Build után fut (npm run build → postbuild).
// Az Astro a beimportált fotók eredeti fájljait is a dist/_astro mappába másolja, akkor is, ha egyik oldal sem
// hivatkozik rájuk. Az eredetikben benne maradhat a telefon által rögzített helyadat (GPS) és egyéb metaadat,
// ezért az oldalakon nem használt képfájlokat töröljük. A kiszolgált, optimalizált képekből a build már kiveszi
// a metaadatokat.

import { readdir, readFile, rm } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const assetsDir = join(dist, '_astro');
const imagePattern = /\.(jpe?g|png|webp|avif|gif|tiff?|heic)$/i;
const textPattern = /\.(html|css|js|mjs|json|xml|txt|webmanifest)$/i;

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = join(dir, entry.name);
      return entry.isDirectory() ? listFiles(path) : [path];
    }),
  );
  return nested.flat();
}

const files = await listFiles(dist);
const texts = await Promise.all(files.filter((file) => textPattern.test(file)).map((file) => readFile(file, 'utf8')));
const corpus = texts.join('\n');

const images = files.filter((file) => file.startsWith(assetsDir) && imagePattern.test(file));
const unused = images.filter((file) => !corpus.includes(relative(assetsDir, file).split('\\').join('/')));

await Promise.all(unused.map((file) => rm(file)));
console.log(`Nem használt eredeti képfájl törölve: ${unused.length} db (megmaradt: ${images.length - unused.length} db).`);
