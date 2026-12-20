import assert from 'node:assert/strict';
import { test } from 'node:test';
import { externalLinksNewTab } from './build-site.mjs';

test('links to other websites open in a new tab with noopener', () => {
  const out = externalLinksNewTab('<p><a href="https://learn.microsoft.com/x">Source</a></p>');
  assert.equal(out, '<p><a href="https://learn.microsoft.com/x" target="_blank" rel="noopener noreferrer">Source</a></p>');
});

test('mellorca.com, relative, mailto and tel links are unchanged', () => {
  for (const html of ['<a href="https://mellorca.com/contact/">c</a>', '<a href="https://www.mellorca.com/">h</a>', '<a href="/topics/">t</a>', '<a href="mailto:hello@mellorca.com">m</a>', '<a href="tel:+27">p</a>']) {
    assert.equal(externalLinksNewTab(html), html);
  }
});

test('a link that already sets target or rel is left alone', () => {
  const html = '<a class="x" href="https://example.org/" rel="nofollow">e</a>';
  assert.equal(externalLinksNewTab(html), html);
});

test('a look-alike domain is treated as external', () => {
  assert.match(externalLinksNewTab('<a href="https://mellorca.com.evil.example/">x</a>'), /target="_blank"/);
});
