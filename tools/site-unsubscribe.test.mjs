import test from 'node:test';
import assert from 'node:assert/strict';
import { unsubscribe, onRequestGet, onRequestPost } from '../functions/api/unsubscribe.js';

const token = '6f1c2a9e-1111-4c2b-9a77-0123456789ab';
const fakeDb = changes => ({ calls: [], prepare(sql) { const db = this; return { bind(...args) { db.calls.push({ sql, args }); return { run: async () => ({ meta: { changes } }) }; } }; } });

test('unsubscribe marks the matching sign-up and rejects bad tokens', async () => {
  const db = fakeDb(1);
  assert.equal(await unsubscribe(db, token, '2026-12-23T00:00:00Z'), true);
  assert.match(db.calls[0].sql, /unsubscribed_at/);
  assert.deepEqual(db.calls[0].args, ['2026-12-23T00:00:00Z', token]);
  assert.equal(await unsubscribe(db, 'short'), false);
  assert.equal(await unsubscribe(fakeDb(0), token), false);
});

test('GET only asks for confirmation; POST unsubscribes', async () => {
  const url = `https://mellorca.com/api/unsubscribe?t=${token}`;
  const get = onRequestGet({ request: new Request(url) });
  assert.equal(get.status, 200);
  assert.match(await get.text(), /<form method="post"/);
  const post = await onRequestPost({ request: new Request(url, { method: 'POST' }), env: { DB: fakeDb(1) } });
  assert.equal(post.status, 200);
  assert.match(await post.text(), /You are unsubscribed/);
});
