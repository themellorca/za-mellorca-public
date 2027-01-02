import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { GTM_HEAD, GTM_CSP_HASH } from './build-site.mjs';

const inner = GTM_HEAD.match(/<script>([\s\S]*?)<\/script>/)[1];

test('the CSP hash matches the inline bootstrap, in the build and in _headers', () => {
  const hash = `sha256-${createHash('sha256').update(inner).digest('base64')}`;
  assert.equal(hash, GTM_CSP_HASH);
  const headers = readFileSync(new URL('../website/_headers', import.meta.url), 'utf8');
  assert.equal(headers.split(`'${hash}'`).length - 1, 2);
});

test('consent defaults come before GTM loads: ads always denied, analytics denied in the UK, EEA and Switzerland', () => {
  const consentAt = inner.indexOf("gtag('consent','default'");
  assert.ok(consentAt >= 0 && consentAt < inner.indexOf('gtm.start'));
  for (const code of ['GB', 'CH', 'DE', 'FR', 'IE', 'NO']) assert.match(inner, new RegExp(`'${code}'`));
  assert.equal((inner.match(/ad_storage:'denied'/g) || []).length, 2);
  assert.match(inner, /analytics_storage:'denied',wait_for_update:500,region:/);
  assert.match(inner, /localStorage\.getItem\('mellorca_consent'\)/);
});

test('the banner stores the choice, updates consent and offers Cookie settings', () => {
  const site = readFileSync(new URL('../website/assets/js/site.js', import.meta.url), 'utf8');
  assert.match(site, /localStorage\.setItem\(KEY,value\)/);
  assert.match(site, /window\.gtag\('consent','update',\{analytics_storage:value\}\)/);
  assert.match(site, /data-consent-choice="granted"/);
  assert.match(site, /data-consent-choice="denied"/);
  assert.match(site, /Cookie settings/);
});
