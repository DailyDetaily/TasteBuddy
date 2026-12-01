import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { transform } from 'esbuild';

const source = await readFile(new URL('../src/lib/gastronomy/nativeStorage.ts', import.meta.url), 'utf8');
const { code } = await transform(source, { loader: 'ts', format: 'esm' });
const moduleURL = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');

function database(value) {
  return {
    closed: false,
    close() { this.closed = true; },
    transaction() {
      assert.equal(this.closed, false);
      return { objectStore: () => ({ get() {
        const request = { result: value };
        queueMicrotask(() => request.onsuccess());
        return request;
      } }) };
    },
  };
}

function installIndexedDB(t, open) {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'indexedDB');
  Object.defineProperty(globalThis, 'indexedDB', { configurable: true, value: { open } });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'indexedDB', previous);
    else delete globalThis.indexedDB;
  });
}

test('a blocked open that succeeds late closes its handle and keeps the retried connection', async t => {
  const opens = [];
  installIndexedDB(t, () => {
    const request = {};
    opens.push(request);
    return request;
  });
  const { nativeStorage } = await import(moduleURL + '#blocked');
  const first = nativeStorage.read('A');
  opens[0].onblocked();
  await assert.rejects(first, /다른 창/);

  const retry = nativeStorage.read('B');
  const late = database('late');
  opens[0].result = late;
  opens[0].onsuccess();
  assert.equal(late.closed, true);
  const current = database('current');
  opens[1].result = current;
  opens[1].onsuccess();
  assert.equal(await retry, 'current');
  assert.equal(await nativeStorage.read('B'), 'current');
  assert.equal(opens.length, 2);

  current.onversionchange();
  assert.equal(current.closed, true);
  const reopened = nativeStorage.read('B');
  opens[2].result = database('new version');
  opens[2].onsuccess();
  assert.equal(await reopened, 'new version');
});

test('a synchronous open failure can be retried', async t => {
  let failed = false;
  installIndexedDB(t, () => {
    if (!failed) {
      failed = true;
      throw new Error('temporary storage failure');
    }
    const request = { result: database('recovered') };
    queueMicrotask(() => request.onsuccess());
    return request;
  });
  const { nativeStorage } = await import(moduleURL + '#retry');
  await assert.rejects(nativeStorage.read('A'), /temporary storage failure/);
  assert.equal(await nativeStorage.read('A'), 'recovered');
});
