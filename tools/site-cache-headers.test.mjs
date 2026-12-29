import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

// Long browser cache lifetimes are only safe for files every page links with a
// content-hash query (see sharedAssetUrls in build-site.mjs). Keep rules from overlapping:
// Cloudflare Pages joins repeated headers with a comma, which would garble Cache-Control.
const text = readFileSync(new URL('../website/_headers', import.meta.url), 'utf8');
const rules = new Map();
let current;
for (const line of text.split(/\r?\n/)) {
  if (!line.trim() || line.trimStart().startsWith('#')) continue;
  if (!/^\s/.test(line)) { current = new Map(); rules.set(line.trim(), current); continue; }
  const header = line.match(/^\s+([^:]+):\s*(.*)$/);
  if (header) current.set(header[1].toLowerCase(), header[2].trim());
}

test('versioned stylesheet and script are cached for a year', () => {
  for (const path of ['/assets/css/*', '/assets/js/*']) {
    assert.equal(rules.get(path)?.get('cache-control'), 'public, max-age=31536000, immutable', path);
  }
});

test('unversioned images keep a short lifetime and no rule overlaps another for Cache-Control', () => {
  assert.equal(rules.get('/assets/img/*')?.get('cache-control'), 'public, max-age=604800');
  assert.ok(!rules.has('/assets/*'), 'a catch-all /assets/* rule would join with the specific rules');
  assert.ok(!rules.get('/*')?.has('cache-control'), 'the all-pages rule must not set Cache-Control');
});
