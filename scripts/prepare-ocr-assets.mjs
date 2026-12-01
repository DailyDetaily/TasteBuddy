import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const out = new URL('public/ocr/v7/', root);
const files = [
  ['node_modules/tesseract.js/dist/worker.min.js', 'worker.min.js'],
  ['node_modules/tesseract.js/LICENSE.md', 'TESSERACT-LICENSE.md'],
];
for (const name of (await readdir(new URL('node_modules/tesseract.js-core/', root))).sort()) {
  if (name.endsWith('.wasm.js')) files.push([`node_modules/tesseract.js-core/${name}`, name]);
}
for (const lang of ['eng', 'kor']) {
  files.push([`node_modules/@tesseract.js-data/${lang}/4.0.0_best_int/${lang}.traineddata.gz`, `${lang}.traineddata.gz`]);
}

async function writeIfChanged(name, bytes) {
  const target = new URL(name, out);
  try {
    if ((await readFile(target)).equals(bytes)) return false;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  const temporary = new URL(`.${name}.${process.pid}.tmp`, out);
  try {
    await writeFile(temporary, bytes);
    await rename(temporary, target);
  } finally {
    await rm(temporary, { force: true });
  }
  return true;
}

await mkdir(out, { recursive: true });
const manifest = {
  engine: 'tesseract.js@7.0.0', languages: ['eng@1.0.0', 'kor@1.0.0'],
  source: 'https://github.com/naptha/tesseract.js', files: [],
};
let updated = 0;
for (const [source, name] of files) {
  const bytes = await readFile(new URL(source, root));
  if (await writeIfChanged(name, bytes)) updated++;
  manifest.files.push({ name, sha256: createHash('sha256').update(bytes).digest('hex') });
}
await writeIfChanged('manifest.json', Buffer.from(JSON.stringify(manifest, null, 2) + '\n'));
console.log(`Prepared ${files.length} local OCR assets (${updated} updated)`);
