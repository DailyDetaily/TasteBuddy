import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';

const { outputFiles } = await build({
  entryPoints: ['src/lib/homeSearchHistory.ts'], format: 'esm', write: false,
});
const history = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));
class Storage {
  getItem(key) { return this[key] ?? null; }
  setItem(key, value) { this[key] = value; }
  removeItem(key) { delete this[key]; }
}

test('account switches, guest sessions and explicit deletion keep separate search histories', t => {
  globalThis.window = { localStorage: new Storage(), sessionStorage: new Storage() };
  t.after(() => { delete globalThis.window; });
  window.localStorage.setItem('tastebuddy-home-recent-searches-v1', '["shared"]');
  assert.deepEqual(history.loadRecentSearches('A'), []);
  history.saveRecentSearches(['A'], 'A');
  history.saveRecentSearches(['B'], 'B');
  history.saveRecentSearches(['guest'], undefined, 'first');
  assert.deepEqual(history.loadRecentSearches(undefined, 'second'), []);
  assert.deepEqual(history.loadRecentSearches(undefined, 'first'), ['guest']);
  history.clearGuestSearchHistory();
  assert.deepEqual(history.loadRecentSearches(undefined, 'first'), []);
  assert.deepEqual(history.loadRecentSearches('A'), ['A']);
  history.clearAccountSearchHistory('A');
  assert.deepEqual(history.loadRecentSearches('A'), []);
  assert.deepEqual(history.loadRecentSearches('B'), ['B']);
  assert.equal(window.localStorage.getItem('tastebuddy-home-recent-searches-v1'), '["shared"]');
});
